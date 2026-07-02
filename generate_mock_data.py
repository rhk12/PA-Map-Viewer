import random

# Mapping of all 67 PA counties to 5 Zones, with approximate center coordinates
counties = {
    "Philadelphia": {"zone": "Southeast", "lat": 40.0, "lng": -75.1},
    "Delaware": {"zone": "Southeast", "lat": 39.9, "lng": -75.4},
    "Chester": {"zone": "Southeast", "lat": 39.9, "lng": -75.8},
    "Montgomery": {"zone": "Southeast", "lat": 40.2, "lng": -75.3},
    "Bucks": {"zone": "Southeast", "lat": 40.3, "lng": -75.1},
    "Berks": {"zone": "Southeast", "lat": 40.4, "lng": -75.9},
    "Lancaster": {"zone": "Southeast", "lat": 40.0, "lng": -76.3},
    "Northampton": {"zone": "Northeast", "lat": 40.7, "lng": -75.3},
    "Lehigh": {"zone": "Northeast", "lat": 40.6, "lng": -75.6},
    "Monroe": {"zone": "Northeast", "lat": 41.0, "lng": -75.3},
    "Carbon": {"zone": "Northeast", "lat": 40.9, "lng": -75.7},
    "Luzerne": {"zone": "Northeast", "lat": 41.2, "lng": -75.9},
    "Lackawanna": {"zone": "Northeast", "lat": 41.4, "lng": -75.6},
    "Wayne": {"zone": "Northeast", "lat": 41.6, "lng": -75.3},
    "Pike": {"zone": "Northeast", "lat": 41.3, "lng": -75.0},
    "Susquehanna": {"zone": "Northeast", "lat": 41.8, "lng": -75.8},
    "Wyoming": {"zone": "Northeast", "lat": 41.5, "lng": -76.0},
    "Bradford": {"zone": "Northeast", "lat": 41.8, "lng": -76.5},
    "Sullivan": {"zone": "Northeast", "lat": 41.4, "lng": -76.5},
    "Tioga": {"zone": "Northeast", "lat": 41.7, "lng": -77.2},
    "York": {"zone": "Central", "lat": 39.9, "lng": -76.7},
    "Adams": {"zone": "Central", "lat": 39.8, "lng": -77.2},
    "Cumberland": {"zone": "Central", "lat": 40.1, "lng": -77.2},
    "Dauphin": {"zone": "Central", "lat": 40.4, "lng": -76.8},
    "Lebanon": {"zone": "Central", "lat": 40.3, "lng": -76.4},
    "Perry": {"zone": "Central", "lat": 40.4, "lng": -77.2},
    "Juniata": {"zone": "Central", "lat": 40.5, "lng": -77.4},
    "Mifflin": {"zone": "Central", "lat": 40.6, "lng": -77.6},
    "Snyder": {"zone": "Central", "lat": 40.7, "lng": -77.0},
    "Union": {"zone": "Central", "lat": 40.9, "lng": -77.0},
    "Northumberland": {"zone": "Central", "lat": 40.8, "lng": -76.7},
    "Montour": {"zone": "Central", "lat": 41.0, "lng": -76.6},
    "Columbia": {"zone": "Central", "lat": 41.0, "lng": -76.4},
    "Centre": {"zone": "Central", "lat": 40.9, "lng": -77.8},
    "Clinton": {"zone": "Central", "lat": 41.2, "lng": -77.7},
    "Lycoming": {"zone": "Central", "lat": 41.3, "lng": -77.0},
    "Potter": {"zone": "Central", "lat": 41.7, "lng": -77.9},
    "Cameron": {"zone": "Central", "lat": 41.4, "lng": -78.2},
    "Clearfield": {"zone": "Central", "lat": 41.0, "lng": -78.4},
    "Allegheny": {"zone": "Southwest", "lat": 40.4, "lng": -79.9},
    "Washington": {"zone": "Southwest", "lat": 40.2, "lng": -80.2},
    "Greene": {"zone": "Southwest", "lat": 39.8, "lng": -80.2},
    "Fayette": {"zone": "Southwest", "lat": 39.9, "lng": -79.6},
    "Westmoreland": {"zone": "Southwest", "lat": 40.3, "lng": -79.5},
    "Somerset": {"zone": "Southwest", "lat": 40.0, "lng": -79.0},
    "Bedford": {"zone": "Southwest", "lat": 40.0, "lng": -78.4},
    "Fulton": {"zone": "Southwest", "lat": 39.9, "lng": -78.0},
    "Franklin": {"zone": "Southwest", "lat": 39.9, "lng": -77.7},
    "Huntingdon": {"zone": "Southwest", "lat": 40.4, "lng": -77.9},
    "Blair": {"zone": "Southwest", "lat": 40.4, "lng": -78.3},
    "Cambria": {"zone": "Southwest", "lat": 40.4, "lng": -78.7},
    "Indiana": {"zone": "Southwest", "lat": 40.6, "lng": -79.1},
    "Armstrong": {"zone": "Southwest", "lat": 40.8, "lng": -79.4},
    "Butler": {"zone": "Southwest", "lat": 40.9, "lng": -79.9},
    "Beaver": {"zone": "Southwest", "lat": 40.7, "lng": -80.3},
    "Lawrence": {"zone": "Southwest", "lat": 40.9, "lng": -80.3},
    "Mercer": {"zone": "Northwest", "lat": 41.3, "lng": -80.2},
    "Crawford": {"zone": "Northwest", "lat": 41.6, "lng": -80.1},
    "Erie": {"zone": "Northwest", "lat": 42.0, "lng": -80.0},
    "Warren": {"zone": "Northwest", "lat": 41.8, "lng": -79.2},
    "Forest": {"zone": "Northwest", "lat": 41.5, "lng": -79.2},
    "Venango": {"zone": "Northwest", "lat": 41.4, "lng": -79.7},
    "Clarion": {"zone": "Northwest", "lat": 41.2, "lng": -79.3},
    "Jefferson": {"zone": "Northwest", "lat": 41.1, "lng": -79.0},
    "Elk": {"zone": "Northwest", "lat": 41.4, "lng": -78.7},
    "McKean": {"zone": "Northwest", "lat": 41.8, "lng": -78.5}
}

js_content = f"const countyZones = {counties};\n\nconst schools = [\n"

# Generate 3-5 high schools per county
school_id = 0
for county_name, data in counties.items():
    num_schools = random.randint(2, 4)
    for i in range(num_schools):
        # jitter lat/lng slightly so they don't overlap perfectly
        lat = data["lat"] + random.uniform(-0.1, 0.1)
        lng = data["lng"] + random.uniform(-0.1, 0.1)
        
        js_content += f"""    {{
        id: 'hs{school_id}',
        zone: "{data['zone']}",
        county: "{county_name}",
        name: "{county_name} High School {i+1}",
        district: "{county_name} School District",
        address: "123 {county_name} Ave, PA",
        lat: {lat:.4f},
        lng: {lng:.4f},
        deca: {{
            president: "President {school_id}",
            advisor: "Advisor {school_id}",
            email: "advisor{school_id}@{county_name.lower().replace(' ', '')}sd.org",
            website: "https://example.com"
        }}
    }},
"""
        school_id += 1

js_content += "];\n"

with open("data.js", "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Generated {school_id} schools across {len(counties)} counties")
