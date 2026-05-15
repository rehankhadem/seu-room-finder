// ─── FLOOR DATA ───
//    "class" = Classroom (#3B82F6)
//    "hall"  = Hall Room  (#8B5CF6)
//    "lift"  = Lift       (#F59E0B)
//    "toilet"= Toilet     (#10B981)
//    "wall"  = Wall/Stair (#8c8c8c)
//    "library"= Library   (#2e9e6f)

const F = [
  {
    id: 1, name: "1st Floor", label: "1F", W: 1430, H: 650,
    rooms: [
      { id: "wall-tl", l: "",             x: 248, y: 60,  w: 140, h: 275, t: "wall"   },
      { id: "104",     l: "104",           x: 390, y: 145, w: 130, h: 52,  t: "special"  },
      { id: "103",     l: "103",           x: 5,   y: 235, w: 118, h: 48,  t: "special"  },
      { id: "105",     l: "105",           x: 5,   y: 285, w: 118, h: 115, t: "special"  },
      { id: "115",     l: "115",           x: 1010,y: 195, w: 145, h: 140, t: "special"  },
      { id: "wall-tr", l: "",             x: 1158,y: 60,  w: 140, h: 275, t: "wall"   },
      { id: "112",     l: "112",           x: 1300,y: 195, w: 125, h: 95,  t: "special"  },
      { id: "111",     l: "111",           x: 1300,y: 292, w: 125, h: 48,  t: "special"  },
      { id: "corr1",   l: "",             x: 248, y: 335, w: 1050,h: 48,  t: "wall"   },
      { id: "106-A",   l: "106-A",        x: 5,   y: 385, w: 118, h: 95,  t: "special"  },
      { id: "wall-ml", l: "",             x: 248, y: 383, w: 140, h: 220, t: "wall"   },
      { id: "lift1",   l: "Lift 1",       x: 390, y: 383, w: 130, h: 110, t: "lift"   },
      { id: "lift2",   l: "Lift 2",       x: 524, y: 383, w: 130, h: 110, t: "lift"   },
      { id: "wall-mc", l: "",             x: 656, y: 383, w: 145, h: 220, t: "wall"   },
      { id: "108",     l: "108",           x: 803, y: 415, w: 115, h: 60,  t: "special"  },
      { id: "lift3",   l: "Lift 3",       x: 922, y: 383, w: 130, h: 110, t: "lift"   },
      { id: "lift4",   l: "Lift 4",       x: 1056,y: 383, w: 130, h: 110, t: "lift"   },
      { id: "wall-mr", l: "",             x: 1190,y: 383, w: 108, h: 220, t: "wall"   },
      { id: "106",     l: "106",           x: 5,   y: 483, w: 118, h: 48,  t: "special"  },
      { id: "110",     l: "110",           x: 1300,y: 460, w: 125, h: 95,  t: "special"  },
      { id: "107",     l: "107",           x: 5,   y: 575, w: 118, h: 48,  t: "special"  },
      { id: "male-t",  l: "Male Toilet",  x: 390, y: 554, w: 265, h: 48,  t: "toilet" },
      { id: "female-t",l: "Female Toilet",x: 920, y: 554, w: 268, h: 48,  t: "toilet" },
      { id: "109",     l: "109",           x: 1300,y: 558, w: 125, h: 48,  t: "special"  },
    ]
  },
  {
    id: 2, name: "2nd Floor", label: "2F", W: 1450, H: 710,
    rooms: [
      { id: "201",     l: "201",           x: 5,   y: 5,   w: 240, h: 50,  t: "special"   },
      { id: "202",     l: "202",           x: 638, y: 5,   w: 120, h: 50,  t: "special"   },
      { id: "218",     l: "218",           x: 1020,y: 5,   w: 120, h: 50,  t: "special"   },
      { id: "217",     l: "217",           x: 1143,y: 5,   w: 150, h: 50,  t: "special"   },
      { id: "corr1",   l: "",             x: 5,   y: 57,  w: 1290,h: 42,  t: "wall"   },
      { id: "204",     l: "204",           x: 130, y: 101, w: 140, h: 110, t: "special"   },
      { id: "wall-l",  l: "",             x: 272, y: 101, w: 140, h: 310, t: "wall"   },
      { id: "203",     l: "203",           x: 414, y: 101, w: 130, h: 50,  t: "special"   },
      { id: "215",     l: "215",           x: 1010,y: 230, w: 148, h: 155, t: "hall"   },
      { id: "wall-r",  l: "",             x: 1160,y: 101, w: 130, h: 310, t: "wall"   },
      { id: "214",     l: "214",           x: 1292,y: 225, w: 120, h: 50,  t: "special"  },
      { id: "213",     l: "213",           x: 1292,y: 278, w: 120, h: 50,  t: "special"  },
      { id: "216",     l: "216",           x: 1010,y: 388, w: 148, h: 50,  t: "special"  },
      { id: "212",     l: "212",           x: 1292,y: 360, w: 120, h: 50,  t: "special"  },
      { id: "205",     l: "205",           x: 130, y: 413, w: 140, h: 130, t: "special"  },
      { id: "corr2",   l: "",             x: 272, y: 413, w: 888, h: 48,  t: "wall"   },
      { id: "211",     l: "211",           x: 1412,y: 413, w: 35,  h: 50,  t: "class"  },
      { id: "wall-ll", l: "",             x: 272, y: 463, w: 140, h: 220, t: "wall"   },
      { id: "lift1",   l: "Lift 1",       x: 414, y: 463, w: 130, h: 110, t: "lift"   },
      { id: "lift2",   l: "Lift 2",       x: 548, y: 463, w: 130, h: 110, t: "lift"   },
      { id: "wall-lc", l: "",             x: 680, y: 463, w: 140, h: 220, t: "wall"   },
      { id: "206",     l: "206",           x: 822, y: 453, w: 118, h: 60,  t: "special"  },
      { id: "lift3",   l: "Lift 3",       x: 943, y: 463, w: 130, h: 110, t: "lift"   },
      { id: "lift4",   l: "Lift 4",       x: 1077,y: 463, w: 130, h: 110, t: "lift"   },
      { id: "wall-lr", l: "",             x: 1210,y: 463, w: 80,  h: 220, t: "wall"   },
      { id: "210",     l: "210",           x: 1412,y: 463, w: 35,  h: 50,  t: "special"  },
      { id: "209",     l: "209",           x: 1292,y: 500, w: 118, h: 95,  t: "special"  },
      { id: "208",     l: "208",           x: 1292,y: 598, w: 118, h: 50,  t: "special"  },
      { id: "male-t",  l: "Male Toilet",  x: 414, y: 627, w: 265, h: 48,  t: "toilet" },
      { id: "female-t",l: "Female Toilet",x: 943, y: 627, w: 265, h: 48,  t: "toilet" },
    ]
  },
  {
    id: 3, name: "3rd Floor", label: "3F", W: 1510, H: 690,
    rooms: [
      { id: "301",     l: "301",           x: 5,   y: 2,   w: 200, h: 48,  t: "class"   },
      { id: "302",     l: "302",           x: 208, y: 2,   w: 200, h: 48,  t: "special"   },
      { id: "303",     l: "303",           x: 412, y: 2,   w: 120, h: 48,  t: "class"   },
      { id: "304",     l: "304",           x: 535, y: 2,   w: 120, h: 48,  t: "class"   },
      { id: "335",     l: "335",           x: 848, y: 2,   w: 120, h: 48,  t: "class"   },
      { id: "334",     l: "334",           x: 971, y: 2,   w: 120, h: 48,  t: "class"   },
      { id: "329",     l: "329",           x: 1465,y: 2,   w: 40,  h: 48,  t: "class"   },
      { id: "corr1",   l: "",             x: 5,   y: 52,  w: 1460,h: 42,  t: "wall"   },
      { id: "305",     l: "305",           x: 130, y: 96,  w: 140, h: 48,  t: "class"   },
      { id: "wall-l",  l: "",             x: 272, y: 96,  w: 140, h: 305, t: "wall"   },
      { id: "306",     l: "306",           x: 414, y: 96,  w: 200, h: 48,  t: "class"   },
      { id: "307",     l: "307",           x: 617, y: 96,  w: 120, h: 48,  t: "class"   },
      { id: "308",     l: "308",           x: 5,   y: 146, w: 122, h: 48,  t: "class"  },
      { id: "309",     l: "309",           x: 130, y: 196, w: 140, h: 48,  t: "class"  },
      { id: "333",     l: "333",           x: 1010,y: 168, w: 148, h: 50,  t: "class"  },
      { id: "332",     l: "332",           x: 1010,y: 220, w: 148, h: 50,  t: "class"  },
      { id: "331",     l: "331",           x: 1010,y: 273, w: 148, h: 50,  t: "class"  },
      { id: "330",     l: "330",           x: 1010,y: 326, w: 148, h: 50,  t: "class"  },
      { id: "wall-r",  l: "",             x: 1160,y: 96,  w: 130, h: 305, t: "wall"   },
      { id: "328",     l: "328",           x: 1292,y: 96,  w: 120, h: 48,  t: "special"  },
      { id: "327",     l: "327",           x: 1395,y: 145, w: 110, h: 45,  t: "class"  },
      { id: "325",     l: "325",           x: 1395,y: 192, w: 110, h: 45,  t: "class"  },
      { id: "326",     l: "326",           x: 1292,y: 235, w: 120, h: 50,  t: "class"  },
      { id: "311",     l: "311",           x: 130, y: 400, w: 140, h: 48,  t: "class"  },
      { id: "corr2",   l: "",             x: 272, y: 400, w: 1020,h: 48,  t: "wall"   },
      { id: "324",     l: "324",           x: 1295,y: 400, w: 120, h: 48,  t: "class"  },
      { id: "310",     l: "310",           x: 5,   y: 450, w: 122, h: 48,  t: "class"  },
      { id: "312",     l: "312",           x: 5,   y: 500, w: 122, h: 48,  t: "class"  },
      { id: "313",     l: "313",           x: 130, y: 525, w: 140, h: 48,  t: "class"  },
      { id: "314",     l: "314",           x: 5,   y: 575, w: 122, h: 48,  t: "class"  },
      { id: "wall-ll", l: "",             x: 272, y: 450, w: 140, h: 222, t: "wall"   },
      { id: "lift1",   l: "Lift 1",       x: 414, y: 450, w: 130, h: 110, t: "lift"   },
      { id: "lift2",   l: "Lift 2",       x: 548, y: 450, w: 130, h: 110, t: "lift"   },
      { id: "wall-lc", l: "",             x: 680, y: 450, w: 140, h: 222, t: "wall"   },
      { id: "315-317", l: "315 & 317",    x: 822, y: 450, w: 128, h: 80,  t: "class"  },
      { id: "316",     l: "316",           x: 822, y: 532, w: 128, h: 48,  t: "class"  },
      { id: "lift3",   l: "Lift 3",       x: 953, y: 450, w: 125, h: 110, t: "lift"   },
      { id: "lift4",   l: "Lift 4",       x: 1082,y: 450, w: 125, h: 110, t: "lift"   },
      { id: "wall-lr", l: "",             x: 1210,y: 450, w: 82,  h: 222, t: "wall"   },
      { id: "323",     l: "323",           x: 1295,y: 450, w: 120, h: 48,  t: "class"  },
      { id: "322",     l: "322",           x: 1395,y: 450, w: 110, h: 48,  t: "class"  },
      { id: "321",     l: "321",           x: 1295,y: 525, w: 120, h: 48,  t: "class"  },
      { id: "320",     l: "320",           x: 1395,y: 575, w: 110, h: 48,  t: "class"  },
      { id: "319",     l: "319",           x: 822, y: 582, w: 128, h: 48,  t: "class"  },
      { id: "male-t",  l: "Male Toilet",  x: 414, y: 617, w: 265, h: 48,  t: "toilet" },
      { id: "318",     l: "318",           x: 681, y: 617, w: 140, h: 48,  t: "class"  },
      { id: "female-t",l: "Female Toilet",x: 953, y: 617, w: 255, h: 48,  t: "toilet" },
    ]
  },
  {
    id: 4, name: "4th Floor", label: "4F", W: 1510, H: 710,
    rooms: [
      { id: "401",     l: "401",           x: 5,   y: 5,   w: 200, h: 48,  t: "class"   },
      { id: "402",     l: "402",           x: 208, y: 5,   w: 200, h: 48,  t: "class"   },
      { id: "435",     l: "435",           x: 412, y: 5,   w: 120, h: 48,  t: "class"   },
      { id: "434",     l: "434",           x: 535, y: 5,   w: 120, h: 48,  t: "class"   },
      { id: "433",     l: "433",           x: 658, y: 5,   w: 120, h: 48,  t: "special"   },
      { id: "432",     l: "432",           x: 781, y: 5,   w: 120, h: 48,  t: "class"   },
      { id: "431",     l: "431",           x: 904, y: 5,   w: 145, h: 48,  t: "class"   },
      { id: "436",     l: "436",           x: 1420,y: 5,   w: 85,  h: 48,  t: "class"   },
      { id: "corr1",   l: "",             x: 5,   y: 55,  w: 1412,h: 42,  t: "wall"   },
      { id: "403",     l: "403",           x: 130, y: 99,  w: 140, h: 48,  t: "class"   },
      { id: "wall-l",  l: "",             x: 272, y: 99,  w: 140, h: 305, t: "wall"   },
      { id: "404",     l: "404",           x: 414, y: 99,  w: 200, h: 48,  t: "class"   },
      { id: "405",     l: "405",           x: 617, y: 99,  w: 120, h: 48,  t: "class"   },
      { id: "406",     l: "406",           x: 5,   y: 188, w: 122, h: 48,  t: "class"  },
      { id: "407",     l: "407",           x: 130, y: 230, w: 140, h: 48,  t: "class"  },
      { id: "426",     l: "426",           x: 1010,y: 222, w: 148, h: 52,  t: "class"  },
      { id: "425",     l: "425",           x: 1010,y: 277, w: 148, h: 52,  t: "class"  },
      { id: "424",     l: "424",           x: 1010,y: 332, w: 148, h: 52,  t: "class"  },
      { id: "423",     l: "423",           x: 1010,y: 387, w: 148, h: 52,  t: "class"  },
      { id: "wall-r",  l: "",             x: 1160,y: 99,  w: 130, h: 305, t: "wall"   },
      { id: "430",     l: "430",           x: 1292,y: 99,  w: 140, h: 48,  t: "special"  },
      { id: "429",     l: "429",           x: 1420,y: 145, w: 85,  h: 45,  t: "class"  },
      { id: "428",     l: "428",           x: 1420,y: 193, w: 85,  h: 45,  t: "class"  },
      { id: "427",     l: "427",           x: 1292,y: 268, w: 140, h: 48,  t: "class"  },
      { id: "409",     l: "409",           x: 130, y: 402, w: 140, h: 48,  t: "class"  },
      { id: "corr2",   l: "",             x: 272, y: 402, w: 1020,h: 48,  t: "wall"   },
      { id: "422",     l: "422",           x: 1295,y: 402, w: 125, h: 48,  t: "class"  },
      { id: "408",     l: "408",           x: 5,   y: 452, w: 122, h: 48,  t: "class"  },
      { id: "410",     l: "410",           x: 5,   y: 502, w: 122, h: 48,  t: "class"  },
      { id: "411",     l: "411",           x: 130, y: 527, w: 140, h: 48,  t: "class"  },
      { id: "412",     l: "412",           x: 5,   y: 582, w: 122, h: 48,  t: "class"  },
      { id: "wall-ll", l: "",             x: 272, y: 452, w: 140, h: 222, t: "wall"   },
      { id: "lift1",   l: "Lift 1",       x: 414, y: 452, w: 130, h: 110, t: "lift"   },
      { id: "lift2",   l: "Lift 2",       x: 548, y: 452, w: 130, h: 110, t: "lift"   },
      { id: "wall-lc", l: "",             x: 680, y: 452, w: 140, h: 222, t: "wall"   },
      { id: "413-414", l: "413 & 414",    x: 822, y: 452, w: 128, h: 80,  t: "class"  },
      { id: "lift3",   l: "Lift 3",       x: 953, y: 452, w: 125, h: 110, t: "lift"   },
      { id: "lift4",   l: "Lift 4",       x: 1082,y: 452, w: 125, h: 110, t: "lift"   },
      { id: "wall-lr", l: "",             x: 1210,y: 452, w: 82,  h: 222, t: "wall"   },
      { id: "421",     l: "421",           x: 1295,y: 452, w: 125, h: 48,  t: "class"  },
      { id: "418",     l: "418",           x: 1420,y: 452, w: 85,  h: 48,  t: "class"  },
      { id: "419",     l: "419",           x: 1295,y: 530, w: 125, h: 48,  t: "class"  },
      { id: "417",     l: "417",           x: 1420,y: 582, w: 85,  h: 48,  t: "class"  },
      { id: "416",     l: "416",           x: 822, y: 582, w: 128, h: 48,  t: "class"  },
      { id: "male-t",  l: "Male Toilet",  x: 414, y: 624, w: 265, h: 48,  t: "toilet" },
      { id: "415",     l: "415",           x: 681, y: 624, w: 140, h: 48,  t: "class"  },
      { id: "female-t",l: "Female Toilet",x: 953, y: 624, w: 255, h: 48,  t: "toilet" },
    ]
  },
  {
    id: 5, name: "5th Floor", label: "5F", W: 1510, H: 710,
    rooms: [
      { id: "501",     l: "501",           x: 5,   y: 5,   w: 200, h: 48,  t: "class"   },
      { id: "502",     l: "502",           x: 208, y: 5,   w: 200, h: 48,  t: "special"   },
      { id: "532",     l: "532",           x: 638, y: 5,   w: 120, h: 48,  t: "class"   },
      { id: "531",     l: "531",           x: 761, y: 5,   w: 120, h: 48,  t: "special"   },
      { id: "530",     l: "530",           x: 884, y: 5,   w: 120, h: 48,  t: "special"   },
      { id: "529",     l: "529",           x: 1007,y: 5,   w: 120, h: 48,  t: "special"   },
      { id: "528",     l: "528",           x: 1130,y: 5,   w: 148, h: 48,  t: "special"   },
      { id: "523",     l: "523",           x: 1420,y: 5,   w: 85,  h: 48,  t: "class"   },
      { id: "corr1",   l: "",             x: 5,   y: 55,  w: 1412,h: 42,  t: "wall"   },
      { id: "503",     l: "503",           x: 130, y: 99,  w: 140, h: 48,  t: "class"   },
      { id: "wall-l",  l: "",             x: 272, y: 99,  w: 140, h: 305, t: "wall"   },
      { id: "533",     l: "533",           x: 414, y: 99,  w: 200, h: 48,  t: "class"   },
      { id: "534",     l: "534",           x: 617, y: 99,  w: 120, h: 48,  t: "class"   },
      { id: "535",     l: "535",           x: 918, y: 99,  w: 120, h: 48,  t: "class"   },
      { id: "536",     l: "536",           x: 1042,y: 99,  w: 115, h: 48,  t: "class"  },
      { id: "504",     l: "504",           x: 5,   y: 188, w: 122, h: 48,  t: "class"  },
      { id: "505",     l: "505",           x: 130, y: 230, w: 140, h: 48,  t: "special"  },
      { id: "527",     l: "527",           x: 1010,y: 222, w: 148, h: 52,  t: "class"  },
      { id: "526",     l: "526",           x: 1010,y: 277, w: 148, h: 52,  t: "class"  },
      { id: "525",     l: "525",           x: 1010,y: 332, w: 148, h: 52,  t: "class"  },
      { id: "524",     l: "524",           x: 1010,y: 387, w: 148, h: 52,  t: "class"  },
      { id: "wall-r",  l: "",             x: 1160,y: 99,  w: 130, h: 305, t: "wall"   },
      { id: "522",     l: "522",           x: 1292,y: 99,  w: 140, h: 48,  t: "special"  },
      { id: "521",     l: "521",           x: 1420,y: 145, w: 85,  h: 45,  t: "class"  },
      { id: "519",     l: "519",           x: 1420,y: 193, w: 85,  h: 45,  t: "class"  },
      { id: "520",     l: "520",           x: 1292,y: 268, w: 140, h: 48,  t: "class"  },
      { id: "507",     l: "507",           x: 130, y: 402, w: 140, h: 48,  t: "special"  },
      { id: "corr2",   l: "",             x: 272, y: 402, w: 1020,h: 48,  t: "wall"   },
      { id: "518",     l: "518",           x: 1295,y: 402, w: 125, h: 48,  t: "class"  },
      { id: "506",     l: "506",           x: 5,   y: 452, w: 122, h: 48,  t: "class"  },
      { id: "508",     l: "508",           x: 5,   y: 502, w: 122, h: 48,  t: "class"  },
      { id: "509",     l: "509",           x: 130, y: 527, w: 140, h: 48,  t: "class"  },
      { id: "510",     l: "510",           x: 5,   y: 582, w: 122, h: 48,  t: "class"  },
      { id: "wall-ll", l: "",             x: 272, y: 452, w: 140, h: 222, t: "wall"   },
      { id: "lift1",   l: "Lift 1",       x: 414, y: 452, w: 130, h: 110, t: "lift"   },
      { id: "lift2",   l: "Lift 2",       x: 548, y: 452, w: 130, h: 110, t: "lift"   },
      { id: "wall-lc", l: "",             x: 680, y: 452, w: 140, h: 222, t: "wall"   },
      { id: "511",     l: "511",           x: 822, y: 452, w: 128, h: 80,  t: "special"  },
      { id: "lift3",   l: "Lift 3",       x: 953, y: 452, w: 125, h: 110, t: "lift"   },
      { id: "lift4",   l: "Lift 4",       x: 1082,y: 452, w: 125, h: 110, t: "lift"   },
      { id: "wall-lr", l: "",             x: 1210,y: 452, w: 82,  h: 222, t: "wall"   },
      { id: "517",     l: "517",           x: 1295,y: 452, w: 125, h: 48,  t: "class"  },
      { id: "515",     l: "515",           x: 1420,y: 452, w: 85,  h: 48,  t: "class"  },
      { id: "516",     l: "516",           x: 1295,y: 530, w: 125, h: 48,  t: "class"  },
      { id: "514",     l: "514",           x: 1420,y: 582, w: 85,  h: 48,  t: "class"  },
      { id: "513",     l: "513",           x: 822, y: 582, w: 128, h: 48,  t: "class"  },
      { id: "male-t",  l: "Male Toilet",  x: 414, y: 624, w: 265, h: 48,  t: "toilet" },
      { id: "512",     l: "512",           x: 681, y: 624, w: 140, h: 48,  t: "class"  },
      { id: "female-t",l: "Female Toilet",x: 953, y: 624, w: 255, h: 48,  t: "toilet" },
    ]
  },
  {
    id: 6, name: "6th Floor", label: "6F", W: 1440, H: 720,
    rooms: [
      { id: "601",     l: "601",           x: 5,   y: 5,   w: 240, h: 48,  t: "class"   },
      { id: "603",     l: "603",           x: 770, y: 5,   w: 120, h: 48,  t: "special"   },
      { id: "617",     l: "617",           x: 1020,y: 5,   w: 145, h: 48,  t: "class"   },
      { id: "corr1",   l: "",             x: 5,   y: 55,  w: 1380,h: 42,  t: "wall"   },
      { id: "619",     l: "619",           x: 130, y: 99,  w: 140, h: 115, t: "class"   },
      { id: "602",     l: "602",           x: 130, y: 217, w: 140, h: 115, t: "class"  },
      { id: "wall-l",  l: "",             x: 272, y: 99,  w: 140, h: 305, t: "wall"   },
      { id: "604",     l: "604",           x: 414, y: 99,  w: 130, h: 48,  t: "class"   },
      { id: "605",     l: "605",           x: 414, y: 150, w: 130, h: 48,  t: "special"  },
      { id: "618",     l: "618",           x: 870, y: 148, w: 120, h: 48,  t: "class"   },
      { id: "616",     l: "616",           x: 993, y: 148, w: 120, h: 48,  t: "class"   },
      { id: "615",     l: "615",           x: 1010,y: 320, w: 148, h: 52,  t: "class"  },
      { id: "614",     l: "614",           x: 1010,y: 375, w: 148, h: 52,  t: "class"  },
      { id: "wall-r",  l: "",             x: 1160,y: 99,  w: 100, h: 305, t: "wall"   },
      { id: "613",     l: "613",           x: 1262,y: 99,  w: 120, h: 48,  t: "class"  },
      { id: "612",     l: "612",           x: 1262,y: 150, w: 120, h: 110, t: "class"  },
      { id: "611",     l: "611",           x: 1262,y: 263, w: 120, h: 110, t: "class"  },
      { id: "606",     l: "606",           x: 5,   y: 406, w: 140, h: 175, t: "special"  },
      { id: "corr2",   l: "",             x: 148, y: 406, w: 1100,h: 48,  t: "wall"   },
      { id: "610",     l: "610",           x: 1382,y: 406, w: 55,  h: 48,  t: "class"   },
      { id: "wall-ll", l: "",             x: 272, y: 456, w: 140, h: 222, t: "wall"   },
      { id: "lift1",   l: "Lift 1",       x: 414, y: 456, w: 130, h: 110, t: "lift"   },
      { id: "lift2",   l: "Lift 2",       x: 548, y: 456, w: 130, h: 110, t: "lift"   },
      { id: "wall-lc", l: "",             x: 680, y: 456, w: 140, h: 222, t: "wall"   },
      { id: "lift3",   l: "Lift 3",       x: 922, y: 456, w: 125, h: 110, t: "lift"   },
      { id: "lift4",   l: "Lift 4",       x: 1050,y: 456, w: 125, h: 110, t: "lift"   },
      { id: "wall-lr", l: "",             x: 1178,y: 456, w: 82,  h: 222, t: "wall"   },
      { id: "609",     l: "609",           x: 1262,y: 456, w: 120, h: 48,  t: "class"  },
      { id: "608",     l: "608",           x: 1262,y: 548, w: 120, h: 48,  t: "class"  },
      { id: "male-t",  l: "Male Toilet",  x: 414, y: 628, w: 265, h: 48,  t: "toilet" },
      { id: "607",     l: "607",           x: 681, y: 628, w: 240, h: 48,  t: "special"  },
      { id: "female-t",l: "Female Toilet",x: 922, y: 628, w: 257, h: 48,  t: "toilet" },
    ]
  },
  {
    id: 7, name: "7th Floor", label: "7F", W: 1510, H: 710,
    rooms: [
      { id: "701",     l: "701",           x: 5,   y: 5,   w: 200, h: 48,  t: "class"   },
      { id: "702",     l: "702",           x: 208, y: 5,   w: 200, h: 48,  t: "class"   },
      { id: "721",     l: "721",           x: 1020,y: 5,   w: 120, h: 48,  t: "class"   },
      { id: "720",     l: "720",           x: 1143,y: 5,   w: 150, h: 48,  t: "class"   },
      { id: "715",     l: "715",           x: 1420,y: 5,   w: 85,  h: 48,  t: "class"   },
      { id: "corr1",   l: "",             x: 5,   y: 55,  w: 1412,h: 42,  t: "wall"   },
      { id: "703",     l: "703",           x: 130, y: 99,  w: 140, h: 115, t: "class"   },
      { id: "704",     l: "704",           x: 130, y: 217, w: 140, h: 115, t: "special"  },
      { id: "wall-l",  l: "",             x: 272, y: 99,  w: 140, h: 305, t: "wall"   },
      { id: "726",     l: "726",           x: 638, y: 148, w: 120, h: 48,  t: "class"   },
      { id: "724",     l: "724",           x: 761, y: 148, w: 120, h: 48,  t: "class"   },
      { id: "722",     l: "722",           x: 884, y: 148, w: 120, h: 48,  t: "class"   },
      { id: "718",     l: "718",           x: 1007,y: 148, w: 148, h: 48,  t: "class"   },
      { id: "717",     l: "717",           x: 1010,y: 270, w: 148, h: 110, t: "class"  },
      { id: "716",     l: "716",           x: 1010,y: 383, w: 148, h: 52,  t: "class"  },
      { id: "wall-r",  l: "",             x: 1160,y: 99,  w: 130, h: 305, t: "wall"   },
      { id: "714",     l: "714",           x: 1292,y: 99,  w: 140, h: 48,  t: "special"  },
      { id: "713",     l: "713",           x: 1420,y: 148, w: 85,  h: 45,  t: "class"  },
      { id: "711",     l: "711",           x: 1420,y: 196, w: 85,  h: 45,  t: "class"  },
      { id: "712",     l: "712",           x: 1292,y: 268, w: 140, h: 48,  t: "class"  },
      { id: "705",     l: "705",           x: 130, y: 402, w: 140, h: 175, t: "special"  },
      { id: "corr2",   l: "",             x: 272, y: 402, w: 1020,h: 48,  t: "wall"   },
      { id: "710",     l: "710",           x: 1295,y: 402, w: 125, h: 48,  t: "class"  },
      { id: "wall-ll", l: "",             x: 272, y: 452, w: 140, h: 222, t: "wall"   },
      { id: "lift1",   l: "Lift 1",       x: 414, y: 452, w: 130, h: 110, t: "lift"   },
      { id: "lift2",   l: "Lift 2",       x: 548, y: 452, w: 130, h: 110, t: "lift"   },
      { id: "wall-lc", l: "",             x: 680, y: 452, w: 140, h: 222, t: "wall"   },
      { id: "lift3",   l: "Lift 3",       x: 922, y: 452, w: 125, h: 110, t: "lift"   },
      { id: "lift4",   l: "Lift 4",       x: 1050,y: 452, w: 125, h: 110, t: "lift"   },
      { id: "wall-lr", l: "",             x: 1178,y: 452, w: 82,  h: 222, t: "wall"   },
      { id: "709",     l: "709",           x: 1295,y: 452, w: 125, h: 48,  t: "class"  },
      { id: "708",     l: "708",           x: 1295,y: 530, w: 125, h: 48,  t: "class"  },
      { id: "707",     l: "707",           x: 1295,y: 580, w: 125, h: 48,  t: "class"  },
      { id: "male-t",  l: "Male Toilet",  x: 414, y: 624, w: 265, h: 48,  t: "toilet" },
      { id: "706",     l: "706",           x: 681, y: 624, w: 240, h: 48,  t: "special"  },
      { id: "female-t",l: "Female Toilet",x: 922, y: 624, w: 257, h: 48,  t: "toilet" },
    ]
  },
  {
    id: 8, name: "8th Floor", label: "8F", W: 1440, H: 700,
    rooms: [
      { id: "801",     l: "801",           x: 5,   y: 5,   w: 200, h: 48,  t: "special"   },
      { id: "802",     l: "802",           x: 208, y: 5,   w: 175, h: 48,  t: "special"   },
      { id: "corr1",   l: "",             x: 5,   y: 55,  w: 384, h: 42,  t: "wall"   },
      { id: "815",     l: "815",           x: 390, y: 55,  w: 130, h: 48,  t: "special"  },
      { id: "804",     l: "804",           x: 390, y: 106, w: 130, h: 48,  t: "class"   },
      { id: "library", l: "Library",       x: 1280,y: 155, w: 155, h: 480, t: "library"},
      { id: "wall-l",  l: "",             x: 272, y: 157, w: 116, h: 305, t: "wall"   },
      { id: "806",     l: "806",           x: 130, y: 258, w: 140, h: 110, t: "special"  },
      { id: "807",     l: "807",           x: 130, y: 371, w: 140, h: 110, t: "special"  },
      { id: "808",     l: "808",           x: 130, y: 484, w: 140, h: 110, t: "hall"  },
      { id: "809",     l: "809",           x: 130, y: 597, w: 140, h: 80,  t: "class"  },
      { id: "corr2",   l: "",             x: 272, y: 462, w: 1006,h: 42,  t: "wall"   },
      { id: "wall-ll", l: "",             x: 272, y: 506, w: 130, h: 180, t: "wall"   },
      { id: "lift1",   l: "Lift 1",       x: 404, y: 506, w: 130, h: 110, t: "lift"   },
      { id: "lift2",   l: "Lift 2",       x: 538, y: 506, w: 130, h: 110, t: "lift"   },
      { id: "wall-lc", l: "",             x: 670, y: 506, w: 140, h: 180, t: "wall"   },
      { id: "lift3",   l: "Lift 3",       x: 912, y: 506, w: 125, h: 110, t: "lift"   },
      { id: "lift4",   l: "Lift 4",       x: 1042,y: 506, w: 125, h: 110, t: "lift"   },
      { id: "wall-lr", l: "",             x: 1170,y: 506, w: 108, h: 180, t: "wall"   },
      { id: "male-t",  l: "Male Toilet",  x: 404, y: 648, w: 265, h: 40,  t: "toilet" },
      { id: "810",     l: "810",           x: 671, y: 648, w: 240, h: 40,  t: "special"  },
      { id: "female-t",l: "Female Toilet",x: 912, y: 648, w: 257, h: 40,  t: "toilet" },
    ]
  }
];

// ─── STATE ───
let curFloor = 1;
let isDark    = false;
let hlInfo    = null;
let hlTimer   = null;

// ─── HELPERS ───
function allRooms() {
  const out = [];
  F.forEach(f =>
    f.rooms.forEach(r => {
      if (r.t !== "wall" && r.l) out.push({ ...r, fid: f.id, fname: f.name });
    })
  );
  return out;
}

// ─── BUILD TABS ───
function buildTabs() {
  document.getElementById("tabs").innerHTML = F.map(f =>
    `<button class="tab-btn${f.id === curFloor ? " active" : ""}" onclick="sw(${f.id})">
       ${f.label} — ${f.name}
     </button>`
  ).join("");
}

// ─── BUILD FLOOR SECTIONS ───
function buildSections() {
  document.getElementById("sections").innerHTML = F.map(f => {
    const rs = f.rooms.map(r => {
      const cls = `room r-${r.t}`;
      const enc = encodeURIComponent(JSON.stringify({ id: r.id, l: r.l, t: r.t, fid: f.id }));
      return `<div class="${cls}" id="rm-${f.id}-${r.id}"
        style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px"
        onclick="op('${enc}')">${r.l}</div>`;
    }).join("");

    return `<div class="floor-section${f.id === curFloor ? " active" : ""}" id="fl-${f.id}">
      <div class="floor-canvas">
        <div class="floor-map" style="width:${f.W}px;height:${f.H}px">${rs}</div>
      </div>
    </div>`;
  }).join("");
}

// ─── SWITCH FLOOR ───
function sw(id) {
  document.querySelectorAll(".floor-section").forEach(e => e.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(e => e.classList.remove("active"));
  document.getElementById("fl-" + id).classList.add("active");
  document.querySelectorAll(".tab-btn")[F.findIndex(f => f.id === id)].classList.add("active");
  curFloor = id;
}

// ─── SEARCH ───
document.getElementById("searchInput").addEventListener("input", e => {
  const q  = e.target.value.trim().toLowerCase();
  const dd = document.getElementById("sd");
  if (!q) { dd.classList.remove("open"); return; }

  const m = allRooms()
    .filter(r =>
      r.id.toLowerCase().includes(q) ||
      r.l.toLowerCase().includes(q)  ||
      r.fname.toLowerCase().includes(q)
    )
    .slice(0, 8);

  dd.innerHTML = m.length
    ? m.map(r =>
        `<div class="sd-item" onclick="gtr('${r.fid}','${r.id}')">
           <span class="sd-num">${r.l}</span>
           <div>${r.l}<div class="sd-fl">${r.fname}</div></div>
         </div>`
      ).join("")
    : `<div class="sd-none">No rooms found</div>`;

  dd.classList.add("open");
});

function locateRoom() {
  const q  = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!q) return;
  const m = allRooms().find(r => r.id.toLowerCase() === q || r.l.toLowerCase() === q);
  if (m) {
    gtr(m.fid, m.id);
  } else {
    const dd = document.getElementById("sd");
    dd.innerHTML = `<div class="sd-none">Not found: "${q}"</div>`;
    dd.classList.add("open");
  }
}

function gtr(fid, rid) {
  document.getElementById("sd").classList.remove("open");
  document.getElementById("searchInput").value = "";
  sw(parseInt(fid));

  // Remove old highlight
  if (hlInfo) {
    const prev = document.getElementById("rm-" + hlInfo.f + "-" + hlInfo.r);
    if (prev) prev.classList.remove("r-hl");
  }
  if (hlTimer) clearTimeout(hlTimer);

  setTimeout(() => {
    const el = document.getElementById("rm-" + fid + "-" + rid);
    if (el) {
      el.classList.add("r-hl");
      hlInfo = { f: fid, r: rid };
      el.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
      hlTimer = setTimeout(() => {
        el.classList.remove("r-hl");
        hlInfo = null;
      }, 4000);
    }
  }, 120);
}

// Close dropdown on outside click
document.addEventListener("click", e => {
  if (!e.target.closest(".search-wrap"))
    document.getElementById("sd").classList.remove("open");
});

// Enter key triggers locate
document.getElementById("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") locateRoom();
});

// ─── POPUP ───
function op(enc) {
  const d  = JSON.parse(decodeURIComponent(enc));
  if (d.t === "wall") return;

  const fl = F.find(f => f.id === parseInt(d.fid));
  const tm = {
    class:   "Classroom",
    hall:    "Hall Room",
    lift:    "Elevator",
    toilet:  "Restroom",
    special: "Office / Faculty Room",
    library: "Library"
  };
  const bc = {
    class:   "#3B82F6",
    hall:    "#8B5CF6",
    lift:    "#F59E0B",
    toilet:  "#10B981",
    special: "#6d4c41",
    library: "#2e9e6f"
  }[d.t] || "#3B82F6";

  document.getElementById("popC").innerHTML = `
    <div style="display:inline-block;padding:3px 12px;border-radius:20px;
      background:${bc};color:#fff;font-size:10px;font-weight:700;
      margin-bottom:10px;text-transform:uppercase">${tm[d.t] || "Room"}</div>
    <div class="pop-title">${d.l}</div>
    <div class="pop-sub">${fl ? fl.name : ""} &bull; Room ${d.l}</div>
    <div class="pop-row">
      <span class="pop-k">Floor</span>
      <span class="pop-v">${fl ? fl.name : ""}</span>
    </div>
    <div class="pop-row">
      <span class="pop-k">Type</span>
      <span class="pop-v">${tm[d.t] || "Room"}</span>
    </div>
  `;
  document.getElementById("ov").classList.add("open");
}

function closePop() {
  document.getElementById("ov").classList.remove("open");
}

document.getElementById("ov").addEventListener("click", e => {
  if (e.target === document.getElementById("ov")) closePop();
});

// ─── THEME ───
document.getElementById("themeBtn").addEventListener("click", () => {
  isDark = !isDark;
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  document.getElementById("themeBtn").textContent = isDark ? "☀️ Light" : "🌙 Dark";
});

// ─── INIT ───
buildTabs();
buildSections();
