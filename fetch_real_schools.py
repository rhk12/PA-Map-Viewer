import csv
import json
import urllib.parse
import urllib.request
from pathlib import Path
from collections import Counter

SERVICE_URL = (
    "https://services1.arcgis.com/Ua5sjt3LWTPigjyD/ArcGIS/rest/services/"
    "School_Characteristics_Current/FeatureServer/1/query"
)

COUNTY_TO_ZONE = {
    "Philadelphia": "Southeast", "Delaware": "Southeast", "Chester": "Southeast",
    "Montgomery": "Southeast", "Bucks": "Southeast", "Berks": "Southeast",
    "Lancaster": "Southeast",
    "Northampton": "Northeast", "Lehigh": "Northeast", "Monroe": "Northeast",
    "Carbon": "Northeast", "Luzerne": "Northeast", "Lackawanna": "Northeast",
    "Wayne": "Northeast", "Pike": "Northeast", "Susquehanna": "Northeast",
    "Wyoming": "Northeast", "Bradford": "Northeast", "Sullivan": "Northeast",
    "Tioga": "Northeast",
    "York": "Central", "Adams": "Central", "Cumberland": "Central",
    "Dauphin": "Central", "Lebanon": "Central", "Perry": "Central",
    "Juniata": "Central", "Mifflin": "Central", "Snyder": "Central",
    "Union": "Central", "Northumberland": "Central", "Montour": "Central",
    "Columbia": "Central", "Centre": "Central", "Clinton": "Central",
    "Lycoming": "Central", "Potter": "Central", "Cameron": "Central",
    "Clearfield": "Central",
    "Allegheny": "Southwest", "Washington": "Southwest", "Greene": "Southwest",
    "Fayette": "Southwest", "Westmoreland": "Southwest", "Somerset": "Southwest",
    "Bedford": "Southwest", "Fulton": "Southwest", "Franklin": "Southwest",
    "Huntingdon": "Southwest", "Blair": "Southwest", "Cambria": "Southwest",
    "Indiana": "Southwest", "Armstrong": "Southwest", "Butler": "Southwest",
    "Beaver": "Southwest", "Lawrence": "Southwest",
    "Mercer": "Northwest", "Crawford": "Northwest", "Erie": "Northwest",
    "Warren": "Northwest", "Forest": "Northwest", "Venango": "Northwest",
    "Clarion": "Northwest", "Jefferson": "Northwest", "Elk": "Northwest",
    "McKean": "Northwest",
}

FIELDS = [
    "id", "zone", "county", "name", "district", "address",
    "city", "state", "zip", "lat", "lng", "nces_id",
    "grades", "school_type", "virtual"
]

def q(offset):
    params = {
        "where": "LSTATE = 'PA'",
        "outFields": ",".join([
            "NCESSCH", "LEA_NAME", "SCH_NAME", "LSTREET1", "LSTREET2",
            "LCITY", "LSTATE", "LZIP", "NMCNTY", "LATCOD", "LONCOD",
            "G09", "G10", "G11", "G12", "SCHOOL_TYPE_TEXT",
            "SY_STATUS_TEXT", "STATUS", "VIRTUAL"
        ]),
        "returnGeometry": "false",
        "f": "json",
        "resultOffset": offset,
        "resultRecordCount": 2000,
        "orderByFields": "NMCNTY ASC, SCH_NAME ASC",
    }
    url = SERVICE_URL + "?" + urllib.parse.urlencode(params)
    with urllib.request.urlopen(url, timeout=60) as r:
        return json.loads(r.read().decode("utf-8"))

def to_int(v):
    try:
        return max(int(v), 0)
    except Exception:
        return 0

def county(v):
    if not v:
        return ""
    c = str(v).replace(" County", "").strip()
    return c.title()

def is_high_school(r):
    return sum(to_int(r.get(g)) for g in ["G09", "G10", "G11", "G12"]) > 0

def is_virtual_only(r):
    return "exclusively" in str(r.get("VIRTUAL") or "").lower()

def is_open(r):
    return str(r.get("STATUS") or "") == "1" or "open" in str(r.get("SY_STATUS_TEXT") or "").lower()

def address(r):
    street = " ".join(str(x).strip() for x in [r.get("LSTREET1"), r.get("LSTREET2")] if x)
    city = str(r.get("LCITY") or "").strip()
    state = str(r.get("LSTATE") or "").strip()
    zipc = str(r.get("LZIP") or "").strip()
    return ", ".join(x for x in [street, city, f"{state} {zipc}".strip()] if x)

rows = []
offset = 0
while True:
    data = q(offset)
    features = data.get("features", [])
    if not features:
        break
    rows.extend(f["attributes"] for f in features)
    if len(features) < 2000:
        break
    offset += len(features)

schools = []
for r in rows:
    if not is_open(r) or not is_high_school(r) or is_virtual_only(r):
        continue

    c = county(r.get("NMCNTY"))
    z = COUNTY_TO_ZONE.get(c)

    schools.append({
        "id": "",
        "zone": z or "",
        "county": c,
        "name": str(r.get("SCH_NAME") or "").strip(),
        "district": str(r.get("LEA_NAME") or "").strip(),
        "address": address(r),
        "city": str(r.get("LCITY") or "").strip(),
        "state": str(r.get("LSTATE") or "").strip(),
        "zip": str(r.get("LZIP") or "").strip(),
        "lat": r.get("LATCOD"),
        "lng": r.get("LONCOD"),
        "nces_id": str(r.get("NCESSCH") or ""),
        "grades": f"9:{to_int(r.get('G09'))};10:{to_int(r.get('G10'))};11:{to_int(r.get('G11'))};12:{to_int(r.get('G12'))}",
        "school_type": str(r.get("SCHOOL_TYPE_TEXT") or "").strip(),
        "virtual": str(r.get("VIRTUAL") or "").strip(),
    })

schools.sort(key=lambda x: (x["zone"], x["county"], x["name"]))
for i, s in enumerate(schools, 1):
    s["id"] = f"hs{i}"

out = Path("pa_school_csv_chunks")
out.mkdir(exist_ok=True)

for zone in ["Southeast", "Northeast", "Central", "Southwest", "Northwest", ""]:
    chunk = [s for s in schools if s["zone"] == zone]
    if not chunk:
        continue
    filename = "Unassigned.csv" if zone == "" else f"{zone}.csv"
    with open(out / filename, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(chunk)

with open(out / "schools_all.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=FIELDS)
    w.writeheader()
    w.writerows(schools)

stats = {
    "total_schools": len(schools),
    "by_zone": dict(Counter(s["zone"] or "Unassigned" for s in schools)),
    "by_county": dict(Counter(s["county"] for s in schools)),
}
Path(out / "stats.json").write_text(json.dumps(stats, indent=2), encoding="utf-8")

print(json.dumps(stats, indent=2))

# --- Added by Agent to directly update data.js ---
js_content = f"const countyZones = {json.dumps(COUNTY_TO_ZONE, indent=4)};\n\n"
js_content += "const schools = [\n"
for s in schools:
    js_content += f"""    {{
        id: '{s["id"]}',
        zone: "{s['zone']}",
        county: "{s['county']}",
        name: {json.dumps(s['name'])},
        district: {json.dumps(s['district'])},
        address: {json.dumps(s['address'])},
        lat: {s['lat']},
        lng: {s['lng']},
        deca: {{
            president: null,
            advisor: null,
            email: null,
            website: null
        }}
    }},
"""
js_content += "];\n"

with open("data.js", "w", encoding="utf-8") as f:
    f.write(js_content)
print(f"\\nSuccessfully updated data.js with {len(schools)} real high schools!")
