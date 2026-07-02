// Initialize Map
const map = L.map('map').setView([40.8781, -77.7996], 7);

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 19
}).addTo(map);

const zoneLayerGroup = L.layerGroup().addTo(map);
const countyLayerGroup = L.layerGroup().addTo(map);
const schoolLayerGroup = L.layerGroup().addTo(map);

const zoneColors = {
    "Southeast": "#ef4444", 
    "Northeast": "#f59e0b",
    "Central": "#10b981",
    "Southwest": "#3b82f6",
    "Northwest": "#8b5cf6"
};

const tbody = document.getElementById('schools-tbody');
const tableTitle = document.getElementById('table-title');
const resetMapBtn = document.getElementById('reset-map-btn');
const backRegionBtn = document.getElementById('back-region-btn');

let currentZone = null;
let currentCounty = null;
let allCountiesGeoJson = null;
let schoolMarkers = {};

function renderTable(schoolsToRender) {
    tbody.innerHTML = '';
    schoolsToRender.forEach(school => {
        const tr = document.createElement('tr');
        tr.id = `row-${school.id}`;
        
        let websiteLink = school.deca.website 
            ? `<a href="${school.deca.website}" target="_blank" class="popup-link">DECA Website</a>` 
            : '';

        tr.innerHTML = `
            <td><strong>${school.name}</strong><br>${websiteLink}</td>
            <td>${school.district}</td>
            <td>${school.address}</td>
            <td>${school.deca.president || 'N/A'}</td>
            <td>${school.deca.advisor || 'N/A'}</td>
            <td><a href="mailto:${school.deca.email}">${school.deca.email || 'N/A'}</a></td>
        `;
        
        tr.addEventListener('click', () => {
            document.querySelectorAll('#schools-tbody tr').forEach(row => row.classList.remove('highlight'));
            tr.classList.add('highlight');
            if (currentCounty) {
                map.setView([school.lat, school.lng], 14, { animate: true, duration: 1 });
                const marker = schoolMarkers[school.id];
                if (marker) {
                    marker.openPopup();
                }
            }
        });
        
        tbody.appendChild(tr);
    });
}

function showZones() {
    zoneLayerGroup.clearLayers();
    countyLayerGroup.clearLayers();
    schoolLayerGroup.clearLayers();
    
    currentZone = null;
    currentCounty = null;
    tableTitle.textContent = "All Schools in Pennsylvania";
    backRegionBtn.classList.add('hidden');
    
    renderTable(schools);
    
    if (!allCountiesGeoJson) return;

    // We simulate Zones by drawing counties colored by their zone
    L.geoJSON(allCountiesGeoJson, {
        style: function (feature) {
            const cName = feature.properties.NAME;
            const zName = countyZones[cName] || 'Unassigned';
            return {
                color: '#1e293b',
                weight: 1,
                fillOpacity: 0.4,
                fillColor: zoneColors[zName] || '#60a5fa'
            };
        },
        onEachFeature: function (feature, layer) {
            const cName = feature.properties.NAME;
            const zName = countyZones[cName] || 'Unassigned';
            
            layer.bindTooltip(`<strong>${zName} Zone</strong>`, {
                direction: 'center', className: 'custom-tooltip', opacity: 0.9
            });
            
            layer.on('mouseover', function () { this.setStyle({ fillOpacity: 0.7 }); });
            layer.on('mouseout', function () { this.setStyle({ fillOpacity: 0.4 }); });
            
            layer.on('click', () => {
                showCountiesInZone(zName);
            });
        }
    }).addTo(zoneLayerGroup);
    
    map.flyTo([40.8781, -77.7996], 7, { duration: 1.5 });
}

function showCountiesInZone(zoneName) {
    zoneLayerGroup.clearLayers();
    countyLayerGroup.clearLayers();
    schoolLayerGroup.clearLayers();
    
    currentZone = zoneName;
    currentCounty = null;
    tableTitle.textContent = `Schools in ${zoneName} Zone`;
    backRegionBtn.classList.add('hidden');
    
    const filteredSchools = schools.filter(s => s.zone === zoneName);
    renderTable(filteredSchools);

    const zoneLayer = L.geoJSON(allCountiesGeoJson, {
        filter: function(feature) {
            const cName = feature.properties.NAME;
            return countyZones[cName] === zoneName;
        },
        style: function (feature) {
            return {
                color: zoneColors[zoneName],
                weight: 2,
                fillOpacity: 0.2,
                fillColor: zoneColors[zoneName]
            };
        },
        onEachFeature: function (feature, layer) {
            const cName = feature.properties.NAME;
            
            layer.bindTooltip(`<strong>${cName} County</strong><br><span style="font-size: 0.8em;">Click to view schools</span>`, {
                direction: 'center', className: 'custom-tooltip', opacity: 0.9
            });
            
            layer.on('mouseover', function () { this.setStyle({ fillOpacity: 0.5 }); });
            layer.on('mouseout', function () { this.setStyle({ fillOpacity: 0.2 }); });
            
            layer.on('click', () => {
                showSchoolsInCounty(cName, layer.getBounds());
            });
        }
    }).addTo(countyLayerGroup);
    
    map.flyToBounds(zoneLayer.getBounds(), { duration: 1.5 });
}

function showSchoolsInCounty(countyName, bounds) {
    countyLayerGroup.clearLayers();
    schoolLayerGroup.clearLayers();
    schoolMarkers = {};
    
    currentCounty = countyName;
    tableTitle.textContent = `Schools in ${countyName} County`;
    backRegionBtn.classList.remove('hidden');
    
    const filteredSchools = schools.filter(s => s.county === countyName);
    renderTable(filteredSchools);

    // Draw the single county outline
    L.geoJSON(allCountiesGeoJson, {
        filter: function(feature) {
            return feature.properties.NAME === countyName;
        },
        style: function () {
            return {
                color: zoneColors[currentZone],
                weight: 3,
                fillOpacity: 0.05,
                fillColor: zoneColors[currentZone]
            };
        }
    }).addTo(countyLayerGroup);
    
    // Draw schools as small pins
    filteredSchools.forEach(school => {
        // Small circle markers instead of large pins
        const marker = L.circleMarker([school.lat, school.lng], {
            radius: 6,
            fillColor: "#ef4444",
            color: "#fff",
            weight: 2,
            opacity: 1,
            fillOpacity: 1
        }).addTo(schoolLayerGroup);
        
        schoolMarkers[school.id] = marker;
        
        let decaInfo = `
            <p><strong>President:</strong> ${school.deca.president || 'N/A'}</p>
            <p><strong>Advisor:</strong> ${school.deca.advisor || 'N/A'} (<a href="mailto:${school.deca.email}">${school.deca.email}</a>)</p>
        `;
        let websiteLink = school.deca.website 
            ? `<a href="${school.deca.website}" target="_blank" class="popup-link">Visit DECA Website</a>` : '';

        marker.bindPopup(`
            <div class="popup-content">
                <h3>${school.name}</h3>
                <p><strong>District:</strong> ${school.district}</p>
                <p><strong>Address:</strong> ${school.address}</p>
                <hr style="border-color: var(--border-color); margin: 12px 0;">
                <h4 style="margin:0 0 4px 0; color: var(--text-main);">DECA Chapter</h4>
                ${decaInfo}
                ${websiteLink}
            </div>
        `);
        
        marker.on('popupopen', () => {
            document.querySelectorAll('#schools-tbody tr').forEach(row => row.classList.remove('highlight'));
            const row = document.getElementById(`row-${school.id}`);
            if (row) {
                row.classList.add('highlight');
                row.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });
    
    if (bounds) {
        map.flyToBounds(bounds, { duration: 1.5 });
    }
}

// Button Navigation
resetMapBtn.addEventListener('click', showZones);
backRegionBtn.addEventListener('click', () => {
    if (currentZone) showCountiesInZone(currentZone);
});

// Fetch PA Counties GeoJSON
fetch('pa_counties.geojson')
    .then(response => response.json())
    .then(data => {
        allCountiesGeoJson = data;
        showZones();
    })
    .catch(err => console.error("Failed to load PA counties:", err));

renderTable(schools);
