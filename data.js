// Card, product and odds data for PullCenter.
//
// IMPORTANT: Odds, box prices and market values here are SAMPLE ESTIMATES
// modeled on typical modern releases. Replace them with numbers from each
// product's official odds sheet and recent sold listings before relying on them.
//
// How odds work in this file
// --------------------------
// Each product lists its box formats. For every format, `k50` is the number of
// packs it takes, on average, to find ONE SPECIFIC card numbered to /50
// (e.g. "Ohtani Gold Refractor /50"). Numbered parallels scale from that:
// a /5 is 10x harder, a /299 is ~6x easier. Unnumbered parallels list their
// printed "1 in X packs" odds directly (odds of ANY player, like a wrapper says).

window.CARD_DATA = {
  updated: "2026-12-21",
  sports: [
    { id: "baseball", name: "MLB", active: true },
    { id: "football", name: "NFL", active: false },
    { id: "basketball", name: "NBA", active: false },
    { id: "hockey", name: "NHL", active: false },
    { id: "soccer", name: "Soccer", active: false },
  ],

  // v  = est. value of the player's plain Refractor / base-parallel card (USD)
  // av = est. value of the player's base autograph (omit = no auto in set)
  players: {
    stars: [
      { name: "Shohei Ohtani", team: "Dodgers", v: 14, av: 1200 },
      { name: "Aaron Judge", team: "Yankees", v: 9, av: 650 },
      { name: "Paul Skenes", team: "Pirates", v: 11, av: 700 },
      { name: "Bobby Witt Jr.", team: "Royals", v: 7, av: 320 },
      { name: "Elly De La Cruz", team: "Reds", v: 7, av: 300 },
      { name: "Roman Anthony", team: "Red Sox", v: 8, av: 380 },
      { name: "Juan Soto", team: "Mets", v: 6, av: 280 },
      { name: "Gunnar Henderson", team: "Orioles", v: 5, av: 220 },
      { name: "Jackson Chourio", team: "Brewers", v: 5, av: 200 },
      { name: "Nick Kurtz", team: "Athletics", v: 6, av: 260 },
      { name: "James Wood", team: "Nationals", v: 5, av: 210 },
      { name: "Julio Rodríguez", team: "Mariners", v: 4, av: 180 },
      { name: "Cal Raleigh", team: "Mariners", v: 4, av: 170 },
      { name: "Pete Crow-Armstrong", team: "Cubs", v: 4, av: 170 },
      { name: "Jacob Misiorowski", team: "Brewers", v: 4, av: 160 },
      { name: "Ronald Acuña Jr.", team: "Braves", v: 4, av: 190 },
      { name: "Jackson Holliday", team: "Orioles", v: 4, av: 150 },
      { name: "Mookie Betts", team: "Dodgers", v: 3, av: 160 },
      { name: "Fernando Tatis Jr.", team: "Padres", v: 3, av: 140 },
      { name: "Vladimir Guerrero Jr.", team: "Blue Jays", v: 3, av: 140 },
      { name: "Corbin Carroll", team: "Diamondbacks", v: 3, av: 120 },
      { name: "Wyatt Langford", team: "Rangers", v: 3, av: 110 },
    ],
    prospects: [
      { name: "Konnor Griffin", team: "Pirates", v: 12, av: 900 },
      { name: "Ethan Holliday", team: "Rockies", v: 10, av: 650 },
      { name: "Jesús Made", team: "Brewers", v: 8, av: 500 },
      { name: "Kevin McGonigle", team: "Tigers", v: 8, av: 480 },
      { name: "Leo De Vries", team: "Athletics", v: 7, av: 420 },
      { name: "Eli Willits", team: "Nationals", v: 7, av: 400 },
      { name: "JJ Wetherholt", team: "Cardinals", v: 6, av: 340 },
      { name: "Sebastian Walcott", team: "Rangers", v: 5, av: 300 },
      { name: "Max Clark", team: "Tigers", v: 5, av: 260 },
      { name: "Samuel Basallo", team: "Orioles", v: 5, av: 240 },
      { name: "Travis Bazzana", team: "Guardians", v: 4, av: 220 },
      { name: "Walker Jenkins", team: "Twins", v: 4, av: 200 },
    ],
  },

  products: [
    {
      id: "tc26",
      name: "2026 Topps Chrome",
      sport: "baseball",
      release: "Aug 2026",
      valueScale: 1,
      formats: [
        { id: "hobby", name: "Hobby Box", packs: 20, cardsPerPack: 4, price: 280, k50: 105000 },
        { id: "jumbo", name: "Jumbo Box", packs: 12, cardsPerPack: 13, price: 470, k50: 30000 },
        { id: "mega", name: "Mega Box", packs: 7, cardsPerPack: 5, price: 50, k50: 400000 },
        { id: "blaster", name: "Value Blaster", packs: 8, cardsPerPack: 4, price: 30, k50: 700000 },
      ],
      subsets: [
        {
          id: "base", name: "Base Chrome", checklist: 300, pool: "stars", valueKey: "v",
          parallels: [
            { name: "Refractor", odds: { hobby: 3, jumbo: 1, mega: 8, blaster: 12 }, mult: 1 },
            { name: "Purple Refractor", run: 299, mult: 4 },
            { name: "Aqua Refractor", run: 199, mult: 6 },
            { name: "Blue Refractor", run: 150, mult: 8 },
            { name: "Green Refractor", run: 99, mult: 12 },
            { name: "Gold Refractor", run: 50, mult: 30 },
            { name: "Orange Refractor", run: 25, mult: 60 },
            { name: "Black Refractor", run: 10, mult: 140 },
            { name: "Red Refractor", run: 5, mult: 260 },
            { name: "SuperFractor", run: 1, mult: 2200 },
          ],
        },
        {
          id: "auto", name: "Chrome Autographs", checklist: 80, pool: "stars", valueKey: "av",
          parallels: [
            { name: "Autograph", odds: { hobby: 20, jumbo: 6, mega: 420, blaster: 900 }, mult: 1 },
            { name: "Refractor Auto", run: 499, mult: 1.4 },
            { name: "Gold Refractor Auto", run: 50, mult: 3.5 },
            { name: "Orange Refractor Auto", run: 25, mult: 5 },
            { name: "Red Refractor Auto", run: 5, mult: 12 },
            { name: "SuperFractor Auto", run: 1, mult: 40 },
          ],
        },
      ],
    },
    {
      id: "bc26",
      name: "2026 Bowman Chrome",
      sport: "baseball",
      release: "Sep 2026",
      valueScale: 1,
      formats: [
        { id: "hobby", name: "Hobby Box", packs: 12, cardsPerPack: 4, price: 340, k50: 62000 },
        { id: "hta", name: "HTA Jumbo Box", packs: 12, cardsPerPack: 15, price: 620, k50: 21000 },
        { id: "mega", name: "Mega Box", packs: 6, cardsPerPack: 5, price: 45, k50: 300000 },
        { id: "blaster", name: "Blaster Box", packs: 6, cardsPerPack: 4, price: 30, k50: 500000 },
      ],
      subsets: [
        {
          id: "prospect", name: "Chrome Prospects", checklist: 150, pool: "prospects", valueKey: "v",
          parallels: [
            { name: "Refractor", run: 499, mult: 3 },
            { name: "Speckle Refractor", run: 299, mult: 4 },
            { name: "Purple Refractor", run: 250, mult: 5 },
            { name: "Blue Refractor", run: 150, mult: 7 },
            { name: "Green Refractor", run: 99, mult: 10 },
            { name: "Yellow Refractor", run: 75, mult: 14 },
            { name: "Gold Refractor", run: 50, mult: 25 },
            { name: "Orange Refractor", run: 25, mult: 50 },
            { name: "Red Refractor", run: 5, mult: 200 },
            { name: "SuperFractor", run: 1, mult: 1500 },
          ],
        },
        {
          id: "auto", name: "1st Bowman Chrome Autos", checklist: 100, pool: "prospects", valueKey: "av",
          parallels: [
            { name: "1st Bowman Chrome Auto", odds: { hobby: 12, hta: 4, mega: 300, blaster: 700 }, mult: 1 },
            { name: "Refractor Auto", run: 499, mult: 1.6 },
            { name: "Blue Refractor Auto", run: 150, mult: 2.5 },
            { name: "Gold Refractor Auto", run: 50, mult: 5 },
            { name: "Orange Refractor Auto", run: 25, mult: 8 },
            { name: "Red Refractor Auto", run: 5, mult: 20 },
            { name: "SuperFractor Auto", run: 1, mult: 70 },
          ],
        },
      ],
    },
    {
      id: "ts126",
      name: "2026 Topps Series 1",
      sport: "baseball",
      release: "Feb 2026",
      valueScale: 0.5,
      formats: [
        { id: "hobby", name: "Hobby Box", packs: 20, cardsPerPack: 12, price: 120, k50: 90000 },
        { id: "jumbo", name: "Jumbo Box", packs: 10, cardsPerPack: 40, price: 260, k50: 20000 },
        { id: "blaster", name: "Blaster Box", packs: 7, cardsPerPack: 14, price: 28, k50: 240000 },
      ],
      subsets: [
        {
          id: "base", name: "Base Set", checklist: 350, pool: "stars", valueKey: "v",
          parallels: [
            { name: "Rainbow Foil", odds: { hobby: 10, jumbo: 3, blaster: 24 }, mult: 1 },
            { name: "Gold", run: 2026, mult: 2 },
            { name: "Vintage Stock", run: 99, mult: 10 },
            { name: "Independence Day", run: 76, mult: 12 },
            { name: "Mother's Day Pink", run: 50, mult: 18 },
            { name: "Memorial Day Camo", run: 25, mult: 35 },
            { name: "Platinum", run: 1, mult: 900 },
          ],
        },
        {
          id: "auto", name: "Baseball Stars Autographs", checklist: 70, pool: "stars", valueKey: "av",
          parallels: [
            { name: "Autograph", odds: { hobby: 40, jumbo: 8, blaster: 900 }, mult: 0.6 },
            { name: "Gold Auto", run: 50, mult: 2 },
            { name: "Red Auto", run: 10, mult: 4 },
            { name: "Platinum Auto", run: 1, mult: 20 },
          ],
        },
      ],
    },
  ],
};
