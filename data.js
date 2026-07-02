const countyZones = {
    "Philadelphia": "Southeast",
    "Delaware": "Southeast",
    "Chester": "Southeast",
    "Montgomery": "Southeast",
    "Bucks": "Southeast",
    "Berks": "Southeast",
    "Lancaster": "Southeast",
    "Northampton": "Northeast",
    "Lehigh": "Northeast",
    "Monroe": "Northeast",
    "Carbon": "Northeast",
    "Luzerne": "Northeast",
    "Lackawanna": "Northeast",
    "Wayne": "Northeast",
    "Pike": "Northeast",
    "Susquehanna": "Northeast",
    "Wyoming": "Northeast",
    "Bradford": "Northeast",
    "Sullivan": "Northeast",
    "Tioga": "Northeast",
    "York": "Central",
    "Adams": "Central",
    "Cumberland": "Central",
    "Dauphin": "Central",
    "Lebanon": "Central",
    "Perry": "Central",
    "Juniata": "Central",
    "Mifflin": "Central",
    "Snyder": "Central",
    "Union": "Central",
    "Northumberland": "Central",
    "Montour": "Central",
    "Columbia": "Central",
    "Centre": "Central",
    "Clinton": "Central",
    "Lycoming": "Central",
    "Potter": "Central",
    "Cameron": "Central",
    "Clearfield": "Central",
    "Allegheny": "Southwest",
    "Washington": "Southwest",
    "Greene": "Southwest",
    "Fayette": "Southwest",
    "Westmoreland": "Southwest",
    "Somerset": "Southwest",
    "Bedford": "Southwest",
    "Fulton": "Southwest",
    "Franklin": "Southwest",
    "Huntingdon": "Southwest",
    "Blair": "Southwest",
    "Cambria": "Southwest",
    "Indiana": "Southwest",
    "Armstrong": "Southwest",
    "Butler": "Southwest",
    "Beaver": "Southwest",
    "Lawrence": "Southwest",
    "Mercer": "Northwest",
    "Crawford": "Northwest",
    "Erie": "Northwest",
    "Warren": "Northwest",
    "Forest": "Northwest",
    "Venango": "Northwest",
    "Clarion": "Northwest",
    "Jefferson": "Northwest",
    "Elk": "Northwest",
    "McKean": "Northwest"
};

const schools = [
    {
        id: 'hs1',
        zone: "",
        county: "Mckean",
        name: "Bradford Area HS",
        district: "Bradford Area SD",
        address: "81 Interstate Pkwy, Bradford, PA 16701",
        lat: 41.96,
        lng: -78.6604,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs2',
        zone: "",
        county: "Mckean",
        name: "Kane Area HS",
        district: "Kane Area SD",
        address: "6965 Route 321, Kane, PA 16735",
        lat: 41.654713,
        lng: -78.800083,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs3',
        zone: "",
        county: "Mckean",
        name: "Otto-Eldred JSHS",
        district: "Otto-Eldred SD",
        address: "143 R L Sweitzer Dr, Duke Center, PA 16729",
        lat: 41.9377,
        lng: -78.4746,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs4',
        zone: "",
        county: "Mckean",
        name: "Port Allegany JSHS",
        district: "Port Allegany SD",
        address: "20 Oak St, Port Allegany, PA 16743",
        lat: 41.8161,
        lng: -78.270919,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs5',
        zone: "",
        county: "Mckean",
        name: "Seneca Highlands Career and Technical Center",
        district: "Seneca Highlands Career and Technical Center",
        address: "219 Edison Bates Drive, Port Allegany, PA 16743",
        lat: 41.8207,
        lng: -78.2652,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs6',
        zone: "",
        county: "Mckean",
        name: "Smethport Area JSHS",
        district: "Smethport Area SD",
        address: "412 S Mechanic St, Smethport, PA 16749",
        lat: 41.8036,
        lng: -78.4425,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs7',
        zone: "",
        county: "Schuylkill",
        name: "Blue Mountain HS",
        district: "Blue Mountain SD",
        address: "1076 W Market St, Schuylkill Haven, PA 17972",
        lat: 40.651,
        lng: -76.1373,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs8',
        zone: "",
        county: "Schuylkill",
        name: "Gillingham Charter School",
        district: "Gillingham Charter School",
        address: "915 Howard Avenue, Pottsville, PA 17901",
        lat: 40.680269,
        lng: -76.2009,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs9',
        zone: "",
        county: "Schuylkill",
        name: "Mahanoy Area JSHS",
        district: "Mahanoy Area SD",
        address: "1 Golden Bear Dr, Mahanoy City, PA 17948",
        lat: 40.809792,
        lng: -76.150728,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs10',
        zone: "",
        county: "Schuylkill",
        name: "Minersville Area JSHS",
        district: "Minersville Area SD",
        address: "40 High School Lane, Pottsville, PA 17901",
        lat: 40.6946,
        lng: -76.2685,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs11',
        zone: "",
        county: "Schuylkill",
        name: "North Schuylkill JSHS",
        district: "North Schuylkill SD",
        address: "15 Academy Lane Route 61, Ashland, PA 17921",
        lat: 40.7747,
        lng: -76.2945,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs12',
        zone: "",
        county: "Schuylkill",
        name: "Pine Grove Area HS",
        district: "Pine Grove Area SD",
        address: "101 School Street, Pine Grove, PA 17963",
        lat: 40.5591,
        lng: -76.3798,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs13',
        zone: "",
        county: "Schuylkill",
        name: "Pottsville Area HS",
        district: "Pottsville Area SD",
        address: "16th Street & Elk Avenue, Pottsville, PA 17901",
        lat: 40.681,
        lng: -76.2143,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs14',
        zone: "",
        county: "Schuylkill",
        name: "Schuylkill Haven SHS",
        district: "Schuylkill Haven Area SD",
        address: "501 East Main Street, Schuylkill Haven, PA 17972",
        lat: 40.6341,
        lng: -76.1679,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs15',
        zone: "",
        county: "Schuylkill",
        name: "Schuylkill Technology Centers-North Campus",
        district: "Schuylkill Technology Centers",
        address: "101 Technology Drive, Frackville, PA 17931",
        lat: 40.775664,
        lng: -76.229865,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs16',
        zone: "",
        county: "Schuylkill",
        name: "Shenandoah Valley JSHS",
        district: "Shenandoah Valley SD",
        address: "805 West Centre Street, Shenandoah, PA 17976",
        lat: 40.819486,
        lng: -76.211214,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs17',
        zone: "",
        county: "Schuylkill",
        name: "Tamaqua Area SHS",
        district: "Tamaqua Area SD",
        address: "500 Penn St, Tamaqua, PA 18252",
        lat: 40.7919,
        lng: -75.9783,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs18',
        zone: "",
        county: "Schuylkill",
        name: "Tri-Valley JSHS",
        district: "Tri-Valley SD",
        address: "155 E Main St, Hegins, PA 17938",
        lat: 40.6471,
        lng: -76.5175,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs19',
        zone: "Central",
        county: "Adams",
        name: "Adams County Technical Institute",
        district: "Adams County Technical Institute",
        address: "1126 Old Harrisburg RD, Gettysburg, PA 17325",
        lat: 39.851495,
        lng: -77.220771,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs20',
        zone: "Central",
        county: "Adams",
        name: "Bermudian Springs HS",
        district: "Bermudian Springs SD",
        address: "7335 Carlisle Pike, York Springs, PA 17372",
        lat: 39.9807,
        lng: -77.0829,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs21',
        zone: "Central",
        county: "Adams",
        name: "Biglerville HS",
        district: "Upper Adams SD",
        address: "135 North Main Street, Biglerville, PA 17307",
        lat: 39.934068,
        lng: -77.246492,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs22',
        zone: "Central",
        county: "Adams",
        name: "Fairfield Area HS",
        district: "Fairfield Area SD",
        address: "4840 Fairfield Rd, Fairfield, PA 17320",
        lat: 39.781703,
        lng: -77.375238,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs23',
        zone: "Central",
        county: "Adams",
        name: "Gettysburg Area HS",
        district: "Gettysburg Area SD",
        address: "1130 Old Harrisburg Rd, Gettysburg, PA 17325",
        lat: 39.8531,
        lng: -77.2198,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs24',
        zone: "Central",
        county: "Adams",
        name: "Littlestown SHS",
        district: "Littlestown Area SD",
        address: "200 E Myrtle St, Littlestown, PA 17340",
        lat: 39.750746,
        lng: -77.084788,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs25',
        zone: "Central",
        county: "Adams",
        name: "Maple Avenue MS",
        district: "Littlestown Area SD",
        address: "75 Maple Avenue, Littlestown, PA 17340",
        lat: 39.7479,
        lng: -77.0872,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs26',
        zone: "Central",
        county: "Adams",
        name: "New Oxford MS",
        district: "Conewago Valley SD",
        address: "130 Berlin Road, New Oxford, PA 17350",
        lat: 39.870246,
        lng: -77.053966,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs27',
        zone: "Central",
        county: "Adams",
        name: "New Oxford SHS",
        district: "Conewago Valley SD",
        address: "130 Berlin Road, New Oxford, PA 17350",
        lat: 39.870246,
        lng: -77.053966,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs28',
        zone: "Central",
        county: "Cameron",
        name: "Cameron County JSHS",
        district: "Cameron County SD",
        address: "601 Woodland Ave, Emporium, PA 15834",
        lat: 41.5135,
        lng: -78.247,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs29',
        zone: "Central",
        county: "Centre",
        name: "Bald Eagle Area MS/SHS",
        district: "Bald Eagle Area SD",
        address: "710 S Eagle Valley Rd, Wingate, PA 16823",
        lat: 40.9371,
        lng: -77.8114,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs30',
        zone: "Central",
        county: "Centre",
        name: "Bellefonte Area HS",
        district: "Bellefonte Area SD",
        address: "830 E Bishop St, Bellefonte, PA 16823",
        lat: 40.9131,
        lng: -77.7613,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs31',
        zone: "Central",
        county: "Centre",
        name: "Central PA Institute of Science and Technology",
        district: "Central PA Institute of Science and Technology",
        address: "540 North Harrison Road, Pleasant Gap, PA 16823",
        lat: 40.8823,
        lng: -77.7404,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs32',
        zone: "Central",
        county: "Centre",
        name: "Penns Valley Area JSHS",
        district: "Penns Valley Area SD",
        address: "4545 Penns Valley Road, Spring Mills, PA 16875",
        lat: 40.8777,
        lng: -77.5302,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs33',
        zone: "Central",
        county: "Centre",
        name: "Philipsburg-Osceola Area HS",
        district: "Philipsburg-Osceola Area SD",
        address: "502 Philips St, Philipsburg, PA 16866",
        lat: 40.8917,
        lng: -78.2101,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs34',
        zone: "Central",
        county: "Centre",
        name: "State College Area HS",
        district: "State College Area SD",
        address: "650 Westerly Pkwy, State College, PA 16801",
        lat: 40.781463,
        lng: -77.856372,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs35',
        zone: "Central",
        county: "Clearfield",
        name: "Clearfield Area JSHS",
        district: "Clearfield Area SD",
        address: "2831 Washington Ave, Clearfield, PA 16830",
        lat: 40.99282,
        lng: -78.482745,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs36',
        zone: "Central",
        county: "Clearfield",
        name: "Clearfield County Career & Technology Center",
        district: "Clearfield County Career and Technology Center",
        address: "1620 River Road, Clearfield, PA 16830",
        lat: 41.0306,
        lng: -78.4188,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs37',
        zone: "Central",
        county: "Clearfield",
        name: "Curwensville Area JSHS",
        district: "Curwensville Area SD",
        address: "650 Beech St, Curwensville, PA 16833",
        lat: 40.967693,
        lng: -78.518925,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs38',
        zone: "Central",
        county: "Clearfield",
        name: "DuBois Area MS",
        district: "DuBois Area SD",
        address: "404 Liberty Blvd, DuBois, PA 15801",
        lat: 41.1232,
        lng: -78.7548,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs39',
        zone: "Central",
        county: "Clearfield",
        name: "DuBois Area SHS",
        district: "DuBois Area SD",
        address: "425 Orient Ave, DuBois, PA 15801",
        lat: 41.128,
        lng: -78.7478,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs40',
        zone: "Central",
        county: "Clearfield",
        name: "Harmony Area JSHS",
        district: "Harmony Area SD",
        address: "5239 Ridge Rd, Westover, PA 16692",
        lat: 40.7783,
        lng: -78.7263,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs41',
        zone: "Central",
        county: "Clearfield",
        name: "Moshannon Valley JSHS",
        district: "Moshannon Valley SD",
        address: "4934 Green Acre Rd, Houtzdale, PA 16651",
        lat: 40.829613,
        lng: -78.401843,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs42',
        zone: "Central",
        county: "Clearfield",
        name: "West Branch Area HS",
        district: "West Branch Area SD",
        address: "444 Allport Cutoff, Morrisdale, PA 16858",
        lat: 40.979198,
        lng: -78.203084,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs43',
        zone: "Central",
        county: "Clinton",
        name: "Bucktail HS",
        district: "Keystone Central SD",
        address: "1300 Bucktail Ave, Renovo, PA 17764",
        lat: 41.3362,
        lng: -77.7083,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs44',
        zone: "Central",
        county: "Clinton",
        name: "Central Mountain HS",
        district: "Keystone Central SD",
        address: "64 Keystone Central Dr, Mill Hall, PA 17751",
        lat: 41.1147,
        lng: -77.5072,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs45',
        zone: "Central",
        county: "Clinton",
        name: "Sugar Valley Rural CS",
        district: "Sugar Valley Rural CS",
        address: "236 E Main Street, Loganton, PA 17747",
        lat: 41.0346,
        lng: -77.2977,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs46',
        zone: "Central",
        county: "Columbia",
        name: "Benton Area HS",
        district: "Benton Area SD",
        address: "400 Park St, Benton, PA 17814",
        lat: 41.19781,
        lng: -76.380561,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs47',
        zone: "Central",
        county: "Columbia",
        name: "Berwick Area HS",
        district: "Berwick Area SD",
        address: "1100 Fowler Ave, Berwick, PA 18603",
        lat: 41.0674,
        lng: -76.2291,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs48',
        zone: "Central",
        county: "Columbia",
        name: "Bloomsburg Area HS",
        district: "Bloomsburg Area SD",
        address: "1200 Railroad St, Bloomsburg, PA 17815",
        lat: 40.9902,
        lng: -76.4548,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs49',
        zone: "Central",
        county: "Columbia",
        name: "Central Columbia SHS",
        district: "Central Columbia SD",
        address: "4777 Old Berwick Rd, Bloomsburg, PA 17815",
        lat: 41.021005,
        lng: -76.365855,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs50',
        zone: "Central",
        county: "Columbia",
        name: "Columbia-Montour Area Vocational-Technical School",
        district: "Columbia-Montour Area Vocational-Technical School",
        address: "5050 Sweppenheiser Drive, Bloomsburg, PA 17815",
        lat: 41.028597,
        lng: -76.362182,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs51',
        zone: "Central",
        county: "Columbia",
        name: "Millville Area JSHS",
        district: "Millville Area SD",
        address: "345 School House Lane, Millville, PA 17846",
        lat: 41.1238,
        lng: -76.5269,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs52',
        zone: "Central",
        county: "Columbia",
        name: "Southern Columbia HS",
        district: "Southern Columbia Area SD",
        address: "812 Southern Drive, Catawissa, PA 17820",
        lat: 40.904416,
        lng: -76.49723,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs53',
        zone: "Central",
        county: "Cumberland",
        name: "Big Spring HS",
        district: "Big Spring SD",
        address: "100 Mount Rock Rd, Newville, PA 17241",
        lat: 40.17096,
        lng: -77.379384,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs54',
        zone: "Central",
        county: "Cumberland",
        name: "Big Spring MS",
        district: "Big Spring SD",
        address: "43 Mount Rock Rd, Newville, PA 17241",
        lat: 40.175328,
        lng: -77.382808,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs55',
        zone: "Central",
        county: "Cumberland",
        name: "Boiling Springs HS",
        district: "South Middleton SD",
        address: "21 Academy Street, Boiling Springs, PA 17007",
        lat: 40.153042,
        lng: -77.136845,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs56',
        zone: "Central",
        county: "Cumberland",
        name: "Camp Hill SHS",
        district: "Camp Hill SD",
        address: "100 S 24th St, Camp Hill, PA 17011",
        lat: 40.2384,
        lng: -76.9257,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs57',
        zone: "Central",
        county: "Cumberland",
        name: "Carlisle Area HS",
        district: "Carlisle Area SD",
        address: "623 W. Penn St., Carlisle, PA 17013",
        lat: 40.2083,
        lng: -77.2065,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs58',
        zone: "Central",
        county: "Cumberland",
        name: "Cedar Cliff HS",
        district: "West Shore SD",
        address: "1301 Carlisle Road, Camp Hill, PA 17011",
        lat: 40.2289,
        lng: -76.8966,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs59',
        zone: "Central",
        county: "Cumberland",
        name: "Cumberland Perry Area Career & Technical Center",
        district: "Cumberland Perry Area Career & Technical Center",
        address: "110 Old Willow Mill Road, Mechanicsburg, PA 17050",
        lat: 40.2559,
        lng: -77.036,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs60',
        zone: "Central",
        county: "Cumberland",
        name: "Cumberland Valley HS",
        district: "Cumberland Valley SD",
        address: "6746 Carlisle Pike, Mechanicsburg, PA 17050",
        lat: 40.240155,
        lng: -77.061535,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs61',
        zone: "Central",
        county: "Cumberland",
        name: "East Pennsboro Area SHS",
        district: "East Pennsboro Area SD",
        address: "425 W Shady Ln, Enola, PA 17025",
        lat: 40.2968,
        lng: -76.9407,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs62',
        zone: "Central",
        county: "Cumberland",
        name: "Mechanicsburg Area SHS",
        district: "Mechanicsburg Area SD",
        address: "500 S Broad St, Mechanicsburg, PA 17055",
        lat: 40.2047,
        lng: -77.0169,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs63',
        zone: "Central",
        county: "Dauphin",
        name: "Capital Area School for the Arts CS",
        district: "Capital Area School for the Arts CS",
        address: "150 Strawberry Square, Harrisburg, PA 17101",
        lat: 40.2617,
        lng: -76.8818,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs64',
        zone: "Central",
        county: "Dauphin",
        name: "Central Dauphin East SHS",
        district: "Central Dauphin SD",
        address: "626 Rutherford Rd, Harrisburg, PA 17109",
        lat: 40.2845,
        lng: -76.8002,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs65',
        zone: "Central",
        county: "Dauphin",
        name: "Central Dauphin SHS",
        district: "Central Dauphin SD",
        address: "437 Piketown Road, Harrisburg, PA 17112",
        lat: 40.3497,
        lng: -76.7588,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs66',
        zone: "Central",
        county: "Dauphin",
        name: "Commonwealth Charter Academy CS",
        district: "Commonwealth Charter Academy CS",
        address: "One Innovation Way, Harrisburg, PA 17110",
        lat: 40.292337,
        lng: -76.883256,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs67',
        zone: "Central",
        county: "Dauphin",
        name: "Cougar Academy",
        district: "Harrisburg City SD",
        address: "1701 North 6th Street, Harrisburg, PA 17102",
        lat: 40.276296,
        lng: -76.88772,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs68',
        zone: "Central",
        county: "Dauphin",
        name: "Dauphin County Technical School",
        district: "Dauphin County Technical School",
        address: "6001 Locust Ln, Harrisburg, PA 17109",
        lat: 40.2929,
        lng: -76.7797,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs69',
        zone: "Central",
        county: "Dauphin",
        name: "Halifax Area HS",
        district: "Halifax Area SD",
        address: "3940 Peters Mountain Rd, Halifax, PA 17032",
        lat: 40.462107,
        lng: -76.929034,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs70',
        zone: "Central",
        county: "Dauphin",
        name: "Harrisburg HS",
        district: "Harrisburg City SD",
        address: "2451 Market St, Harrisburg, PA 17103",
        lat: 40.2707,
        lng: -76.8469,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs71',
        zone: "Central",
        county: "Dauphin",
        name: "Harrisburg HS - SciTech Cmp",
        district: "Harrisburg City SD",
        address: "215 Market Street, Harrisburg, PA 17101",
        lat: 40.26017,
        lng: -76.880731,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs72',
        zone: "Central",
        county: "Dauphin",
        name: "Hershey HS",
        district: "Derry Township SD",
        address: "550 Homestead Rd, Hershey, PA 17033",
        lat: 40.276695,
        lng: -76.641204,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs73',
        zone: "Central",
        county: "Dauphin",
        name: "Lower Dauphin HS",
        district: "Lower Dauphin SD",
        address: "201 S Hanover St, Hummelstown, PA 17036",
        lat: 40.26,
        lng: -76.7058,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs74',
        zone: "Central",
        county: "Dauphin",
        name: "Middletown Area HS",
        district: "Middletown Area SD",
        address: "1155 N Union St, Middletown, PA 17057",
        lat: 40.212733,
        lng: -76.73883,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs75',
        zone: "Central",
        county: "Dauphin",
        name: "Millersburg Area High School",
        district: "Millersburg Area SD",
        address: "799 Center St, Millersburg, PA 17061",
        lat: 40.543071,
        lng: -76.951909,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs76',
        zone: "Central",
        county: "Dauphin",
        name: "Price",
        district: "Lower Dauphin SD",
        address: "101 East High Street, Hummelstown, PA 17036",
        lat: 40.2639,
        lng: -76.7053,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs77',
        zone: "Central",
        county: "Dauphin",
        name: "Reach Cyber CS",
        district: "Reach Cyber CS",
        address: "750 East Park Drive, Harrisburg, PA 17111",
        lat: 40.271,
        lng: -76.813771,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs78',
        zone: "Central",
        county: "Dauphin",
        name: "Steelton-Highspire HS",
        district: "Steelton-Highspire SD",
        address: "250 Reynders Ave., Steelton, PA 17113",
        lat: 40.238795,
        lng: -76.830212,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs79',
        zone: "Central",
        county: "Dauphin",
        name: "Susquehanna Twp HS",
        district: "Susquehanna Township SD",
        address: "3500 Elmerton Ave, Harrisburg, PA 17109",
        lat: 40.3003,
        lng: -76.842,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs80',
        zone: "Central",
        county: "Dauphin",
        name: "Upper Dauphin Area HS",
        district: "Upper Dauphin Area SD",
        address: "220 N Church St, Elizabethville, PA 17023",
        lat: 40.5511,
        lng: -76.816,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs81',
        zone: "Central",
        county: "Dauphin",
        name: "Williams Valley JSHS",
        district: "Williams Valley SD",
        address: "10330 State Route 209, Tower City, PA 17980",
        lat: 40.580308,
        lng: -76.584505,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs82',
        zone: "Central",
        county: "Juniata",
        name: "East Juniata JSHS",
        district: "Juniata County SD",
        address: "32944 Route 35, McAlisterville, PA 17049",
        lat: 40.658393,
        lng: -77.216905,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs83',
        zone: "Central",
        county: "Juniata",
        name: "Juniata SHS",
        district: "Juniata County SD",
        address: "3931 William Penn Highway, Mifflintown, PA 17059",
        lat: 40.565735,
        lng: -77.391223,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs84',
        zone: "Central",
        county: "Lebanon",
        name: "Annville-Cleona HS",
        district: "Annville-Cleona SD",
        address: "500 S White Oak St, Annville, PA 17003",
        lat: 40.3244,
        lng: -76.5092,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs85',
        zone: "Central",
        county: "Lebanon",
        name: "Cedar Crest HS",
        district: "Cornwall-Lebanon SD",
        address: "115 E Evergreen Rd, Lebanon, PA 17042",
        lat: 40.3112,
        lng: -76.3986,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs86',
        zone: "Central",
        county: "Lebanon",
        name: "Eastern Lebanon Co SHS",
        district: "Eastern Lebanon County SD",
        address: "180 Elco Dr, Myerstown, PA 17067",
        lat: 40.3448,
        lng: -76.2881,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs87',
        zone: "Central",
        county: "Lebanon",
        name: "Lebanon County Career and Technology Center",
        district: "Lebanon County Career and Technology Center",
        address: "833 Metro Drive, Lebanon, PA 17042",
        lat: 40.340883,
        lng: -76.391033,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs88',
        zone: "Central",
        county: "Lebanon",
        name: "Lebanon SHS",
        district: "Lebanon SD",
        address: "1000 S 8th St, Lebanon, PA 17042",
        lat: 40.3265,
        lng: -76.4204,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs89',
        zone: "Central",
        county: "Lebanon",
        name: "Northern Lebanon SHS",
        district: "Northern Lebanon SD",
        address: "345 School Dr, Fredericksburg, PA 17026",
        lat: 40.435127,
        lng: -76.448124,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs90',
        zone: "Central",
        county: "Lebanon",
        name: "Palmyra Area SHS",
        district: "Palmyra Area SD",
        address: "1125 Park Dr, Palmyra, PA 17078",
        lat: 40.298,
        lng: -76.5836,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs91',
        zone: "Central",
        county: "Lycoming",
        name: "Hughesville JSHS",
        district: "East Lycoming SD",
        address: "349 Cemetery St, Hughesville, PA 17737",
        lat: 41.24,
        lng: -76.7329,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs92',
        zone: "Central",
        county: "Lycoming",
        name: "Jersey Shore Area SHS",
        district: "Jersey Shore Area SD",
        address: "701 Cemetery St, Jersey Shore, PA 17740",
        lat: 41.1983,
        lng: -77.2628,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs93',
        zone: "Central",
        county: "Lycoming",
        name: "Loyalsock Twp SHS",
        district: "Loyalsock Township SD",
        address: "1801 Loyalsock Dr, Williamsport, PA 17701",
        lat: 41.261014,
        lng: -76.967363,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs94',
        zone: "Central",
        county: "Lycoming",
        name: "Lycoming Career and Technology Center",
        district: "Lycoming Career and Technology Center",
        address: "293 Cemetery Street, Hughesville, PA 17737",
        lat: 41.239106,
        lng: -76.733154,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs95',
        zone: "Central",
        county: "Lycoming",
        name: "Montgomery JSHS",
        district: "Montgomery Area SD",
        address: "120 Penn Street, Montgomery, PA 17752",
        lat: 41.175106,
        lng: -76.873552,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs96',
        zone: "Central",
        county: "Lycoming",
        name: "Montoursville Area SHS",
        district: "Montoursville Area SD",
        address: "700 Mulberry St, Montoursville, PA 17754",
        lat: 41.249855,
        lng: -76.918822,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs97',
        zone: "Central",
        county: "Lycoming",
        name: "Muncy JSHS",
        district: "Muncy SD",
        address: "200 W Penn St, Muncy, PA 17756",
        lat: 41.2013,
        lng: -76.7904,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs98',
        zone: "Central",
        county: "Lycoming",
        name: "South Williamsport Area JSHS",
        district: "South Williamsport Area SD",
        address: "700 Percy St, South Williamsport, PA 17702",
        lat: 41.2261,
        lng: -76.9965,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs99',
        zone: "Central",
        county: "Lycoming",
        name: "Williamsport Area SHS",
        district: "Williamsport Area SD",
        address: "2990 W 4th St, Williamsport, PA 17701",
        lat: 41.2413,
        lng: -77.0752,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs100',
        zone: "Central",
        county: "Mifflin",
        name: "Mifflin Co HS",
        district: "Mifflin County SD",
        address: "501 Sixth Street, Lewistown, PA 17044",
        lat: 40.6254,
        lng: -77.5698,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs101',
        zone: "Central",
        county: "Mifflin",
        name: "Mifflin Co JHS",
        district: "Mifflin County SD",
        address: "700 Cedar Street, Lewistown, PA 17044",
        lat: 40.6228,
        lng: -77.5672,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs102',
        zone: "Central",
        county: "Mifflin",
        name: "Mifflin County Academy of Science and Technology",
        district: "Mifflin County Academy of Science and Technology",
        address: "700 Pitt Street, Lewistown, PA 17044",
        lat: 40.60531,
        lng: -77.554001,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs103',
        zone: "Central",
        county: "Montour",
        name: "Danville Area SHS",
        district: "Danville Area SD",
        address: "733 Ironmen Lane, Danville, PA 17821",
        lat: 40.957847,
        lng: -76.600491,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs104',
        zone: "Central",
        county: "Montour",
        name: "Danville Ctr Adolescent Female",
        district: "Danville Ctr Adolescent Female",
        address: "13 Kirkbride Drive, Danville, PA 17821",
        lat: 40.947904,
        lng: -76.598361,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs105',
        zone: "Central",
        county: "Montour",
        name: "North Central Secure Trmnt Unt",
        district: "North Central Secure Trmnt Unt",
        address: "210 Clinic Rd, Danville, PA 17821",
        lat: 40.947904,
        lng: -76.598361,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs106',
        zone: "Central",
        county: "Northumberland",
        name: "Line Mountain HS",
        district: "Line Mountain SD",
        address: "187 Line Mountain Road, Herndon, PA 17830",
        lat: 40.667695,
        lng: -76.827324,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs107',
        zone: "Central",
        county: "Northumberland",
        name: "Milton HS",
        district: "Milton Area SD",
        address: "700 Mahoning St, Milton, PA 17847",
        lat: 41.009651,
        lng: -76.841228,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs108',
        zone: "Central",
        county: "Northumberland",
        name: "Mount Carmel Area HS",
        district: "Mount Carmel Area SD",
        address: "600 W 5th St, Mount Carmel, PA 17851",
        lat: 40.791404,
        lng: -76.421997,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs109',
        zone: "Central",
        county: "Northumberland",
        name: "Northumberland County Career and Technology Center",
        district: "Northumberland County Career and Technology Center",
        address: "1700-2000 West Montgomery Street, Coal Township, PA 17866",
        lat: 40.780816,
        lng: -76.57953,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs110',
        zone: "Central",
        county: "Northumberland",
        name: "Shamokin Area HS",
        district: "Shamokin Area SD",
        address: "2000 W State St, Shamokin, PA 17866",
        lat: 40.78167,
        lng: -76.584148,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs111',
        zone: "Central",
        county: "Northumberland",
        name: "Shikellamy HS",
        district: "Shikellamy SD",
        address: "600 Walnut Street, Sunbury, PA 17801",
        lat: 40.8564,
        lng: -76.7895,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs112',
        zone: "Central",
        county: "Northumberland",
        name: "Warrior Run JSHS",
        district: "Warrior Run SD",
        address: "4800 Susquehanna Trail, Turbotville, PA 17772",
        lat: 41.1038,
        lng: -76.8034,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs113',
        zone: "Central",
        county: "Perry",
        name: "Greenwood HS",
        district: "Greenwood SD",
        address: "405 E Sunbury St, Millerstown, PA 17062",
        lat: 40.5518,
        lng: -77.1516,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs114',
        zone: "Central",
        county: "Perry",
        name: "Loysville Youth Dev Ctr",
        district: "Loysville Youth Dev Ctr",
        address: "Loysville Complex, Loysville, PA 17047",
        lat: 40.36961,
        lng: -77.348175,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs115',
        zone: "Central",
        county: "Perry",
        name: "Newport HS",
        district: "Newport SD",
        address: "500 Caroline Street, Newport, PA 17074",
        lat: 40.480292,
        lng: -77.137713,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs116',
        zone: "Central",
        county: "Perry",
        name: "Susquenita HS",
        district: "Susquenita SD",
        address: "Susquenita High School, Duncannon, PA 17020",
        lat: 40.353611,
        lng: -77.003526,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs117',
        zone: "Central",
        county: "Perry",
        name: "West Perry SHS",
        district: "West Perry SD",
        address: "2608 Shermans Valley Road, Elliottsburg, PA 17024",
        lat: 40.3836,
        lng: -77.2999,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs118',
        zone: "Central",
        county: "Potter",
        name: "Austin Area JSHS",
        district: "Austin Area SD",
        address: "138 Costello Avenue, Austin, PA 16720",
        lat: 41.62586,
        lng: -78.089661,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs119',
        zone: "Central",
        county: "Potter",
        name: "Coudersport Area JSHS",
        district: "Coudersport Area SD",
        address: "698 Dwight Street, Coudersport, PA 16915",
        lat: 41.7738,
        lng: -78.0107,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs120',
        zone: "Central",
        county: "Potter",
        name: "Galeton JSHS",
        district: "Galeton Area SD",
        address: "27 Bridge St, Galeton, PA 16922",
        lat: 41.735974,
        lng: -77.639589,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs121',
        zone: "Central",
        county: "Potter",
        name: "Northern Potter JSHS",
        district: "Northern Potter SD",
        address: "763 Northern Potter Road, Ulysses, PA 16948",
        lat: 41.924489,
        lng: -77.734716,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs122',
        zone: "Central",
        county: "Potter",
        name: "Oswayo Valley JSHS",
        district: "Oswayo Valley SD",
        address: "318 S Oswayo St, Shinglehouse, PA 16748",
        lat: 41.959501,
        lng: -78.184355,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs123',
        zone: "Central",
        county: "Snyder",
        name: "Midd-West HS",
        district: "Midd-West SD",
        address: "540 E Main St, Middleburg, PA 17842",
        lat: 40.7883,
        lng: -77.0359,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs124',
        zone: "Central",
        county: "Snyder",
        name: "Selinsgrove Area HS",
        district: "Selinsgrove Area SD",
        address: "500 North Broad St, Selinsgrove, PA 17870",
        lat: 40.8056,
        lng: -76.8687,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs125',
        zone: "Central",
        county: "Union",
        name: "Lewisburg HS",
        district: "Lewisburg Area SD",
        address: "545 Newman Rd, Lewisburg, PA 17837",
        lat: 40.983165,
        lng: -76.898442,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs126',
        zone: "Central",
        county: "Union",
        name: "Mifflinburg Area SHS",
        district: "Mifflinburg Area SD",
        address: "75 Market St, Mifflinburg, PA 17844",
        lat: 40.91828,
        lng: -77.039701,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs127',
        zone: "Central",
        county: "Union",
        name: "SUN Area Technical Institute",
        district: "SUN Area Technical Institute",
        address: "815 Market St, New Berlin, PA 17855",
        lat: 40.880721,
        lng: -76.98065,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs128',
        zone: "Central",
        county: "York",
        name: "Central York HS",
        district: "Central York SD",
        address: "601 Mundis Mill Rd, York, PA 17406",
        lat: 40.0147,
        lng: -76.7006,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs129',
        zone: "Central",
        county: "York",
        name: "Crispus Attucks CS",
        district: "Crispus Attucks CS",
        address: "605 S Duke Street, York, PA 17401",
        lat: 39.9549,
        lng: -76.7209,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs130',
        zone: "Central",
        county: "York",
        name: "Dallastown Area MS",
        district: "Dallastown Area SD",
        address: "700 New School Ln, Dallastown, PA 17313",
        lat: 39.893743,
        lng: -76.651936,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs131',
        zone: "Central",
        county: "York",
        name: "Dallastown Area SHS",
        district: "Dallastown Area SD",
        address: "700 New School Ln, Dallastown, PA 17313",
        lat: 39.893743,
        lng: -76.651936,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs132',
        zone: "Central",
        county: "York",
        name: "Dover Area HS",
        district: "Dover Area SD",
        address: "4500 Intermediate Ave, Dover, PA 17315",
        lat: 39.998332,
        lng: -76.858361,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs133',
        zone: "Central",
        county: "York",
        name: "Eastern York HS",
        district: "Eastern York SD",
        address: "720 Cool Creek Rd, Wrightsville, PA 17368",
        lat: 39.998677,
        lng: -76.53993,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs134',
        zone: "Central",
        county: "York",
        name: "Hanover SHS",
        district: "Hanover Public SD",
        address: "401 Moul Ave, Hanover, PA 17331",
        lat: 39.818489,
        lng: -76.969608,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs135',
        zone: "Central",
        county: "York",
        name: "Kennard-Dale HS",
        district: "South Eastern SD",
        address: "393 Main St, Fawn Grove, PA 17321",
        lat: 39.7353,
        lng: -76.4648,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs136',
        zone: "Central",
        county: "York",
        name: "Northeastern MS",
        district: "Northeastern York SD",
        address: "4855 Board Road, Mount Wolf, PA 17347",
        lat: 40.067983,
        lng: -76.713302,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs137',
        zone: "Central",
        county: "York",
        name: "Northeastern SHS",
        district: "Northeastern York SD",
        address: "300 High St, Manchester, PA 17345",
        lat: 40.0651,
        lng: -76.7155,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs138',
        zone: "Central",
        county: "York",
        name: "Northern HS",
        district: "Northern York County SD",
        address: "653 S Baltimore St, Dillsburg, PA 17019",
        lat: 40.096186,
        lng: -77.027955,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs139',
        zone: "Central",
        county: "York",
        name: "Red Land SHS",
        district: "West Shore SD",
        address: "560 Fishing Creek Rd, Lewisberry, PA 17339",
        lat: 40.1768,
        lng: -76.8478,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs140',
        zone: "Central",
        county: "York",
        name: "Red Lion Area SHS",
        district: "Red Lion Area SD",
        address: "200 Horace Mann Ave, Red Lion, PA 17356",
        lat: 39.8943,
        lng: -76.6044,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs141',
        zone: "Central",
        county: "York",
        name: "South Western SHS",
        district: "South Western SD",
        address: "200 Bowman Rd, Hanover, PA 17331",
        lat: 39.7878,
        lng: -76.9587,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs142',
        zone: "Central",
        county: "York",
        name: "Spring Grove Area HS",
        district: "Spring Grove Area SD",
        address: "1490 Roth Church Road, Spring Grove, PA 17362",
        lat: 39.884478,
        lng: -76.879899,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs143',
        zone: "Central",
        county: "York",
        name: "Spring Grove Area MS",
        district: "Spring Grove Area SD",
        address: "244 Old Hanover Rd, Spring Grove, PA 17362",
        lat: 39.8782,
        lng: -76.871039,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs144',
        zone: "Central",
        county: "York",
        name: "Susquehannock HS",
        district: "Southern York County SD",
        address: "3280 Fissels Church Rd, Glen Rock, PA 17327",
        lat: 39.7701,
        lng: -76.7348,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs145',
        zone: "Central",
        county: "York",
        name: "West York Area HS",
        district: "West York Area SD",
        address: "1800 Bannister St, York, PA 17404",
        lat: 39.9591,
        lng: -76.7675,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs146',
        zone: "Central",
        county: "York",
        name: "William Penn SHS",
        district: "York City SD",
        address: "101 W College Ave, York, PA 17403",
        lat: 39.958,
        lng: -76.729,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs147',
        zone: "Central",
        county: "York",
        name: "York Academy Regional CS",
        district: "York Academy Regional CS",
        address: "32 West North Street, York, PA 17401",
        lat: 39.965694,
        lng: -76.731128,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs148',
        zone: "Central",
        county: "York",
        name: "York County School of Technology",
        district: "York County School of Technology",
        address: "2179 South Queen Street, York, PA 17402",
        lat: 39.9301,
        lng: -76.6849,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs149',
        zone: "Central",
        county: "York",
        name: "York Suburban SHS",
        district: "York Suburban SD",
        address: "1800 Hollywood Dr, York, PA 17403",
        lat: 39.9483,
        lng: -76.6933,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs150',
        zone: "Northeast",
        county: "Bradford",
        name: "Athens Area HS",
        district: "Athens Area SD",
        address: "401 West Frederick Street, Athens, PA 18810",
        lat: 41.9697,
        lng: -76.5275,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs151',
        zone: "Northeast",
        county: "Bradford",
        name: "Canton JSHS",
        district: "Canton Area SD",
        address: "509 E Main St, Canton, PA 17724",
        lat: 41.6574,
        lng: -76.8435,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs152',
        zone: "Northeast",
        county: "Bradford",
        name: "Northeast Bradford JSHS",
        district: "Northeast Bradford SD",
        address: "526 Panther Lane, Rome, PA 18837",
        lat: 41.8638,
        lng: -76.2357,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs153',
        zone: "Northeast",
        county: "Bradford",
        name: "Northern Tier Career Center",
        district: "Northern Tier Career Center",
        address: "120 Career Center, Towanda, PA 18848",
        lat: 41.80149,
        lng: -76.486345,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs154',
        zone: "Northeast",
        county: "Bradford",
        name: "Sayre Area HS",
        district: "Sayre Area SD",
        address: "331 W Lockhart St, Sayre, PA 18840",
        lat: 41.9815,
        lng: -76.5233,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs155',
        zone: "Northeast",
        county: "Bradford",
        name: "Towanda Area JSHS",
        district: "Towanda Area SD",
        address: "1 High School Drive, Towanda, PA 18848",
        lat: 41.7713,
        lng: -76.4515,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs156',
        zone: "Northeast",
        county: "Bradford",
        name: "Troy Area JSHS",
        district: "Troy Area SD",
        address: "150 High St, Troy, PA 16947",
        lat: 41.7889,
        lng: -76.7854,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs157',
        zone: "Northeast",
        county: "Bradford",
        name: "Wyalusing Valley JSHS",
        district: "Wyalusing Area SD",
        address: "11364 Wyalusing New Albany Road, Wyalusing, PA 18853",
        lat: 41.658636,
        lng: -76.256015,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs158',
        zone: "Northeast",
        county: "Carbon",
        name: "Carbon Career & Technical Institute",
        district: "Carbon Career & Technical Institute",
        address: "150 West 13th Street, Jim Thorpe, PA 18229",
        lat: 40.885225,
        lng: -75.727773,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs159',
        zone: "Northeast",
        county: "Carbon",
        name: "Jim Thorpe Area HS",
        district: "Jim Thorpe Area SD",
        address: "1 Olympian Way, Jim Thorpe, PA 18229",
        lat: 40.8794,
        lng: -75.7242,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs160',
        zone: "Northeast",
        county: "Carbon",
        name: "Lehighton Area HS",
        district: "Lehighton Area SD",
        address: "1 Indian Lane, Lehighton, PA 18235",
        lat: 40.826639,
        lng: -75.72635,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs161',
        zone: "Northeast",
        county: "Carbon",
        name: "Palmerton Area HS",
        district: "Palmerton Area SD",
        address: "3525 Fireline Rd, Palmerton, PA 18071",
        lat: 40.812,
        lng: -75.6076,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs162',
        zone: "Northeast",
        county: "Carbon",
        name: "Panther Valley JSHS",
        district: "Panther Valley SD",
        address: "912 Coal Region Way, Lansford, PA 18232",
        lat: 40.842186,
        lng: -75.850406,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs163',
        zone: "Northeast",
        county: "Carbon",
        name: "Weatherly Area HS",
        district: "Weatherly Area SD",
        address: "601 6th St, Weatherly, PA 18255",
        lat: 40.939144,
        lng: -75.817493,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs164',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Abington Heights HS",
        district: "Abington Heights SD",
        address: "222 Noble Road, Clarks Summit, PA 18411",
        lat: 41.4934,
        lng: -75.7235,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs165',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Carbondale Area JSHS",
        district: "Carbondale Area SD",
        address: "101 Brooklyn Street, Carbondale, PA 18407",
        lat: 41.568082,
        lng: -75.512423,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs166',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Career Technology Center of Lackawanna County",
        district: "Career Technology Center of Lackawanna County",
        address: "3201 Rockwell Avenue, Scranton, PA 18508",
        lat: 41.4536,
        lng: -75.6523,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs167',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Dunmore JSHS",
        district: "Dunmore SD",
        address: "300 W Warren St, Dunmore, PA 18512",
        lat: 41.428464,
        lng: -75.633869,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs168',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Lakeland JSHS",
        district: "Lakeland School District",
        address: "1355 Lakeland Dr, Scott Township, PA 18433",
        lat: 41.559628,
        lng: -75.604702,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs169',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Mid Valley Secondary Center",
        district: "Mid Valley SD",
        address: "52 Underwood Rd, Throop, PA 18512",
        lat: 41.448696,
        lng: -75.601601,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs170',
        zone: "Northeast",
        county: "Lackawanna",
        name: "North Pocono HS",
        district: "North Pocono SD",
        address: "97 Bochicchio Blvd, Covington Twp, PA 18444",
        lat: 41.30944,
        lng: -75.50783,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs171',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Old Forge JSHS",
        district: "Old Forge SD",
        address: "300 Marion St, Old Forge, PA 18518",
        lat: 41.37148,
        lng: -75.742111,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs172',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Riverside JSHS",
        district: "Riverside SD",
        address: "310 Davis St, Taylor, PA 18517",
        lat: 41.3812,
        lng: -75.7194,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs173',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Scranton HS",
        district: "Scranton SD",
        address: "63 Munchak Way, Scranton, PA 18510",
        lat: 41.4181,
        lng: -75.6689,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs174',
        zone: "Northeast",
        county: "Lackawanna",
        name: "Valley View HS",
        district: "Valley View SD",
        address: "1 Columbus Dr, Archbald, PA 18403",
        lat: 41.499132,
        lng: -75.55746,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs175',
        zone: "Northeast",
        county: "Lackawanna",
        name: "West Scranton HS",
        district: "Scranton SD",
        address: "1201 Luzerne St, Scranton, PA 18504",
        lat: 41.4092,
        lng: -75.6882,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs176',
        zone: "Northeast",
        county: "Lehigh",
        name: "Building 21 Allentown",
        district: "Allentown City SD",
        address: "265 Lehigh St, Allentown, PA 18102",
        lat: 40.599265,
        lng: -75.467941,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs177',
        zone: "Northeast",
        county: "Lehigh",
        name: "Emmaus HS",
        district: "East Penn SD",
        address: "500 Macungie Ave, Emmaus, PA 18049",
        lat: 40.5344,
        lng: -75.5056,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs178',
        zone: "Northeast",
        county: "Lehigh",
        name: "Executive Education Academy CS",
        district: "Executive Education Academy CS",
        address: "555 Union Boulevard, Allentown, PA 18109",
        lat: 40.621734,
        lng: -75.452861,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs179',
        zone: "Northeast",
        county: "Lehigh",
        name: "Innovative Arts Academy CS",
        district: "Innovative Arts Academy CS",
        address: "330 Howertown Road, Catasauqua, PA 18032",
        lat: 40.653682,
        lng: -75.469738,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs180',
        zone: "Northeast",
        county: "Lehigh",
        name: "Lehigh Career and Technical Institute",
        district: "Lehigh Career and Technical Institute",
        address: "4500 Education Park Drive, Schnecksville, PA 18078",
        lat: 40.6639,
        lng: -75.6086,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs181',
        zone: "Northeast",
        county: "Lehigh",
        name: "Lehigh Valley Academy Regional CS",
        district: "Lehigh Valley Academy Regional CS",
        address: "2040 Avenue C, Bethlehem, PA 18017",
        lat: 40.657544,
        lng: -75.42016,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs182',
        zone: "Northeast",
        county: "Lehigh",
        name: "Lincoln Leadership Academy CS",
        district: "Lincoln Leadership Academy CS",
        address: "1414 E. Cedar St., Allentown, PA 18109",
        lat: 40.6227,
        lng: -75.4343,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs183',
        zone: "Northeast",
        county: "Lehigh",
        name: "Louis E Dieruff HS",
        district: "Allentown City SD",
        address: "815 N Irving St, Allentown, PA 18109",
        lat: 40.6215,
        lng: -75.4409,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs184',
        zone: "Northeast",
        county: "Lehigh",
        name: "Northern Lehigh SHS",
        district: "Northern Lehigh SD",
        address: "1 Bulldog Ln, Slatington, PA 18080",
        lat: 40.7614,
        lng: -75.6128,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs185',
        zone: "Northeast",
        county: "Lehigh",
        name: "Northwestern Lehigh HS",
        district: "Northwestern Lehigh SD",
        address: "6493 Route 309, New Tripoli, PA 18066",
        lat: 40.6811,
        lng: -75.7243,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs186',
        zone: "Northeast",
        county: "Lehigh",
        name: "Orefield MS",
        district: "Parkland SD",
        address: "2675 PA Route 309, Orefield, PA 18069",
        lat: 40.6298,
        lng: -75.5807,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs187',
        zone: "Northeast",
        county: "Lehigh",
        name: "Parkland HS",
        district: "Parkland SD",
        address: "2700 N Cedar Crest Blvd, Allentown, PA 18104",
        lat: 40.6382,
        lng: -75.5469,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs188',
        zone: "Northeast",
        county: "Lehigh",
        name: "Roberto Clemente CS",
        district: "Roberto Clemente CS",
        address: "136 S 4th Street, Allentown, PA 18102",
        lat: 40.601105,
        lng: -75.464916,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs189',
        zone: "Northeast",
        county: "Lehigh",
        name: "Salisbury SHS",
        district: "Salisbury Township SD",
        address: "500 E Montgomery St, Allentown, PA 18103",
        lat: 40.5842,
        lng: -75.4419,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs190',
        zone: "Northeast",
        county: "Lehigh",
        name: "Southern Lehigh SHS",
        district: "Southern Lehigh SD",
        address: "5800 Main St, Center Valley, PA 18034",
        lat: 40.5343,
        lng: -75.3995,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs191',
        zone: "Northeast",
        county: "Lehigh",
        name: "Whitehall HS",
        district: "Whitehall-Coplay SD",
        address: "3800 Mechanicsville Rd, Whitehall, PA 18052",
        lat: 40.6483,
        lng: -75.5042,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs192',
        zone: "Northeast",
        county: "Lehigh",
        name: "William Allen HS",
        district: "Allentown City SD",
        address: "106 N 17th St, Allentown, PA 18104",
        lat: 40.5986,
        lng: -75.4941,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs193',
        zone: "Northeast",
        county: "Luzerne",
        name: "Crestwood Secondary Campus",
        district: "Crestwood SD",
        address: "281 S Mountain Blvd, Mountain Top, PA 18707",
        lat: 41.139712,
        lng: -75.903415,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs194',
        zone: "Northeast",
        county: "Luzerne",
        name: "Dallas SHS",
        district: "Dallas SD",
        address: "2030 Conyngham Avenue, Dallas, PA 18612",
        lat: 41.33993,
        lng: -75.949682,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs195',
        zone: "Northeast",
        county: "Luzerne",
        name: "Greater Nanticoke Area SHS",
        district: "Greater Nanticoke Area SD",
        address: "425 Kosciuszko St, Nanticoke, PA 18634",
        lat: 41.204299,
        lng: -75.99046,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs196',
        zone: "Northeast",
        county: "Luzerne",
        name: "Hanover Area JSHS",
        district: "Hanover Area SD",
        address: "1600 Sans Souci Pkwy, Hanover Township, PA 18706",
        lat: 41.2141,
        lng: -75.9496,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs197',
        zone: "Northeast",
        county: "Luzerne",
        name: "Hazleton Area Career Center",
        district: "Hazleton Area Career Center",
        address: "1451 W 23rd St, Hazle Twp, PA 18202",
        lat: 40.971342,
        lng: -75.99221,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs198',
        zone: "Northeast",
        county: "Luzerne",
        name: "Hazleton Area HS",
        district: "Hazleton Area SD",
        address: "1601 W 23rd St, Hazle Township, PA 18202",
        lat: 40.972,
        lng: -75.9958,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs199',
        zone: "Northeast",
        county: "Luzerne",
        name: "Lake-Lehman JSHS",
        district: "Lake-Lehman SD",
        address: "1128 Old Route 115, Lehman, PA 18627",
        lat: 41.31045,
        lng: -76.023943,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs200',
        zone: "Northeast",
        county: "Luzerne",
        name: "Northeast Secure Treatment Unit",
        district: "Northeast Secure Treatment Unit",
        address: "701 Sathers Dr, Pittston Township, PA 18640",
        lat: 41.312227,
        lng: -75.726077,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs201',
        zone: "Northeast",
        county: "Luzerne",
        name: "Northwest Area HS",
        district: "Northwest Area SD",
        address: "243 Thorne Hill Rd, Shickshinny, PA 18655",
        lat: 41.183,
        lng: -76.1894,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs202',
        zone: "Northeast",
        county: "Luzerne",
        name: "Pittston Area MS",
        district: "Pittston Area SD",
        address: "120 New Street, Pittston, PA 18640",
        lat: 41.33301,
        lng: -75.778393,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs203',
        zone: "Northeast",
        county: "Luzerne",
        name: "Pittston Area SHS",
        district: "Pittston Area SD",
        address: "5 Stout Street Yatesville, Pittston, PA 18640",
        lat: 41.30303,
        lng: -75.794068,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs204',
        zone: "Northeast",
        county: "Luzerne",
        name: "West Side Career & Technology Center",
        district: "West Side Career & Technology Center",
        address: "75 Evans Street, Kingston, PA 18704",
        lat: 41.2782,
        lng: -75.9021,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs205',
        zone: "Northeast",
        county: "Luzerne",
        name: "Wilkes-Barre Area Career & Technical Center",
        district: "Wilkes-Barre Area Career & Technical Center",
        address: "Jumper Road Plains Township, Wilkes-Barre, PA 18705",
        lat: 41.262051,
        lng: -75.81037,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs206',
        zone: "Northeast",
        county: "Luzerne",
        name: "Wilkes-Barre Area HS",
        district: "Wilkes-Barre Area SD",
        address: "2021 Wolfpack Way, Plains, PA 18705",
        lat: 41.265988,
        lng: -75.858677,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs207',
        zone: "Northeast",
        county: "Luzerne",
        name: "Wilkes-Barre Area SD STEM Academy",
        district: "Wilkes-Barre Area SD",
        address: "2021 Wolfpack Way, Plains, PA 18705",
        lat: 41.265988,
        lng: -75.858677,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs208',
        zone: "Northeast",
        county: "Luzerne",
        name: "Wyoming Area Sec Ctr",
        district: "Wyoming Area SD",
        address: "252 Memorial St, Exeter, PA 18643",
        lat: 41.322297,
        lng: -75.810746,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs209',
        zone: "Northeast",
        county: "Luzerne",
        name: "Wyoming Valley West SHS",
        district: "Wyoming Valley West SD",
        address: "150 Wadham Street, Plymouth, PA 18651",
        lat: 41.242168,
        lng: -75.950099,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs210',
        zone: "Northeast",
        county: "Monroe",
        name: "East Stroudsburg SHS South",
        district: "East Stroudsburg Area SD",
        address: "279 N Courtland St, East Stroudsburg, PA 18301",
        lat: 41.005477,
        lng: -75.184974,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs211',
        zone: "Northeast",
        county: "Monroe",
        name: "Evergreen Community CS",
        district: "Evergreen Community CS",
        address: "905 East Grace Ave., Cresco, PA 18326",
        lat: 41.14892,
        lng: -75.286034,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs212',
        zone: "Northeast",
        county: "Monroe",
        name: "Monroe Career and Technical Institute",
        district: "Monroe Career and Technical Institute",
        address: "194 Laurel Lake Road, Bartonsville, PA 18321",
        lat: 41.0159,
        lng: -75.2818,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs213',
        zone: "Northeast",
        county: "Monroe",
        name: "Pleasant Valley HS",
        district: "Pleasant Valley SD",
        address: "1671 Route 209, Brodheadsville, PA 18322",
        lat: 40.9226,
        lng: -75.4037,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs214',
        zone: "Northeast",
        county: "Monroe",
        name: "Pocono Mountain East HS",
        district: "Pocono Mountain SD",
        address: "231 Pocono Mountain School Road, Swiftwater, PA 18370",
        lat: 41.101312,
        lng: -75.324824,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs215',
        zone: "Northeast",
        county: "Monroe",
        name: "Pocono Mountain West HS",
        district: "Pocono Mountain SD",
        address: "181 Panther Lane, Pocono Summit, PA 18346",
        lat: 41.109,
        lng: -75.4226,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs216',
        zone: "Northeast",
        county: "Monroe",
        name: "Stroudsburg HS",
        district: "Stroudsburg Area SD",
        address: "1100 W Main St, Stroudsburg, PA 18360",
        lat: 40.9838,
        lng: -75.2044,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs217',
        zone: "Northeast",
        county: "Monroe",
        name: "Stroudsburg JHS",
        district: "Stroudsburg Area SD",
        address: "1198 Chipperfield Drive, Stroudsburg, PA 18360",
        lat: 40.998687,
        lng: -75.232277,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs218',
        zone: "Northeast",
        county: "Northampton",
        name: "Bangor Area HS",
        district: "Bangor Area SD",
        address: "187 Five Points Richmond Rd, Bangor, PA 18013",
        lat: 40.884978,
        lng: -75.150837,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs219',
        zone: "Northeast",
        county: "Northampton",
        name: "Bethlehem Area Vocational-Technical School",
        district: "Bethlehem Area Vocational-Technical School",
        address: "3300 Chester Avenue, Bethlehem, PA 18020",
        lat: 40.6643,
        lng: -75.3342,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs220',
        zone: "Northeast",
        county: "Northampton",
        name: "Career Institute of Technology",
        district: "Career Institute of Technology",
        address: "5335 Kesslersville Road, Easton, PA 18040",
        lat: 40.763085,
        lng: -75.233626,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs221',
        zone: "Northeast",
        county: "Northampton",
        name: "Catasauqua SHS",
        district: "Catasauqua Area SD",
        address: "2500 W Bullshead Rd, Northampton, PA 18067",
        lat: 40.6786,
        lng: -75.4674,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs222',
        zone: "Northeast",
        county: "Northampton",
        name: "Easton Area HS",
        district: "Easton Area SD",
        address: "2601 William Penn Hwy, Easton, PA 18045",
        lat: 40.6827,
        lng: -75.2528,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs223',
        zone: "Northeast",
        county: "Northampton",
        name: "Freedom HS",
        district: "Bethlehem Area SD",
        address: "3149 Chester Ave, Bethlehem, PA 18020",
        lat: 40.6644,
        lng: -75.3397,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs224',
        zone: "Northeast",
        county: "Northampton",
        name: "Lehigh Valley Charter High School for the Arts",
        district: "Lehigh Valley Charter High School for the Arts",
        address: "321 E. Third St, Bethlehem, PA 18015",
        lat: 40.61237,
        lng: -75.373611,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs225',
        zone: "Northeast",
        county: "Northampton",
        name: "Liberty HS",
        district: "Bethlehem Area SD",
        address: "1115 Linden St, Bethlehem, PA 18018",
        lat: 40.6294,
        lng: -75.3717,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs226',
        zone: "Northeast",
        county: "Northampton",
        name: "Nazareth Area HS",
        district: "Nazareth Area SD",
        address: "501 East Center Street, Nazareth, PA 18064",
        lat: 40.7425,
        lng: -75.2982,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs227',
        zone: "Northeast",
        county: "Northampton",
        name: "Northampton Area HS",
        district: "Northampton Area SD",
        address: "1619 Laubach Ave, Northampton, PA 18067",
        lat: 40.688,
        lng: -75.4902,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs228',
        zone: "Northeast",
        county: "Northampton",
        name: "Pen Argyl Area HS",
        district: "Pen Argyl Area SD",
        address: "501 W Laurel Ave, Pen Argyl, PA 18072",
        lat: 40.8708,
        lng: -75.2616,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs229',
        zone: "Northeast",
        county: "Northampton",
        name: "Saucon Valley SHS",
        district: "Saucon Valley SD",
        address: "2100 Polk Valley Rd, Hellertown, PA 18055",
        lat: 40.57198,
        lng: -75.327612,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs230',
        zone: "Northeast",
        county: "Northampton",
        name: "Wilson Area HS",
        district: "Wilson Area SD",
        address: "424 Warrior Ln, Easton, PA 18042",
        lat: 40.68479,
        lng: -75.244139,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs231',
        zone: "Northeast",
        county: "Pike",
        name: "Delaware Valley HS",
        district: "Delaware Valley SD",
        address: "252 Route 6 and 209, Milford, PA 18337",
        lat: 41.3483,
        lng: -74.7392,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs232',
        zone: "Northeast",
        county: "Pike",
        name: "Delaware Valley Middle School",
        district: "Delaware Valley SD",
        address: "258 Route 6 and 209, Milford, PA 18337",
        lat: 41.3493,
        lng: -74.7397,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs233',
        zone: "Northeast",
        county: "Pike",
        name: "East Stroudsburg SHS North",
        district: "East Stroudsburg Area SD",
        address: "279 Timberwolf Dr, Dingmans Ferry, PA 18328",
        lat: 41.17768,
        lng: -75.01802,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs234',
        zone: "Northeast",
        county: "Pike",
        name: "Wallenpaupack Area HS",
        district: "Wallenpaupack Area SD",
        address: "2552 Route 6, Hawley, PA 18428",
        lat: 41.455269,
        lng: -75.182443,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs235',
        zone: "Northeast",
        county: "Sullivan",
        name: "Sullivan Co JSHS",
        district: "Sullivan County SD",
        address: "749 South Street, Laporte, PA 18626",
        lat: 41.4197,
        lng: -76.4983,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs236',
        zone: "Northeast",
        county: "Susquehanna",
        name: "Blue Ridge HS",
        district: "Blue Ridge SD",
        address: "5150 School Road, New Milford, PA 18834",
        lat: 41.898787,
        lng: -75.736823,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs237',
        zone: "Northeast",
        county: "Susquehanna",
        name: "Elk Lake JSHS",
        district: "Elk Lake SD",
        address: "2380 Elk Lake School Road, Springville, PA 18844",
        lat: 41.7386,
        lng: -75.9558,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs238',
        zone: "Northeast",
        county: "Susquehanna",
        name: "Forest City Regional HS",
        district: "Forest City Regional SD",
        address: "100 Susquehanna St, Forest City, PA 18421",
        lat: 41.643798,
        lng: -75.474093,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs239',
        zone: "Northeast",
        county: "Susquehanna",
        name: "Montrose Area JSHS",
        district: "Montrose Area SD",
        address: "75 Meteor Way, Montrose, PA 18801",
        lat: 41.8428,
        lng: -75.845,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs240',
        zone: "Northeast",
        county: "Susquehanna",
        name: "Mountain View JSHS",
        district: "Mountain View SD",
        address: "11749 State Route 106, Kingsley, PA 18826",
        lat: 41.738218,
        lng: -75.727691,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs241',
        zone: "Northeast",
        county: "Susquehanna",
        name: "Susquehanna Community JSHS",
        district: "Susquehanna Community SD",
        address: "3192 Turnpike St, Susquehanna, PA 18847",
        lat: 41.949917,
        lng: -75.591114,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs242',
        zone: "Northeast",
        county: "Susquehanna",
        name: "Susquehanna County Career and Technology Center",
        district: "Susquehanna County Career and Technology Center",
        address: "2380 Elk Lake School Road, Springville, PA 18844",
        lat: 41.7386,
        lng: -75.9558,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs243',
        zone: "Northeast",
        county: "Tioga",
        name: "Cowanesque Valley JSHS",
        district: "Northern Tioga SD",
        address: "51 North Fork Road, Westfield, PA 16950",
        lat: 41.919556,
        lng: -77.56617,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs244',
        zone: "Northeast",
        county: "Tioga",
        name: "North Penn-Liberty JSHS",
        district: "Southern Tioga SD",
        address: "8675 Route 414, Liberty, PA 16930",
        lat: 41.5591,
        lng: -77.1117,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs245',
        zone: "Northeast",
        county: "Tioga",
        name: "North Penn-Mansfield JSHS",
        district: "Southern Tioga SD",
        address: "73 W Wellsboro St, Mansfield, PA 16933",
        lat: 41.8061,
        lng: -77.0801,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs246',
        zone: "Northeast",
        county: "Tioga",
        name: "Wellsboro Area HS",
        district: "Wellsboro Area SD",
        address: "225 Nichols St, Wellsboro, PA 16901",
        lat: 41.758791,
        lng: -77.303201,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs247',
        zone: "Northeast",
        county: "Tioga",
        name: "Williamson SHS",
        district: "Northern Tioga SD",
        address: "33 Jct Cross Road, Tioga, PA 16946",
        lat: 41.9572,
        lng: -77.1088,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs248',
        zone: "Northeast",
        county: "Wayne",
        name: "Honesdale HS",
        district: "Wayne Highlands SD",
        address: "459 Terrace St, Honesdale, PA 18431",
        lat: 41.5604,
        lng: -75.2597,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs249',
        zone: "Northeast",
        county: "Wayne",
        name: "Western Wayne HS",
        district: "Western Wayne SD",
        address: "1970A Easton Turnpike, Lake Ariel, PA 18436",
        lat: 41.493188,
        lng: -75.398145,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs250',
        zone: "Northeast",
        county: "Wyoming",
        name: "Lackawanna Trail JSHS",
        district: "Lackawanna Trail SD",
        address: "Tunnel Hill Rd. R.D.1, Factoryville, PA 18419",
        lat: 41.588382,
        lng: -75.810612,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs251',
        zone: "Northeast",
        county: "Wyoming",
        name: "Tunkhannock HS",
        district: "Tunkhannock Area SD",
        address: "135 Tiger Drive, Tunkhannock, PA 18657",
        lat: 41.5447,
        lng: -75.9594,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs252',
        zone: "Northwest",
        county: "Clarion",
        name: "Allegheny-Clarion Valley HS",
        district: "Allegheny-Clarion Valley SD",
        address: "762 Route 58, Foxburg, PA 16036",
        lat: 41.1444,
        lng: -79.6752,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs253',
        zone: "Northwest",
        county: "Clarion",
        name: "Clarion Area JSHS",
        district: "Clarion Area SD",
        address: "219 Liberty St, Clarion, PA 16214",
        lat: 41.2187,
        lng: -79.3892,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs254',
        zone: "Northwest",
        county: "Clarion",
        name: "Clarion County Career Center",
        district: "Clarion County Career Center",
        address: "447 Career Lane, Shippenville, PA 16254",
        lat: 41.233522,
        lng: -79.425554,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs255',
        zone: "Northwest",
        county: "Clarion",
        name: "Clarion-Limestone Area JSHS",
        district: "Clarion-Limestone Area SD",
        address: "4091 C-L School Road, Strattanville, PA 16258",
        lat: 41.184158,
        lng: -79.276347,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs256',
        zone: "Northwest",
        county: "Clarion",
        name: "Keystone JSHS",
        district: "Keystone SD",
        address: "700 Beatty Avenue, Knox, PA 16232",
        lat: 41.231995,
        lng: -79.530581,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs257',
        zone: "Northwest",
        county: "Clarion",
        name: "North Clarion Co JSHS",
        district: "North Clarion County SD",
        address: "10439 Route 36, Tionesta, PA 16353",
        lat: 41.3943,
        lng: -79.3559,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs258',
        zone: "Northwest",
        county: "Clarion",
        name: "Redbank Valley HS",
        district: "Redbank Valley SD",
        address: "910 Broad St, New Bethlehem, PA 16242",
        lat: 41.0045,
        lng: -79.3173,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs259',
        zone: "Northwest",
        county: "Clarion",
        name: "Union HS",
        district: "Union SD",
        address: "354 Baker Street Suite 1, Rimersburg, PA 16248",
        lat: 41.034306,
        lng: -79.500697,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs260',
        zone: "Northwest",
        county: "Crawford",
        name: "Cambridge Springs JSHS",
        district: "Penncrest SD",
        address: "641 Venango Avenue, Cambridge Springs, PA 16403",
        lat: 41.799486,
        lng: -80.067252,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs261',
        zone: "Northwest",
        county: "Crawford",
        name: "Cochranton JSHS",
        district: "Crawford Central SD",
        address: "105 Second Street, Cochranton, PA 16314",
        lat: 41.5234,
        lng: -80.0538,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs262',
        zone: "Northwest",
        county: "Crawford",
        name: "Conneaut Area Senior High",
        district: "Conneaut SD",
        address: "302 W School Dr, Linesville, PA 16424",
        lat: 41.654361,
        lng: -80.41684,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs263',
        zone: "Northwest",
        county: "Crawford",
        name: "Crawford County Career and Technical Center",
        district: "Crawford County Career & Technical Center",
        address: "860 Thurston Road, Meadville, PA 16335",
        lat: 41.633746,
        lng: -80.126217,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs264',
        zone: "Northwest",
        county: "Crawford",
        name: "Maplewood JSHS",
        district: "Penncrest SD",
        address: "30383 Guys Mills Rd, Guys Mills, PA 16327",
        lat: 41.655,
        lng: -79.9389,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs265',
        zone: "Northwest",
        county: "Crawford",
        name: "Meadville Area SHS",
        district: "Crawford Central SD",
        address: "930 North St, Meadville, PA 16335",
        lat: 41.635,
        lng: -80.1285,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs266',
        zone: "Northwest",
        county: "Crawford",
        name: "Saegertown JSHS",
        district: "Penncrest SD",
        address: "18079 Mook Road, Saegertown, PA 16433",
        lat: 41.720844,
        lng: -80.165807,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs267',
        zone: "Northwest",
        county: "Crawford",
        name: "Titusville High School",
        district: "Titusville Area SD",
        address: "302 E Walnut St, Titusville, PA 16354",
        lat: 41.6299,
        lng: -79.669,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs268',
        zone: "Northwest",
        county: "Elk",
        name: "Johnsonburg Area HS",
        district: "Johnsonburg Area SD",
        address: "315 High School Rd, Johnsonburg, PA 15845",
        lat: 41.506804,
        lng: -78.683671,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs269',
        zone: "Northwest",
        county: "Elk",
        name: "Ridgway Area HS",
        district: "Ridgway Area SD",
        address: "1403 Hill St, Ridgway, PA 15853",
        lat: 41.432801,
        lng: -78.719153,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs270',
        zone: "Northwest",
        county: "Elk",
        name: "St Marys Area SHS",
        district: "Saint Marys Area SD",
        address: "977 S Saint Marys Rd, Saint Marys, PA 15857",
        lat: 41.4034,
        lng: -78.5518,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs271',
        zone: "Northwest",
        county: "Erie",
        name: "Corry Area HS",
        district: "Corry Area SD",
        address: "534 E Pleasant St, Corry, PA 16407",
        lat: 41.918214,
        lng: -79.625669,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs272',
        zone: "Northwest",
        county: "Erie",
        name: "Erie County Technical School",
        district: "Erie County Technical School",
        address: "8500 Oliver Road, Erie, PA 16509",
        lat: 42.0296,
        lng: -80.095,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs273',
        zone: "Northwest",
        county: "Erie",
        name: "Erie HS",
        district: "Erie City SD",
        address: "3325 Cherry St, Erie, PA 16508",
        lat: 42.101896,
        lng: -80.082293,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs274',
        zone: "Northwest",
        county: "Erie",
        name: "Fairview HS",
        district: "Fairview SD",
        address: "7460 McCray Rd, Fairview, PA 16415",
        lat: 42.0215,
        lng: -80.2465,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs275',
        zone: "Northwest",
        county: "Erie",
        name: "Fort LeBoeuf SHS",
        district: "Fort LeBoeuf SD",
        address: "931 N High St, Waterford, PA 16441",
        lat: 41.9517,
        lng: -79.989,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs276',
        zone: "Northwest",
        county: "Erie",
        name: "General McLane HS",
        district: "General McLane SD",
        address: "11761 Edinboro Rd, Edinboro, PA 16412",
        lat: 41.9171,
        lng: -80.1228,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs277',
        zone: "Northwest",
        county: "Erie",
        name: "Girard HS",
        district: "Girard SD",
        address: "1135 Lake St, Girard, PA 16417",
        lat: 42.0082,
        lng: -80.3341,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs278',
        zone: "Northwest",
        county: "Erie",
        name: "Harbor Creek Senior HS",
        district: "Harbor Creek SD",
        address: "6375 Buffalo Rd, Harborcreek, PA 16421",
        lat: 42.1626,
        lng: -79.9544,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs279',
        zone: "Northwest",
        county: "Erie",
        name: "Iroquois JSHS",
        district: "Iroquois SD",
        address: "4301 Main Street, Erie, PA 16511",
        lat: 42.1507,
        lng: -80.0109,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs280',
        zone: "Northwest",
        county: "Erie",
        name: "McDowell HS",
        district: "Millcreek Township SD",
        address: "3580 West 38th St, Erie, PA 16506",
        lat: 42.0726,
        lng: -80.1493,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs281',
        zone: "Northwest",
        county: "Erie",
        name: "North East High School",
        district: "North East SD",
        address: "1901 Freeport Rd, North East, PA 16428",
        lat: 42.2245,
        lng: -79.8295,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs282',
        zone: "Northwest",
        county: "Erie",
        name: "North East Middle School",
        district: "North East SD",
        address: "1903 Freeport Rd, North East, PA 16428",
        lat: 42.2238,
        lng: -79.8269,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs283',
        zone: "Northwest",
        county: "Erie",
        name: "Northwest PA Collegiate Academy",
        district: "Erie City SD",
        address: "2825 State St, Erie, PA 16508",
        lat: 42.1101,
        lng: -80.0715,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs284',
        zone: "Northwest",
        county: "Erie",
        name: "Northwestern MS",
        district: "Northwestern SD",
        address: "150 Harthan Way, Albion, PA 16401",
        lat: 41.887777,
        lng: -80.353903,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs285',
        zone: "Northwest",
        county: "Erie",
        name: "Northwestern SHS",
        district: "Northwestern SD",
        address: "200 Harthan Way, Albion, PA 16401",
        lat: 41.8863,
        lng: -80.3548,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs286',
        zone: "Northwest",
        county: "Erie",
        name: "Perseus House CS of Excellence",
        district: "Perseus House CS of Excellence",
        address: "1511 Peach Street, Erie, PA 16501",
        lat: 42.12031,
        lng: -80.080041,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs287',
        zone: "Northwest",
        county: "Erie",
        name: "Seneca HS",
        district: "Wattsburg Area SD",
        address: "10770 Wattsburg Rd, Erie, PA 16509",
        lat: 42.0536,
        lng: -79.9055,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs288',
        zone: "Northwest",
        county: "Erie",
        name: "Union City HS",
        district: "Union City Area SD",
        address: "105 Concord Street, Union City, PA 16438",
        lat: 41.889969,
        lng: -79.838876,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs289',
        zone: "Northwest",
        county: "Forest",
        name: "East Forest JSHS",
        district: "Forest Area SD",
        address: "120 W Birch St, Marienville, PA 16239",
        lat: 41.4732,
        lng: -79.1259,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs290',
        zone: "Northwest",
        county: "Forest",
        name: "West Forest JSHS",
        district: "Forest Area SD",
        address: "22318 Route 62 Box 15, Tionesta, PA 16353",
        lat: 41.545119,
        lng: -79.432719,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs291',
        zone: "Northwest",
        county: "Jefferson",
        name: "Brockway Area JSHS",
        district: "Brockway Area SD",
        address: "100 Alexander St, Brockway, PA 15824",
        lat: 41.251239,
        lng: -78.804495,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs292',
        zone: "Northwest",
        county: "Jefferson",
        name: "Brookville JSHS",
        district: "Brookville Area SD",
        address: "Brookville Jr./Sr. High School, Brookville, PA 15825",
        lat: 41.173125,
        lng: -79.086257,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs293',
        zone: "Northwest",
        county: "Jefferson",
        name: "Jefferson County-DuBois Area Vocational-Technical School",
        district: "Jefferson County-DuBois Area Vocational-Technical School",
        address: "576 Vo Tech Rd, Reynoldsville, PA 15851",
        lat: 41.109661,
        lng: -78.892186,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs294',
        zone: "Northwest",
        county: "Jefferson",
        name: "Punxsutawney Area HS",
        district: "Punxsutawney Area SD",
        address: "500 N Findley Street, Punxsutawney, PA 15767",
        lat: 40.951732,
        lng: -78.977802,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs295',
        zone: "Northwest",
        county: "Mercer",
        name: "Commodore Perry JSHS",
        district: "Commodore Perry SD",
        address: "3002 Perry Hwy, Hadley, PA 16130",
        lat: 41.4278,
        lng: -80.208,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs296',
        zone: "Northwest",
        county: "Mercer",
        name: "Farrell Area HS/UMS",
        district: "Farrell Area SD",
        address: "1700 Roemer Blvd, Farrell, PA 16121",
        lat: 41.2128,
        lng: -80.4838,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs297',
        zone: "Northwest",
        county: "Mercer",
        name: "Greenville JSHS",
        district: "Greenville Area SD",
        address: "9 Donation Road, Greenville, PA 16125",
        lat: 41.4031,
        lng: -80.3724,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs298',
        zone: "Northwest",
        county: "Mercer",
        name: "Grove City Area HS",
        district: "Grove City Area SD",
        address: "511 Highland Ave, Grove City, PA 16127",
        lat: 41.1621,
        lng: -80.0989,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs299',
        zone: "Northwest",
        county: "Mercer",
        name: "Hickory HS",
        district: "Hermitage SD",
        address: "640 N. Hermitage Road, Hermitage, PA 16148",
        lat: 41.2423,
        lng: -80.4484,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs300',
        zone: "Northwest",
        county: "Mercer",
        name: "Jamestown Area JSHS",
        district: "Jamestown Area SD",
        address: "204 Shenango Street, Jamestown, PA 16134",
        lat: 41.4853,
        lng: -80.4331,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs301',
        zone: "Northwest",
        county: "Mercer",
        name: "Keystone Education Center CS",
        district: "Keystone Education Center CS",
        address: "425 South Good Hope Road, Greenville, PA 16125",
        lat: 41.40184,
        lng: -80.44907,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs302',
        zone: "Northwest",
        county: "Mercer",
        name: "Lakeview Middle-HS",
        district: "Lakeview SD",
        address: "2482 Mercer St, Stoneboro, PA 16153",
        lat: 41.340296,
        lng: -80.089144,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs303',
        zone: "Northwest",
        county: "Mercer",
        name: "Mercer Area SHS",
        district: "Mercer Area SD",
        address: "545 W Butler St, Mercer, PA 16137",
        lat: 41.224272,
        lng: -80.24826,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs304',
        zone: "Northwest",
        county: "Mercer",
        name: "Mercer County Career Center",
        district: "Mercer County Career Center",
        address: "776 Greenville Road, Mercer, PA 16137",
        lat: 41.250775,
        lng: -80.248674,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs305',
        zone: "Northwest",
        county: "Mercer",
        name: "Reynolds JSHS",
        district: "Reynolds SD",
        address: "531 Reynolds Rd, Greenville, PA 16125",
        lat: 41.340694,
        lng: -80.396715,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs306',
        zone: "Northwest",
        county: "Mercer",
        name: "Sharon HS",
        district: "Sharon City SD",
        address: "1129 E State St, Sharon, PA 16146",
        lat: 41.2343,
        lng: -80.4886,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs307',
        zone: "Northwest",
        county: "Mercer",
        name: "Sharpsville Area SHS",
        district: "Sharpsville Area SD",
        address: "301 Blue Devil Way, Sharpsville, PA 16150",
        lat: 41.2548,
        lng: -80.4763,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs308',
        zone: "Northwest",
        county: "Mercer",
        name: "West Middlesex Area JSHS",
        district: "West Middlesex Area SD",
        address: "3591 Sharon Rd, West Middlesex, PA 16159",
        lat: 41.1735,
        lng: -80.4496,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs309',
        zone: "Northwest",
        county: "Venango",
        name: "Cranberry Area JSHS",
        district: "Cranberry Area SD",
        address: "1 Education Dr, Seneca, PA 16346",
        lat: 41.3667,
        lng: -79.7129,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs310',
        zone: "Northwest",
        county: "Venango",
        name: "Franklin Area JSHS",
        district: "Franklin Area SD",
        address: "246 Pone Lane, Franklin, PA 16323",
        lat: 41.37,
        lng: -79.8489,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs311',
        zone: "Northwest",
        county: "Venango",
        name: "Oil City SHS",
        district: "Oil City Area SD",
        address: "10 Lynch Blvd, Oil City, PA 16301",
        lat: 41.4305,
        lng: -79.6831,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs312',
        zone: "Northwest",
        county: "Venango",
        name: "Pleasantville Elementary School",
        district: "Titusville Area SD",
        address: "374 N Main St, Pleasantville, PA 16341",
        lat: 41.5965,
        lng: -79.5795,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs313',
        zone: "Northwest",
        county: "Venango",
        name: "Rocky Grove JSHS",
        district: "Valley Grove SD",
        address: "403 Rocky Grove Ave, Franklin, PA 16323",
        lat: 41.4115,
        lng: -79.8259,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs314',
        zone: "Northwest",
        county: "Venango",
        name: "Venango Technology Center",
        district: "Venango Technology Center",
        address: "One Vo Tech Drive, Oil City, PA 16301",
        lat: 41.426922,
        lng: -79.68713,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs315',
        zone: "Northwest",
        county: "Warren",
        name: "Eisenhower MS/HS",
        district: "Warren County SD",
        address: "3700 Route 957, Russell, PA 16345",
        lat: 41.96291,
        lng: -79.203177,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs316',
        zone: "Northwest",
        county: "Warren",
        name: "Sheffield Area MS/HS",
        district: "Warren County SD",
        address: "6760 Route 6, Sheffield, PA 16347",
        lat: 41.716528,
        lng: -79.044594,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs317',
        zone: "Northwest",
        county: "Warren",
        name: "Tidioute Community CS",
        district: "Tidioute Community CS",
        address: "241 Main St, Tidioute, PA 16351",
        lat: 41.683583,
        lng: -79.402686,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs318',
        zone: "Northwest",
        county: "Warren",
        name: "Warren Area HS",
        district: "Warren County SD",
        address: "345 E 5th Ave, Warren, PA 16365",
        lat: 41.857402,
        lng: -79.135766,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs319',
        zone: "Northwest",
        county: "Warren",
        name: "Youngsville MS/HS",
        district: "Warren County SD",
        address: "227 College St, Youngsville, PA 16371",
        lat: 41.852557,
        lng: -79.314153,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs320',
        zone: "Southeast",
        county: "Berks",
        name: "Antietam HS",
        district: "Antietam SD",
        address: "201 N 25th St, Reading, PA 19606",
        lat: 40.330496,
        lng: -75.886846,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs321',
        zone: "Southeast",
        county: "Berks",
        name: "Berks Career and Technology Center-East Campus",
        district: "Berks Career and Technology Center",
        address: "3307 Friedensburg Road, Oley, PA 19547",
        lat: 40.3834,
        lng: -75.7958,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs322',
        zone: "Southeast",
        county: "Berks",
        name: "Berks Career and Technology Center-West Campus",
        district: "Berks Career and Technology Center",
        address: "1057 County Welfare Road, Leesport, PA 19533",
        lat: 40.3884,
        lng: -76.0008,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs323',
        zone: "Southeast",
        county: "Berks",
        name: "Boyertown Area SHS",
        district: "Boyertown Area SD",
        address: "120 N Monroe St, Boyertown, PA 19512",
        lat: 40.331952,
        lng: -75.628353,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs324',
        zone: "Southeast",
        county: "Berks",
        name: "Brandywine Heights HS",
        district: "Brandywine Heights Area SD",
        address: "103 Old Topton Rd, Mertztown, PA 19539",
        lat: 40.511693,
        lng: -75.693929,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs325',
        zone: "Southeast",
        county: "Berks",
        name: "Conrad Weiser HS",
        district: "Conrad Weiser Area SD",
        address: "44 Big Spring Road, Robesonia, PA 19551",
        lat: 40.348366,
        lng: -76.119169,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs326',
        zone: "Southeast",
        county: "Berks",
        name: "Daniel Boone Area HS",
        district: "Daniel Boone Area SD",
        address: "501 Chestnut St, Birdsboro, PA 19508",
        lat: 40.256504,
        lng: -75.796656,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs327',
        zone: "Southeast",
        county: "Berks",
        name: "Exeter Twp JHS",
        district: "Exeter Township SD",
        address: "151 E 39th St, Reading, PA 19606",
        lat: 40.3176,
        lng: -75.8666,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs328',
        zone: "Southeast",
        county: "Berks",
        name: "Exeter Twp SHS",
        district: "Exeter Township SD",
        address: "201 E 37th St, Reading, PA 19606",
        lat: 40.3203,
        lng: -75.8698,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs329',
        zone: "Southeast",
        county: "Berks",
        name: "Fleetwood SHS",
        district: "Fleetwood Area SD",
        address: "803 N Richmond St, Fleetwood, PA 19522",
        lat: 40.460004,
        lng: -75.828065,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs330',
        zone: "Southeast",
        county: "Berks",
        name: "Governor Mifflin SHS",
        district: "Governor Mifflin SD",
        address: "101 S Waverly St, Shillington, PA 19607",
        lat: 40.3034,
        lng: -75.9602,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs331',
        zone: "Southeast",
        county: "Berks",
        name: "Hamburg Area HS",
        district: "Hamburg Area SD",
        address: "701 Windsor Street, Hamburg, PA 19526",
        lat: 40.551164,
        lng: -75.974128,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs332',
        zone: "Southeast",
        county: "Berks",
        name: "Kutztown Area SHS",
        district: "Kutztown Area SD",
        address: "50 Trexler Ave, Kutztown, PA 19530",
        lat: 40.5131,
        lng: -75.7692,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs333',
        zone: "Southeast",
        county: "Berks",
        name: "Muhlenberg HS",
        district: "Muhlenberg SD",
        address: "400 Sharp Avenue, Reading, PA 19605",
        lat: 40.392949,
        lng: -75.92544,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs334',
        zone: "Southeast",
        county: "Berks",
        name: "Muhlenberg Jr HS",
        district: "Muhlenberg SD",
        address: "801 E Bellevue Ave, Reading, PA 19605",
        lat: 40.388987,
        lng: -75.923483,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs335',
        zone: "Southeast",
        county: "Berks",
        name: "Oley Valley SHS",
        district: "Oley Valley SD",
        address: "17 Jefferson St, Oley, PA 19547",
        lat: 40.3864,
        lng: -75.7832,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs336',
        zone: "Southeast",
        county: "Berks",
        name: "Reading Muhlenberg Career and Technology Center",
        district: "Reading Muhlenberg Career and Technology Center",
        address: "2615 Warren Road, Reading, PA 19604",
        lat: 40.374,
        lng: -75.9037,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs337',
        zone: "Southeast",
        county: "Berks",
        name: "Reading SHS",
        district: "Reading SD",
        address: "801 N 13th St, Reading, PA 19604",
        lat: 40.347,
        lng: -75.9112,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs338',
        zone: "Southeast",
        county: "Berks",
        name: "Schuylkill Valley HS",
        district: "Schuylkill Valley SD",
        address: "929 Lakeshore Dr, Leesport, PA 19533",
        lat: 40.4424,
        lng: -75.9438,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs339',
        zone: "Southeast",
        county: "Berks",
        name: "Tulpehocken Area HS",
        district: "Tulpehocken Area SD",
        address: "430 New Schaefferstown Rd, Bernville, PA 19506",
        lat: 40.451672,
        lng: -76.176955,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs340',
        zone: "Southeast",
        county: "Berks",
        name: "Twin Valley HS",
        district: "Twin Valley SD",
        address: "4897 North Twin Valley Rd, Elverson, PA 19520",
        lat: 40.1623,
        lng: -75.8559,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs341',
        zone: "Southeast",
        county: "Berks",
        name: "Wilson HS",
        district: "Wilson SD",
        address: "2601 Grandview Boulevard, West Lawn, PA 19609",
        lat: 40.3309,
        lng: -76.0006,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs342',
        zone: "Southeast",
        county: "Berks",
        name: "Wyomissing Area JSHS",
        district: "Wyomissing Area SD",
        address: "630 Evans Ave, Wyomissing, PA 19610",
        lat: 40.3244,
        lng: -75.9713,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs343',
        zone: "Southeast",
        county: "Bucks",
        name: "Bensalem Twp HS",
        district: "Bensalem Township SD",
        address: "4319 Hulmeville Rd, Bensalem, PA 19020",
        lat: 40.1122,
        lng: -74.9322,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs344',
        zone: "Southeast",
        county: "Bucks",
        name: "Bristol HS",
        district: "Bristol Borough SD",
        address: "1801 Wilson Avenue, Bristol, PA 19007",
        lat: 40.108331,
        lng: -74.845074,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs345',
        zone: "Southeast",
        county: "Bucks",
        name: "Bucks County Technical High School",
        district: "Bucks County Technical High School",
        address: "610 Wistar Road, Fairless Hills, PA 19030",
        lat: 40.1596,
        lng: -74.8529,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs346',
        zone: "Southeast",
        county: "Bucks",
        name: "Center for Student Learning CS at Pennsbury",
        district: "Center for Student Learning CS at Pennsbury",
        address: "345 Lakeside Drive, Levittown, PA 19054",
        lat: 40.1485,
        lng: -74.8153,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs347',
        zone: "Southeast",
        county: "Bucks",
        name: "Central Bucks HS-East",
        district: "Central Bucks SD",
        address: "2804 Holicong Rd, Doylestown, PA 18902",
        lat: 40.3391,
        lng: -75.0564,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs348',
        zone: "Southeast",
        county: "Bucks",
        name: "Central Bucks HS-South",
        district: "Central Bucks SD",
        address: "1100 Folly Road, Warrington, PA 18976",
        lat: 40.2626,
        lng: -75.1614,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs349',
        zone: "Southeast",
        county: "Bucks",
        name: "Central Bucks HS-West",
        district: "Central Bucks SD",
        address: "375 W Court St, Doylestown, PA 18901",
        lat: 40.305292,
        lng: -75.13797,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs350',
        zone: "Southeast",
        county: "Bucks",
        name: "Council Rock HS North",
        district: "Council Rock SD",
        address: "62 Swamp Rd, Newtown, PA 18940",
        lat: 40.2314,
        lng: -74.9453,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs351',
        zone: "Southeast",
        county: "Bucks",
        name: "Council Rock HS South",
        district: "Council Rock SD",
        address: "2002 Rock Way, Holland, PA 18966",
        lat: 40.2135,
        lng: -74.976,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs352',
        zone: "Southeast",
        county: "Bucks",
        name: "Holicong MS",
        district: "Central Bucks SD",
        address: "2900 Holicong Rd, Doylestown, PA 18902",
        lat: 40.3409,
        lng: -75.0582,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs353',
        zone: "Southeast",
        county: "Bucks",
        name: "Lenape MS",
        district: "Central Bucks SD",
        address: "313 W State St, Doylestown, PA 18901",
        lat: 40.307119,
        lng: -75.142624,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs354',
        zone: "Southeast",
        county: "Bucks",
        name: "Middle Bucks Institute of Technology",
        district: "Middle Bucks Institute of Technology",
        address: "2740 York Road, Jamison, PA 18929",
        lat: 40.270506,
        lng: -75.087194,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs355',
        zone: "Southeast",
        county: "Bucks",
        name: "Morrisville HS",
        district: "Morrisville Borough SD",
        address: "550 W Palmer St, Morrisville, PA 19067",
        lat: 40.207942,
        lng: -74.7889,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs356',
        zone: "Southeast",
        county: "Bucks",
        name: "Neshaminy HS",
        district: "Neshaminy SD",
        address: "2001 Old Lincoln Hwy, Langhorne, PA 19047",
        lat: 40.157801,
        lng: -74.948859,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs357',
        zone: "Southeast",
        county: "Bucks",
        name: "New Hope-Solebury HS",
        district: "New Hope-Solebury SD",
        address: "182 W Bridge St, New Hope, PA 18938",
        lat: 40.3655,
        lng: -74.9589,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs358',
        zone: "Southeast",
        county: "Bucks",
        name: "Palisades HS",
        district: "Palisades SD",
        address: "35 Church Hill Rd, Kintnersville, PA 18930",
        lat: 40.5208,
        lng: -75.1979,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs359',
        zone: "Southeast",
        county: "Bucks",
        name: "Pennridge HS",
        district: "Pennridge SD",
        address: "1228 North Fifth Street, Perkasie, PA 18944",
        lat: 40.387809,
        lng: -75.275516,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs360',
        zone: "Southeast",
        county: "Bucks",
        name: "Pennsbury HS",
        district: "Pennsbury SD",
        address: "705 Hood Blvd, Fairless Hills, PA 19030",
        lat: 40.1734,
        lng: -74.8363,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs361',
        zone: "Southeast",
        county: "Bucks",
        name: "Quakertown Community HS",
        district: "Quakertown Community SD",
        address: "600 Park Ave, Quakertown, PA 18951",
        lat: 40.4365,
        lng: -75.3427,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs362',
        zone: "Southeast",
        county: "Bucks",
        name: "School Lane CS",
        district: "School Lane CS",
        address: "2400 Bristol Pike, Bensalem, PA 19020",
        lat: 40.079925,
        lng: -74.94755,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs363',
        zone: "Southeast",
        county: "Bucks",
        name: "Tamanend MS",
        district: "Central Bucks SD",
        address: "1492 Stuckert Rd, Warrington, PA 18976",
        lat: 40.2553,
        lng: -75.1295,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs364',
        zone: "Southeast",
        county: "Bucks",
        name: "Tohickon MS",
        district: "Central Bucks SD",
        address: "5051 Old Easton Road, Doylestown, PA 18902",
        lat: 40.362,
        lng: -75.1315,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs365',
        zone: "Southeast",
        county: "Bucks",
        name: "Truman SHS",
        district: "Bristol Township SD",
        address: "3001Green Lane, Levittown, PA 19057",
        lat: 40.1343,
        lng: -74.8609,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs366',
        zone: "Southeast",
        county: "Bucks",
        name: "Unami MS",
        district: "Central Bucks SD",
        address: "160 South Moyer Rd, Chalfont, PA 18914",
        lat: 40.2839,
        lng: -75.1974,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs367',
        zone: "Southeast",
        county: "Bucks",
        name: "Upper Bucks County Technical School",
        district: "Upper Bucks County Technical School",
        address: "3115 Ridge Road, Perkasie, PA 18944",
        lat: 40.4306,
        lng: -75.2342,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs368',
        zone: "Southeast",
        county: "Bucks",
        name: "William Tennent HS",
        district: "Centennial SD",
        address: "333 Centennial Rd, Warminster, PA 18974",
        lat: 40.182764,
        lng: -75.069959,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs369',
        zone: "Southeast",
        county: "Chester",
        name: "21st Century Cyber CS",
        district: "21st Century Cyber CS",
        address: "1245 Wrights Lane, West Chester, PA 19380",
        lat: 39.98831,
        lng: -75.574369,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs370',
        zone: "Southeast",
        county: "Chester",
        name: "Achievement House CS",
        district: "Achievement House CS",
        address: "102 Pickering Way, Exton, PA 19341",
        lat: 40.057125,
        lng: -75.646654,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs371',
        zone: "Southeast",
        county: "Chester",
        name: "Avon Grove CS",
        district: "Avon Grove CS",
        address: "110 East State Road, West Grove, PA 19390",
        lat: 39.824874,
        lng: -75.804123,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs372',
        zone: "Southeast",
        county: "Chester",
        name: "Avon Grove HS",
        district: "Avon Grove SD",
        address: "10 Waltman Way, West Grove, PA 19390",
        lat: 39.820246,
        lng: -75.863823,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs373',
        zone: "Southeast",
        county: "Chester",
        name: "Chester County Technical College High School - Brandywine",
        district: "Chester County Technical College High School",
        address: "443 Boot Road, Downingtown, PA 19335",
        lat: 40.005897,
        lng: -75.681717,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs374',
        zone: "Southeast",
        county: "Chester",
        name: "Chester County Technical College High School - Pennocks",
        district: "Chester County Technical College High School",
        address: "280 Pennocks Bridge Road, West Grove, PA 19390",
        lat: 39.8002,
        lng: -75.875371,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs375',
        zone: "Southeast",
        county: "Chester",
        name: "Chester County Technical College High School - Pickering",
        district: "Chester County Technical College High School",
        address: "1580 Charlestown Road, Phoenixville, PA 19460",
        lat: 40.1182,
        lng: -75.5403,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs376',
        zone: "Southeast",
        county: "Chester",
        name: "Coatesville Area SHS",
        district: "Coatesville Area SD",
        address: "1445 East Lincoln Highway, Coatesville, PA 19320",
        lat: 39.99089,
        lng: -75.796499,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs377',
        zone: "Southeast",
        county: "Chester",
        name: "Coatesville Intermediate HS",
        district: "Coatesville Area SD",
        address: "1425 E Lincoln Highway, Coatsville, PA 19320",
        lat: 39.992189,
        lng: -75.797715,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs378',
        zone: "Southeast",
        county: "Chester",
        name: "Collegium CS",
        district: "Collegium CS",
        address: "456 Creamery Way, Exton, PA 19341",
        lat: 40.020113,
        lng: -75.659885,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs379',
        zone: "Southeast",
        county: "Chester",
        name: "Conestoga SHS",
        district: "Tredyffrin-Easttown SD",
        address: "200 Irish Rd, Berwyn, PA 19312",
        lat: 40.0477,
        lng: -75.4532,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs380',
        zone: "Southeast",
        county: "Chester",
        name: "Downingtown HS East Campus",
        district: "Downingtown Area SD",
        address: "50 Devon Drive, Exton, PA 19341",
        lat: 40.0419,
        lng: -75.6606,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs381',
        zone: "Southeast",
        county: "Chester",
        name: "Downingtown HS West Campus",
        district: "Downingtown Area SD",
        address: "445 Manor Ave, Downingtown, PA 19335",
        lat: 40.0113,
        lng: -75.7174,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs382',
        zone: "Southeast",
        county: "Chester",
        name: "Downingtown STEM Academy",
        district: "Downingtown Area SD",
        address: "335 Manor Ave, Downingtown, PA 19335",
        lat: 40.0091,
        lng: -75.7144,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs383',
        zone: "Southeast",
        county: "Chester",
        name: "Great Valley HS",
        district: "Great Valley SD",
        address: "225 North Phoenixville Pike, Malvern, PA 19355",
        lat: 40.0564,
        lng: -75.5674,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs384',
        zone: "Southeast",
        county: "Chester",
        name: "Insight PA Cyber CS",
        district: "Insight PA Cyber CS",
        address: "350 Eagleview Blvd, Exton, PA 19341",
        lat: 40.056789,
        lng: -75.67102,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs385',
        zone: "Southeast",
        county: "Chester",
        name: "Kennett High School",
        district: "Kennett Consolidated SD",
        address: "100 East South Street, Kennett Square, PA 19348",
        lat: 39.8388,
        lng: -75.7084,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs386',
        zone: "Southeast",
        county: "Chester",
        name: "Octorara Area JSHS",
        district: "Octorara Area SD",
        address: "226 Highland Rd, Atglen, PA 19310",
        lat: 39.9275,
        lng: -75.9462,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs387',
        zone: "Southeast",
        county: "Chester",
        name: "Owen J Roberts HS",
        district: "Owen J Roberts SD",
        address: "981 Ridge Rd, Pottstown, PA 19465",
        lat: 40.1768,
        lng: -75.6565,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs388',
        zone: "Southeast",
        county: "Chester",
        name: "Owen J Roberts MS",
        district: "Owen J Roberts SD",
        address: "881 Ridge Rd, Pottstown, PA 19465",
        lat: 40.1769,
        lng: -75.653,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs389',
        zone: "Southeast",
        county: "Chester",
        name: "Oxford Area High School",
        district: "Oxford Area SD",
        address: "705 Waterway Rd, Oxford, PA 19363",
        lat: 39.772153,
        lng: -75.95944,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs390',
        zone: "Southeast",
        county: "Chester",
        name: "Pennsylvania Leadership CS",
        district: "Pennsylvania Leadership CS",
        address: "1332 Enterprise Dr, West Chester, PA 19380",
        lat: 39.98925,
        lng: -75.555601,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs391',
        zone: "Southeast",
        county: "Chester",
        name: "Phoenixville Area HS",
        district: "Phoenixville Area SD",
        address: "1200 Gay St, Phoenixville, PA 19460",
        lat: 40.1199,
        lng: -75.5205,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs392',
        zone: "Southeast",
        county: "Chester",
        name: "Phoenixville Area MS",
        district: "Phoenixville Area SD",
        address: "1000 Purple Pride Parkway, Phoenixville, PA 19460",
        lat: 40.119927,
        lng: -75.523916,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs393',
        zone: "Southeast",
        county: "Chester",
        name: "Renaissance Academy Charter School",
        district: "Renaissance Academy CS",
        address: "413 Fairview Street, Phoenixville, PA 19460",
        lat: 40.141386,
        lng: -75.52218,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs394',
        zone: "Southeast",
        county: "Chester",
        name: "Unionville HS",
        district: "Unionville-Chadds Ford SD",
        address: "750 Unionville Road, Kennett Square, PA 19348",
        lat: 39.8839,
        lng: -75.7192,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs395',
        zone: "Southeast",
        county: "Chester",
        name: "West Chester Bayard Rustin HS",
        district: "West Chester Area SD",
        address: "1100 Shiloh Road, West Chester, PA 19382",
        lat: 39.939,
        lng: -75.5537,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs396',
        zone: "Southeast",
        county: "Chester",
        name: "West Chester East HS",
        district: "West Chester Area SD",
        address: "450 Ellis Ln, West Chester, PA 19380",
        lat: 39.9794,
        lng: -75.5651,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs397',
        zone: "Southeast",
        county: "Chester",
        name: "West Chester Henderson HS",
        district: "West Chester Area SD",
        address: "400 Montgomery Ave, West Chester, PA 19380",
        lat: 39.968,
        lng: -75.5991,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs398',
        zone: "Southeast",
        county: "Delaware",
        name: "Academy Park HS",
        district: "Southeast Delco SD",
        address: "300 Calcon Hook Rd, Sharon Hill, PA 19079",
        lat: 39.9078,
        lng: -75.2679,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs399',
        zone: "Southeast",
        county: "Delaware",
        name: "Chester Charter Scholars Academy CS",
        district: "Chester Charter Scholars Academy CS",
        address: "1500 Highland Avenue, Chester, PA 19013",
        lat: 39.838805,
        lng: -75.399428,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs400',
        zone: "Southeast",
        county: "Delaware",
        name: "Chester HS",
        district: "Chester-Upland SD",
        address: "232 West 9th St, Chester, PA 19013",
        lat: 39.850715,
        lng: -75.367298,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs401',
        zone: "Southeast",
        county: "Delaware",
        name: "Chichester SHS",
        district: "Chichester SD",
        address: "3333 Chichester Ave, Boothwyn, PA 19061",
        lat: 39.838783,
        lng: -75.439125,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs402',
        zone: "Southeast",
        county: "Delaware",
        name: "Delaware County Technical High School - Aston",
        district: "Delaware County Technical High School",
        address: "100 Crozerville Road, Aston, PA 19014",
        lat: 39.882282,
        lng: -75.453613,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs403',
        zone: "Southeast",
        county: "Delaware",
        name: "Delaware County Technical High School - Folcroft",
        district: "Delaware County Technical High School",
        address: "701 Henderson Boulevard, Folcroft, PA 19032",
        lat: 39.8919,
        lng: -75.2795,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs404',
        zone: "Southeast",
        county: "Delaware",
        name: "Garnet Valley HS",
        district: "Garnet Valley SD",
        address: "552 Smithbridge Rd, Glen Mills, PA 19342",
        lat: 39.8667,
        lng: -75.5026,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs405',
        zone: "Southeast",
        county: "Delaware",
        name: "Haverford SHS",
        district: "Haverford Township SD",
        address: "200 Mill Rd, Havertown, PA 19083",
        lat: 39.9838,
        lng: -75.3014,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs406',
        zone: "Southeast",
        county: "Delaware",
        name: "Interboro SHS",
        district: "Interboro SD",
        address: "16th & Amosland Road, Prospect Park, PA 19076",
        lat: 39.8934,
        lng: -75.3055,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs407',
        zone: "Southeast",
        county: "Delaware",
        name: "Marple Newtown SHS",
        district: "Marple Newtown SD",
        address: "120 Media Line Rd, Newtown Square, PA 19073",
        lat: 39.9801,
        lng: -75.3858,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs408',
        zone: "Southeast",
        county: "Delaware",
        name: "Penn Wood 9th Grade Academy",
        district: "William Penn SD",
        address: "600 Cypress St, Yeadon, PA 19050",
        lat: 39.9373,
        lng: -75.250378,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs409',
        zone: "Southeast",
        county: "Delaware",
        name: "Penn Wood HS",
        district: "William Penn SD",
        address: "100 Green Avenue, Lansdowne, PA 19050",
        lat: 39.9457,
        lng: -75.2718,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs410',
        zone: "Southeast",
        county: "Delaware",
        name: "Penncrest HS",
        district: "Rose Tree Media SD",
        address: "134 Barren Rd, Media, PA 19063",
        lat: 39.9234,
        lng: -75.4314,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs411',
        zone: "Southeast",
        county: "Delaware",
        name: "Radnor SHS",
        district: "Radnor Township SD",
        address: "130 King of Prussia Rd, Radnor, PA 19087",
        lat: 40.0397,
        lng: -75.3594,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs412',
        zone: "Southeast",
        county: "Delaware",
        name: "Ridley HS",
        district: "Ridley SD",
        address: "901 Morton Avenue, Folsom, PA 19033",
        lat: 39.8916,
        lng: -75.3352,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs413',
        zone: "Southeast",
        county: "Delaware",
        name: "STEM at Showalter",
        district: "Chester-Upland SD",
        address: "1100 West 10th Street, Chester, PA 19013",
        lat: 39.8477,
        lng: -75.3776,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs414',
        zone: "Southeast",
        county: "Delaware",
        name: "Springfield HS",
        district: "Springfield SD",
        address: "200 S Rolling Road, Springfield, PA 19064",
        lat: 39.928961,
        lng: -75.335561,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs415',
        zone: "Southeast",
        county: "Delaware",
        name: "Strath Haven HS",
        district: "Wallingford-Swarthmore SD",
        address: "205 S Providence Rd, Wallingford, PA 19086",
        lat: 39.8948,
        lng: -75.3718,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs416',
        zone: "Southeast",
        county: "Delaware",
        name: "Sun Valley HS",
        district: "Penn-Delco SD",
        address: "2881 Pancoast Ave, Aston, PA 19014",
        lat: 39.8588,
        lng: -75.4164,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs417',
        zone: "Southeast",
        county: "Delaware",
        name: "Upper Darby SHS",
        district: "Upper Darby SD",
        address: "601 North Lansdowne Avenue, Drexel Hill, PA 19026",
        lat: 39.9567,
        lng: -75.2847,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs418',
        zone: "Southeast",
        county: "Lancaster",
        name: "Centerville MS",
        district: "Hempfield SD",
        address: "865 Centerville Rd, Lancaster, PA 17601",
        lat: 40.0647,
        lng: -76.395,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs419',
        zone: "Southeast",
        county: "Lancaster",
        name: "Cocalico SHS",
        district: "Cocalico SD",
        address: "South 4th Street, Denver, PA 17517",
        lat: 40.226484,
        lng: -76.154928,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs420',
        zone: "Southeast",
        county: "Lancaster",
        name: "Columbia HS",
        district: "Columbia Borough SD",
        address: "901 Ironville Pike, Columbia, PA 17512",
        lat: 40.045752,
        lng: -76.497435,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs421',
        zone: "Southeast",
        county: "Lancaster",
        name: "Conestoga Valley SHS",
        district: "Conestoga Valley SD",
        address: "2110 Horseshoe Rd, Lancaster, PA 17601",
        lat: 40.0503,
        lng: -76.2208,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs422',
        zone: "Southeast",
        county: "Lancaster",
        name: "Donegal HS",
        district: "Donegal SD",
        address: "1025 Koser Road, Mount Joy, PA 17552",
        lat: 40.096009,
        lng: -76.512711,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs423',
        zone: "Southeast",
        county: "Lancaster",
        name: "Elizabethtown Area SHS",
        district: "Elizabethtown Area SD",
        address: "600 E High St, Elizabethtown, PA 17022",
        lat: 40.155968,
        lng: -76.594184,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs424',
        zone: "Southeast",
        county: "Lancaster",
        name: "Ephrata MS",
        district: "Ephrata Area SD",
        address: "957 Hammon Ave, Ephrata, PA 17522",
        lat: 40.184634,
        lng: -76.194283,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs425',
        zone: "Southeast",
        county: "Lancaster",
        name: "Ephrata SHS",
        district: "Ephrata Area SD",
        address: "803 Oak Blvd, Ephrata, PA 17522",
        lat: 40.179882,
        lng: -76.191321,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs426',
        zone: "Southeast",
        county: "Lancaster",
        name: "Garden Spot SHS",
        district: "Eastern Lancaster County SD",
        address: "669 E Main St, New Holland, PA 17557",
        lat: 40.111459,
        lng: -76.06967,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs427',
        zone: "Southeast",
        county: "Lancaster",
        name: "Hempfield SHS",
        district: "Hempfield SD",
        address: "200 Stanley Ave, Landisville, PA 17538",
        lat: 40.0917,
        lng: -76.4139,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs428',
        zone: "Southeast",
        county: "Lancaster",
        name: "Jackson MS",
        district: "Lancaster SD",
        address: "431 S Ann St, Lancaster, PA 17602",
        lat: 40.03277,
        lng: -76.293141,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs429',
        zone: "Southeast",
        county: "Lancaster",
        name: "La Academia Partnership CS",
        district: "La Academia Partnership CS",
        address: "30 N Ann Street, Lancaster, PA 17602",
        lat: 40.039982,
        lng: -76.295684,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs430',
        zone: "Southeast",
        county: "Lancaster",
        name: "Lampeter-Strasburg SHS",
        district: "Lampeter-Strasburg SD",
        address: "1600 Book Rd, Lampeter, PA 17537",
        lat: 39.9925,
        lng: -76.2332,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs431',
        zone: "Southeast",
        county: "Lancaster",
        name: "Lancaster County Career and Technology Center - Brownstown",
        district: "Lancaster County Career and Technology Center",
        address: "231 Snyder Road, Ephrata, PA 17522",
        lat: 40.1341,
        lng: -76.1933,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs432',
        zone: "Southeast",
        county: "Lancaster",
        name: "Lancaster County Career and Technology Center - Mt Joy",
        district: "Lancaster County Career and Technology Center",
        address: "432 Old Market St, Mount Joy, PA 17552",
        lat: 40.116608,
        lng: -76.507481,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs433',
        zone: "Southeast",
        county: "Lancaster",
        name: "Lancaster County Career and Technology Center - Willow St",
        district: "Lancaster County Career and Technology Center",
        address: "1730 Hans Herr Drive, Willow Street, PA 17854",
        lat: 39.9848,
        lng: -76.2664,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs434',
        zone: "Southeast",
        county: "Lancaster",
        name: "Manheim Central MS",
        district: "Manheim Central SD",
        address: "261 White Oak Rd, Manheim, PA 17545",
        lat: 40.175289,
        lng: -76.386961,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs435',
        zone: "Southeast",
        county: "Lancaster",
        name: "Manheim Central SHS",
        district: "Manheim Central SD",
        address: "400 Adele Ave, Manheim, PA 17545",
        lat: 40.1713,
        lng: -76.3926,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs436',
        zone: "Southeast",
        county: "Lancaster",
        name: "Manheim Twp HS",
        district: "Manheim Township SD",
        address: "School Road, Lancaster, PA 17601",
        lat: 40.1027,
        lng: -76.2993,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs437',
        zone: "Southeast",
        county: "Lancaster",
        name: "Manheim Twp MS",
        district: "Manheim Township SD",
        address: "School Road, Lancaster, PA 17601",
        lat: 40.1047,
        lng: -76.2997,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs438',
        zone: "Southeast",
        county: "Lancaster",
        name: "McCaskey Campus",
        district: "Lancaster SD",
        address: "445 N Reservoir St, Lancaster, PA 17602",
        lat: 40.048075,
        lng: -76.29047,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs439',
        zone: "Southeast",
        county: "Lancaster",
        name: "Penn Manor HS",
        district: "Penn Manor SD",
        address: "East Cottage Avenue, Millersville, PA 17551",
        lat: 40.001583,
        lng: -76.349617,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs440',
        zone: "Southeast",
        county: "Lancaster",
        name: "Pequea Valley HS",
        district: "Pequea Valley SD",
        address: "4033 E Newport Rd, Kinzers, PA 17535",
        lat: 40.0209,
        lng: -76.0663,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs441',
        zone: "Southeast",
        county: "Lancaster",
        name: "Phoenix Academy",
        district: "Lancaster SD",
        address: "630 Rockland St, Lancaster, PA 17602",
        lat: 40.032202,
        lng: -76.296914,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs442',
        zone: "Southeast",
        county: "Lancaster",
        name: "Reynolds MS",
        district: "Lancaster SD",
        address: "605 W Walnut St, Lancaster, PA 17603",
        lat: 40.041969,
        lng: -76.318751,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs443',
        zone: "Southeast",
        county: "Lancaster",
        name: "Solanco HS",
        district: "Solanco SD",
        address: "585 Solanco Rd, Quarryville, PA 17566",
        lat: 39.8669,
        lng: -76.1541,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs444',
        zone: "Southeast",
        county: "Lancaster",
        name: "Warwick MS",
        district: "Warwick SD",
        address: "401 Maple St, Lititz, PA 17543",
        lat: 40.15749,
        lng: -76.319709,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs445',
        zone: "Southeast",
        county: "Lancaster",
        name: "Warwick SHS",
        district: "Warwick SD",
        address: "301 W Orange St, Lititz, PA 17543",
        lat: 40.1555,
        lng: -76.3152,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs446',
        zone: "Southeast",
        county: "Montgomery",
        name: "Abington SHS",
        district: "Abington SD",
        address: "900 Highland Avenue, Abington, PA 19001",
        lat: 40.112,
        lng: -75.1316,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs447',
        zone: "Southeast",
        county: "Montgomery",
        name: "Agora Cyber CS",
        district: "Agora Cyber CS",
        address: "1018 West 8th Avenue, King of Prussia, PA 19406",
        lat: 40.100036,
        lng: -75.414557,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs448',
        zone: "Southeast",
        county: "Montgomery",
        name: "Central Montco Technical High School",
        district: "Central Montco Technical HS",
        address: "821 Plymouth Road, Plymouth Meeting, PA 19462",
        lat: 40.1258,
        lng: -75.3141,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs449',
        zone: "Southeast",
        county: "Montgomery",
        name: "Cheltenham HS",
        district: "Cheltenham SD",
        address: "500 Rices Mill Rd, Wyncote, PA 19095",
        lat: 40.0868,
        lng: -75.1603,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs450',
        zone: "Southeast",
        county: "Montgomery",
        name: "Eastern Center for Arts and Technology",
        district: "Eastern Center for Arts and Technology",
        address: "3075 Terwood Rd, Willow Grove, PA 19090",
        lat: 40.158992,
        lng: -75.10847,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs451',
        zone: "Southeast",
        county: "Montgomery",
        name: "Harriton SHS",
        district: "Lower Merion SD",
        address: "600 N Ithan Ave, Rosemont, PA 19010",
        lat: 40.042728,
        lng: -75.316914,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs452',
        zone: "Southeast",
        county: "Montgomery",
        name: "Hatboro-Horsham SHS",
        district: "Hatboro-Horsham SD",
        address: "899 Horsham Road, Horsham, PA 19044",
        lat: 40.197218,
        lng: -75.163698,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs453',
        zone: "Southeast",
        county: "Montgomery",
        name: "Jenkintown Middle/High School",
        district: "Jenkintown SD",
        address: "West and Highlands Avenues, Jenkintown, PA 19046",
        lat: 40.095469,
        lng: -75.133211,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs454',
        zone: "Southeast",
        county: "Montgomery",
        name: "Lower Merion HS",
        district: "Lower Merion SD",
        address: "315 E Montgomery Ave, Ardmore, PA 19003",
        lat: 40.0102,
        lng: -75.2798,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs455',
        zone: "Southeast",
        county: "Montgomery",
        name: "Lower Moreland HS",
        district: "Lower Moreland Township SD",
        address: "545 Red Lion Rd, Huntingdon Valley, PA 19006",
        lat: 40.12386,
        lng: -75.058134,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs456',
        zone: "Southeast",
        county: "Montgomery",
        name: "Methacton HS",
        district: "Methacton SD",
        address: "1005 Kriebel Mill Road, Eagleville, PA 19403",
        lat: 40.1756,
        lng: -75.3978,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs457',
        zone: "Southeast",
        county: "Montgomery",
        name: "Norristown Area HS",
        district: "Norristown Area SD",
        address: "1900 Eagle Dr, Norristown, PA 19403",
        lat: 40.146996,
        lng: -75.361034,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs458',
        zone: "Southeast",
        county: "Montgomery",
        name: "North Montco Technical Career Center",
        district: "North Montco Technical Career Center",
        address: "1265 Sumneytown Pike, Lansdale, PA 19446",
        lat: 40.2359,
        lng: -75.3198,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs459',
        zone: "Southeast",
        county: "Montgomery",
        name: "North Penn SHS",
        district: "North Penn SD",
        address: "1340 S Valley Forge Rd, Lansdale, PA 19446",
        lat: 40.2353,
        lng: -75.3154,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs460',
        zone: "Southeast",
        county: "Montgomery",
        name: "Pennbrook MS",
        district: "North Penn SD",
        address: "1201 East Walnut Street, North Wales, PA 19454",
        lat: 40.2208,
        lng: -75.2688,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs461',
        zone: "Southeast",
        county: "Montgomery",
        name: "Penndale MS",
        district: "North Penn SD",
        address: "400 Penn St, Lansdale, PA 19446",
        lat: 40.2356,
        lng: -75.2792,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs462',
        zone: "Southeast",
        county: "Montgomery",
        name: "Pennfield MS",
        district: "North Penn SD",
        address: "726 Forty Foot Rd, Hatfield, PA 19440",
        lat: 40.273,
        lng: -75.3114,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs463',
        zone: "Southeast",
        county: "Montgomery",
        name: "Pennsylvania Virtual CS",
        district: "Pennsylvania Virtual CS",
        address: "630 Park Avenue, King of Prussia, PA 19406",
        lat: 40.093685,
        lng: -75.409137,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs464',
        zone: "Southeast",
        county: "Montgomery",
        name: "Perkiomen Valley HS",
        district: "Perkiomen Valley SD",
        address: "509 Gravel Rd, Collegeville, PA 19426",
        lat: 40.2193,
        lng: -75.4565,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs465',
        zone: "Southeast",
        county: "Montgomery",
        name: "Plymouth-Whitemarsh SHS",
        district: "Colonial SD",
        address: "201 E Germantown Pike, Plymouth Meeting, PA 19462",
        lat: 40.0994,
        lng: -75.27,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs466',
        zone: "Southeast",
        county: "Montgomery",
        name: "Pottsgrove SHS",
        district: "Pottsgrove SD",
        address: "1345 Kauffman Rd, Pottstown, PA 19464",
        lat: 40.2641,
        lng: -75.6209,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs467',
        zone: "Southeast",
        county: "Montgomery",
        name: "Pottstown HS",
        district: "Pottstown SD",
        address: "750 N Washington St, Pottstown, PA 19464",
        lat: 40.2533,
        lng: -75.6346,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs468',
        zone: "Southeast",
        county: "Montgomery",
        name: "Roosevelt Campus of the Norristown Area HS",
        district: "Norristown Area SD",
        address: "1161 Markley St, Norristown, PA 19401",
        lat: 40.124645,
        lng: -75.341444,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs469',
        zone: "Southeast",
        county: "Montgomery",
        name: "Souderton Area HS",
        district: "Souderton Area SD",
        address: "625 Lower Road, Souderton, PA 18964",
        lat: 40.29652,
        lng: -75.3542,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs470',
        zone: "Southeast",
        county: "Montgomery",
        name: "Spring-Ford MS 7th Grade Ctr",
        district: "Spring-Ford Area SD",
        address: "833 South Lewis Road, Royersford, PA 19468",
        lat: 40.188401,
        lng: -75.514388,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs471',
        zone: "Southeast",
        county: "Montgomery",
        name: "Spring-Ford SHS 9-12 Ctr",
        district: "Spring-Ford Area SD",
        address: "350 S Lewis Rd, Royersford, PA 19468",
        lat: 40.190138,
        lng: -75.526024,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs472',
        zone: "Southeast",
        county: "Montgomery",
        name: "Springfield Twp HS",
        district: "Springfield Township SD",
        address: "1801 E Paper Mill Rd, Erdenheim, PA 19038",
        lat: 40.1028,
        lng: -75.1972,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs473',
        zone: "Southeast",
        county: "Montgomery",
        name: "Upper Dublin HS",
        district: "Upper Dublin SD",
        address: "800 Loch Alsh Ave, Fort Washington, PA 19034",
        lat: 40.153,
        lng: -75.1998,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs474',
        zone: "Southeast",
        county: "Montgomery",
        name: "Upper Merion Area HS",
        district: "Upper Merion Area SD",
        address: "465 Crossfield Rd, King of Prussia, PA 19406",
        lat: 40.097239,
        lng: -75.381638,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs475',
        zone: "Southeast",
        county: "Montgomery",
        name: "Upper Moreland HS",
        district: "Upper Moreland Township SD",
        address: "3000 Terwood Road, Willow Grove, PA 19090",
        lat: 40.1556,
        lng: -75.1084,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs476',
        zone: "Southeast",
        county: "Montgomery",
        name: "Upper Perkiomen HS",
        district: "Upper Perkiomen SD",
        address: "2 Walt Rd, Pennsburg, PA 18073",
        lat: 40.38099,
        lng: -75.490475,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs477',
        zone: "Southeast",
        county: "Montgomery",
        name: "Western Montgomery Career and Technology Center",
        district: "Western Montgomery Career and Technology Center",
        address: "77 Graterford Rd, Limerick, PA 19468",
        lat: 40.2365,
        lng: -75.5079,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs478',
        zone: "Southeast",
        county: "Montgomery",
        name: "Wissahickon SHS",
        district: "Wissahickon SD",
        address: "521 Houston Rd, Ambler, PA 19002",
        lat: 40.1719,
        lng: -75.2278,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs479',
        zone: "Southeast",
        county: "Philadelphia",
        name: "ASPIRA Bilingual Cyber CS",
        district: "ASPIRA Bilingual Cyber CS",
        address: "6301 N. 2nd Street, Philadelphia, PA 19120",
        lat: 40.046789,
        lng: -75.121873,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs480',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Academy at Palumbo",
        district: "Philadelphia City SD",
        address: "1100 Catharine St, Philadelphia, PA 19147",
        lat: 39.94,
        lng: -75.1618,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs481',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Arts Academy at Benjamin Rush",
        district: "Philadelphia City SD",
        address: "11081 Knights Rd, Philadelphia, PA 19154",
        lat: 40.082741,
        lng: -74.973869,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs482',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Bartram John - Main",
        district: "Philadelphia City SD",
        address: "2401 S 67th St, Philadelphia, PA 19142",
        lat: 39.921825,
        lng: -75.233847,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs483',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Belmont CS",
        district: "Belmont CS",
        address: "4030 Brown Street, Philadelphia, PA 19104",
        lat: 39.967054,
        lng: -75.204655,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs484',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Bodine William W HS",
        district: "Philadelphia City SD",
        address: "1101 N 4th St, Philadelphia, PA 19123",
        lat: 39.9681,
        lng: -75.1432,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs485',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Boys' Latin of Philadelphia CS",
        district: "Boys' Latin of Philadelphia CS",
        address: "5501 Cedar Avenue, Philadelphia, PA 19143",
        lat: 39.9518,
        lng: -75.2334,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs486',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Building 21",
        district: "Philadelphia City SD",
        address: "6501 Limekiln Pike, Philadelphia, PA 19138",
        lat: 40.05363,
        lng: -75.152541,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs487',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Central HS",
        district: "Philadelphia City SD",
        address: "1700 W Olney Ave, Philadelphia, PA 19141",
        lat: 40.0375,
        lng: -75.1501,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs488',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Community Academy of Philadelphia CS",
        district: "Community Academy of Philadelphia CS",
        address: "1100 East Erie Ave, Philadelphia, PA 19124",
        lat: 40.0045,
        lng: -75.1067,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs489',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Creative and Performing Arts",
        district: "Philadelphia City SD",
        address: "901 S Broad St, Philadelphia, PA 19147",
        lat: 39.9394,
        lng: -75.1655,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs490',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Dobbins Area Vocational-Technical High School",
        district: "Philadelphia City SD",
        address: "2150 West Lehigh Avenue, Philadelphia, PA 19132",
        lat: 39.995,
        lng: -75.1669,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs491',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Edison HS/Fareira Skills",
        district: "Philadelphia City SD",
        address: "151 West Luzerne Street, Philadelphia, PA 19140",
        lat: 40.0122,
        lng: -75.1293,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs492',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Esperanza Academy CS",
        district: "Esperanza Academy CS",
        address: "301 W Hunting Park Avenue, Philadelphia, PA 19140",
        lat: 40.0151,
        lng: -75.1332,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs493',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Esperanza Cyber CS",
        district: "Esperanza Cyber CS",
        address: "4261 N 5th Street, Philadelphia, PA 19140",
        lat: 40.016,
        lng: -75.1339,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs494',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Fels Samuel HS",
        district: "Philadelphia City SD",
        address: "5500 Langdon Street, Philadelphia, PA 19111",
        lat: 40.036534,
        lng: -75.092611,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs495',
        zone: "Southeast",
        county: "Philadelphia",
        name: "First Philadelphia Preparatory CS",
        district: "First Philadelphia Preparatory CS",
        address: "4300 Tacony St, Philadelphia, PA 19124",
        lat: 40.007789,
        lng: -75.080451,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs496',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Frankford HS",
        district: "Philadelphia City SD",
        address: "5000 Oxford Ave, Philadelphia, PA 19124",
        lat: 40.0216,
        lng: -75.0854,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs497',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Franklin Benjamin HS",
        district: "Philadelphia City SD",
        address: "550 N Broad St, Philadelphia, PA 19130",
        lat: 39.9637,
        lng: -75.1621,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs498',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Franklin LC",
        district: "Philadelphia City SD",
        address: "616 N 15th St, Philadelphia, PA 19130",
        lat: 39.9651,
        lng: -75.1631,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs499',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Franklin Towne CHS",
        district: "Franklin Towne CHS",
        address: "5301 Tacony St Building 108, Philadelphia, PA 19137",
        lat: 40.00788,
        lng: -75.06503,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs500',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Freire CS",
        district: "Freire CS",
        address: "2027 Chestnut Street, Philadelphia, PA 19103",
        lat: 39.952402,
        lng: -75.174451,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs501',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Furness Horace HS",
        district: "Philadelphia City SD",
        address: "1900 S 3rd St, Philadelphia, PA 19148",
        lat: 39.9238,
        lng: -75.1509,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs502',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Gamp",
        district: "Philadelphia City SD",
        address: "23rd and Ritner Sts, Philadelphia, PA 19145",
        lat: 39.9221,
        lng: -75.1831,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs503',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Girls HS",
        district: "Philadelphia City SD",
        address: "1400 W Olney Ave, Philadelphia, PA 19141",
        lat: 40.0384,
        lng: -75.1462,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs504',
        zone: "Southeast",
        county: "Philadelphia",
        name: "HS of Engineering & Science",
        district: "Philadelphia City SD",
        address: "1600 W Norris St, Philadelphia, PA 19121",
        lat: 39.9835,
        lng: -75.1615,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs505',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Hill Freedman World Academy",
        district: "Philadelphia City SD",
        address: "1100 E. Mt. Pleasant Ave., Philadelphia, PA 19150",
        lat: 40.07103,
        lng: -75.174811,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs506',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Imhotep Institute CHS",
        district: "Imhotep Institute CHS",
        address: "6201 N. 21st Street, Philadelphia, PA 19138",
        lat: 40.0493,
        lng: -75.1549,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs507',
        zone: "Southeast",
        county: "Philadelphia",
        name: "KIPP DuBois CS",
        district: "KIPP DuBois CS",
        address: "5070 Parkside Avenue, Philadelphia, PA 19131",
        lat: 39.98,
        lng: -75.221122,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs508',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Kensington Creative & Performing Arts HS",
        district: "Philadelphia City SD",
        address: "1901 N. Front St, Philadelphia, PA 19122",
        lat: 39.9778,
        lng: -75.1333,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs509',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Kensington HS",
        district: "Philadelphia City SD",
        address: "2501 Coral St, Philadelphia, PA 19125",
        lat: 39.984302,
        lng: -75.126458,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs510',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Kensington Health Sciences",
        district: "Philadelphia City SD",
        address: "2463 Emerald St, Philadelphia, PA 19125",
        lat: 39.9846,
        lng: -75.1282,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs511',
        zone: "Southeast",
        county: "Philadelphia",
        name: "King Martin Luther HS",
        district: "Philadelphia City SD",
        address: "6100 Stenton Ave, Philadelphia, PA 19138",
        lat: 40.0564,
        lng: -75.1615,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs512',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Lankenau HS",
        district: "Philadelphia City SD",
        address: "201 Spring Lane, Philadelphia, PA 19128",
        lat: 40.0624,
        lng: -75.2526,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs513',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Lincoln HS",
        district: "Philadelphia City SD",
        address: "3201 Ryan Ave, Philadelphia, PA 19136",
        lat: 40.044097,
        lng: -75.042461,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs514',
        zone: "Southeast",
        county: "Philadelphia",
        name: "MaST Community CS II",
        district: "MaST Community CS II",
        address: "6238 Rising Sun Avenue, Philadelphia, PA 19111",
        lat: 40.048267,
        lng: -75.097222,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs515',
        zone: "Southeast",
        county: "Philadelphia",
        name: "MaST Community CS III",
        district: "MaST Community CS III",
        address: "1 Crown Way (12345 Roosevelt Blvd), Philadelphia, PA 19154",
        lat: 40.109451,
        lng: -74.991696,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs516',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Mariana Bracetti Academy CS",
        district: "Mariana Bracetti Academy CS",
        address: "1840 Torresdale Ave, Philadelphia, PA 19124",
        lat: 40.00561,
        lng: -75.09386,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs517',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Maritime Academy CS",
        district: "Maritime Academy CS",
        address: "2275 Bridge Street, Philadelphia, PA 19137",
        lat: 40.008199,
        lng: -75.066156,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs518',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Mastbaum Jules E Area Vocational-Technical School",
        district: "Philadelphia City SD",
        address: "3116 Frankford Avenue, Philadelphia, PA 19134",
        lat: 39.9925,
        lng: -75.1121,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs519',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Masterman Julia R Sec Sch",
        district: "Philadelphia City SD",
        address: "1699 Spring Garden St, Philadelphia, PA 19130",
        lat: 39.9635,
        lng: -75.1658,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs520',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Mastery CHS-Lenfest Campus",
        district: "Mastery CHS-Lenfest Campus",
        address: "35 S. 4th Street, Philadelphia, PA 19106",
        lat: 39.9496,
        lng: -75.1472,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs521',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Mastery CS - Shoemaker Campus",
        district: "Mastery CS-Shoemaker Campus",
        address: "5301 Media Street, Philadelphia, PA 19131",
        lat: 39.9761,
        lng: -75.2286,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs522',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Mastery CS -Thomas Campus",
        district: "Mastery CS-Thomas Campus",
        address: "927 Johnston St, Philadelphia, PA 19148",
        lat: 39.9147,
        lng: -75.1636,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs523',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Mastery CS-Gratz Campus",
        district: "Mastery CS-Gratz Campus",
        address: "1798 West Hunting Park Avenue, Philadelphia, PA 19140",
        lat: 40.014137,
        lng: -75.155828,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs524',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Mastery CS-Hardy Williams",
        district: "Mastery CS-Hardy Williams",
        address: "5400 Warrington Street, Philadelphia, PA 19143",
        lat: 39.94171,
        lng: -75.226543,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs525',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Mastery CS-Pickett Campus",
        district: "Mastery CS-Pickett Campus",
        address: "5700 Wayne Avenue, Philadelphia, PA 19144",
        lat: 40.032161,
        lng: -75.180554,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs526',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Mathematics Science & Technology Community CS",
        district: "Mathematics Science & Technology Community CS",
        address: "1800 E Byberry Rd, Philadelphia, PA 19116",
        lat: 40.1136,
        lng: -75.0062,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs527',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Motivation HS",
        district: "Philadelphia City SD",
        address: "5900 Baltimore Ave, Philadelphia, PA 19143",
        lat: 39.944603,
        lng: -75.242628,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs528',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Multicultural Academy CS",
        district: "Multicultural Academy CS",
        address: "3821 N. Broad St., Philadelphia, PA 19140",
        lat: 40.011463,
        lng: -75.150131,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs529',
        zone: "Southeast",
        county: "Philadelphia",
        name: "National Constitution Center HS",
        district: "Philadelphia City SD",
        address: "18 S 7th St, Philadelphia, PA 19106",
        lat: 39.9503,
        lng: -75.1524,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs530',
        zone: "Southeast",
        county: "Philadelphia",
        name: "New Foundations CS",
        district: "New Foundations CS",
        address: "8001 Torresdale Ave, Philadelphia, PA 19136",
        lat: 40.0351,
        lng: -75.0242,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs531',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Northeast HS",
        district: "Philadelphia City SD",
        address: "1601 Cottman Ave, Philadelphia, PA 19111",
        lat: 40.0559,
        lng: -75.071,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs532',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Olney HS",
        district: "Philadelphia City SD",
        address: "100 W Duncannon Ave, Philadephia, PA 19120",
        lat: 40.028764,
        lng: -75.12384,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs533',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Overbrook HS",
        district: "Philadelphia City SD",
        address: "5898 Lancaster Ave, Philadelphia, PA 19131",
        lat: 39.9811,
        lng: -75.2385,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs534',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Parkway Center City Middle College",
        district: "Philadelphia City SD",
        address: "540 N 13th Street, Philadelphia, PA 19123",
        lat: 39.962919,
        lng: -75.159519,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs535',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Parkway Northwest",
        district: "Philadelphia City SD",
        address: "6200 Crittenden St., Philadelphia, PA 19138",
        lat: 40.056419,
        lng: -75.165367,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs536',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Parkway West",
        district: "Philadelphia City SD",
        address: "4725 Fairmont Ave, Philadelphia, PA 19139",
        lat: 39.964735,
        lng: -75.215878,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs537',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Penn Treaty Sch",
        district: "Philadelphia City SD",
        address: "600 E Thompson St, Philadelphia, PA 19125",
        lat: 39.9728,
        lng: -75.1272,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs538',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Philadelphia Academy CS",
        district: "Philadelphia Academy CS",
        address: "11000 Roosevelt Blvd, Philadelphia, PA 19116",
        lat: 40.103946,
        lng: -75.009836,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs539',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Philadelphia Electrical & Technology CHS",
        district: "Philadelphia Electrical & Technology CHS",
        address: "1709 Benjamin Franklin Parkway, Philadelphia, PA 19103",
        lat: 39.956667,
        lng: -75.168191,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs540',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Philadelphia Learning Academy - North",
        district: "Philadelphia City SD",
        address: "4224 N Front St, Philadelphia, PA 19140",
        lat: 40.015417,
        lng: -75.126757,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs541',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Philadelphia Learning Academy - West",
        district: "Philadelphia City SD",
        address: "4300 Westminster Ave, Philadelphia, PA 19104",
        lat: 39.969374,
        lng: -75.210677,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs542',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Philadelphia Military Academy at Elverson",
        district: "Philadelphia City SD",
        address: "2118-2160 N 13th Street, Philadelphia, PA 19122",
        lat: 39.9857,
        lng: -75.1544,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs543',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Philadelphia Performing Arts CS",
        district: "Philadelphia Performing Arts CS",
        address: "2600 S Broad Street, Philadelphia, PA 19145",
        lat: 39.920017,
        lng: -75.170265,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs544',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Preparatory CS of Mathematics Science Tech and Careers",
        district: "Preparatory CS of Mathematics Science Tech and Careers",
        address: "1928 Point Breeze Avenue, Philadelphia, PA 19145",
        lat: 39.9285,
        lng: -75.1868,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs545',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Randolph A. Philip Area Vocational-Technical High School",
        district: "Philadelphia City SD",
        address: "3101 Henry Avenue, Philadelphia, PA 19129",
        lat: 40.009,
        lng: -75.1792,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs546',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Robeson HS for Human Services",
        district: "Philadelphia City SD",
        address: "4125 Ludlow St, Philadelphia, PA 19104",
        lat: 39.957,
        lng: -75.2057,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs547',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Roxborough HS",
        district: "Philadelphia City SD",
        address: "6498 Ridge Ave, Philadelphia, PA 19128",
        lat: 40.0376,
        lng: -75.2228,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs548',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Sankofa Freedom Academy CS",
        district: "Sankofa Freedom Academy CS",
        address: "2501 Kensington Avenue, Philadelphia, PA 19124",
        lat: 39.986995,
        lng: -75.128659,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs549',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Saul W B Agricultural School",
        district: "Philadelphia City SD",
        address: "7100 Henry Avenue, Philadelphia, PA 19128",
        lat: 40.0493,
        lng: -75.2215,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs550',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Sayre William L MS",
        district: "Philadelphia City SD",
        address: "5800 Walnut St, Philadelphia, PA 19139",
        lat: 39.9577,
        lng: -75.2387,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs551',
        zone: "Southeast",
        county: "Philadelphia",
        name: "School of the Future",
        district: "Philadelphia City SD",
        address: "4021 Parkside Ave, Philadelphia, PA 19104",
        lat: 39.9753,
        lng: -75.2035,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs552',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Science Leadership Academy",
        district: "Philadelphia City SD",
        address: "1482 Green St, Philadelphia, PA 19130",
        lat: 39.964468,
        lng: -75.162306,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs553',
        zone: "Southeast",
        county: "Philadelphia",
        name: "South Philadelphia HS",
        district: "Philadelphia City SD",
        address: "2101 S Broad St, Philadelphia, PA 19148",
        lat: 39.9234,
        lng: -75.1682,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs554',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Strawberry Mansion HS",
        district: "Philadelphia City SD",
        address: "3133 Ridge Ave, Philadelphia, PA 19132",
        lat: 39.9902,
        lng: -75.1839,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs555',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Swenson Arts and Technology High School",
        district: "Philadelphia City SD",
        address: "2750 Red Lion Road, Philadelphia, PA 19114",
        lat: 40.0923,
        lng: -75.0143,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs556',
        zone: "Southeast",
        county: "Philadelphia",
        name: "TECH Freire CS",
        district: "TECH Freire CS",
        address: "2221 North Broad Street, Philadelphia, PA 19132",
        lat: 39.98693,
        lng: -75.155553,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs557',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Tacony Academy CS",
        district: "Tacony Academy CS",
        address: "1300 Rhawn Street, Philadelphia, PA 19111",
        lat: 40.0671,
        lng: -75.0662,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs558',
        zone: "Southeast",
        county: "Philadelphia",
        name: "The Linc",
        district: "Philadelphia City SD",
        address: "122 W Erie Ave, Philadelphia, PA 19140",
        lat: 40.006624,
        lng: -75.130209,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs559',
        zone: "Southeast",
        county: "Philadelphia",
        name: "The SD of Philadelphia Virtual Academy",
        district: "Philadelphia City SD",
        address: "440 North Broad St, Philadelphia, PA 19130",
        lat: 39.961,
        lng: -75.1626,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs560',
        zone: "Southeast",
        county: "Philadelphia",
        name: "The Science Leadership Academy at Beeber",
        district: "Philadelphia City SD",
        address: "5925 Malvern Ave, Philadelphia, PA 19131",
        lat: 39.986548,
        lng: -75.24218,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs561',
        zone: "Southeast",
        county: "Philadelphia",
        name: "The U School: Innovative Lab",
        district: "Philadelphia City SD",
        address: "2000 N 7th St, Philadelphia, PA 19122",
        lat: 39.98221,
        lng: -75.146191,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs562',
        zone: "Southeast",
        county: "Philadelphia",
        name: "The Workshop School",
        district: "Philadelphia City SD",
        address: "221 S Hanson St, Philadelphia, PA 19139",
        lat: 39.955195,
        lng: -75.218596,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs563',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Universal Audenried CS",
        district: "Universal Audenried CS",
        address: "3301 Tasker Street, Philadelphia, PA 19145",
        lat: 39.9339,
        lng: -75.1986,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs564',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Vaux HS: A Big Picture School",
        district: "Philadelphia City SD",
        address: "2300 W Master St, Philadelphia, PA 19121",
        lat: 39.97628,
        lng: -75.174261,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs565',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Washington George HS",
        district: "Philadelphia City SD",
        address: "10175 Bustleon Avenue, Philadelphia, PA 19116",
        lat: 40.1057,
        lng: -75.0261,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs566',
        zone: "Southeast",
        county: "Philadelphia",
        name: "West Philadelphia HS",
        district: "Philadelphia City SD",
        address: "4901 Chestnut St, Philadelphia, PA 19139",
        lat: 39.95841,
        lng: -75.21955,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs567',
        zone: "Southeast",
        county: "Philadelphia",
        name: "Widener Memorial Sch",
        district: "Philadelphia City SD",
        address: "1450 W Olney Ave, Philadelphia, PA 19141",
        lat: 40.0372,
        lng: -75.1471,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs568',
        zone: "Southeast",
        county: "Philadelphia",
        name: "YouthBuild Phila CS",
        district: "Youth Build Phila CS",
        address: "2309 N Broad St, Philadelphia, PA 19132",
        lat: 39.988242,
        lng: -75.155315,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs569',
        zone: "Southwest",
        county: "Allegheny",
        name: "A W Beattie Career Center",
        district: "A W Beattie Career Center",
        address: "9600 Babcock Boulevard, Allison Park, PA 15101",
        lat: 40.5791,
        lng: -80.006,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs570',
        zone: "Southwest",
        county: "Allegheny",
        name: "Avonworth HS",
        district: "Avonworth SD",
        address: "304 Josephs Lane, Pittsburgh, PA 15237",
        lat: 40.532313,
        lng: -80.078218,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs571',
        zone: "Southwest",
        county: "Allegheny",
        name: "Baldwin SHS",
        district: "Baldwin-Whitehall SD",
        address: "4653 Clairton Blvd, Pittsburgh, PA 15236",
        lat: 40.3556,
        lng: -79.9779,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs572',
        zone: "Southwest",
        county: "Allegheny",
        name: "Bethel Park HS",
        district: "Bethel Park SD",
        address: "309 Church Rd, Bethel Park, PA 15102",
        lat: 40.333626,
        lng: -80.041955,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs573',
        zone: "Southwest",
        county: "Allegheny",
        name: "Brentwood SHS",
        district: "Brentwood Borough SD",
        address: "3601 Brownsville Rd, Pittsburgh, PA 15227",
        lat: 40.374316,
        lng: -79.974136,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs574',
        zone: "Southwest",
        county: "Allegheny",
        name: "Carlynton JSHS",
        district: "Carlynton SD",
        address: "435 Kings Hwy, Carnegie, PA 15106",
        lat: 40.4249,
        lng: -80.0969,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs575',
        zone: "Southwest",
        county: "Allegheny",
        name: "Chartiers Valley HS",
        district: "Chartiers Valley SD",
        address: "50 Thoms Run Rd, Bridgeville, PA 15017",
        lat: 40.3789,
        lng: -80.1027,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs576',
        zone: "Southwest",
        county: "Allegheny",
        name: "City CHS",
        district: "City CHS",
        address: "201 Stanwix Street, Pittsburgh, PA 15222",
        lat: 40.440043,
        lng: -80.00508,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs577',
        zone: "Southwest",
        county: "Allegheny",
        name: "Clairton MS/HS",
        district: "Clairton City SD",
        address: "501 Waddell Ave, Clairton, PA 15025",
        lat: 40.294428,
        lng: -79.886053,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs578',
        zone: "Southwest",
        county: "Allegheny",
        name: "Cornell HS",
        district: "Cornell SD",
        address: "1099 Maple St, Coraopolis, PA 15108",
        lat: 40.508348,
        lng: -80.162898,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs579',
        zone: "Southwest",
        county: "Allegheny",
        name: "David B. Oliver Citywide Academy",
        district: "Pittsburgh SD",
        address: "2323 Brighton Rd, Pittsburgh, PA 15212",
        lat: 40.464327,
        lng: -80.024121,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs580',
        zone: "Southwest",
        county: "Allegheny",
        name: "Deer Lakes HS",
        district: "Deer Lakes SD",
        address: "163 East Union Rd, Cheswick, PA 15024",
        lat: 40.6203,
        lng: -79.851,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs581',
        zone: "Southwest",
        county: "Allegheny",
        name: "East Allegheny JSHS",
        district: "East Allegheny SD",
        address: "1150 Jacks Run Rd, North Versailles, PA 15137",
        lat: 40.365759,
        lng: -79.787103,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs582',
        zone: "Southwest",
        county: "Allegheny",
        name: "Elizabeth Forward SHS",
        district: "Elizabeth Forward SD",
        address: "1000 Weigles Hill Road, Elizabeth, PA 15037",
        lat: 40.2545,
        lng: -79.8562,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs583',
        zone: "Southwest",
        county: "Allegheny",
        name: "Environmental CS at Frick Park",
        district: "Environmental CS at Frick Park",
        address: "829 Milton Street, Pittsburgh, PA 15218",
        lat: 40.43595,
        lng: -79.896891,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs584',
        zone: "Southwest",
        county: "Allegheny",
        name: "Forbes Road Career and Technology Center",
        district: "Forbes Road Career and Technology Center",
        address: "607 Beatty Road, Monroeville, PA 15146",
        lat: 40.449,
        lng: -79.7487,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs585',
        zone: "Southwest",
        county: "Allegheny",
        name: "Fox Chapel Area HS",
        district: "Fox Chapel Area SD",
        address: "611 Field Club Rd, Pittsburgh, PA 15238",
        lat: 40.5188,
        lng: -79.8693,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs586',
        zone: "Southwest",
        county: "Allegheny",
        name: "Gateway SHS",
        district: "Gateway SD",
        address: "3000 Gateway Campus Blvd, Monroeville, PA 15146",
        lat: 40.4316,
        lng: -79.755,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs587',
        zone: "Southwest",
        county: "Allegheny",
        name: "Hampton HS",
        district: "Hampton Township SD",
        address: "2929 McCully Rd, Allison Park, PA 15101",
        lat: 40.5836,
        lng: -79.9404,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs588',
        zone: "Southwest",
        county: "Allegheny",
        name: "Highlands SHS",
        district: "Highlands SD",
        address: "1500 Pacific Ave, Natrona Heights, PA 15065",
        lat: 40.618,
        lng: -79.7266,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs589',
        zone: "Southwest",
        county: "Allegheny",
        name: "Keystone Oaks HS",
        district: "Keystone Oaks SD",
        address: "1000 Kelton Ave, Pittsburgh, PA 15216",
        lat: 40.3872,
        lng: -80.0303,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs590',
        zone: "Southwest",
        county: "Allegheny",
        name: "Life Male STEAM Academy CS",
        district: "Life Male STEAM Academy CS",
        address: "Penn Center East, Pittsburgh, PA 15235",
        lat: 40.425749,
        lng: -79.81136,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs591',
        zone: "Southwest",
        county: "Allegheny",
        name: "McKeesport Area SHS",
        district: "McKeesport Area SD",
        address: "1960 Eden Park Blvd, McKeesport, PA 15132",
        lat: 40.343904,
        lng: -79.831307,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs592',
        zone: "Southwest",
        county: "Allegheny",
        name: "Montour HS",
        district: "Montour SD",
        address: "223 Clever Rd, Mc Kees Rocks, PA 15136",
        lat: 40.4673,
        lng: -80.1187,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs593',
        zone: "Southwest",
        county: "Allegheny",
        name: "Moon Area SHS",
        district: "Moon Area SD",
        address: "8353 University Blvd, Moon Township, PA 15108",
        lat: 40.510398,
        lng: -80.219931,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs594',
        zone: "Southwest",
        county: "Allegheny",
        name: "Mt Lebanon SHS",
        district: "Mt Lebanon SD",
        address: "155 Cochran Rd, Pittsburgh, PA 15228",
        lat: 40.37521,
        lng: -80.050605,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs595',
        zone: "Southwest",
        county: "Allegheny",
        name: "North Allegheny HS",
        district: "North Allegheny SD",
        address: "10375 Perry Hwy, Wexford, PA 15090",
        lat: 40.603372,
        lng: -80.053564,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs596',
        zone: "Southwest",
        county: "Allegheny",
        name: "North Hills HS",
        district: "North Hills SD",
        address: "53 Rochester Rd, Pittsburgh, PA 15229",
        lat: 40.5262,
        lng: -80.0257,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs597',
        zone: "Southwest",
        county: "Allegheny",
        name: "Northgate MSHS",
        district: "Northgate SD",
        address: "589 Union Ave, Pittsburgh, PA 15202",
        lat: 40.5063,
        lng: -80.0566,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs598',
        zone: "Southwest",
        county: "Allegheny",
        name: "Parkway West Career and Technology Center",
        district: "Parkway West Career and Technology Center",
        address: "7101 Steubenville Pike, Oakdale, PA 15071",
        lat: 40.442749,
        lng: -80.177095,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs599',
        zone: "Southwest",
        county: "Allegheny",
        name: "Passport Academy CS",
        district: "Passport Academy CS",
        address: "933 Penn Avenue, Pittsburgh, PA 15222",
        lat: 40.444401,
        lng: -79.996958,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs600',
        zone: "Southwest",
        county: "Allegheny",
        name: "Penn Hills SHS",
        district: "Penn Hills SD",
        address: "309 Collins Drive, Pittsburgh, PA 15235",
        lat: 40.466235,
        lng: -79.815182,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs601',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pennsylvania Distance Learning CS",
        district: "Pennsylvania Distance Learning CS",
        address: "2605 Nicolson Road, Sewickley, PA 15143",
        lat: 40.611103,
        lng: -80.101124,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs602',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pine-Richland HS",
        district: "Pine-Richland SD",
        address: "700 Warrendale Rd, Gibsonia, PA 15044",
        lat: 40.6593,
        lng: -80.017,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs603',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Allderdice HS",
        district: "Pittsburgh SD",
        address: "2409 Shady Ave, Pittsburgh, PA 15217",
        lat: 40.4296,
        lng: -79.9193,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs604',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Brashear HS",
        district: "Pittsburgh SD",
        address: "590 Crane Ave, Pittsburgh, PA 15216",
        lat: 40.4186,
        lng: -80.0181,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs605',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh CAPA 6-12",
        district: "Pittsburgh SD",
        address: "111 9th St, Pittsburgh, PA 15222",
        lat: 40.445,
        lng: -79.9987,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs606',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Carrick HS",
        district: "Pittsburgh SD",
        address: "125 Parkfield St, Pittsburgh, PA 15210",
        lat: 40.391,
        lng: -79.9892,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs607',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Conroy",
        district: "Pittsburgh SD",
        address: "1398 Page St, Pittsburgh, PA 15233",
        lat: 40.4516,
        lng: -80.0251,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs608',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Milliones 6-12",
        district: "Pittsburgh SD",
        address: "3117 Centre Ave, Pittsburgh, PA 15219",
        lat: 40.4499,
        lng: -79.9625,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs609',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Obama 6-12",
        district: "Pittsburgh SD",
        address: "515 N. Highland Avenue, Pittsburgh, PA 15206",
        lat: 40.46844,
        lng: -79.922641,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs610',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Online Academy",
        district: "Pittsburgh SD",
        address: "341 S. Bellefield Avenue, Pittsburgh, PA 15213",
        lat: 40.44468,
        lng: -79.950661,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs611',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Perry HS",
        district: "Pittsburgh SD",
        address: "3875 Perrysville Ave, Pittsburgh, PA 15214",
        lat: 40.4888,
        lng: -80.0184,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs612',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Pioneer",
        district: "Pittsburgh SD",
        address: "775 Dunster St, Pittsburgh, PA 15226",
        lat: 40.4034,
        lng: -80.0082,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs613',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Science and Technology Academy 6-12",
        district: "Pittsburgh SD",
        address: "107 Thackeray St, Pittsburgh, PA 15213",
        lat: 40.4433,
        lng: -79.9579,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs614',
        zone: "Southwest",
        county: "Allegheny",
        name: "Pittsburgh Westinghouse",
        district: "Pittsburgh SD",
        address: "1101 N. Murtland Avenue, Pittsburgh, PA 15208",
        lat: 40.4609,
        lng: -79.9012,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs615',
        zone: "Southwest",
        county: "Allegheny",
        name: "Plum SHS",
        district: "Plum Borough SD",
        address: "900 Elicker Rd, Plum, PA 15239",
        lat: 40.5074,
        lng: -79.767,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs616',
        zone: "Southwest",
        county: "Allegheny",
        name: "Propel CS-Braddock Hills",
        district: "Propel CS-Braddock Hills",
        address: "1500 Yost Blvd, Pittsburgh, PA 15221",
        lat: 40.415,
        lng: -79.8531,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs617',
        zone: "Southwest",
        county: "Allegheny",
        name: "Propel CS-Homestead",
        district: "Propel CS-Homestead",
        address: "129 E 10th Ave, Homestead, PA 15120",
        lat: 40.4053,
        lng: -79.9105,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs618',
        zone: "Southwest",
        county: "Allegheny",
        name: "Propel CS-Montour",
        district: "Propel CS-Montour",
        address: "340 Bilmar Drive, Pittsburgh, PA 15205",
        lat: 40.4543,
        lng: -80.1061,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs619',
        zone: "Southwest",
        county: "Allegheny",
        name: "Quaker Valley HS",
        district: "Quaker Valley SD",
        address: "625 Beaver St, Leetsdale, PA 15056",
        lat: 40.5611,
        lng: -80.2033,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs620',
        zone: "Southwest",
        county: "Allegheny",
        name: "Riverview JSHS",
        district: "Riverview SD",
        address: "100 Hulton Rd, Oakmont, PA 15139",
        lat: 40.5256,
        lng: -79.8441,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs621',
        zone: "Southwest",
        county: "Allegheny",
        name: "Shaler Area HS",
        district: "Shaler Area SD",
        address: "381 Wible Run Rd, Pittsburgh, PA 15209",
        lat: 40.5155,
        lng: -79.9745,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs622',
        zone: "Southwest",
        county: "Allegheny",
        name: "South Allegheny HS",
        district: "South Allegheny SD",
        address: "2743 Washington Blvd, McKeesport, PA 15133",
        lat: 40.324155,
        lng: -79.867345,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs623',
        zone: "Southwest",
        county: "Allegheny",
        name: "South Fayette HS",
        district: "South Fayette Township SD",
        address: "3640 Old Oakdale Rd, McDonald, PA 15057",
        lat: 40.3752,
        lng: -80.1671,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs624',
        zone: "Southwest",
        county: "Allegheny",
        name: "South Park SHS",
        district: "South Park SD",
        address: "2005 Eagle Ridge Dr, South Park, PA 15129",
        lat: 40.299861,
        lng: -79.992015,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs625',
        zone: "Southwest",
        county: "Allegheny",
        name: "Spectrum CS",
        district: "Spectrum CS",
        address: "4369 Northern Pike, Monroeville, PA 15146",
        lat: 40.435116,
        lng: -79.746484,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs626',
        zone: "Southwest",
        county: "Allegheny",
        name: "Springdale JSHS",
        district: "Allegheny Valley SD",
        address: "501 Butler Rd, Springdale, PA 15144",
        lat: 40.5477,
        lng: -79.7823,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs627',
        zone: "Southwest",
        county: "Allegheny",
        name: "Steel Center for Career and Technical Education",
        district: "Steel Center for Career and Technical Education",
        address: "565 N. Lewis Run Road, Jefferson Hills, PA 15025",
        lat: 40.321776,
        lng: -79.937417,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs628',
        zone: "Southwest",
        county: "Allegheny",
        name: "Steel Valley SHS",
        district: "Steel Valley SD",
        address: "3113 Main St, Munhall, PA 15120",
        lat: 40.388463,
        lng: -79.897969,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs629',
        zone: "Southwest",
        county: "Allegheny",
        name: "Sto-Rox JSHS",
        district: "Sto-Rox SD",
        address: "1105 Valley St, McKees Rocks, PA 15136",
        lat: 40.4703,
        lng: -80.0745,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs630',
        zone: "Southwest",
        county: "Allegheny",
        name: "The New Academy CS",
        district: "The New Academy CS",
        address: "2500 Jonquil Way, Pittsburgh, PA 15203",
        lat: 40.415381,
        lng: -79.973769,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs631',
        zone: "Southwest",
        county: "Allegheny",
        name: "Thomas Jefferson HS",
        district: "West Jefferson Hills SD",
        address: "830 Old Clairton Rd, Jefferson Hills, PA 15025",
        lat: 40.297198,
        lng: -79.939191,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs632',
        zone: "Southwest",
        county: "Allegheny",
        name: "Upper Saint Clair HS",
        district: "Upper St. Clair SD",
        address: "1825 McLaughlin Run Rd, Pittsburgh, PA 15241",
        lat: 40.3348,
        lng: -80.0707,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs633',
        zone: "Southwest",
        county: "Allegheny",
        name: "Urban Pathways 6-12 CS",
        district: "Urban Pathways 6-12 CS",
        address: "914 Penn Avenue, Pittsburgh, PA 15222",
        lat: 40.443697,
        lng: -79.997337,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs634',
        zone: "Southwest",
        county: "Allegheny",
        name: "West Allegheny SHS",
        district: "West Allegheny SD",
        address: "205 W Allegheny Rd, Imperial, PA 15126",
        lat: 40.4489,
        lng: -80.2397,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs635',
        zone: "Southwest",
        county: "Allegheny",
        name: "West Mifflin Area HS",
        district: "West Mifflin Area SD",
        address: "91 Commonwealth Ave, West Mifflin, PA 15122",
        lat: 40.3818,
        lng: -79.8733,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs636',
        zone: "Southwest",
        county: "Allegheny",
        name: "Westinghouse Arts Academy CS",
        district: "Westinghouse Arts Academy CS",
        address: "320 Marguerite Avenue, Wilmerding, PA 15148",
        lat: 40.391472,
        lng: -79.808438,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs637',
        zone: "Southwest",
        county: "Allegheny",
        name: "Woodland Hills HS",
        district: "Woodland Hills SD",
        address: "2550 Greensburg Pike, Pittsburgh, PA 15221",
        lat: 40.4363,
        lng: -79.8562,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs638',
        zone: "Southwest",
        county: "Armstrong",
        name: "Apollo-Ridge HS",
        district: "Apollo-Ridge SD",
        address: "1825 State Route 56, Spring Church, PA 15686",
        lat: 40.605478,
        lng: -79.47414,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs639',
        zone: "Southwest",
        county: "Armstrong",
        name: "Armstrong JSHS",
        district: "Armstrong SD",
        address: "300 Buffington Dr, Kittanning, PA 16201",
        lat: 40.797634,
        lng: -79.507282,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs640',
        zone: "Southwest",
        county: "Armstrong",
        name: "Leechburg Area HS",
        district: "Leechburg Area SD",
        address: "215 1st St, Leechburg, PA 15656",
        lat: 40.628,
        lng: -79.6032,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs641',
        zone: "Southwest",
        county: "Armstrong",
        name: "Lenape Technical School",
        district: "Lenape Technical School",
        address: "2215 Chaplin Avenue, Ford City, PA 16226",
        lat: 40.767382,
        lng: -79.521036,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs642',
        zone: "Southwest",
        county: "Armstrong",
        name: "West Shamokin JSHS",
        district: "Armstrong SD",
        address: "178 Wolf Drive, Rural Valley, PA 16249",
        lat: 40.7943,
        lng: -79.2705,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs643',
        zone: "Southwest",
        county: "Beaver",
        name: "Aliquippa JSHS",
        district: "Aliquippa SD",
        address: "100 Harding Avenue, Aliquippa, PA 15001",
        lat: 40.61066,
        lng: -80.25861,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs644',
        zone: "Southwest",
        county: "Beaver",
        name: "Ambridge Area HS",
        district: "Ambridge Area SD",
        address: "909 Duss Avenue, Ambridge, PA 15003",
        lat: 40.5923,
        lng: -80.2264,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs645',
        zone: "Southwest",
        county: "Beaver",
        name: "Beaver Area SHS",
        district: "Beaver Area SD",
        address: "Gypsy Glen Rd, Beaver, PA 15009",
        lat: 40.6963,
        lng: -80.3191,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs646',
        zone: "Southwest",
        county: "Beaver",
        name: "Beaver County Career & Technology Center",
        district: "Beaver County Career & Technology Center",
        address: "145 Poplar Avenue, Monaca, PA 15061",
        lat: 40.653238,
        lng: -80.303596,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs647',
        zone: "Southwest",
        county: "Beaver",
        name: "Beaver Falls Area SHS",
        district: "Big Beaver Falls Area SD",
        address: "1701 8th Ave, Beaver Falls, PA 15010",
        lat: 40.759094,
        lng: -80.321574,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs648',
        zone: "Southwest",
        county: "Beaver",
        name: "Blackhawk HS",
        district: "Blackhawk SD",
        address: "500 Blackhawk Rd, Beaver Falls, PA 15010",
        lat: 40.765089,
        lng: -80.402335,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs649',
        zone: "Southwest",
        county: "Beaver",
        name: "Central Valley HS",
        district: "Central Valley SD",
        address: "160 Baker Road Ext, Monaca, PA 15061",
        lat: 40.660829,
        lng: -80.303779,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs650',
        zone: "Southwest",
        county: "Beaver",
        name: "Freedom Area SHS",
        district: "Freedom Area SD",
        address: "1190 Bulldog Dr, Freedom, PA 15042",
        lat: 40.678045,
        lng: -80.240599,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs651',
        zone: "Southwest",
        county: "Beaver",
        name: "Hopewell SHS",
        district: "Hopewell Area SD",
        address: "1215 Longvue Ave, Aliquippa, PA 15001",
        lat: 40.5884,
        lng: -80.2531,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs652',
        zone: "Southwest",
        county: "Beaver",
        name: "Lincoln Park Performing Arts CS",
        district: "Lincoln Park Performing Arts CS",
        address: "One Lincoln Park, Midland, PA 15059",
        lat: 40.6356,
        lng: -80.4496,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs653',
        zone: "Southwest",
        county: "Beaver",
        name: "Midland Innovation & Technology CS",
        district: "Midland Innovation & Technology CS",
        address: "7 South 12th Street, Midland, PA 15059",
        lat: 40.628482,
        lng: -80.449065,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs654',
        zone: "Southwest",
        county: "Beaver",
        name: "New Brighton Area HS",
        district: "New Brighton Area SD",
        address: "3202 43rd St, New Brighton, PA 15066",
        lat: 40.7356,
        lng: -80.3015,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs655',
        zone: "Southwest",
        county: "Beaver",
        name: "Pennsylvania Cyber CS",
        district: "Pennsylvania Cyber CS",
        address: "652 Midland Ave, Midland, PA 15059",
        lat: 40.63772,
        lng: -80.454571,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs656',
        zone: "Southwest",
        county: "Beaver",
        name: "Riverside HS",
        district: "Riverside Beaver County SD",
        address: "300 Country Club Dr, Ellwood City, PA 16117",
        lat: 40.8317,
        lng: -80.2594,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs657',
        zone: "Southwest",
        county: "Beaver",
        name: "Rochester High School",
        district: "Rochester Area SD",
        address: "540 Reno Street, Rochester, PA 15074",
        lat: 40.707957,
        lng: -80.278687,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs658',
        zone: "Southwest",
        county: "Beaver",
        name: "South Side HS",
        district: "South Side Area SD",
        address: "4949 State Route 151, Hookstown, PA 15050",
        lat: 40.568182,
        lng: -80.436778,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs659',
        zone: "Southwest",
        county: "Beaver",
        name: "Western Beaver Co JSHS",
        district: "Western Beaver County SD",
        address: "216 Engle Rd, Industry, PA 15052",
        lat: 40.6691,
        lng: -80.4208,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs660',
        zone: "Southwest",
        county: "Bedford",
        name: "Bedford County Technical Center",
        district: "Bedford County Technical Center",
        address: "195 Pennknoll Road, Everett, PA 15537",
        lat: 40.022189,
        lng: -78.435751,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs661',
        zone: "Southwest",
        county: "Bedford",
        name: "Bedford SHS",
        district: "Bedford Area SD",
        address: "330 E John St, Bedford, PA 15522",
        lat: 40.01579,
        lng: -78.498131,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs662',
        zone: "Southwest",
        county: "Bedford",
        name: "Chestnut Ridge SHS",
        district: "Chestnut Ridge SD",
        address: "2588 Quaker Valley Road, New Paris, PA 15554",
        lat: 40.1422,
        lng: -78.5819,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs663',
        zone: "Southwest",
        county: "Bedford",
        name: "Everett Area HS",
        district: "Everett Area SD",
        address: "1 Renaissance Circle, Everett, PA 15537",
        lat: 40.0153,
        lng: -78.3652,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs664',
        zone: "Southwest",
        county: "Bedford",
        name: "HOPE for Hyndman Charter School",
        district: "HOPE for Hyndman CS",
        address: "130 School Drive, Hyndman, PA 15545",
        lat: 39.824385,
        lng: -78.728371,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs665',
        zone: "Southwest",
        county: "Bedford",
        name: "Northern Bedford County HS",
        district: "Northern Bedford County SD",
        address: "152 NBC Dr, Loysburg, PA 16659",
        lat: 40.177708,
        lng: -78.380166,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs666',
        zone: "Southwest",
        county: "Bedford",
        name: "Tussey Mountain HS",
        district: "Tussey Mountain SD",
        address: "199 Front Street, Saxton, PA 16678",
        lat: 40.2218,
        lng: -78.2384,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs667',
        zone: "Southwest",
        county: "Blair",
        name: "Altoona Area HS",
        district: "Altoona Area SD",
        address: "1404 6th Ave, Altoona, PA 16602",
        lat: 40.511073,
        lng: -78.398164,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs668',
        zone: "Southwest",
        county: "Blair",
        name: "Bellwood-Antis HS",
        district: "Bellwood-Antis SD",
        address: "400 Martin Street, Bellwood, PA 16617",
        lat: 40.5955,
        lng: -78.3322,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs669',
        zone: "Southwest",
        county: "Blair",
        name: "Central HS",
        district: "Spring Cove SD",
        address: "718 Central High Road, Martinsburg, PA 16662",
        lat: 40.3062,
        lng: -78.3401,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs670',
        zone: "Southwest",
        county: "Blair",
        name: "Central Pennsylvania Digital Learning Foundation CS",
        district: "Central Pennsylvania Digital Learning Foundation CS",
        address: "5580 Goods Lane, Altoona, PA 16602",
        lat: 40.469265,
        lng: -78.411105,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs671',
        zone: "Southwest",
        county: "Blair",
        name: "Claysburg-Kimmel Sr HS",
        district: "Claysburg-Kimmel SD",
        address: "531 Bedford St, Claysburg, PA 16625",
        lat: 40.284906,
        lng: -78.452317,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs672',
        zone: "Southwest",
        county: "Blair",
        name: "Greater Altoona Career and Technology Center",
        district: "Greater Altoona Career and Technology Center",
        address: "1500 4th Avenue, Altoona, PA 16602",
        lat: 40.5083,
        lng: -78.3981,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs673',
        zone: "Southwest",
        county: "Blair",
        name: "Hollidaysburg Area JHS",
        district: "Hollidaysburg Area SD",
        address: "1000 Hewit St, Hollidaysburg, PA 16648",
        lat: 40.4364,
        lng: -78.3948,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs674',
        zone: "Southwest",
        county: "Blair",
        name: "Hollidaysburg Area SHS",
        district: "Hollidaysburg Area SD",
        address: "1510 North Montgomery Street, Hollidaysburg, PA 16648",
        lat: 40.4418,
        lng: -78.3999,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs675',
        zone: "Southwest",
        county: "Blair",
        name: "Tyrone Area HS",
        district: "Tyrone Area SD",
        address: "1001 Clay Ave, Tyrone, PA 16686",
        lat: 40.6736,
        lng: -78.2497,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs676',
        zone: "Southwest",
        county: "Blair",
        name: "Williamsburg Community JSHS",
        district: "Williamsburg Community SD",
        address: "515 W Third St, Williamsburg, PA 16693",
        lat: 40.460555,
        lng: -78.205177,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs677',
        zone: "Southwest",
        county: "Butler",
        name: "Butler Area SHS",
        district: "Butler Area SD",
        address: "120 Campus Lane, Butler, PA 16001",
        lat: 40.86351,
        lng: -79.917365,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs678',
        zone: "Southwest",
        county: "Butler",
        name: "Butler County Area Vocational Technical School",
        district: "Butler County Area Vocational-Technical School",
        address: "210 Campus Lane, Butler, PA 16001",
        lat: 40.862694,
        lng: -79.918927,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs679',
        zone: "Southwest",
        county: "Butler",
        name: "Freeport Area SHS",
        district: "Freeport Area SD",
        address: "625 South Pike Rd, Freeport, PA 16055",
        lat: 40.702,
        lng: -79.7187,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs680',
        zone: "Southwest",
        county: "Butler",
        name: "Karns City Jr/Sr HS",
        district: "Karns City Area SD",
        address: "1446 Kittanning Pike, Karns City, PA 16041",
        lat: 40.9878,
        lng: -79.7265,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs681',
        zone: "Southwest",
        county: "Butler",
        name: "Knoch HS",
        district: "Knoch SD",
        address: "345 Knoch Rd, Saxonburg, PA 16056",
        lat: 40.7496,
        lng: -79.8292,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs682',
        zone: "Southwest",
        county: "Butler",
        name: "Mars Area SHS",
        district: "Mars Area SD",
        address: "520 Route 228, Mars, PA 16046",
        lat: 40.6921,
        lng: -79.9799,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs683',
        zone: "Southwest",
        county: "Butler",
        name: "Moniteau JSHS",
        district: "Moniteau SD",
        address: "1810 W Sunbury Rd, West Sunbury, PA 16061",
        lat: 41.0589,
        lng: -79.8992,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs684',
        zone: "Southwest",
        county: "Butler",
        name: "Seneca Valley HS",
        district: "Seneca Valley SD",
        address: "128 Seneca School Rd, Harmony, PA 16037",
        lat: 40.808865,
        lng: -80.107104,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs685',
        zone: "Southwest",
        county: "Butler",
        name: "Slippery Rock Area HS",
        district: "Slippery Rock Area SD",
        address: "201 Kiester Rd, Slippery Rock, PA 16057",
        lat: 41.055276,
        lng: -80.043497,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs686',
        zone: "Southwest",
        county: "Butler",
        name: "Western Secure Treatment Unit",
        district: "Western Secure Treatment Unit",
        address: "12 Dakota Dr, Emlenton, PA 16373",
        lat: 41.170582,
        lng: -79.747307,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs687',
        zone: "Southwest",
        county: "Cambria",
        name: "Admiral Peary Area Vocational-Technical School",
        district: "Admiral Peary Area Vocational-Technical School",
        address: "948 Ben Franklin Highway, Ebensburg, PA 15931",
        lat: 40.488248,
        lng: -78.74155,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs688',
        zone: "Southwest",
        county: "Cambria",
        name: "Blacklick Valley JSHS",
        district: "Blacklick Valley SD",
        address: "555 Birch St, Nanty Glo, PA 15943",
        lat: 40.47819,
        lng: -78.835965,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs689',
        zone: "Southwest",
        county: "Cambria",
        name: "Cambria Heights SHS",
        district: "Cambria Heights SD",
        address: "426 Glendale Lake Rd, Patton, PA 16668",
        lat: 40.633905,
        lng: -78.629215,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs690',
        zone: "Southwest",
        county: "Cambria",
        name: "Central Cambria HS",
        district: "Central Cambria SD",
        address: "204 Schoolhouse Rd, Ebensburg, PA 15931",
        lat: 40.4914,
        lng: -78.7421,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs691',
        zone: "Southwest",
        county: "Cambria",
        name: "Conemaugh Valley JSHS",
        district: "Conemaugh Valley SD",
        address: "1342 William Penn Ave, Johnstown, PA 15906",
        lat: 40.3598,
        lng: -78.8849,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs692',
        zone: "Southwest",
        county: "Cambria",
        name: "Ferndale Area JSHS",
        district: "Ferndale Area SD",
        address: "600 Harlan Ave, Johnstown, PA 15905",
        lat: 40.2872,
        lng: -78.9161,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs693',
        zone: "Southwest",
        county: "Cambria",
        name: "Forest Hills JSHS",
        district: "Forest Hills SD",
        address: "535 Locust Street, Sidman, PA 15955",
        lat: 40.332129,
        lng: -78.754241,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs694',
        zone: "Southwest",
        county: "Cambria",
        name: "Glendale JSHS",
        district: "Glendale SD",
        address: "1466 Beaver Valley Rd, Flinton, PA 16640",
        lat: 40.700597,
        lng: -78.541223,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs695',
        zone: "Southwest",
        county: "Cambria",
        name: "Greater Johnstown Career and Technology Center",
        district: "Greater Johnstown Career and Technology Center",
        address: "445 Schoolhouse Road, Johnstown, PA 15904",
        lat: 40.27262,
        lng: -78.831202,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs696',
        zone: "Southwest",
        county: "Cambria",
        name: "Greater Johnstown SHS",
        district: "Greater Johnstown SD",
        address: "222 Central Ave, Johnstown, PA 15902",
        lat: 40.3034,
        lng: -78.9096,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs697',
        zone: "Southwest",
        county: "Cambria",
        name: "Greater Johnstown School District's Cyber Academy",
        district: "Greater Johnstown SD",
        address: "625 Park Ave, Johnstown, PA 15902",
        lat: 40.296168,
        lng: -78.911762,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs698',
        zone: "Southwest",
        county: "Cambria",
        name: "Northern Cambria HS",
        district: "Northern Cambria SD",
        address: "813 35th St, Northern Cambria, PA 15714",
        lat: 40.65586,
        lng: -78.77955,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs699',
        zone: "Southwest",
        county: "Cambria",
        name: "Penn Cambria HS",
        district: "Penn Cambria SD",
        address: "401 Linden Ave, Cresson, PA 16630",
        lat: 40.464663,
        lng: -78.581677,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs700',
        zone: "Southwest",
        county: "Cambria",
        name: "Portage Area JSHS",
        district: "Portage Area SD",
        address: "85 Mountain Ave, Portage, PA 15946",
        lat: 40.383,
        lng: -78.6654,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs701',
        zone: "Southwest",
        county: "Cambria",
        name: "Richland HS",
        district: "Richland SD",
        address: "One Academic Avenue, Johnstown, PA 15904",
        lat: 40.267159,
        lng: -78.840216,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs702',
        zone: "Southwest",
        county: "Cambria",
        name: "Westmont Hilltop JSHS",
        district: "Westmont Hilltop SD",
        address: "200 Fair Oaks Dr, Johnstown, PA 15905",
        lat: 40.317446,
        lng: -78.978358,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs703',
        zone: "Southwest",
        county: "Fayette",
        name: "Albert Gallatin Area SHS",
        district: "Albert Gallatin Area SD",
        address: "1119 Township Dr, Uniontown, PA 15401",
        lat: 39.8273,
        lng: -79.7849,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs704',
        zone: "Southwest",
        county: "Fayette",
        name: "Brownsville Area HS",
        district: "Brownsville Area SD",
        address: "One Falcon Drive, Brownsville, PA 15417",
        lat: 40.006801,
        lng: -79.893761,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs705',
        zone: "Southwest",
        county: "Fayette",
        name: "Connellsville Area Career & Technical Center",
        district: "Connellsville Area Career & Technical Center",
        address: "720 Locust Street, Connellsville, PA 15425",
        lat: 40.025412,
        lng: -79.570014,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs706',
        zone: "Southwest",
        county: "Fayette",
        name: "Connellsville Area SHS",
        district: "Connellsville Area SD",
        address: "201 Falcon Drive, Connellsville, PA 15425",
        lat: 40.0249,
        lng: -79.5742,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs707',
        zone: "Southwest",
        county: "Fayette",
        name: "Fayette County Career & Technical Institute",
        district: "Fayette County Career & Technical Institute",
        address: "175 Georges Fairchance Road, Uniontown, PA 15401",
        lat: 39.8614,
        lng: -79.7411,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs708',
        zone: "Southwest",
        county: "Fayette",
        name: "Frazier HS",
        district: "Frazier SD",
        address: "142 Constitution St, Perryopolis, PA 15473",
        lat: 40.088222,
        lng: -79.755003,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs709',
        zone: "Southwest",
        county: "Fayette",
        name: "Laurel Highlands SHS",
        district: "Laurel Highlands SD",
        address: "300 Bailey Ave, Uniontown, PA 15401",
        lat: 39.9071,
        lng: -79.7101,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs710',
        zone: "Southwest",
        county: "Fayette",
        name: "Uniontown Area SHS",
        district: "Uniontown Area SD",
        address: "146 E Fayette St, Uniontown, PA 15401",
        lat: 39.8959,
        lng: -79.7195,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs711',
        zone: "Southwest",
        county: "Franklin",
        name: "Chambersburg Area Career Magnet Sch",
        district: "Chambersburg Area SD",
        address: "2459 Loop Road, Chambersburg, PA 17202",
        lat: 39.897923,
        lng: -77.680499,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs712',
        zone: "Southwest",
        county: "Franklin",
        name: "Chambersburg Area SHS",
        district: "Chambersburg Area SD",
        address: "511 S 6th St, Chambersburg, PA 17201",
        lat: 39.929,
        lng: -77.6525,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs713',
        zone: "Southwest",
        county: "Franklin",
        name: "Fannett-Metal SHS",
        district: "Fannett-Metal SD",
        address: "14823 Path Valley Road, Willow Hill, PA 17271",
        lat: 40.119719,
        lng: -77.783929,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs714',
        zone: "Southwest",
        county: "Franklin",
        name: "Franklin County Career and Technology Center",
        district: "Franklin County Career and Technology Center",
        address: "2463 Loop Rd, Chambersburg, PA 17202",
        lat: 39.897923,
        lng: -77.680499,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs715',
        zone: "Southwest",
        county: "Franklin",
        name: "Greencastle-Antrim SHS",
        district: "Greencastle-Antrim SD",
        address: "300 S Ridge Ave, Greencastle, PA 17225",
        lat: 39.7848,
        lng: -77.7235,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs716',
        zone: "Southwest",
        county: "Franklin",
        name: "James Buchanan HS",
        district: "Tuscarora SD",
        address: "4773 Fort Loudon Rd, Mercersburg, PA 17236",
        lat: 39.8541,
        lng: -77.9015,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs717',
        zone: "Southwest",
        county: "Franklin",
        name: "Shippensburg Area SHS",
        district: "Shippensburg Area SD",
        address: "201 Eberly Drive, Shippensburg, PA 17257",
        lat: 40.0417,
        lng: -77.5442,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs718',
        zone: "Southwest",
        county: "Franklin",
        name: "South Mountain Secure Trmnt Un",
        district: "South Mountain Secure Trmnt Unit",
        address: "10056 South Mountain Rd, South Mountain, PA 17261",
        lat: 39.844202,
        lng: -77.495645,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs719',
        zone: "Southwest",
        county: "Franklin",
        name: "Waynesboro Area Senior High School",
        district: "Waynesboro Area SD",
        address: "550 E 2nd St, Waynesboro, PA 17268",
        lat: 39.748775,
        lng: -77.571222,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs720',
        zone: "Southwest",
        county: "Fulton",
        name: "Forbes Road JSHS",
        district: "Forbes Road SD",
        address: "159 Red Bird Drive, Waterfall, PA 16689",
        lat: 40.082982,
        lng: -78.065197,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs721',
        zone: "Southwest",
        county: "Fulton",
        name: "Fulton County Center for Career and Technology",
        district: "Fulton County Center for Career and Technology",
        address: "145 East Cherry Street, McConnellsburg, PA 17233",
        lat: 39.928505,
        lng: -77.997592,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs722',
        zone: "Southwest",
        county: "Fulton",
        name: "McConnellsburg HS",
        district: "Central Fulton SD",
        address: "151 E Cherry St, McConnellsburg, PA 17233",
        lat: 39.929228,
        lng: -77.998633,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs723',
        zone: "Southwest",
        county: "Fulton",
        name: "Southern Fulton JSHS",
        district: "Southern Fulton SD",
        address: "13083 Buck Valley Rd, Warfordsburg, PA 17267",
        lat: 39.7537,
        lng: -78.1877,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs724',
        zone: "Southwest",
        county: "Greene",
        name: "Carmichaels Area HS",
        district: "Carmichaels Area SD",
        address: "215 North Vine Street, Carmichaels, PA 15320",
        lat: 39.897103,
        lng: -79.978369,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs725',
        zone: "Southwest",
        county: "Greene",
        name: "Greene County Career and Technology Center",
        district: "Greene County Career and Technology Center",
        address: "60 Zimmerman Drive, Waynesburg, PA 15370",
        lat: 39.8937,
        lng: -80.1511,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs726',
        zone: "Southwest",
        county: "Greene",
        name: "Jefferson-Morgan MS/HS",
        district: "Jefferson-Morgan SD",
        address: "1351 Jefferson Rd, Jefferson, PA 15344",
        lat: 39.9284,
        lng: -80.0649,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs727',
        zone: "Southwest",
        county: "Greene",
        name: "Mapletown JSHS",
        district: "Southeastern Greene SD",
        address: "1000 Mapletown Rd, Greensboro, PA 15338",
        lat: 39.804058,
        lng: -79.937952,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs728',
        zone: "Southwest",
        county: "Greene",
        name: "Waynesburg Central JSHS",
        district: "Central Greene SD",
        address: "30 Zimmerman Dr, Waynesburg, PA 15370",
        lat: 39.8956,
        lng: -80.151,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs729',
        zone: "Southwest",
        county: "Greene",
        name: "West Greene JSHS",
        district: "West Greene SD",
        address: "1352 Hargus Creek Rd, Waynesburg, PA 15370",
        lat: 39.867452,
        lng: -80.282469,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs730',
        zone: "Southwest",
        county: "Huntingdon",
        name: "Huntingdon Area SHS",
        district: "Huntingdon Area SD",
        address: "2400 Cassady Ave Ste 1, Huntingdon, PA 16652",
        lat: 40.504247,
        lng: -78.012085,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs731',
        zone: "Southwest",
        county: "Huntingdon",
        name: "Huntingdon County Career and Technology Center",
        district: "Huntingdon County Career and Technology Center",
        address: "11893 Technology Drive, Mill Creek, PA 17060",
        lat: 40.434,
        lng: -77.9279,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs732',
        zone: "Southwest",
        county: "Huntingdon",
        name: "Juniata Valley JSHS",
        district: "Juniata Valley SD",
        address: "7775 Juniata Valley Pike, Alexandria, PA 16611",
        lat: 40.563,
        lng: -78.0764,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs733',
        zone: "Southwest",
        county: "Huntingdon",
        name: "Mount Union Area SHS",
        district: "Mount Union Area SD",
        address: "706 North Shaver Street, Mount Union, PA 17066",
        lat: 40.389506,
        lng: -77.875868,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs734',
        zone: "Southwest",
        county: "Huntingdon",
        name: "New Day CS",
        district: "New Day CS",
        address: "256 South Fifth St, Huntingdon, PA 16652",
        lat: 40.48263,
        lng: -78.018281,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs735',
        zone: "Southwest",
        county: "Huntingdon",
        name: "Southern Huntingdon Co HS/MS",
        district: "Southern Huntingdon County SD",
        address: "10339 Pogue Road, Three Springs, PA 17264",
        lat: 40.214735,
        lng: -77.923907,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs736',
        zone: "Southwest",
        county: "Huntingdon",
        name: "Youth Forestry Camp #3",
        district: "Youth Forestry Camp #3",
        address: "Trough Creek State Park, James Creek, PA 16657",
        lat: 40.311294,
        lng: -78.121346,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs737',
        zone: "Southwest",
        county: "Indiana",
        name: "Homer-Center JSHS",
        district: "Homer-Center SD",
        address: "70 Wildcat Ln, Homer City, PA 15748",
        lat: 40.532219,
        lng: -79.158615,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs738',
        zone: "Southwest",
        county: "Indiana",
        name: "Indiana Area SHS",
        district: "Indiana Area SD",
        address: "450 N 5th St, Indiana, PA 15701",
        lat: 40.6323,
        lng: -79.1491,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs739',
        zone: "Southwest",
        county: "Indiana",
        name: "Indiana County Technology Center",
        district: "Indiana County Technology Center",
        address: "441 Hamill Rd, Indiana, PA 15701",
        lat: 40.645983,
        lng: -79.122193,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs740',
        zone: "Southwest",
        county: "Indiana",
        name: "Marion Center Area JR/SR HS",
        district: "Marion Center Area SD",
        address: "22800 Route 403 Hwy N, Marion Center, PA 15759",
        lat: 40.7696,
        lng: -79.0555,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs741',
        zone: "Southwest",
        county: "Indiana",
        name: "Penns Manor Area JSHS",
        district: "Penns Manor Area SD",
        address: "6003 Route 553 Highway, Clymer, PA 15728",
        lat: 40.640531,
        lng: -78.944617,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs742',
        zone: "Southwest",
        county: "Indiana",
        name: "Purchase Line JSHS",
        district: "Purchase Line SD",
        address: "16559 Route 286 Hwy E, Commodore, PA 15729",
        lat: 40.7352,
        lng: -78.9173,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs743',
        zone: "Southwest",
        county: "Indiana",
        name: "River Valley HS",
        district: "River Valley SD",
        address: "100 School Lane, Blairsville, PA 15717",
        lat: 40.449199,
        lng: -79.218909,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs744',
        zone: "Southwest",
        county: "Indiana",
        name: "United JSHS",
        district: "United SD",
        address: "10780 Route 56 East, Armagh, PA 15920",
        lat: 40.4661,
        lng: -79.045,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs745',
        zone: "Southwest",
        county: "Lawrence",
        name: "Laurel HS",
        district: "Laurel SD",
        address: "2497 Harlansburg Rd, New Castle, PA 16101",
        lat: 41.014431,
        lng: -80.260131,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs746',
        zone: "Southwest",
        county: "Lawrence",
        name: "Lawrence County Career and Technical Center",
        district: "Lawrence County Career and Technical Center",
        address: "750 Phelps Way, New Castle, PA 16101",
        lat: 40.976,
        lng: -80.331,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs747',
        zone: "Southwest",
        county: "Lawrence",
        name: "Lincoln JSHS",
        district: "Ellwood City Area SD",
        address: "501 Crescent Ave, Ellwood City, PA 16117",
        lat: 40.8566,
        lng: -80.2869,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs748',
        zone: "Southwest",
        county: "Lawrence",
        name: "Mohawk SHS",
        district: "Mohawk Area SD",
        address: "385 Mohawk School Road, New Castle, PA 16102",
        lat: 40.979632,
        lng: -80.452825,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs749',
        zone: "Southwest",
        county: "Lawrence",
        name: "Neshannock JSHS",
        district: "Neshannock Township SD",
        address: "3834 Mitchell Rd, New Castle, PA 16105",
        lat: 41.0663,
        lng: -80.3464,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs750',
        zone: "Southwest",
        county: "Lawrence",
        name: "New Castle SHS",
        district: "New Castle Area SD",
        address: "300 E Lincoln Ave, New Castle, PA 16101",
        lat: 41.0049,
        lng: -80.3414,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs751',
        zone: "Southwest",
        county: "Lawrence",
        name: "Shenango HS",
        district: "Shenango Area SD",
        address: "2550 Ellwood Rd, New Castle, PA 16101",
        lat: 40.9674,
        lng: -80.3119,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs752',
        zone: "Southwest",
        county: "Lawrence",
        name: "Union Area HS",
        district: "Union Area SD",
        address: "2106 Camden Ave, New Castle, PA 16101",
        lat: 41.0004,
        lng: -80.3845,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs753',
        zone: "Southwest",
        county: "Lawrence",
        name: "Wilmington Area JSHS",
        district: "Wilmington Area SD",
        address: "350 Wood St, New Wilmington, PA 16142",
        lat: 41.1247,
        lng: -80.3374,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs754',
        zone: "Southwest",
        county: "Somerset",
        name: "Berlin Brothersvalley SHS",
        district: "Berlin Brothersvalley SD",
        address: "1025 E Main Street, Berlin, PA 15530",
        lat: 39.922275,
        lng: -78.947037,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs755',
        zone: "Southwest",
        county: "Somerset",
        name: "Conemaugh Twp Area MS/SHS",
        district: "Conemaugh Township Area SD",
        address: "300 West Campus Ave, Davidsville, PA 15928",
        lat: 40.228,
        lng: -78.9397,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs756',
        zone: "Southwest",
        county: "Somerset",
        name: "Meyersdale Area HS",
        district: "Meyersdale Area SD",
        address: "1349 Shaw Mines Rd, Meyersdale, PA 15552",
        lat: 39.79836,
        lng: -79.041884,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs757',
        zone: "Southwest",
        county: "Somerset",
        name: "North Star HS",
        district: "North Star SD",
        address: "400 Ohio St, Boswell, PA 15531",
        lat: 40.1593,
        lng: -79.0292,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs758',
        zone: "Southwest",
        county: "Somerset",
        name: "Rockwood Area JSHS",
        district: "Rockwood Area SD",
        address: "437 Somerset Ave, Rockwood, PA 15557",
        lat: 39.918383,
        lng: -79.16126,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs759',
        zone: "Southwest",
        county: "Somerset",
        name: "Salisbury-Elk Lick JSHS",
        district: "Salisbury-Elk Lick SD",
        address: "200 Smith Ave, Salisbury, PA 15558",
        lat: 39.751561,
        lng: -79.083794,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs760',
        zone: "Southwest",
        county: "Somerset",
        name: "Shade JSHS",
        district: "Shade-Central City SD",
        address: "203 McGregor Ave, Cairnbrook, PA 15924",
        lat: 40.120635,
        lng: -78.814143,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs761',
        zone: "Southwest",
        county: "Somerset",
        name: "Shanksville-Stonycreek HS",
        district: "Shanksville-Stonycreek SD",
        address: "1325 Corner Stone Rd, Shanksville, PA 15560",
        lat: 40.0155,
        lng: -78.8988,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs762',
        zone: "Southwest",
        county: "Somerset",
        name: "Somerset Area Jr-Sr HS",
        district: "Somerset Area SD",
        address: "645 South Columbia Ave, Somerset, PA 15501",
        lat: 40.001545,
        lng: -79.085541,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs763',
        zone: "Southwest",
        county: "Somerset",
        name: "Somerset County Technology Center",
        district: "Somerset County Technology Center",
        address: "281 Technology Drive, Somerset, PA 15501",
        lat: 40.00479,
        lng: -79.029619,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs764',
        zone: "Southwest",
        county: "Somerset",
        name: "Turkeyfoot Valley Area JSHS",
        district: "Turkeyfoot Valley Area SD",
        address: "172 Turkeyfoot Rd, Confluence, PA 15424",
        lat: 39.7992,
        lng: -79.3298,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs765',
        zone: "Southwest",
        county: "Somerset",
        name: "Windber Area HS",
        district: "Windber Area SD",
        address: "2301 Graham Ave, Windber, PA 15963",
        lat: 40.230437,
        lng: -78.822005,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs766',
        zone: "Southwest",
        county: "Washington",
        name: "Avella Area JSHS",
        district: "Avella Area SD",
        address: "1000 Avella Rd, Avella, PA 15312",
        lat: 40.274179,
        lng: -80.41939,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs767',
        zone: "Southwest",
        county: "Washington",
        name: "Bentworth SHS",
        district: "Bentworth SD",
        address: "75 Bearcat Dr, Bentleyville, PA 15314",
        lat: 40.1245,
        lng: -80.0205,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs768',
        zone: "Southwest",
        county: "Washington",
        name: "Bethlehem-Center JSHS",
        district: "Bethlehem-Center SD",
        address: "179 Crawford Rd, Fredericktown, PA 15333",
        lat: 40.0195,
        lng: -80.0284,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs769',
        zone: "Southwest",
        county: "Washington",
        name: "Burgettstown MS/HS",
        district: "Burgettstown Area SD",
        address: "104 Bavington Rd, Burgettstown, PA 15021",
        lat: 40.3973,
        lng: -80.3862,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs770',
        zone: "Southwest",
        county: "Washington",
        name: "California Academy of Learning CS",
        district: "California Academy of Learning CS",
        address: "40B Trojan Way, Coal Center, PA 15423",
        lat: 40.047648,
        lng: -79.927039,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs771',
        zone: "Southwest",
        county: "Washington",
        name: "California Area SHS",
        district: "California Area SD",
        address: "11 Trojan Way, Coal Center, PA 15423",
        lat: 40.045357,
        lng: -79.926514,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs772',
        zone: "Southwest",
        county: "Washington",
        name: "Canon-McMillan SHS",
        district: "Canon-McMillan SD",
        address: "314 Elm St Extension, Canonsburg, PA 15317",
        lat: 40.2503,
        lng: -80.1945,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs773',
        zone: "Southwest",
        county: "Washington",
        name: "Charleroi Area HS",
        district: "Charleroi SD",
        address: "100 Fecsen Dr, Charleroi, PA 15022",
        lat: 40.158,
        lng: -79.9187,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs774',
        zone: "Southwest",
        county: "Washington",
        name: "Chartiers-Houston JSHS",
        district: "Chartiers-Houston SD",
        address: "2050 W Pike St, Houston, PA 15342",
        lat: 40.2328,
        lng: -80.2158,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs775',
        zone: "Southwest",
        county: "Washington",
        name: "Fort Cherry JSHS",
        district: "Fort Cherry SD",
        address: "110 Fort Cherry Road, Mc Donald, PA 15057",
        lat: 40.345989,
        lng: -80.280146,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs776',
        zone: "Southwest",
        county: "Washington",
        name: "McGuffey HS",
        district: "McGuffey SD",
        address: "86 McGuffey Drive, Claysville, PA 15323",
        lat: 40.141421,
        lng: -80.363311,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs777',
        zone: "Southwest",
        county: "Washington",
        name: "Mon Valley Career and Technology Center",
        district: "Mon Valley Career and Technology Center",
        address: "Five Guttman Avenue, Charleroi, PA 15022",
        lat: 40.1201,
        lng: -79.8883,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs778',
        zone: "Southwest",
        county: "Washington",
        name: "Peters Twp HS",
        district: "Peters Township SD",
        address: "121 Rolling Hills Dr., McMurray, PA 15317",
        lat: 40.276789,
        lng: -80.104659,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs779',
        zone: "Southwest",
        county: "Washington",
        name: "Ringgold SHS",
        district: "Ringgold SD",
        address: "1 Ram Drive, Monongahela, PA 15063",
        lat: 40.2002,
        lng: -79.9789,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs780',
        zone: "Southwest",
        county: "Washington",
        name: "Trinity SHS",
        district: "Trinity Area SD",
        address: "231 Park Ave, Washington, PA 15301",
        lat: 40.1646,
        lng: -80.2494,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs781',
        zone: "Southwest",
        county: "Washington",
        name: "Washington HS",
        district: "Washington SD",
        address: "201 Allison Ave, Washington, PA 15301",
        lat: 40.174135,
        lng: -80.25359,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs782',
        zone: "Southwest",
        county: "Washington",
        name: "Western Area Career and Technology Center - Washington Cnty",
        district: "Western Area Career and Technology Center",
        address: "688 Western Ave, Canonsburg, PA 15317",
        lat: 40.2544,
        lng: -80.246,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs783',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Belle Vernon Area HS",
        district: "Belle Vernon Area SD",
        address: "425 Crest Ave, Belle Vernon, PA 15012",
        lat: 40.17678,
        lng: -79.818568,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs784',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Burrell HS",
        district: "Burrell SD",
        address: "1021 Puckety Church Rd, Lower Burrell, PA 15068",
        lat: 40.584466,
        lng: -79.697247,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs785',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Central Westmoreland Career and Technology Center",
        district: "Central Westmoreland Career and Technology Center",
        address: "240 Arona Road, New Stanton, PA 15672",
        lat: 40.229031,
        lng: -79.601994,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs786',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Derry Area SHS",
        district: "Derry Area SD",
        address: "988 North Chestnut St Ext, Derry, PA 15627",
        lat: 40.340003,
        lng: -79.312374,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs787',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Dr Robert Ketterer CS Inc",
        district: "Dr Robert Ketterer CS Inc",
        address: "1133 Village Way, Latrobe, PA 15650",
        lat: 40.30759,
        lng: -79.392951,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs788',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Eastern Westmoreland Career and Technology Center",
        district: "Eastern Westmoreland Career and Technology Center",
        address: "4904 Route 982, Latrobe, PA 15650",
        lat: 40.3101,
        lng: -79.3588,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs789',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Franklin Regional SHS",
        district: "Franklin Regional SD",
        address: "3200 School Rd, Murrysville, PA 15668",
        lat: 40.4294,
        lng: -79.6692,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs790',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Greater Latrobe SHS",
        district: "Greater Latrobe SD",
        address: "131 High School Rd, Latrobe, PA 15650",
        lat: 40.279018,
        lng: -79.376654,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs791',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Greensburg-Salem HS",
        district: "Greensburg Salem SD",
        address: "65 Mennel Dr, Greensburg, PA 15601",
        lat: 40.3265,
        lng: -79.541,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs792',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Harrold School",
        district: "Hempfield Area SD",
        address: "1368 Middletown Rd, Greensburg, PA 15601",
        lat: 40.280455,
        lng: -79.596127,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs793',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Hempfield Area SHS",
        district: "Hempfield Area SD",
        address: "4345 State Route 136, Greensburg, PA 15601",
        lat: 40.281332,
        lng: -79.599923,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs794',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Jeannette HS",
        district: "Jeannette City SD",
        address: "800 Florida Ave, Jeannette, PA 15644",
        lat: 40.314931,
        lng: -79.60815,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs795',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Kiski Area HS",
        district: "Kiski Area SD",
        address: "240 Hyde Park Rd, Vandergrift, PA 15690",
        lat: 40.6006,
        lng: -79.6048,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs796',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Ligonier Valley HS",
        district: "Ligonier Valley SD",
        address: "40 Springer Rd, Ligonier, PA 15658",
        lat: 40.2533,
        lng: -79.2438,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs797',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Monessen SHS",
        district: "Monessen City SD",
        address: "1245 State Rd, Monessen, PA 15062",
        lat: 40.1394,
        lng: -79.8711,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs798',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Mount Pleasant Area HS",
        district: "Mount Pleasant Area SD",
        address: "265 State Street, Mount Pleasant, PA 15666",
        lat: 40.173746,
        lng: -79.52704,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs799',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Northern Westmoreland Career & Technology Center",
        district: "Northern Westmoreland Career and Technology Center",
        address: "705 Stevenson Boulevard, New Kensington, PA 15068",
        lat: 40.568591,
        lng: -79.75527,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs800',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Norwin HS",
        district: "Norwin SD",
        address: "251 McMahon Dr, North Huntingdon, PA 15642",
        lat: 40.324749,
        lng: -79.723054,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs801',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Penn Trafford HS",
        district: "Penn-Trafford SD",
        address: "3381 Route 130, Harrison City, PA 15636",
        lat: 40.353643,
        lng: -79.656323,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs802',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Southmoreland SHS",
        district: "Southmoreland SD",
        address: "2351 Route 981, Alverton, PA 15612",
        lat: 40.13848,
        lng: -79.592446,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs803',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Valley JSHS",
        district: "New Kensington-Arnold SD",
        address: "703 Stevenson Blvd, New Kensington, PA 15068",
        lat: 40.567421,
        lng: -79.756312,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
    {
        id: 'hs804',
        zone: "Southwest",
        county: "Westmoreland",
        name: "Yough SHS",
        district: "Yough SD",
        address: "919 Lowber Rd, Herminie, PA 15637",
        lat: 40.259471,
        lng: -79.733167,
        deca: {
            president: null,
            advisor: null,
            email: null,
            website: null
        }
    },
];
