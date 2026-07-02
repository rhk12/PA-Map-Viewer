import random

js_content = "const regions = [];\n\nconst schools = [\n"

school_names = [
    "Central High", "West Side High", "North Allegheny High", 
    "State College Area High", "Pennsbury High", "Upper Darby High",
    "Reading Senior High", "Hempfield Area High", "Cumberland Valley High",
    "Hazleton Area High", "William Allen High", "Easton Area High",
    "Liberty High", "Erie High", "Altoona Area High",
    "Chambersburg Area Senior High", "Abington Senior High",
    "Downingtown East High", "Butler Senior High", "Stroudsburg High",
    "Mt. Lebanon High", "Bethel Park High", "Gateway Senior High",
    "Plum Senior High", "Norwin High"
]

for i, name in enumerate(school_names):
    lat = random.uniform(39.8, 42.1)
    lng = random.uniform(-80.4, -75.0)
    
    js_content += f"""    {{
        id: 'hs{i}',
        regionId: null,
        name: "{name} School",
        district: "{name.split(' High')[0]} School District",
        address: "Pennsylvania, USA",
        lat: {lat:.4f},
        lng: {lng:.4f},
        deca: {{
            president: "President {i}",
            advisor: "Advisor {i}",
            email: "advisor{i}@{name.split(' ')[0].lower()}sd.org",
            website: "https://example.com"
        }}
    }},
"""

js_content += "];\n"

with open("data.js", "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Generated {len(school_names)} schools")
