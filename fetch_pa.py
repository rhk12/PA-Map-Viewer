import urllib.request
import json

url = "https://raw.githubusercontent.com/plotly/datasets/master/geojson-counties-fips.json"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as response:
    data = json.loads(response.read().decode())

# PA FIPS code is 42
pa_features = [f for f in data['features'] if f['id'].startswith('42')]

pa_geojson = {
    "type": "FeatureCollection",
    "features": pa_features
}

with open("pa_counties.geojson", "w") as f:
    json.dump(pa_geojson, f)

print(f"Saved {len(pa_features)} counties to pa_counties.geojson")
