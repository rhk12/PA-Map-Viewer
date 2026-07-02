import urllib.request
import urllib.parse
import json

overpass_url = "https://overpass-api.de/api/interpreter"
overpass_query = """
[out:json];
area["name"="Pennsylvania"]["admin_level"="4"]->.searchArea;
(
  node["amenity"="school"]["name"~"High School"](area.searchArea);
);
out center 60;
"""

data = urllib.parse.quote(overpass_query)
req = urllib.request.Request(overpass_url + "?data=" + data, headers={'User-Agent': 'Mozilla/5.0 PA-Map-Viewer/1.0'})

with urllib.request.urlopen(req) as response:
    result = json.loads(response.read().decode('utf-8'))

schools_list = []
for i, node in enumerate(result.get('elements', [])):
    name = node.get('tags', {}).get('name', 'Unknown High School')
    lat = node.get('lat')
    lon = node.get('lon')
    
    schools_list.append(f"""    {{
        id: 'hs{i}',
        regionId: null,
        name: {repr(name)},
        district: "Local District",
        address: "Pennsylvania, USA",
        lat: {lat},
        lng: {lon},
        deca: {{
            president: null,
            advisor: null,
            email: null,
            website: null
        }}
    }}""")

js_content = f"""// Auto-generated from Overpass API
const regions = []; // No longer used for overlays, kept for compatibility

const schools = [
{",\\n".join(schools_list)}
];
"""

with open("data.js", "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Successfully wrote {len(schools_list)} schools to data.js")
