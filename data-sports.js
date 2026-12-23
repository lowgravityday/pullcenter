// PullCenter data for NBA, NFL, MLS, NHL and WSL releases. Same shape as data.js.
// Odds: Topps' official odds sheets (topps.com/pages/odds) for the Topps products, transcribed
// by hand. Upper Deck hasn't published an odds sheet for Series 1; see that product's note.
// Print runs and box configurations: Checklist Insider set guides. Prices are Topps' listed prices.
// WSL: Upper Deck's e-Pack product page (odds, release 8 surfer names).
// Checklists: Topps' official checklist PDFs (topps.com/pages/checklists); Young Guns from Upper Deck's set list.
(() => {
  const D = window.CARD_DATA;
  D.sports.forEach((s) => (s.active = true));
  D.sports.push({ id: "surfing", name: "WSL", active: true });
  D.products.push({"id": "wsl-26", "sport": "surfing", "year": 2026, "season": "2026", "partialOdds": true, "name": "2026 Upper Deck WSL Surf Dated Moments", "short": "WSL Moments", "release": "Apr–Sep 2026", "shop": {"label": "Upper Deck e-Pack", "url": "https://www.upperdeckepack.com/store/Product/2026-WSL-Surf-Dated-Moments"}, "note": "Sold only on Upper Deck e-Pack, one card per pack, in 12 releases (one per Championship Tour event). Upper Deck has published surfer names only for release 8, the Fiji Pro, so that's the release shown here. Gold parallel odds and print runs aren't published.", "source": {"label": "Upper Deck: WSL Surf Dated Moments", "url": "https://upperdeck.com/?p=35761"}, "formats": [{"id": "epack", "name": "e-Pack", "packs": 1, "cardsPerPack": 1, "price": null}], "subsets": [{"id": "fiji", "name": "Release 8: Fiji Pro", "checklist": 4, "parallels": [{"name": "Base", "odds": {"epack": 1}}, {"name": "Blue Parallel", "odds": {"epack": 10}}, {"name": "Gold Parallel"}]}]});
  Object.assign(window.CHECKLISTS, {"wsl-26/fiji": [["", "Isabella Nichols", 0], ["", "Cole Houshmand", 0], ["", "Leonardo Fioravanti", 0], ["", "Erin Brooks", 0]]});
  D.products.push(...[
 {
  "id": "nba-chrome-26",
  "sport": "basketball",
  "year": 2026,
  "season": "2025-26",
  "name": "2025-26 Topps Chrome Basketball",
  "short": "Chrome NBA",
  "release": "Dec 2025",
  "source": {
   "label": "Topps official odds sheet: 2025-26 Topps Chrome Basketball",
   "url": "https://cdn.shopify.com/s/files/1/0662/9749/5709/files/2025-26_Topps_Chrome_Basketball_Odds.pdf?v=1769176241"
  },
  "formats": [
   {
    "id": "hobby",
    "name": "Hobby Box",
    "packs": 20,
    "cardsPerPack": 4,
    "price": 379.99
   },
   {
    "id": "jumbo",
    "name": "Jumbo Box",
    "packs": 12,
    "cardsPerPack": 11,
    "price": 699.99
   },
   {
    "id": "bd",
    "name": "Breaker's Delight",
    "packs": 1,
    "cardsPerPack": 10,
    "price": null
   },
   {
    "id": "value",
    "name": "Value Box",
    "packs": 7,
    "cardsPerPack": 4,
    "price": 49.99
   },
   {
    "id": "hanger",
    "name": "Hanger Box",
    "packs": 1,
    "cardsPerPack": 15,
    "price": 19.99
   },
   {
    "id": "mega",
    "name": "Mega Box",
    "packs": 7,
    "cardsPerPack": 8,
    "price": 84.99
   }
  ],
  "subsets": [
   {
    "id": "base",
    "name": "Base Set",
    "checklist": 300,
    "parallels": [
     {
      "name": "Refractor",
      "odds": {
       "hobby": 3,
       "jumbo": 1,
       "bd": 1,
       "value": 7,
       "hanger": 2,
       "mega": 4
      }
     },
     {
      "name": "Prism Refractor",
      "odds": {
       "hobby": 5,
       "jumbo": 2
      }
     },
     {
      "name": "Negative Refractor",
      "odds": {
       "hobby": 31,
       "jumbo": 9
      }
     },
     {
      "name": "Magenta Refractor",
      "run": 399,
      "odds": {
       "hobby": 47,
       "jumbo": 60,
       "bd": 58,
       "value": 368,
       "hanger": 62,
       "mega": 265
      }
     },
     {
      "name": "Teal Refractor",
      "run": 299,
      "odds": {
       "hobby": 72,
       "jumbo": 48,
       "bd": 4,
       "value": 470,
       "hanger": 83,
       "mega": 237
      }
     },
     {
      "name": "Yellow Refractor",
      "run": 275,
      "odds": {
       "hobby": 79,
       "jumbo": 31,
       "bd": 4,
       "value": 783,
       "hanger": 90,
       "mega": 384
      }
     },
     {
      "name": "Aqua Refractor",
      "run": 199,
      "odds": {
       "hobby": 109,
       "jumbo": 33,
       "bd": 6,
       "value": 1082,
       "hanger": 124,
       "mega": 530
      }
     },
     {
      "name": "Blue Refractor",
      "run": 150,
      "odds": {
       "hobby": 145,
       "jumbo": 44,
       "bd": 8,
       "value": 1436,
       "hanger": 165,
       "mega": 703
      }
     },
     {
      "name": "Green Refractor",
      "run": 99,
      "odds": {
       "hobby": 219,
       "jumbo": 66,
       "bd": 11,
       "value": 2176,
       "hanger": 250,
       "mega": 1065
      }
     },
     {
      "name": "Purple Refractor",
      "run": 75,
      "odds": {
       "hobby": 290,
       "jumbo": 87,
       "bd": 15,
       "value": 2872,
       "hanger": 331,
       "mega": 1405
      }
     },
     {
      "name": "Gold Refractor",
      "run": 50,
      "odds": {
       "hobby": 435,
       "jumbo": 130,
       "bd": 22,
       "value": 4309,
       "hanger": 496,
       "mega": 2107
      }
     },
     {
      "name": "Orange Refractor",
      "run": 25,
      "odds": {
       "hobby": 870,
       "jumbo": 260,
       "bd": 44,
       "value": 8623,
       "hanger": 993,
       "mega": 4216
      }
     },
     {
      "name": "Black Refractor",
      "run": 10,
      "odds": {
       "hobby": 2176,
       "jumbo": 650,
       "bd": 108,
       "value": 21559,
       "hanger": 2492,
       "mega": 10545
      }
     },
     {
      "name": "Red Refractor",
      "run": 5,
      "odds": {
       "hobby": 4353,
       "jumbo": 1299,
       "bd": 217,
       "value": 43118,
       "hanger": 5009,
       "mega": 21142
      }
     },
     {
      "name": "FrozenFractor",
      "run": 5,
      "odds": {
       "hobby": 4353,
       "jumbo": 1299,
       "bd": 217,
       "value": 43118,
       "hanger": 5009,
       "mega": 21142
      }
     },
     {
      "name": "SuperFractor",
      "run": 1,
      "odds": {
       "hobby": 21767,
       "jumbo": 6495,
       "bd": 1083,
       "value": 220254,
       "hanger": 25296,
       "mega": 107293
      }
     }
    ]
   },
   {
    "id": "ra",
    "name": "Rookie Autographs",
    "checklist": 40,
    "auto": true,
    "parallels": [
     {
      "name": "Rookie Auto",
      "odds": {
       "hobby": 65,
       "jumbo": 12,
       "bd": 2,
       "value": 3543,
       "hanger": 316,
       "mega": 1547
      }
     },
     {
      "name": "Refractor Auto",
      "odds": {
       "hobby": 971,
       "jumbo": 174,
       "bd": 19,
       "value": 7092,
       "hanger": 1009,
       "mega": 3577
      }
     },
     {
      "name": "Blue Refractor Auto",
      "run": 150,
      "odds": {
       "hobby": 1099,
       "jumbo": 300,
       "bd": 53,
       "value": 11642,
       "hanger": 1011,
       "mega": 5365
      }
     },
     {
      "name": "Green Refractor Auto",
      "run": 99,
      "odds": {
       "hobby": 1607,
       "jumbo": 520,
       "bd": 79,
       "value": 15522,
       "hanger": 1533,
       "mega": 8098
      }
     },
     {
      "name": "Purple Refractor Auto",
      "run": 75,
      "odds": {
       "hobby": 2089,
       "jumbo": 693,
       "bd": 97,
       "value": 20373,
       "hanger": 2529,
       "mega": 10730
      }
     },
     {
      "name": "Gold Refractor Auto",
      "run": 50,
      "odds": {
       "hobby": 2985,
       "jumbo": 1040,
       "bd": 157,
       "value": 32597,
       "hanger": 3162,
       "mega": 17167
      }
     },
     {
      "name": "Orange Refractor Auto",
      "run": 25,
      "odds": {
       "hobby": 6530,
       "jumbo": 1934,
       "bd": 262,
       "value": 67911,
       "hanger": 6324,
       "mega": 35765
      }
     },
     {
      "name": "Black Refractor Auto",
      "run": 10,
      "odds": {
       "hobby": 14926,
       "jumbo": 5543,
       "bd": 897,
       "value": 162988,
       "hanger": 20236,
       "mega": 95372
      }
     },
     {
      "name": "Red Refractor Auto",
      "run": 5,
      "odds": {
       "hobby": 34828,
       "jumbo": 10392,
       "bd": 2242,
       "value": 325976,
       "hanger": 33728,
       "mega": 214585
      }
     },
     {
      "name": "SuperFractor Auto",
      "run": 1,
      "odds": {
       "hobby": 139312,
       "jumbo": 51960,
       "bd": 7845,
       "value": 2037350,
       "hanger": 505920,
       "mega": 1072925
      }
     }
    ]
   }
  ]
 },
 {
  "id": "nfl-chrome-25",
  "sport": "football",
  "year": 2025,
  "season": "2025",
  "name": "2025 Topps Chrome Football",
  "short": "Chrome NFL",
  "release": "Apr 2026",
  "source": {
   "label": "Topps official odds sheet: 2025 Topps Chrome Football",
   "url": "https://cdn.shopify.com/s/files/1/0662/9749/5709/files/2025_Topps_Chrome_Football_Odds.pdf?v=1776193199"
  },
  "formats": [
   {
    "id": "hobby",
    "name": "Hobby Box",
    "packs": 20,
    "cardsPerPack": 4,
    "price": 399.99
   },
   {
    "id": "jumbo",
    "name": "Jumbo Box",
    "packs": 12,
    "cardsPerPack": 11,
    "price": 649.99
   },
   {
    "id": "bd",
    "name": "Breaker's Delight",
    "packs": 1,
    "cardsPerPack": 12,
    "price": null
   },
   {
    "id": "value",
    "name": "Value Box",
    "packs": 7,
    "cardsPerPack": 4,
    "price": 39.99
   },
   {
    "id": "mega",
    "name": "Mega Box",
    "packs": 7,
    "cardsPerPack": 6,
    "price": 69.99
   },
   {
    "id": "hanger",
    "name": "Hanger Box",
    "packs": 1,
    "cardsPerPack": 20,
    "price": 19.99
   }
  ],
  "subsets": [
   {
    "id": "base",
    "name": "Base Set",
    "checklist": 400,
    "parallels": [
     {
      "name": "Refractor",
      "odds": {
       "hobby": 4,
       "jumbo": 2,
       "bd": 1,
       "value": 4,
       "mega": 3,
       "hanger": 1
      }
     },
     {
      "name": "Teal Refractor",
      "run": 299,
      "odds": {
       "hobby": 117,
       "jumbo": 41,
       "bd": 11,
       "value": 510,
       "mega": 167,
       "hanger": 97
      }
     },
     {
      "name": "Pink Refractor",
      "run": 250,
      "odds": {
       "hobby": 140,
       "jumbo": 49,
       "bd": 14,
       "value": 610,
       "mega": 200,
       "hanger": 116
      }
     },
     {
      "name": "Aqua Refractor",
      "run": 199,
      "odds": {
       "hobby": 175,
       "jumbo": 62,
       "bd": 17,
       "value": 767,
       "mega": 251,
       "hanger": 145
      }
     },
     {
      "name": "Blue Refractor",
      "run": 150,
      "odds": {
       "hobby": 232,
       "jumbo": 82,
       "bd": 22,
       "value": 1017,
       "mega": 333,
       "hanger": 193
      }
     },
     {
      "name": "Green Refractor",
      "run": 99,
      "odds": {
       "hobby": 352,
       "jumbo": 123,
       "bd": 34,
       "value": 1541,
       "mega": 504,
       "hanger": 291
      }
     },
     {
      "name": "Purple Refractor",
      "run": 75,
      "odds": {
       "hobby": 464,
       "jumbo": 163,
       "bd": 44,
       "value": 2034,
       "mega": 665,
       "hanger": 384
      }
     },
     {
      "name": "Gold Refractor",
      "run": 50,
      "odds": {
       "hobby": 696,
       "jumbo": 244,
       "bd": 66,
       "value": 3050,
       "mega": 998,
       "hanger": 576
      }
     },
     {
      "name": "White Refractor",
      "run": 30,
      "odds": {
       "hobby": 1161,
       "jumbo": 406,
       "bd": 110,
       "value": 5084,
       "mega": 1662,
       "hanger": 963
      }
     },
     {
      "name": "Orange Refractor",
      "run": 25,
      "odds": {
       "hobby": 1392,
       "jumbo": 488,
       "bd": 132,
       "value": 6100,
       "mega": 1993,
       "hanger": 1152
      }
     },
     {
      "name": "Black Refractor",
      "run": 10,
      "odds": {
       "hobby": 3476,
       "jumbo": 1221,
       "bd": 324,
       "value": 15250,
       "mega": 4976,
       "hanger": 2887
      }
     },
     {
      "name": "Red Refractor",
      "run": 5,
      "odds": {
       "hobby": 6987,
       "jumbo": 2418,
       "bd": 665,
       "value": 30500,
       "mega": 10005,
       "hanger": 5700
      }
     },
     {
      "name": "FrozenFractor",
      "run": 5,
      "odds": {
       "hobby": 6987,
       "jumbo": 2418,
       "bd": 665,
       "value": 30500,
       "mega": 10005,
       "hanger": 5700
      }
     },
     {
      "name": "SuperFractor",
      "run": 1,
      "odds": {
       "hobby": 34585,
       "jumbo": 11650,
       "bd": 3156,
       "value": 152498,
       "mega": 48970,
       "hanger": 27785
      }
     }
    ]
   },
   {
    "id": "ra",
    "name": "Rookie Autographs",
    "checklist": 94,
    "auto": true,
    "parallels": [
     {
      "name": "Rookie Auto",
      "odds": {
       "hobby": 109,
       "jumbo": 31,
       "bd": 9,
       "value": 1297,
       "mega": 433,
       "hanger": 312
      }
     },
     {
      "name": "Refractor Auto",
      "run": 499,
      "odds": {
       "hobby": 159,
       "jumbo": 64,
       "bd": 11,
       "value": 1483,
       "mega": 742,
       "hanger": 339
      }
     },
     {
      "name": "Magenta Refractor Auto",
      "run": 399,
      "odds": {
       "hobby": 472,
       "jumbo": 189,
       "bd": 32,
       "value": 4399,
       "mega": 2200,
       "hanger": 1006
      }
     },
     {
      "name": "Teal Refractor Auto",
      "run": 299,
      "odds": {
       "hobby": 630,
       "jumbo": 252,
       "bd": 42,
       "value": 5871,
       "mega": 2936,
       "hanger": 1345
      }
     },
     {
      "name": "Yellow Refractor Auto",
      "run": 275,
      "odds": {
       "hobby": 680,
       "jumbo": 272,
       "bd": 46,
       "value": 6337,
       "mega": 3169,
       "hanger": 1450
      }
     },
     {
      "name": "Pink Refractor Auto",
      "run": 250,
      "odds": {
       "hobby": 400,
       "jumbo": 160,
       "bd": 27,
       "value": 3728,
       "mega": 1864,
       "hanger": 852
      }
     },
     {
      "name": "Aqua Refractor Auto",
      "run": 199,
      "odds": {
       "hobby": 502,
       "jumbo": 201,
       "bd": 34,
       "value": 4685,
       "mega": 2342,
       "hanger": 1071
      }
     },
     {
      "name": "Blue Refractor Auto",
      "run": 150,
      "odds": {
       "hobby": 567,
       "jumbo": 227,
       "bd": 38,
       "value": 5287,
       "mega": 2644,
       "hanger": 1209
      }
     },
     {
      "name": "Green Refractor Auto",
      "run": 99,
      "odds": {
       "hobby": 851,
       "jumbo": 341,
       "bd": 57,
       "value": 7943,
       "mega": 3971,
       "hanger": 1817
      }
     },
     {
      "name": "Purple Refractor Auto",
      "run": 75,
      "odds": {
       "hobby": 1106,
       "jumbo": 442,
       "bd": 74,
       "value": 10320,
       "mega": 5160,
       "hanger": 2357
      }
     },
     {
      "name": "Gold Refractor Auto",
      "run": 50,
      "odds": {
       "hobby": 1628,
       "jumbo": 651,
       "bd": 109,
       "value": 15183,
       "mega": 7585,
       "hanger": 3474
      }
     },
     {
      "name": "White Refractor Auto",
      "run": 30,
      "odds": {
       "hobby": 3223,
       "jumbo": 648,
       "bd": 183,
       "value": 25511,
       "mega": 16815,
       "hanger": 5850
      }
     },
     {
      "name": "Orange Refractor Auto",
      "run": 25,
      "odds": {
       "hobby": 3808,
       "jumbo": 905,
       "bd": 217,
       "value": 30231,
       "mega": 15088,
       "hanger": 6875
      }
     },
     {
      "name": "Black Refractor Auto",
      "run": 10,
      "odds": {
       "hobby": 9390,
       "jumbo": 2236,
       "bd": 534,
       "value": 74592,
       "mega": 37217,
       "hanger": 17099
      }
     },
     {
      "name": "Red Refractor Auto",
      "run": 5,
      "odds": {
       "hobby": 18865,
       "jumbo": 4523,
       "bd": 1052,
       "value": 149183,
       "mega": 75440,
       "hanger": 35097
      }
     },
     {
      "name": "SuperFractor Auto",
      "run": 1,
      "odds": {
       "hobby": 83004,
       "jumbo": 20234,
       "bd": 4734,
       "value": 686240,
       "mega": 348907,
       "hanger": 166708
      }
     }
    ]
   }
  ]
 },
 {
  "id": "mls-chrome-26",
  "sport": "soccer",
  "year": 2026,
  "season": "2026",
  "name": "2026 Topps Chrome MLS",
  "short": "Chrome MLS",
  "release": "Aug 2026",
  "source": {
   "label": "Topps official odds sheet: 2026 Topps MLS Chrome",
   "url": "https://cdn.shopify.com/s/files/1/0662/9749/5709/files/2026_Topps_MLS_Chrome_Odds_bfbe76ad-f5f8-448d-8d8a-7a61ca01a257.pdf?v=1789050564"
  },
  "formats": [
   {
    "id": "hobby",
    "name": "Hobby Box",
    "packs": 20,
    "cardsPerPack": 4,
    "price": 129.99
   },
   {
    "id": "value",
    "name": "Value Box",
    "packs": 7,
    "cardsPerPack": 4,
    "price": 29.99
   }
  ],
  "subsets": [
   {
    "id": "base",
    "name": "Base Set",
    "checklist": 200,
    "parallels": [
     {
      "name": "Refractor",
      "odds": {
       "hobby": 6,
       "value": 7
      }
     },
     {
      "name": "Prism Refractor",
      "odds": {
       "hobby": 5
      }
     },
     {
      "name": "RayWave Refractor",
      "odds": {
       "value": 2
      }
     },
     {
      "name": "Aqua Refractor",
      "run": 199,
      "odds": {
       "hobby": 18
      }
     },
     {
      "name": "Aqua Mini Diamonds",
      "run": 199,
      "odds": {
       "value": 23
      }
     },
     {
      "name": "Blue Refractor",
      "run": 150,
      "odds": {
       "hobby": 25
      }
     },
     {
      "name": "Blue Mini Diamonds",
      "run": 150,
      "odds": {
       "value": 30
      }
     },
     {
      "name": "Green Refractor",
      "run": 99,
      "odds": {
       "hobby": 38
      }
     },
     {
      "name": "Green Mini Diamonds",
      "run": 99,
      "odds": {
       "value": 45
      }
     },
     {
      "name": "Purple Refractor",
      "run": 75,
      "odds": {
       "hobby": 48
      }
     },
     {
      "name": "Purple Mini Diamonds",
      "run": 75,
      "odds": {
       "value": 60
      }
     },
     {
      "name": "Gold Refractor",
      "run": 50,
      "odds": {
       "hobby": 75
      }
     },
     {
      "name": "Gold Mini Diamonds",
      "run": 50,
      "odds": {
       "value": 89
      }
     },
     {
      "name": "Pearl Refractor",
      "run": 30,
      "odds": {
       "hobby": 126
      }
     },
     {
      "name": "Orange Refractor",
      "run": 25,
      "odds": {
       "hobby": 151
      }
     },
     {
      "name": "Orange Mini Diamonds",
      "run": 25,
      "odds": {
       "value": 178
      }
     },
     {
      "name": "XI Refractor",
      "run": 11,
      "odds": {
       "hobby": 387
      }
     },
     {
      "name": "Black Refractor",
      "run": 10,
      "odds": {
       "hobby": 385
      }
     },
     {
      "name": "Black Mini Diamonds",
      "run": 10,
      "odds": {
       "value": 444
      }
     },
     {
      "name": "Red Refractor",
      "run": 5,
      "odds": {
       "hobby": 728
      }
     },
     {
      "name": "Red Mini Diamonds",
      "run": 5,
      "odds": {
       "value": 889
      }
     },
     {
      "name": "FrozenFractor",
      "run": 5,
      "odds": {
       "hobby": 833,
       "value": 6240
      }
     },
     {
      "name": "SuperFractor",
      "run": 1,
      "odds": {
       "hobby": 4704,
       "value": 54075
      }
     }
    ]
   },
   {
    "id": "auto",
    "name": "Chrome Autographs",
    "checklist": 81,
    "auto": true,
    "parallels": [
     {
      "name": "Autograph",
      "odds": {
       "hobby": 423,
       "value": 342
      }
     },
     {
      "name": "Aqua Refractor Auto",
      "odds": {
       "hobby": 138,
       "value": 15179
      }
     },
     {
      "name": "Blue Refractor Auto",
      "odds": {
       "hobby": 91,
       "value": 11692
      }
     },
     {
      "name": "Green Refractor Auto",
      "odds": {
       "hobby": 127,
       "value": 32045
      }
     },
     {
      "name": "Purple Refractor Auto",
      "odds": {
       "hobby": 158,
       "value": 3170
      }
     },
     {
      "name": "Gold Refractor Auto",
      "odds": {
       "hobby": 236,
       "value": 1834
      }
     },
     {
      "name": "Orange Refractor Auto",
      "odds": {
       "hobby": 490,
       "value": 2121
      }
     },
     {
      "name": "Black Refractor Auto",
      "run": 10,
      "odds": {
       "hobby": 1087,
       "value": 7524
      }
     },
     {
      "name": "Red Refractor Auto",
      "odds": {
       "hobby": 2021,
       "value": 24720
      }
     },
     {
      "name": "SuperFractor Auto",
      "run": 1,
      "odds": {
       "hobby": 9408,
       "value": 288400
      }
     }
    ]
   }
  ]
 },
 {
  "id": "ud1-26",
  "sport": "hockey",
  "year": 2026,
  "season": "2025-26",
  "partialOdds": true,
  "name": "2025-26 Upper Deck Series 1 Hockey",
  "short": "UD Series 1",
  "release": "Oct 2025",
  "note": "Upper Deck hasn't posted an official odds sheet for this set. The few pack odds shown come from Checklist Insider's set guide; the numbered parallels are listed with print runs only. Hobby boxes average about six Young Guns.",
  "source": {
   "label": "Checklist Insider: 2025-26 Upper Deck Series 1 Hockey",
   "url": "https://www.checklistinsider.com/2025-26-upper-deck-series-1-hockey"
  },
  "formats": [
   {
    "id": "hobby",
    "name": "Hobby Box",
    "packs": 12,
    "cardsPerPack": 12,
    "price": null
   },
   {
    "id": "blaster",
    "name": "Blaster Box",
    "packs": 4,
    "cardsPerPack": 12,
    "price": null
   },
   {
    "id": "hanger",
    "name": "Hanger Box",
    "packs": 1,
    "cardsPerPack": 24,
    "price": null
   }
  ],
  "subsets": [
   {
    "id": "yg",
    "name": "Young Guns",
    "checklist": 50,
    "parallels": [
     {
      "name": "Outburst Silver",
      "odds": {
       "hobby": 60,
       "blaster": 180,
       "hanger": 90
      }
     },
     {
      "name": "Clear Cut",
      "odds": {
       "hobby": 144
      }
     },
     {
      "name": "Deluxe",
      "run": 250
     },
     {
      "name": "UD Exclusives",
      "run": 100
     },
     {
      "name": "Outburst Red",
      "run": 25
     },
     {
      "name": "High Gloss",
      "run": 10
     },
     {
      "name": "Outburst Gold",
      "run": 1
     }
    ]
   }
  ]
 }
]);
  Object.assign(window.CHECKLISTS, {"nba-chrome-26/base": [["1", "Pascal Siakam", 0], ["2", "Zaccharie Risacher", 0], ["3", "Tyrese Haliburton", 0], ["4", "Ty Jerome", 0], ["5", "Trae Young", 0], ["6", "Tobias Harris", 0], ["7", "Tim Hardaway Jr.", 0], ["8", "Tidjane Salaün", 0], ["9", "Terance Mann", 0], ["10", "Talen Horton-Tucker", 0], ["11", "T.J. McConnell", 0], ["12", "Steven Adams", 0], ["13", "Spencer Dinwiddie", 0], ["14", "Sam Hauser", 0], ["15", "Russell Westbrook", 0], ["16", "Ron Holland II", 0], ["17", "Amen Thompson", 0], ["18", "Payton Pritchard", 0], ["19", "P.J. Washington", 0], ["20", "Oshae Brissett", 0], ["21", "Onyeka Okongwu", 0], ["22", "Norman Powell", 0], ["23", "Noah Clowney", 0], ["24", "Nikola Vučević", 0], ["25", "Nikola Jokić", 0], ["26", "Nick Smith Jr.", 0], ["27", "Nic Claxton", 0], ["28", "Naji Marshall", 0], ["29", "Myles Turner", 0], ["30", "Miles Bridges", 0], ["31", "Michael Porter Jr.", 0], ["32", "Max Strus", 0], ["33", "Max Christie", 0], ["34", "Mark Williams", 0], ["35", "Marcus Sasser", 0], ["36", "Malik Beasley", 0], ["37", "Luke Kornet", 0], ["38", "Lonzo Ball", 0], ["39", "LaMelo Ball", 0], ["40", "Kyrie Irving", 0], ["41", "Kristaps PORZINGIS", 0], ["42", "Klay Thompson", 0], ["43", "Kevin Huerter", 0], ["44", "Kawhi Leonard", 0], ["45", "K.J. Simpson Jr.", 0], ["46", "Jrue Holiday", 0], ["47", "Josh Green", 0], ["48", "Josh Giddey", 0], ["49", "Jayson Tatum", 0], ["50", "Jaylon Tyson", 0], ["51", "Jaylen Brown", 0], ["52", "Jarrett Allen", 0], ["53", "Jarace Walker", 0], ["54", "James Harden", 0], ["55", "Jamal Murray", 0], ["56", "Jalen Johnson", 0], ["57", "Jalen Duren", 0], ["58", "Jalen Green", 0], ["59", "Jae'Sean Tate", 0], ["60", "Jaden Hardy", 0], ["61", "Jaden Ivey", 0], ["62", "Jabari Smith Jr.", 0], ["63", "Ivica Zubac", 0], ["64", "Ausar Thompson", 0], ["65", "Grant Williams", 0], ["66", "Fred VanVleet", 0], ["67", "Evan Mobley", 0], ["68", "Dyson Daniels", 0], ["69", "Donovan Mitchell", 0], ["70", "Dillon Brooks", 0], ["71", "Derrick White", 0], ["72", "Dereck Lively II", 0], ["73", "De'Andre Hunter", 0], ["74", "Day'Ron Sharpe", 0], ["75", "DaRon Holmes II", 0], ["76", "Darius Garland", 0], ["77", "Dario Šarić", 0], ["78", "Daniel Gafford", 0], ["79", "D'Angelo Russell", 0], ["80", "Coby White", 0], ["81", "Clint Capela", 0], ["82", "Christian Braun", 0], ["83", "Chris Duarte", 0], ["84", "Cameron Johnson", 0], ["85", "Cam Thomas", 0], ["86", "Cam Whitmore", 0], ["87", "Caleb Martin", 0], ["88", "Cade Cunningham", 0], ["89", "Brandon Miller", 0], ["90", "Bones Hyland", 0], ["91", "Dariq Whitehead", 0], ["92", "Bogdan Bogdanović", 0], ["93", "Bennedict Mathurin", 0], ["94", "Ben Sheppard", 0], ["95", "Ayo Dosunmu", 0], ["96", "Anthony Davis", 0], ["97", "Andrew Nembhard", 0], ["98", "Alperen Sengun", 0], ["99", "Al Horford", 0], ["100", "Aaron Gordon", 0], ["101", "Jalen Brunson", 0], ["102", "Yves Missi", 0], ["103", "Anthony Black", 0], ["104", "Trey Murphy III", 0], ["105", "Jaylin Williams", 0], ["106", "Mason Plumlee", 0], ["107", "Grayson Allen", 0], ["108", "Antonio Reeves", 0], ["109", "Oso Ighodaro", 0], ["110", "Gary Trent Jr.", 0], ["111", "Pacôme Dadiet", 0], ["112", "Terry Rozier III", 0], ["113", "Wendell Carter Jr.", 0], ["114", "Kelly Oubre Jr.", 0], ["115", "Jalen Suggs", 0], ["116", "Franz Wagner", 0], ["117", "Luke Kennard", 0], ["118", "Kyle Kuzma", 0], ["119", "Gabe Vincent", 0], ["120", "Herbert Jones", 0], ["121", "Isaiah Joe", 0], ["122", "Anfernee Simons", 0], ["123", "Julius Randle", 0], ["124", "Bobby Portis", 0], ["125", "Jaxson Hayes", 0], ["126", "Austin Reaves", 0], ["127", "LeBron James", 0], ["128", "Zach Edey", 0], ["129", "Kel'el Ware", 0], ["130", "Dalton Knecht", 0], ["131", "OG Anunoby", 0], ["132", "Mike Conley", 0], ["133", "Brandon Clarke", 0], ["134", "Chet Holmgren", 0], ["135", "Thaddeus Young", 0], ["136", "CJ McCollum", 0], ["137", "Giannis Antetokounmpo", 0], ["138", "Bam Adebayo", 0], ["139", "Tyler Kolek", 0], ["140", "Paolo Banchero", 0], ["141", "Shai Gilgeous-Alexander", 0], ["142", "Joe Ingles", 0], ["143", "Kentavious Caldwell-Pope", 0], ["144", "Jose Alvarado", 0], ["145", "Donte DiVincenzo", 0], ["146", "Tyus Jones", 0], ["147", "Taurean Prince", 0], ["148", "Rui Hachimura", 0], ["149", "Joel Embiid", 0], ["150", "Shaedon Sharpe", 0], ["151", "Anthony Edwards", 0], ["152", "Kyle Lowry", 0], ["153", "Damian Lillard", 0], ["154", "Jarred Vanderbilt", 0], ["155", "Kevin Durant", 0], ["156", "Naz Reid", 0], ["157", "Maxi Kleber", 0], ["158", "Ja Morant", 0], ["159", "Brook Lopez", 0], ["160", "Josh Hart", 0], ["161", "Jaime Jaquez Jr.", 0], ["162", "Rob Dillingham", 0], ["163", "Jaren Jackson Jr.", 0], ["164", "Bol Bol", 0], ["165", "Rudy Gobert", 0], ["166", "Scoot Henderson", 0], ["167", "Jonathan Isaac", 0], ["168", "Deandre Ayton", 0], ["169", "Matisse Thybulle", 0], ["170", "Alex Caruso", 0], ["171", "Paul George", 0], ["172", "Nikola Jović", 0], ["173", "Tristan da Silva", 0], ["174", "Desmond Bane", 0], ["175", "Cole Anthony", 0], ["176", "Jaden McDaniels", 0], ["177", "Luguentz Dort", 0], ["178", "Ryan Dunn", 0], ["179", "Karl-Anthony Towns", 0], ["180", "Andrew Wiggins", 0], ["181", "Isaiah Hartenstein", 0], ["182", "Bronny James Jr.", 0], ["183", "Adem Bona", 0], ["184", "Eric Gordon", 0], ["185", "Tyrese Maxey", 0], ["186", "Dejounte Murray", 0], ["187", "Jalen Williams", 0], ["188", "Tyler Herro", 0], ["189", "Pelle Larsson", 0], ["190", "Pat Connaughton", 0], ["191", "Cason Wallace", 0], ["192", "Dorian Finney-Smith", 0], ["193", "Nickeil Alexander-Walker", 0], ["194", "Bradley Beal", 0], ["195", "Devin Booker", 0], ["196", "Aaron Wiggins", 0], ["197", "Quentin Grimes", 0], ["198", "Terrence Shannon Jr.", 0], ["199", "GG Jackson II", 0], ["200", "Jaylen Wells", 0], ["201", "Stephen Curry", 0], ["202", "Devin Vassell", 0], ["203", "Scottie Barnes", 0], ["204", "Khris Middleton", 0], ["205", "Walker Kessler", 0], ["206", "Jonas Valančiūnas", 0], ["207", "Jordan Poole", 0], ["208", "Bilal Coulibaly", 0], ["209", "Jimmy Butler III", 0], ["210", "Collin Sexton", 0], ["211", "Jonathan Kuminga", 0], ["212", "Immanuel Quickley", 0], ["213", "Kyle Filipowski", 0], ["214", "Gradey Dick", 0], ["215", "Buddy Hield", 0], ["216", "Harrison Barnes", 0], ["217", "Kris Murray", 0], ["218", "Alex Sarr", 0], ["219", "Chris Paul", 0], ["220", "Keldon Johnson", 0], ["221", "Victor Wembanyama", 0], ["222", "Harrison Ingram", 0], ["223", "Dwight Powell", 0], ["224", "Marcus Smart", 0], ["225", "RJ Barrett", 0], ["227", "Keegan Murray", 0], ["228", "Stephon Castle", 0], ["229", "Domantas Sabonis", 0], ["230", "Jake LaRavia", 0], ["231", "Matas Buzelis", 0], ["232", "Zach LaVine", 0], ["233", "De'Aaron Fox", 0], ["234", "Draymond Green", 0], ["235", "Keyonte George", 0], ["236", "Richaun Holmes", 0], ["237", "Kyshawn George", 0], ["238", "Lauri Markkanen", 0], ["239", "Jeremy Sochan", 0], ["240", "DeMar DeRozan", 0], ["241", "Dwyane Wade", 0], ["242", "Shaquille O'Neal", 0], ["243", "Larry Bird", 0], ["244", "Magic Johnson", 0], ["245", "Tracy McGrady", 0], ["246", "Dirk Nowitzki", 0], ["247", "Kevin Garnett", 0], ["248", "Carmelo Anthony", 0], ["249", "Rick Barry", 0], ["250", "John Stockton", 0], ["251", "Cooper Flagg", 1], ["252", "Dylan Harper", 1], ["253", "VJ Edgecombe", 1], ["254", "Kon Knueppel", 1], ["255", "Ace Bailey", 1], ["256", "Tre Johnson III", 1], ["257", "Jeremiah Fears", 1], ["258", "Egor Dëmin", 1], ["259", "Collin Murray-Boyles", 1], ["260", "Khaman Maluach", 1], ["261", "Cedric Coward", 1], ["262", "Noa Essengue", 1], ["263", "Derik Queen", 1], ["264", "Carter Bryant", 1], ["265", "Thomas Sorber", 1], ["266", "Yang Hansen", 1], ["267", "Joan Beringer", 1], ["268", "Walter Clayton Jr.", 1], ["269", "Nolan Traore", 1], ["270", "Kasparas Jakučionis", 1], ["271", "Will Riley", 1], ["272", "Drake Powell", 1], ["273", "Asa Newell", 1], ["274", "Nique Clifford", 1], ["275", "Jase Richardson", 1], ["276", "Ben Saraf", 1], ["277", "Danny Wolf", 1], ["278", "Hugo González", 1], ["279", "Liam McNeeley", 1], ["280", "Yanic Konan-Niederhäuser", 1], ["281", "Rasheer Fleming", 1], ["282", "Noah Penda", 1], ["283", "Sion James", 1], ["284", "Ryan Kalkbrenner", 1], ["285", "Johni Broome", 1], ["286", "Adou Thiero", 1], ["287", "Will Richard", 1], ["288", "Chaz Lanier", 1], ["289", "Kam Jones", 1], ["290", "Alijah Martin", 1], ["291", "Micah Peavy", 1], ["292", "Koby Brea", 1], ["293", "Maxime Raynaud", 1], ["294", "Jamir Watkins", 1], ["295", "Brooks Barnhizer", 1], ["296", "Rocco Zikarsky", 1], ["297", "Amari Williams", 1], ["298", "Alex Toohey", 1], ["299", "Javon Small", 1], ["300", "Tyrese Proctor", 1]], "nba-chrome-26/ra": [["TCAR-AB", "Ace Bailey", 1], ["TCAR-AM", "Alijah Martin", 1], ["TCAR-AN", "Asa Newell", 1], ["TCAR-AT", "Adou Thiero", 1], ["TCAR-BS", "Ben Saraf", 1], ["TCAR-CC", "Cedric Coward", 1], ["TCAR-CF", "Cooper Flagg", 1], ["TCAR-CL", "Chaz Lanier", 1], ["TCAR-CMB", "Collin Murray-Boyles", 1], ["TCAR-DH", "Dylan Harper", 1], ["TCAR-DP", "Drake Powell", 1], ["TCAR-DQ", "Derik Queen", 1], ["TCAR-DW", "Danny Wolf", 1], ["TCAR-ED", "Egor Dëmin", 1], ["TCAR-JB", "Joan Beringer", 1], ["TCAR-JBE", "Johni Broome", 1], ["TCAR-JR", "Jase Richardson", 1], ["TCAR-KAJ", "Kasparas Jakučionis", 1], ["TCAR-KB", "Koby Brea", 1], ["TCAR-KJ", "Kam Jones", 1], ["TCAR-KK", "Kon Knueppel", 1], ["TCAR-KM", "Khaman Maluach", 1], ["TCAR-KS", "Kobe Sanders", 1], ["TCAR-LM", "Liam McNeeley", 1], ["TCAR-MP", "Micah Peavy", 1], ["TCAR-MR", "Maxime Raynaud", 1], ["TCAR-NC", "Nique Clifford", 1], ["TCAR-NE", "Noa Essengue", 1], ["TCAR-NP", "Noah Penda", 1], ["TCAR-NT", "Nolan Traore", 1], ["TCAR-RF", "Rasheer Fleming", 1], ["TCAR-RK", "Ryan Kalkbrenner", 1], ["TCAR-SJ", "Sion James", 1], ["TCAR-TP", "Tyrese Proctor", 1], ["TCAR-TS", "Thomas Sorber", 1], ["TCAR-WCJ", "Walter Clayton Jr.", 1], ["TCAR-WIR", "Will Richard", 1], ["TCAR-WR", "Will Riley", 1], ["TCAR-YH", "Yang Hansen", 1], ["TCAR-YKN", "Yanic Konan-Niederhäuser", 1]], "nfl-chrome-25/base": [["1", "Marvin Harrison Jr.", 0], ["2", "Michael Wilson", 0], ["3", "Paris Johnson Jr.", 0], ["4", "Trey McBride", 0], ["5", "Kyler Murray", 0], ["6", "Garrett Williams", 0], ["7", "Trey Benson", 0], ["8", "Budda Baker", 0], ["9", "Darius Robinson", 0], ["10", "Josh Sweat", 0], ["11", "Darnell Mooney", 0], ["12", "Drake London", 0], ["13", "Kirk Cousins", 0], ["14", "Kyle Pitts", 0], ["15", "Michael Penix", 0], ["16", "Bijan Robinson", 0], ["17", "Tyler Allgeier", 0], ["18", "Leonard Floyd", 0], ["19", "A.J. Terrell", 0], ["20", "DeAndre Hopkins", 0], ["21", "Rashod Bateman", 0], ["22", "Zay Flowers", 0], ["23", "Mark Andrews", 0], ["24", "Lamar Jackson", 0], ["25", "Derrick Henry", 0], ["26", "Devontez Walker", 0], ["27", "Roquan Smith", 0], ["28", "Nate Wiggins", 0], ["29", "Kyle Hamilton", 0], ["30", "Keon Coleman", 0], ["31", "Joshua Palmer", 0], ["32", "Khalil Shakir", 0], ["33", "Dawson Knox", 0], ["34", "Josh Allen", 0], ["35", "James Cook", 0], ["36", "Joey Bosa", 0], ["37", "Dalton Kincaid", 0], ["38", "Xavier Legette", 0], ["39", "Jalen Coker", 0], ["40", "Bryce Young", 0], ["41", "Jaycee Horn", 0], ["42", "Chuba Hubbard", 0], ["43", "Rico Dowdle", 0], ["44", "Tommy Tremble", 0], ["45", "Ja'Tavion Sanders", 0], ["46", "Bobby Brown III", 0], ["47", "Derrick Brown", 0], ["48", "DJ Moore", 0], ["49", "Rome Odunze", 0], ["50", "Joe Thuney", 0], ["51", "Cole Kmet", 0], ["52", "Caleb Williams", 0], ["53", "D'Andre Swift", 0], ["54", "Tyson Bagent", 0], ["55", "Roschon Johnson", 0], ["56", "Montez Sweat", 0], ["57", "Jaylon Johnson", 0], ["58", "Ja'Marr Chase", 0], ["59", "Tee Higgins", 0], ["60", "Andrei Iosivas", 0], ["61", "Joe Burrow", 0], ["62", "Chase Brown", 0], ["63", "Jake Browning", 0], ["64", "Evan McPherson", 0], ["65", "Trey Hendrickson", 0], ["66", "Grant Delpit", 0], ["67", "Cedric Tillman", 0], ["68", "Jerry Jeudy", 0], ["69", "David Njoku", 0], ["70", "Myles Garrett", 0], ["71", "Jerome Ford", 0], ["72", "Quinnen Williams", 0], ["73", "Kenny Clark", 0], ["74", "Denzel Ward", 0], ["75", "Jake Ferguson", 0], ["76", "CeeDee Lamb", 0], ["77", "Micah Parsons", 0], ["78", "DeMarvion Overshown", 0], ["79", "Dak Prescott", 0], ["80", "George Pickens", 0], ["81", "Brandon Aubrey", 0], ["82", "DaRon Bland", 0], ["83", "Trevon Diggs", 0], ["84", "KaVontae Turpin", 0], ["85", "Joe Milton III", 0], ["86", "Courtland Sutton", 0], ["87", "Marvin Mims Jr.", 0], ["88", "Bo Nix", 0], ["89", "Jarrett Stidham", 0], ["90", "Jaleel McLaughlin", 0], ["91", "Troy Franklin", 0], ["92", "Evan Engram", 0], ["93", "Pat Surtain II", 0], ["94", "Talanoa Hufanga", 0], ["95", "Zach Allen", 0], ["96", "Tim Patrick", 0], ["97", "Jameson Williams", 0], ["98", "Amon-Ra St. Brown", 0], ["99", "Penei Sewell", 0], ["100", "Sam LaPorta", 0], ["101", "Jahmyr Gibbs", 0], ["102", "Jared Goff", 0], ["103", "David Montgomery", 0], ["104", "Aidan Hutchinson", 0], ["105", "Jake Bates", 0], ["106", "Romeo Doubs", 0], ["107", "Jayden Reed", 0], ["108", "Tucker Kraft", 0], ["109", "Jordan Love", 0], ["110", "Josh Jacobs", 0], ["111", "Rashan Gary", 0], ["112", "Christian Watson", 0], ["113", "Xavier McKinney", 0], ["114", "MarShawn Lloyd", 0], ["115", "Nico Collins", 0], ["116", "Derek Stingley Jr.", 0], ["117", "Christian Kirk", 0], ["118", "Dalton Schultz", 0], ["119", "CJ Stroud", 0], ["120", "Joe Mixon", 0], ["121", "Will Anderson Jr.", 0], ["122", "Henry To'oTo'o", 0], ["123", "Tank Dell", 0], ["124", "Cam Robinson", 0], ["125", "Alec Pierce", 0], ["126", "Michael Pittman Jr.", 0], ["127", "Josh Downs", 0], ["128", "Laiatu Latu", 0], ["129", "Charvarius Ward", 0], ["130", "Jonathan Taylor", 0], ["131", "Khalil Herbert", 0], ["132", "Daniel Jones", 0], ["133", "DeForest Buckner", 0], ["134", "Braden Smith", 0], ["135", "Brian Thomas", 0], ["136", "Dyami Brown", 0], ["137", "Brenton Strange", 0], ["138", "Trevor Lawrence", 0], ["139", "Travis Etienne", 0], ["140", "Maason Smith", 0], ["141", "Travon Walker", 0], ["142", "Gabe Davis", 0], ["143", "Tank Bigsby", 0], ["144", "Quenton Nelson", 0], ["145", "Xavier Worthy", 0], ["146", "Hollywood Brown", 0], ["147", "Rashee Rice", 0], ["148", "Patrick Mahomes II", 0], ["149", "Isiah Pacheco", 0], ["150", "Travis Kelce", 0], ["151", "Harrison Butker", 0], ["152", "George Karlaftis", 0], ["153", "Chris Jones", 0], ["154", "Trent McDuffie", 0], ["155", "Keenan Allen", 0], ["156", "Ladd McConkey", 0], ["157", "Joe Alt", 0], ["158", "Justin Herbert", 0], ["159", "Quentin Johnston", 0], ["160", "Khalil Mack", 0], ["161", "Najee Harris", 0], ["162", "Cameron Dicker", 0], ["163", "Tuli Tuipulotu", 0], ["164", "Da'Shawn Hand", 0], ["165", "Davante Adams", 0], ["166", "Puka Nacua", 0], ["167", "Tutu Atwell", 0], ["168", "Kyren Williams", 0], ["169", "Matthew Stafford", 0], ["170", "Steve Avila", 0], ["171", "Blake Corum", 0], ["172", "Tyler Higbee", 0], ["173", "Jared Verse", 0], ["174", "Kamren Kinchens", 0], ["175", "Tre Tucker", 0], ["176", "Jakobi Meyers", 0], ["177", "Jackson Powers-Johnson", 0], ["178", "Brock Bowers", 0], ["179", "Geno Smith", 0], ["180", "Maxx Crosby", 0], ["181", "Robert Spillane", 0], ["182", "Raheem Mostert", 0], ["183", "Kolton Miller", 0], ["184", "Jeremy Chinn", 0], ["185", "Tyreek Hill", 0], ["186", "Jaylen Waddle", 0], ["187", "Tua Tagovailoa", 0], ["188", "De'Von Achane", 0], ["189", "Zach Wilson", 0], ["190", "Jaylen Wright", 0], ["191", "Jalen Ramsey", 0], ["192", "Jaelan Phillips", 0], ["193", "Darren Waller", 0], ["194", "Ashtyn Davis", 0], ["195", "Justin Jefferson", 0], ["196", "Brian O'Neill", 0], ["197", "Jonathan Greenard", 0], ["198", "Andrew Van Ginkel", 0], ["199", "J.J. McCarthy", 0], ["200", "T.J. Hockenson", 0], ["201", "Aaron Jones Sr.", 0], ["202", "Jordan Addison", 0], ["203", "Will Reichard", 0], ["204", "Harrison Smith", 0], ["205", "Stefon Diggs", 0], ["206", "Mack Hollins", 0], ["207", "Drake Maye", 0], ["208", "Terry McLaurin", 0], ["209", "Hunter Henry", 0], ["210", "Rhamondre Stevenson", 0], ["211", "Kyle Dugger", 0], ["212", "Garrett Bradbury", 0], ["213", "Jahlani Tavai", 0], ["214", "Khyiris Tonga", 0], ["215", "Alvin Kamara", 0], ["216", "Chris Olave", 0], ["217", "Brandin Cooks", 0], ["218", "Rashid Shaheed", 0], ["219", "Taliese Fuaga", 0], ["220", "Chase Young", 0], ["221", "Cameron Jordan", 0], ["222", "Taysom Hill", 0], ["223", "Erik McCoy", 0], ["224", "Kool-Aid McKinstry", 0], ["225", "Malik Nabers", 0], ["226", "Darius Slayton", 0], ["227", "Wan'Dale Robinson", 0], ["228", "Tyrone Tracy Jr.", 0], ["229", "Russell Wilson", 0], ["230", "Dexter Lawrence II", 0], ["231", "Tyler Nubin", 0], ["232", "Micah McFadden", 0], ["233", "Theo Johnson", 0], ["234", "Brian Burns", 0], ["235", "Garrett Wilson", 0], ["236", "Allen Lazard", 0], ["237", "Justin Fields", 0], ["238", "Breece Hall", 0], ["239", "Jeremy Ruckert", 0], ["240", "Braelon Allen", 0], ["241", "Will McDonald IV", 0], ["242", "Sauce Gardner", 0], ["243", "A.J. Brown", 0], ["244", "DeVonta Smith", 0], ["245", "Jordan Mailata", 0], ["246", "Lane Johnson", 0], ["247", "Jalen Hurts", 0], ["248", "Saquon Barkley", 0], ["249", "Jordan Davis", 0], ["250", "Jalen Carter", 0], ["251", "Reed Blankenship", 0], ["252", "Cooper DeJean", 0], ["253", "Jaylen Warren", 0], ["254", "DK Metcalf", 0], ["255", "Aaron Rodgers", 0], ["256", "Troy Fautanu", 0], ["257", "Jonnu Smith", 0], ["258", "T.J. Watt", 0], ["259", "Darius Slay", 0], ["260", "Patrick Queen", 0], ["261", "Ricky Pearsall", 0], ["262", "Brock Purdy", 0], ["263", "Christian McCaffrey", 0], ["264", "Nick Bosa", 0], ["265", "Trent Williams", 0], ["266", "Brandon Aiyuk", 0], ["267", "George Kittle", 0], ["268", "Fred Warner", 0], ["269", "Deommodore Lenoir", 0], ["270", "Kyle Juszczyk", 0], ["271", "Cooper Kupp", 0], ["272", "Marquez Valdes-Scantling", 0], ["273", "Olu Oluwatimi", 0], ["274", "Noah Fant", 0], ["275", "Sam Darnold", 0], ["276", "Kenneth Walker III", 0], ["277", "Devon Witherspoon", 0], ["278", "Riq Woolen", 0], ["279", "Zach Charbonnet", 0], ["280", "Jason Myers", 0], ["281", "Baker Mayfield", 0], ["282", "Mike Evans", 0], ["283", "Chris Godwin", 0], ["284", "Cade Otton", 0], ["285", "Bucky Irving", 0], ["286", "Vita Vea", 0], ["287", "Tristan Wirfs", 0], ["288", "Chase McLaughlin", 0], ["289", "Jeffery Simmons", 0], ["290", "Tony Pollard", 0], ["291", "Calvin Ridley", 0], ["292", "T'Vondre Sweat", 0], ["293", "Noah Brown", 0], ["294", "Deebo Samuel", 0], ["295", "Jayden Daniels", 0], ["296", "Brian Robinson Jr.", 0], ["297", "Zach Ertz", 0], ["298", "Luke McCaffrey", 0], ["299", "Bobby Wagner", 0], ["300", "Matt Gay", 0], ["301", "Shavon Revel Jr.", 1], ["302", "Mason Graham", 1], ["303", "Shemar Turner", 1], ["304", "Josh Simmons", 1], ["305", "Gunnar Helm", 1], ["306", "Jaxson Dart", 1], ["307", "Kurtis Rourke", 1], ["308", "Dylan Sampson", 1], ["309", "Kalel Mullings", 1], ["310", "Phil Mafah", 1], ["311", "Brashard Smith", 1], ["312", "Emeka Egbuka", 1], ["313", "Pat Bryant", 1], ["314", "Cam Ward", 1], ["315", "Shedeur Sanders", 1], ["316", "Quinn Ewers", 1], ["317", "Dillon Gabriel", 1], ["318", "Riley Leonard", 1], ["319", "Brady Cook", 1], ["320", "Isaac TeSlaa", 1], ["321", "Will Howard", 1], ["322", "Ashton Jeanty", 1], ["323", "Kaleb Johnson", 1], ["324", "Omarion Hampton", 1], ["325", "Quinshon Judkins", 1], ["326", "Tetairoa McMillan", 1], ["327", "Ollie Gordon II", 1], ["328", "TreVeyon Henderson", 1], ["329", "Jordan James", 1], ["330", "RJ Harvey", 1], ["331", "Cam Skattebo", 1], ["332", "Travis Hunter", 1], ["333", "Matthew Golden", 1], ["334", "Luther Burden III", 1], ["335", "Terrance Ferguson", 1], ["336", "Elic Ayomanor", 1], ["337", "Jalen Royals", 1], ["338", "Tre Harris III", 1], ["339", "Harold Fannin Jr.", 1], ["340", "Savion Williams", 1], ["341", "Isaiah Bond", 1], ["342", "Tez Johnson", 1], ["343", "Jayden Higgins", 1], ["344", "Billy Bowman", 1], ["345", "Colston Loveland", 1], ["346", "Tyler Warren", 1], ["347", "Malaki Starks", 1], ["348", "Nick Emmanwori", 1], ["349", "Will Johnson", 1], ["350", "Abdul Carter", 1], ["351", "James Pearce", 1], ["352", "Mykel Williams", 1], ["353", "Nic Scourton", 1], ["354", "Jalon Walker", 1], ["355", "Benjamin Morrison", 1], ["356", "JT Tuimoloau", 1], ["357", "Jack Sawyer", 1], ["358", "Landon Jackson", 1], ["359", "Jahdae Barron", 1], ["360", "Deone Walker", 1], ["361", "Derrick Harmon", 1], ["362", "Kenneth Grant", 1], ["363", "Shemar Stewart", 1], ["364", "Tyleik Williams", 1], ["365", "Walter Nolen", 1], ["366", "Jihaad Campbell", 1], ["367", "Darien Porter", 1], ["368", "Denzel Burke", 1], ["369", "Quincy Riley", 1], ["370", "Sebastian Castro", 1], ["371", "Trey Amos", 1], ["372", "Woody Marks", 1], ["373", "Danny Stutsman", 1], ["374", "Jaylen Reed", 1], ["375", "Kevin Winston Jr.", 1], ["376", "Mike Green", 1], ["377", "Princely Umanmielen", 1], ["378", "Kelvin Banks Jr.", 1], ["379", "Will Campbell", 1], ["380", "Jonah Savaiinaea", 1], ["381", "Tyler Booker", 1], ["382", "Kyle Monangai", 1], ["383", "Tate Ratledge", 1], ["384", "LeQuint Allen", 1], ["385", "Dont'e Thornton Jr.", 1], ["386", "Emery Jones Jr.", 1], ["387", "Jacory Croskey-Merritt", 1], ["388", "Jack Bech", 1], ["389", "Bhayshul Tuten", 1], ["390", "DJ Giddens", 1], ["391", "Devin Neal", 1], ["392", "Donovan Edwards", 1], ["393", "Xavier Watts", 1], ["394", "Kaden Prather", 1], ["395", "Tai Felton", 1], ["396", "Elijah Arroyo", 1], ["397", "Jackson Hawes", 1], ["398", "Tyler Shough", 1], ["399", "Seth Henigan", 1], ["400", "Mason Taylor", 1]], "nfl-chrome-25/ra": [["RA-AC", "Abdul Carter", 1], ["RA-AJ", "Ashton Jeanty", 1], ["RA-AW", "Antwane Wells Jr.", 1], ["RA-BCO", "Brady Cook", 1], ["RA-BM", "Benjamin Morrison", 1], ["RA-BS", "Brashard Smith", 1], ["RA-BT", "Bhayshul Tuten", 1], ["RA-CL", "Colston Loveland", 1], ["RA-CS", "Cam Skattebo", 1], ["RA-CWA", "Cam Ward", 1], ["RA-DB", "Denzel Burke", 1], ["RA-DE", "Donovan Edwards", 1], ["RA-DG", "DJ Giddens", 1], ["RA-DGA", "Dillon Gabriel", 1], ["RA-DH", "Derrick Harmon", 1], ["RA-DN", "Devin Neal", 1], ["RA-DP", "Darien Porter", 1], ["RA-DS", "Danny Stutsman", 1], ["RA-DSA", "Dylan Sampson", 1], ["RA-DTH", "Dont'e Thornton Jr.", 1], ["RA-DW", "Deone Walker", 1], ["RA-EA", "Elijah Arroyo", 1], ["RA-EAY", "Elic Ayomanor", 1], ["RA-EE", "Emeka Egbuka", 1], ["RA-EJ", "Emery Jones Jr.", 1], ["RA-GH", "Gunnar Helm", 1], ["RA-HF", "Harold Fannin Jr.", 1], ["RA-IBO", "Isaiah Bond", 1], ["RA-ITS", "Isaac TeSlaa", 1], ["RA-JB", "Jahdae Barron", 1], ["RA-JBE", "Jack Bech", 1], ["RA-JC", "Jihaad Campbell", 1], ["RA-JCM", "Jacory Croskey-Merritt", 1], ["RA-JD", "Jaxson Dart", 1], ["RA-JH", "Jackson Hawes", 1], ["RA-JHI", "Jayden Higgins", 1], ["RA-JJ", "Jordan James", 1], ["RA-JR", "Jaylen Reed", 1], ["RA-JRO", "Jalen Royals", 1], ["RA-JS", "Jonah Savaiinaea", 1], ["RA-JSA", "Jack Sawyer", 1], ["RA-JT", "JT Tuimoloau", 1], ["RA-JW", "Jalon Walker", 1], ["RA-KB", "Kelvin Banks Jr.", 1], ["RA-KJ", "Kaleb Johnson", 1], ["RA-KMU", "Kalel Mullings", 1], ["RA-KP", "Kaden Prather", 1], ["RA-KW", "Kevin Winston Jr.", 1], ["RA-KYM", "Kyle Monangai", 1], ["RA-LB", "Luther Burden III", 1], ["RA-LEA", "LeQuint Allen", 1], ["RA-LJ", "Landon Jackson", 1], ["RA-MG", "Mike Green", 1], ["RA-MGO", "Matthew Golden", 1], ["RA-MGR", "Mason Graham", 1], ["RA-MS", "Malaki Starks", 1], ["RA-MT", "Mason Taylor", 1], ["RA-MW", "Mykel Williams", 1], ["RA-NE", "Nick Emmanwori", 1], ["RA-NS", "Nic Scourton", 1], ["RA-OG", "Ollie Gordon II", 1], ["RA-OH", "Omarion Hampton", 1], ["RA-PM", "Phil Mafah", 1], ["RA-PU", "Princely Umanmielen", 1], ["RA-QJ", "Quinshon Judkins", 1], ["RA-QR", "Quincy Riley", 1], ["RA-RH", "RJ Harvey", 1], ["RA-RL", "Riley Leonard", 1], ["RA-SC", "Sebastian Castro", 1], ["RA-SH", "Seth Henigan", 1], ["RA-SR", "Shavon Revel Jr.", 1], ["RA-SS", "Shemar Stewart", 1], ["RA-SSA", "Shedeur Sanders", 1], ["RA-SW", "Savion Williams", 1], ["RA-TA", "Trey Amos", 1], ["RA-TB", "Tyler Booker", 1], ["RA-TF", "Tai Felton", 1], ["RA-TFE", "Terrance Ferguson", 1], ["RA-TH", "Tre Harris III", 1], ["RA-THE", "TreVeyon Henderson", 1], ["RA-THU", "Travis Hunter", 1], ["RA-TJ", "Tez Johnson", 1], ["RA-TM", "Tetairoa McMillan", 1], ["RA-TR", "Tate Ratledge", 1], ["RA-TRHU", "Travis Hunter", 1], ["RA-TW", "Tyleik Williams", 1], ["RA-TWA", "Tyler Warren", 1], ["RA-TYS", "Tyler Shough", 1], ["RA-WC", "Will Campbell", 1], ["RA-WH", "Will Howard", 1], ["RA-WJ", "Will Johnson", 1], ["RA-WMA", "Woody Marks", 1], ["RA-WN", "Walter Nolen", 1], ["RA-XW", "Xavier Watts", 1]], "mls-chrome-26/base": [["1", "Matt Turner", 0], ["2", "Bongokuhle Hlongwane", 0], ["3", "Kevin Denkey", 0], ["4", "Niko Tsakiris", 0], ["5", "Joaquín Pereyra", 0], ["6", "Prince Owusu", 0], ["7", "Facundo Torres", 0], ["8", "Jonathan Osorio", 0], ["9", "Zlatan Ibrahimović", 0], ["10", "Lionel Messi", 0], ["11", "Marco Reus", 0], ["12", "Jordan Morris", 0], ["13", "Luca Moisa", 1], ["14", "Cooper Sanchez", 1], ["15", "DeJuan Jones", 0], ["16", "Luca Langoni", 0], ["17", "Darren Yapi", 0], ["18", "Rodrigo De Paul", 0], ["19", "DaMarcus Beasley", 0], ["20", "Tony Meola", 0], ["21", "Matthew Dos Santos", 1], ["22", "Matthew Arana", 1], ["23", "Luca Bombino", 0], ["24", "Chris Brady", 0], ["25", "Andrea Pirlo", 0], ["26", "Tiago", 1], ["27", "Cristian Roldan", 0], ["28", "Iván Angulo", 0], ["29", "Carles Gil", 0], ["30", "Milan Iloski", 0], ["31", "Malik Jakupovic", 1], ["32", "Archie Goodwin", 1], ["33", "Cristiano Oliveira", 1], ["34", "Zavier Gozo", 0], ["35", "Djordje Mihailovic", 0], ["36", "Marcus Ingvartsen", 0], ["37", "Cade Cowell", 0], ["38", "Talles Magno", 0], ["39", "Louicius Deedson", 1], ["40", "Mateo Silvetti", 1], ["41", "Ezekiel Alladoh", 1], ["42", "Stephen Eustáquio", 0], ["43", "Nicolas Fernandez", 0], ["44", "Jude Terry", 1], ["45", "Kaká", 0], ["46", "Albert Rusnák", 0], ["47", "Bastian Schweinsteiger", 0], ["48", "Amahl Pellegrino", 0], ["49", "Osaze De Rosario", 1], ["50", "Diego Luna", 0], ["51", "Clint Dempsey", 0], ["52", "Timo Werner", 0], ["53", "Rayan Elloumi", 1], ["54", "Ender Echenique", 1], ["55", "Didier Drogba", 0], ["56", "CJ Fodrey", 0], ["57", "Snyder Brunell", 1], ["58", "Manu Duah", 1], ["59", "Sam Surridge", 0], ["60", "Olger Escobar", 1], ["61", "Julian Hall", 0], ["62", "Anders Dreyer", 0], ["63", "Maya Yoshida", 0], ["64", "Daniel Edelman", 0], ["65", "Hany Mukhtar", 0], ["66", "Rafael Márquez", 0], ["67", "Agustin Ojeda", 0], ["68", "Son Heung-Min", 0], ["69", "Peyton Miller", 0], ["70", "João Peglow", 0], ["71", "Hugo Sánchez", 0], ["72", "Ian James", 1], ["73", "Indiana Vassilev", 0], ["74", "Owen Graham-Roache", 1], ["75", "Morgan Guilavogui", 0], ["76", "Sebastian Berhalter", 0], ["77", "David Martínez", 0], ["78", "Diego Rossi", 0], ["79", "Nariman Akhundzada", 1], ["80", "Jayden Nelson", 0], ["81", "Gareth Bale", 0], ["82", "Jason Shokalook", 1], ["83", "Miguel Almirón", 0], ["84", "Derrick Etienne Jr.", 0], ["85", "Owen Wolff", 0], ["86", "Liel Abada", 0], ["87", "Adri Mehmeti", 1], ["88", "Olwethu Makhanya", 1], ["89", "Dor Turgeman", 1], ["90", "Cavan Sullivan", 0], ["91", "Telasco Segovia", 0], ["92", "Lasse Berg Johnsen", 1], ["93", "Eric Izoita", 1], ["94", "Dejan Joveljić", 0], ["95", "Nouhou", 0], ["96", "Preston Judd", 0], ["97", "Josh Sargent", 0], ["98", "Marcel Hartel", 0], ["99", "Aiden Hezarkhani", 1], ["100", "Beau Leroux", 0], ["101", "Wayne Rooney", 0], ["102", "Cedric Teuchert", 0], ["103", "Tadeo Allende", 0], ["104", "Máximo Carrizo", 1], ["105", "Samuel Sarver", 1], ["106", "Lucas Herrington", 1], ["107", "Marco Pašalić", 0], ["108", "Tristan Blackmon", 0], ["109", "Manu García", 0], ["110", "Louis Munteanu", 1], ["111", "Saba Lobjanidze", 0], ["112", "Brad Stuver", 0], ["113", "Hennadii Synchuk", 1], ["114", "Kevin Kelsy", 0], ["115", "Guilherme", 0], ["116", "Pep Biel", 0], ["117", "Héctor Herrera", 0], ["118", "Brian White", 0], ["119", "Rafael Mosquera", 1], ["120", "Sergio Reguilon", 0], ["121", "Thierry Henry", 0], ["122", "Eric Maxim Choupo-Moting", 0], ["123", "Maxi Moralez", 0], ["124", "Walker Zimmerman", 0], ["125", "André Gomes", 0], ["126", "Hugo Cuypers", 0], ["127", "Rob Holding", 0], ["128", "Jack Elliott", 0], ["129", "Petar Musa", 0], ["130", "Logan Farrington", 0], ["131", "Jacob Bartlett", 1], ["132", "Rubén Ramos Jr.", 1], ["133", "Jack McGlynn", 0], ["134", "João Klauss", 0], ["135", "Jonathan Bamba", 0], ["136", "Germán Berterame", 0], ["137", "Paxten Aaronson", 0], ["138", "Hugo Lloris", 0], ["139", "Miles Robinson", 0], ["140", "Luca De La Torre", 0], ["141", "Anibal Godoy", 0], ["142", "Brian McBride", 0], ["143", "Alexey Miranchuk", 0], ["144", "Drew Baiera", 1], ["145", "Cristian Espinoza", 0], ["146", "Cobi Jones", 0], ["147", "Yannick Bright", 0], ["148", "Jorge Ruvalcaba", 1], ["149", "Mbekezeli Mbokazi", 1], ["150", "Rafael Navarro", 0], ["151", "David Da Costa", 0], ["152", "Antoine Griezmann", 0], ["153", "Gabriel Pec", 0], ["154", "Tim Ream", 0], ["155", "Justin Ellis", 1], ["156", "Thomas Müller", 0], ["157", "Ryan Gauld", 0], ["158", "Wessam Abou Ali", 0], ["159", "Samuel Piette", 0], ["160", "Wilfried Zaha", 0], ["161", "Paul Rothrock", 0], ["162", "Jakob Glesnes", 0], ["163", "Sergi Solans", 1], ["164", "Jesús Ferreira", 0], ["165", "Oscar Verhoeven", 1], ["166", "Hugo Picard", 1], ["167", "Steven Moreira", 0], ["168", "Max Arfsten", 0], ["169", "Dayne St. Clair", 0], ["170", "Taylor Twellman", 0], ["171", "Dániel Sallói", 0], ["172", "James Rodríguez", 0], ["173", "David Beckham", 0], ["174", "Carlos Valderrama", 0], ["175", "Allan Oyirwoth", 1], ["176", "Emmanuel Latte Lath", 0], ["177", "Brandon Vázquez", 0], ["178", "Gavin Turner", 1], ["179", "Idan Toklomati", 0], ["180", "Philip Zinckernagel", 0], ["181", "Zack Steffen", 0], ["182", "Dániel Gazdag", 0], ["183", "Tai Baribo", 0], ["184", "Evander", 0], ["185", "Daniel Pinter", 1], ["186", "Mateusz Bogusz", 0], ["187", "Luis Suárez", 0], ["188", "Emil Forsberg", 0], ["189", "Cole Bassett", 0], ["190", "Joseph Paintsil", 0], ["191", "Denis Bouanga", 0], ["192", "Jacob Shaffelburg", 0], ["193", "Kelvin Yeboah", 0], ["194", "Warren Madrigal", 1], ["195", "Andy Nájar", 0], ["196", "Matt Freese", 0], ["197", "Tanner Rosborough", 1], ["198", "Martín Ojeda", 0], ["199", "Danley Jean Jacques", 0], ["200", "Bryan Zamblé", 1]], "mls-chrome-26/auto": [["CA-AD", "Anders Dreyer", 0], ["CA-AG", "Anibal Godoy", 0], ["CA-AL", "Miguel Almirón", 0], ["CA-AM", "Adri Mehmeti", 1], ["CA-AO", "Allan Oyirwoth", 1], ["CA-BE", "David Beckham", 0], ["CA-BO", "Denis Bouanga", 0], ["CA-BZ", "Bryan Zamblé", 1], ["CA-CA", "Casemiro", 0], ["CA-CC", "Cade Cowell", 0], ["CA-CE", "Cristian Espinoza", 0], ["CA-CG", "Carles Gil", 0], ["CA-CR", "Cristian Roldan", 0], ["CA-CS", "Cavan Sullivan", 0], ["CA-DE", "Derrick Etienne Jr.", 0], ["CA-DJ", "Dejan Joveljić", 0], ["CA-DL", "Diego Luna", 0], ["CA-DR", "Diego Rossi", 0], ["CA-DS", "Dayne St. Clair", 0], ["CA-DT", "Dor Turgeman", 1], ["CA-DY", "Darren Yapi", 0], ["CA-EA", "Ezekiel Alladoh", 1], ["CA-EF", "Emil Forsberg", 0], ["CA-EI", "Eric Izoita", 1], ["CA-EV", "Evander", 0], ["CA-FT", "Facundo Torres", 0], ["CA-GT", "Gavin Turner", 1], ["CA-GZ", "Antoine Griezmann", 0], ["CA-HC", "Hugo Cuypers", 0], ["CA-HH", "Héctor Herrera", 0], ["CA-HL", "Hugo Lloris", 0], ["CA-HM", "Hany Mukhtar", 0], ["CA-HS", "Hennadii Synchuk", 1], ["CA-JE", "Justin Ellis", 1], ["CA-JH", "Julian Hall", 0], ["CA-JM", "Jordan Morris", 0], ["CA-JN", "Jayden Nelson", 0], ["CA-JO", "Jonathan Osorio", 0], ["CA-JP", "Joseph Paintsil", 0], ["CA-JS", "Josh Sargent", 0], ["CA-JT", "Jude Terry", 1], ["CA-KY", "Kelvin Yeboah", 0], ["CA-LA", "Liel Abada", 0], ["CA-LB", "Luca Bombino", 0], ["CA-LD", "Louicius Deedson", 1], ["CA-LH", "Lucas Herrington", 1], ["CA-LM", "Lionel Messi", 0], ["CA-LT", "Luca De La Torre", 0], ["CA-MB", "Mateusz Bogusz", 0], ["CA-MC", "Máximo Carrizo", 1], ["CA-MG", "Morgan Guilavogui", 0], ["CA-MH", "Marcel Hartel", 0], ["CA-MM", "Maxi Moralez", 0], ["CA-MN", "Talles Magno", 0], ["CA-MO", "Martín Ojeda", 0], ["CA-MR", "Marco Reus", 0], ["CA-MS", "Mateo Silvetti", 1], ["CA-MT", "Matt Turner", 0], ["CA-MY", "Jack McGlynn", 0], ["CA-OE", "Olger Escobar", 1], ["CA-PA", "Paxten Aaronson", 0], ["CA-PJ", "Preston Judd", 0], ["CA-RE", "Rayan Elloumi", 1], ["CA-RL", "Robert Lewandowski", 0], ["CA-RM", "Rafael Mosquera", 1], ["CA-RO", "Miles Robinson", 0], ["CA-RR", "Rubén Ramos Jr.", 1], ["CA-RZ", "James Rodríguez", 0], ["CA-SA", "Cooper Sanchez", 1], ["CA-SH", "Son Heung-Min", 0], ["CA-SV", "Samuel Sarver", 1], ["CA-TB", "Tai Baribo", 0], ["CA-TI", "Tim Ream", 0], ["CA-TM", "Thomas Müller", 0], ["CA-TR", "Tanner Rosborough", 1], ["CA-TW", "Timo Werner", 0], ["CA-WA", "Wessam Abou Ali", 0], ["CA-WZ", "Walker Zimmerman", 0], ["CA-YB", "Yannick Bright", 0], ["CA-ZG", "Zavier Gozo", 0], ["CA-ZS", "Zack Steffen", 0]], "ud1-26/yg": [["201", "Artyom Levshunov", 1], ["202", "Gabe Perreault", 1], ["203", "Olivier Rodrigue", 1], ["204", "Carter Mazur", 1], ["205", "Ivan Demidov", 1], ["206", "Tim Washe", 1], ["207", "Jimmy Snuggerud", 1], ["208", "Jack Finley", 1], ["209", "Jani Nyman", 1], ["210", "Karsen Dorwart", 1], ["211", "Riley Duran", 1], ["212", "Ozzy Wiesblatt", 1], ["213", "Luca Cagnoni", 1], ["214", "Ryan Suzuki", 1], ["215", "Sam Morton", 1], ["216", "Oliver Moore", 1], ["217", "Rodrigo Abols", 1], ["218", "Colton Dach", 1], ["219", "Noah Ostlund", 1], ["220", "Niklas Kokko", 1], ["221", "Nikita Tolopilo", 1], ["222", "Michael Callahan", 1], ["223", "Elias Pettersson", 1], ["224", "Quinn Hutson", 1], ["225", "Jacob Gaucher", 1], ["226", "Dalibor Dvorsky", 1], ["227", "Owen Sillinger", 1], ["228", "Matthew Wood", 1], ["229", "Donovan Sebrango", 1], ["230", "Jacob Melanson", 1], ["231", "Marc Gatcomb", 1], ["232", "Ian Moore", 1], ["233", "Ville Koivunen", 1], ["234", "Dominik Shine", 1], ["235", "Rory Kerins", 1], ["236", "Zayne Parekh", 1], ["237", "Joakim Kemell", 1], ["238", "Ryan Leonard", 1], ["239", "Matthew Robertson", 1], ["240", "Ethen Frank", 1], ["241", "Jacob Quillan", 1], ["242", "Cam Lund", 1], ["243", "Justin Robidas", 1], ["244", "Jakub Skarek", 1], ["245", "Victor Ostman", 1], ["246", "Parker Ford", 1], ["247", "Skyler Brind'Amour", 1], ["248", "Sam Rinzel", 1], ["249", "Dylan Duke", 1]]});
})();
