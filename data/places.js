// ============================================================================
// Places I've Been — Data File (52 places across 20 countries & territories)
// Add or edit entries here; map country shading, pins, region zoom, stats,
// and country cards all update automatically.
// ============================================================================

window.PLACES_ROUTES = [
  {
    id: "vietnam-bike",
    label: "Cycled across Vietnam: Hanoi → Ho Chi Minh City",
    region: "Asia",
    points: [
      [21.0278, 105.8342], // Hanoi
      [18.6796, 105.6813], // Vinh (coastal highway waypoint)
      [16.4637, 107.5909], // Hue
      [13.7830, 109.2197], // Quy Nhon
      [12.2388, 109.1967], // Nha Trang
      [10.8231, 106.6297]  // Ho Chi Minh City
    ]
  }
];

window.PLACES_DATA = [
  // ---------- Featured Feats ----------
  {
    id: "hanoi",
    name: "Hanoi",
    country: "Vietnam",
    iso: "704",
    region: "Asia",
    lat: 21.0278,
    lon: 105.8342,
    category: "Cycling Feat",
    feat: true,
    note: "Starting point of my cross-Vietnam bicycle journey—rode south all the way from Hanoi to Ho Chi Minh City.",
    photo: "assets/photos/vietnam-1.jpg"
  },
  {
    id: "hcmc",
    name: "Ho Chi Minh City",
    country: "Vietnam",
    iso: "704",
    region: "Asia",
    lat: 10.8231,
    lon: 106.6297,
    category: "Cycling Feat",
    feat: true,
    note: "Finish line after cycling the full length of Vietnam from Hanoi to Ho Chi Minh City.",
    photo: "assets/photos/vietnam-4.jpg"
  },
  {
    id: "kilimanjaro",
    name: "Mount Kilimanjaro",
    country: "Tanzania",
    iso: "834",
    region: "Africa",
    lat: -3.0674,
    lon: 37.3556,
    year: "Oct 2023",
    category: "Summit",
    elevation: "5,895 m",
    feat: true,
    note: "Reached Uhuru Peak (5,895 m), the highest point in Africa, via the Machame route.",
    photo: "assets/photos/kilimanjaro-3.jpg"
  },
  {
    id: "cape-of-good-hope",
    name: "Cape of Good Hope",
    country: "South Africa",
    iso: "710",
    region: "Africa",
    lat: -34.3568,
    lon: 18.4740,
    category: "Photography & History",
    note: "Wind-swept cliffs at the southwestern tip of Africa where the Age of Discovery met the southern ocean."
  },

  // ---------- Egypt ----------
  {
    id: "cairo",
    name: "Cairo",
    country: "Egypt",
    iso: "818",
    region: "Africa",
    lat: 30.0444,
    lon: 31.2357,
    category: "History & Culture",
    note: "Egyptian history is one of my greatest passions—Cairo's pyramids, museums, and old streets bring millennia of civilization to life."
  },
  {
    id: "luxor",
    name: "Luxor",
    country: "Egypt",
    iso: "818",
    region: "Africa",
    lat: 25.6872,
    lon: 32.6396,
    category: "History & Culture",
    note: "Ancient Thebes and the Temple of Karnak—standing among carved stone columns and hieroglyphs along the Nile."
  },

  // ---------- Middle East & South Asia ----------
  {
    id: "tel-aviv",
    name: "Tel Aviv",
    country: "Israel",
    iso: "376",
    region: "Asia",
    lat: 32.0853,
    lon: 34.7818,
    category: "Travel",
    note: "Mediterranean coast, street markets, and layered Levantine history."
  },
  {
    id: "haifa",
    name: "Haifa",
    country: "Israel",
    iso: "376",
    region: "Asia",
    lat: 32.7940,
    lon: 34.9896,
    category: "Travel",
    note: "Port city climbing the slopes of Mount Carmel overlooking the Mediterranean."
  },
  {
    id: "rafah",
    name: "Rafah",
    country: "Israel",
    iso: "376",
    region: "Asia",
    lat: 31.2969,
    lon: 34.2436,
    category: "Travel",
    note: "Crossroads at the southern edge of the Levant."
  },
  {
    id: "tehran",
    name: "Tehran",
    country: "Iran",
    iso: "364",
    region: "Asia",
    lat: 35.6892,
    lon: 51.3890,
    category: "History & Culture",
    note: "At the foot of the Alborz Mountains—Persian history, bazaars, and cuisine.",
    photo: "assets/photos/28.jpg"
  },
  {
    id: "shiraz",
    name: "Shiraz & Persepolis",
    country: "Iran",
    iso: "364",
    region: "Asia",
    lat: 29.5918,
    lon: 52.5837,
    category: "History & Photography",
    note: "Morning stained-glass light inside Nasir al-Mulk Mosque and the ancient Achaemenid ruins of Persepolis.",
    photo: "assets/photos/30.jpg"
  },
  {
    id: "iraq",
    name: "Iraq",
    country: "Iraq",
    iso: "368",
    region: "Asia",
    lat: 33.3152,
    lon: 44.3661,
    category: "History & Culture",
    note: "Mesopotamia—the cradle of writing, cities, and the ancient Ziggurat of Ur.",
    photo: "assets/photos/23.jpg"
  },
  {
    id: "syria",
    name: "Syria",
    country: "Syria",
    iso: "760",
    region: "Asia",
    lat: 33.5138,
    lon: 36.2765,
    category: "History & Culture",
    note: "One of the oldest continuously inhabited crossroads of the ancient world."
  },
  {
    id: "armenia",
    name: "Armenia",
    country: "Armenia",
    iso: "051",
    region: "Asia",
    lat: 40.1792,
    lon: 44.4991,
    category: "History & Culture",
    note: "Stone monasteries, Mount Ararat on the horizon, and deep Caucasus history."
  },
  {
    id: "azerbaijan",
    name: "Azerbaijan",
    country: "Azerbaijan",
    iso: "031",
    region: "Asia",
    lat: 40.4093,
    lon: 49.8671,
    category: "History & Culture",
    note: "Where the Caucasus meets the Caspian Sea—Silk Road caravanserais and old city walls."
  },
  {
    id: "doha",
    name: "Doha",
    country: "Qatar",
    iso: "634",
    region: "Asia",
    lat: 25.2854,
    lon: 51.5310,
    category: "Culture & Architecture",
    note: "I. M. Pei's Museum of Islamic Art, Souq Waqif, and the Arabian Gulf skyline."
  },
  {
    id: "riyadh",
    name: "Riyadh",
    country: "Saudi Arabia",
    iso: "682",
    region: "Asia",
    lat: 24.7136,
    lon: 46.6753,
    category: "History & Culture",
    note: "Desert plateau capital bridging Diriyah's mud-brick heritage and modern Arabian architecture."
  },
  {
    id: "delhi",
    name: "Delhi",
    country: "India",
    iso: "356",
    region: "Asia",
    lat: 28.6139,
    lon: 77.2090,
    category: "History & Food",
    note: "Centuries of empires, red sandstone monuments, and unforgettable street food."
  },
  {
    id: "mumbai",
    name: "Mumbai",
    country: "India",
    iso: "356",
    region: "Asia",
    lat: 19.0760,
    lon: 72.8777,
    category: "Travel",
    note: "Coastal metropolis on the Arabian Sea with rich maritime history and food culture."
  },

  // ---------- East Asia ----------
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    iso: "392",
    region: "Asia",
    lat: 35.0116,
    lon: 135.7681,
    category: "Photography",
    note: "Temples, quiet wooden neighborhoods, and afternoons along the Kamo River."
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    iso: "392",
    region: "Asia",
    lat: 35.6762,
    lon: 139.6503,
    category: "Food & Photography",
    note: "Shrines tucked behind neon alleys, quiet backstreets, and unforgettable late-night kitchens."
  },
  {
    id: "osaka",
    name: "Osaka",
    country: "Japan",
    iso: "392",
    region: "Asia",
    lat: 34.6937,
    lon: 135.5023,
    category: "Food & Culture",
    note: "Japan's kitchen—street food, canal nights, and Kansai energy."
  },
  {
    id: "hokkaido",
    name: "Hokkaido",
    country: "Japan",
    iso: "392",
    region: "Asia",
    lat: 43.0618,
    lon: 141.3545,
    category: "Photography & Food",
    note: "Northern landscapes, crisp air, seafood markets, and wide open horizons."
  },
  {
    id: "seoul",
    name: "Seoul",
    country: "South Korea",
    iso: "410",
    region: "Asia",
    lat: 37.5665,
    lon: 126.9780,
    category: "History & Food",
    note: "Joseon palaces framed by mountains, night markets, and Korean culinary classics."
  },
  {
    id: "busan",
    name: "Busan",
    country: "South Korea",
    iso: "410",
    region: "Asia",
    lat: 35.1796,
    lon: 129.0756,
    category: "Food & Photography",
    note: "Hillside coastal villages, port markets, and views across the Korea Strait."
  },
  {
    id: "ulaanbaatar",
    name: "Ulaanbaatar",
    country: "Mongolia",
    iso: "496",
    region: "Asia",
    lat: 47.8864,
    lon: 106.9057,
    category: "History & Culture",
    note: "High steppe sky, nomadic heritage, and the history of the Mongol Empire."
  },
  {
    id: "beijing",
    name: "Beijing",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 39.9042,
    lon: 116.4074,
    year: "Hometown",
    category: "Home",
    note: "Where I grew up—imperial courtyards, hutongs, and the spark of my love for Chinese history."
  },
  {
    id: "tianjin",
    name: "Tianjin",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 39.3434,
    lon: 117.3616,
    category: "History & Food",
    note: "Haihe River bridges, historic port neighborhoods, and classic northern breakfast."
  },
  {
    id: "hong-kong",
    name: "Hong Kong",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 22.3193,
    lon: 114.1694,
    category: "Food & Photography",
    note: "Harbor skyline, mountain trails, and endless dim sum and late-night kitchens."
  },
  {
    id: "shanghai",
    name: "Shanghai",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 31.2304,
    lon: 121.4737,
    category: "Travel",
    note: "Modern skyline meeting early twentieth-century architecture along the Huangpu."
  },
  {
    id: "suzhou",
    name: "Suzhou",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 31.2990,
    lon: 120.5853,
    category: "History & Culture",
    note: "Classical Jiangnan gardens, stone bridges, and canal alleys."
  },
  {
    id: "wuxi",
    name: "Wuxi",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 31.4912,
    lon: 120.3119,
    category: "Food & Culture",
    note: "Shores of Lake Tai and classic sweet-savory Jiangnan cuisine."
  },
  {
    id: "hangzhou",
    name: "Hangzhou",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 30.2741,
    lon: 120.1551,
    category: "History & Culture",
    note: "West Lake, Song-dynasty capital history, and tea hills."
  },
  {
    id: "yangzhou",
    name: "Yangzhou",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 32.3942,
    lon: 119.4129,
    category: "History & Food",
    note: "Grand Canal history, Slender West Lake, and Huaiyang morning tea."
  },
  {
    id: "anhui",
    name: "Anhui",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 31.8206,
    lon: 117.2272,
    category: "History & Culture",
    note: "Huizhou architecture, mountain landscapes, and deep regional traditions."
  },
  {
    id: "henan",
    name: "Henan",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 34.7466,
    lon: 113.6253,
    category: "History & Culture",
    note: "The Central Plains—heartland of early Chinese dynasties and archaeology."
  },
  {
    id: "chengdu",
    name: "Chengdu",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 30.5728,
    lon: 104.0668,
    category: "Food & Culture",
    note: "Teahouses, Shu history, and Sichuan cuisine at its finest."
  },
  {
    id: "dalian",
    name: "Dalian",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 38.9140,
    lon: 121.6147,
    category: "Travel",
    note: "Coastal city on the Liaodong Peninsula with sea cliffs and trams."
  },
  {
    id: "shenyang",
    name: "Shenyang",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 41.8057,
    lon: 123.4315,
    category: "History & Food",
    note: "Early Qing imperial palace, northeastern history, and hearty Dongbei cuisine."
  },
  {
    id: "dandong",
    name: "Dandong",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 40.0005,
    lon: 124.3544,
    category: "History & Travel",
    note: "Border city on the Yalu River where the eastern end of the Great Wall meets the frontier."
  },
  {
    id: "liaoning",
    name: "Liaoning",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 41.2956,
    lon: 122.6085,
    category: "Travel",
    note: "Traveled across Liaoning from the Bohai coast to the Yalu River."
  },
  {
    id: "lhasa",
    name: "Lhasa",
    country: "China",
    iso: "156",
    region: "Asia",
    lat: 29.6500,
    lon: 91.1000,
    elevation: "3,656 m",
    category: "Photography",
    note: "High-altitude Himalayan sunlight, Barkhor Street, and Tibetan heritage."
  },

  // ---------- Europe & North Atlantic ----------
  {
    id: "london",
    name: "London",
    country: "United Kingdom",
    iso: "826",
    region: "Europe",
    lat: 51.5074,
    lon: -0.1278,
    category: "History & Culture",
    note: "World-class history museums, river walks, and centuries of European history."
  },
  {
    id: "york",
    name: "York",
    country: "United Kingdom",
    iso: "826",
    region: "Europe",
    lat: 53.9600,
    lon: -1.0873,
    category: "History & Photography",
    note: "Medieval walls, Roman roots, and afternoon light through the stained glass of York Minster."
  },
  {
    id: "manchester",
    name: "Manchester",
    country: "United Kingdom",
    iso: "826",
    region: "Europe",
    lat: 53.4808,
    lon: -2.2426,
    category: "Travel",
    note: "Red-brick industrial heritage, libraries, and vibrant northern England culture."
  },
  {
    id: "glasgow",
    name: "Glasgow",
    country: "United Kingdom",
    iso: "826",
    region: "Europe",
    lat: 55.8642,
    lon: -4.2518,
    category: "Travel",
    note: "Scottish stone architecture, music, and gateway to the Highlands."
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    iso: "250",
    region: "Europe",
    lat: 48.8566,
    lon: 2.3522,
    category: "History & Food",
    note: "The Louvre's Egyptian and European galleries, boulevards, and neighborhood bakeries.",
    photo: "assets/photos/06.jpg"
  },
  {
    id: "marseille",
    name: "Marseille",
    country: "France",
    iso: "250",
    region: "Europe",
    lat: 43.2965,
    lon: 5.3698,
    category: "Food & Culture",
    note: "Old Mediterranean port where French, North African, and maritime cultures meet."
  },
  {
    id: "amsterdam",
    name: "Amsterdam",
    country: "Netherlands",
    iso: "528",
    region: "Europe",
    lat: 52.3676,
    lon: 4.9041,
    category: "History & Culture",
    note: "Seventeenth-century canal rings, Golden Age art museums, and bicycles on every bridge."
  },
  {
    id: "brussels",
    name: "Brussels",
    country: "Belgium",
    iso: "056",
    region: "Europe",
    lat: 50.8503,
    lon: 4.3517,
    category: "History & Food",
    note: "Grand-Place guildhalls, European crossroads, and Belgian waffles and fries."
  },
  {
    id: "copenhagen",
    name: "Copenhagen",
    country: "Denmark",
    iso: "208",
    region: "Europe",
    lat: 55.6761,
    lon: 12.5683,
    category: "Culture & Food",
    note: "Harbor canals, Nordic design, and crisp Baltic light."
  },
  {
    id: "cologne",
    name: "Cologne",
    country: "Germany",
    iso: "276",
    region: "Europe",
    lat: 50.9375,
    lon: 6.9603,
    category: "History & Culture",
    note: "Gothic cathedral towering over the Rhine and two millennia of Roman-Germanic history.",
    photo: "assets/photos/11.jpg"
  },
  {
    id: "berlin",
    name: "Berlin",
    country: "Germany",
    iso: "276",
    region: "Europe",
    lat: 52.5200,
    lon: 13.4050,
    category: "History & Culture",
    note: "Museum Island—from the Bust of Nefertiti to twentieth-century European history written on every street.",
    photo: "assets/photos/07.jpg"
  },
  {
    id: "munich",
    name: "Munich",
    country: "Germany",
    iso: "276",
    region: "Europe",
    lat: 48.1351,
    lon: 11.5820,
    category: "History & Culture",
    note: "Bavarian history, the Renaissance vaulted Antiquarium of the Munich Residenz, and alpine day trips.",
    photo: "assets/photos/12.jpg"
  },
  {
    id: "zurich",
    name: "Zurich",
    country: "Switzerland",
    iso: "756",
    region: "Europe",
    lat: 47.3769,
    lon: 8.5417,
    category: "Travel",
    note: "Old town lanes along the Limmat River with alpine peaks on the horizon.",
    photo: "assets/photos/01.jpg"
  },
  {
    id: "barcelona",
    name: "Barcelona",
    country: "Spain",
    iso: "724",
    region: "Europe",
    lat: 41.3874,
    lon: 2.1686,
    category: "Photography & Food",
    note: "Gothic Quarter alleys, Gaudí architecture, and bustling Catalan food markets."
  },
  {
    id: "madrid",
    name: "Madrid",
    country: "Spain",
    iso: "724",
    region: "Europe",
    lat: 40.4168,
    lon: -3.7038,
    category: "History & Food",
    note: "The Prado, sunlit plazas, and late Spanish dinners."
  },
  {
    id: "faroe-islands",
    name: "Faroe Islands",
    country: "Faroe Islands",
    iso: "",
    region: "Europe",
    lat: 62.0079,
    lon: -6.7910,
    category: "Photography",
    note: "Sea cliffs, drifting North Atlantic fog, and turf-roofed villages far off the beaten track."
  },
  {
    id: "iceland",
    name: "Iceland",
    country: "Iceland",
    iso: "352",
    region: "Europe",
    lat: 64.1466,
    lon: -21.9426,
    category: "Photography",
    note: "Glaciers, black-sand beaches, volcanic plains, and Arctic light.",
    photo: "assets/photos/18.jpg"
  },
  {
    id: "rome",
    name: "Rome",
    country: "Italy",
    iso: "380",
    region: "Europe",
    lat: 41.9028,
    lon: 12.4964,
    category: "History & Food",
    note: "Ancient forums, Baroque piazzas, and layers of European history at every turn.",
    photo: "assets/photos/05.jpg"
  },
  {
    id: "naples",
    name: "Naples",
    country: "Italy",
    iso: "380",
    region: "Europe",
    lat: 40.8518,
    lon: 14.2681,
    category: "History & Food",
    note: "In the shadow of Vesuvius—ancient Roman heritage and the birthplace of Neapolitan pizza."
  },
  {
    id: "milan",
    name: "Milan",
    country: "Italy",
    iso: "380",
    region: "Europe",
    lat: 45.4642,
    lon: 9.1900,
    category: "History & Culture",
    note: "The Duomo, Renaissance art, and northern Italian urban life."
  },
  {
    id: "vatican-city",
    name: "Vatican City",
    country: "Vatican City",
    iso: "",
    region: "Europe",
    lat: 41.9029,
    lon: 12.4534,
    category: "History & Culture",
    note: "St. Peter's Basilica and the Vatican Museums—spanning Renaissance art and ancient Egyptian collections.",
    photo: "assets/photos/03.jpg"
  },
  {
    id: "athens",
    name: "Athens",
    country: "Greece",
    iso: "300",
    region: "Europe",
    lat: 37.9838,
    lon: 23.7275,
    category: "History & Photography",
    note: "The Parthenon and the Acropolis glowing in golden afternoon light above the ancient Agora.",
    photo: "assets/photos/16.jpg"
  },
  {
    id: "kyiv",
    name: "Kyiv",
    country: "Ukraine",
    iso: "804",
    region: "Europe",
    lat: 50.4501,
    lon: 30.5234,
    category: "History & Culture",
    note: "Golden-domed cathedrals overlooking the Dnipro River and centuries of Eastern European history."
  },
  {
    id: "moscow",
    name: "Moscow",
    country: "Russia",
    iso: "643",
    region: "Europe",
    lat: 55.7558,
    lon: 37.6173,
    category: "History & Culture",
    note: "Red Square, Kremlin walls, and sweeping chapters of Russian and European history."
  },
  {
    id: "saint-petersburg",
    name: "Saint Petersburg",
    country: "Russia",
    iso: "643",
    region: "Europe",
    lat: 59.9343,
    lon: 30.3351,
    category: "History & Photography",
    note: "Neva River canals, imperial palaces, and the Hermitage Museum."
  },
  {
    id: "vladivostok",
    name: "Vladivostok",
    country: "Russia",
    iso: "643",
    region: "Asia",
    lat: 43.1155,
    lon: 131.8855,
    category: "Travel",
    note: "Pacific terminus of the Trans-Siberian Railway overlooking Golden Horn Bay."
  },
  {
    id: "lake-baikal",
    name: "Lake Baikal",
    country: "Russia",
    iso: "643",
    region: "Asia",
    lat: 53.5587,
    lon: 108.1650,
    category: "Photography",
    note: "Siberian winter—crystal-clear fractured turquoise ice slabs and frozen cliffs across the world's deepest lake.",
    photo: "assets/photos/19.jpg"
  },

  // ---------- North America ----------
  {
    id: "santa-barbara",
    name: "Santa Barbara, CA",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 34.4208,
    lon: -119.6982,
    year: "2025 – Present",
    category: "Study & Research",
    note: "M.S. in Computer Science at UC Santa Barbara with Prof. Dahlia Malkhi."
  },
  {
    id: "troy",
    name: "Troy, NY",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 42.7284,
    lon: -73.6918,
    year: "2021 – 2025",
    category: "Study & Research",
    note: "Undergraduate years at Rensselaer Polytechnic Institute."
  },
  {
    id: "new-york",
    name: "New York City, NY",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 40.7128,
    lon: -74.0060,
    category: "History & Food",
    note: "The Met's Temple of Dendur, neighborhoods from every continent, and endless street photography.",
    photo: "assets/photos/15.jpg"
  },
  {
    id: "boston",
    name: "Boston, MA",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 42.3601,
    lon: -71.0589,
    category: "History & Travel",
    note: "Brick streets along the Charles River, historic campuses, and New England seafood."
  },
  {
    id: "san-francisco",
    name: "San Francisco, CA",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 37.7749,
    lon: -122.4194,
    category: "Photography & Food",
    note: "Bay fog, steep hills, Golden Gate light, and coastal California kitchens."
  },
  {
    id: "princeton",
    name: "Princeton, NJ",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 40.3573,
    lon: -74.6672,
    year: "Jun 2026",
    category: "Conference",
    note: "IC3 Blockchain Camp 2026 talk and First Place hackathon award."
  },
  {
    id: "ithaca",
    name: "Ithaca, NY",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 42.4440,
    lon: -76.5019,
    category: "Travel",
    note: "Finger Lakes, gorges, and upstate New York trails."
  },
  {
    id: "los-angeles",
    name: "Los Angeles, CA",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 34.0522,
    lon: -118.2437,
    category: "Food & Travel",
    note: "Endless neighborhoods and some of the best global food in the United States."
  },
  {
    id: "san-diego",
    name: "San Diego, CA",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 32.7157,
    lon: -117.1611,
    category: "Travel",
    note: "Pacific cliffs, coastal light, and Baja-style street tacos."
  },
  {
    id: "seattle",
    name: "Seattle, WA",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 47.6062,
    lon: -122.3321,
    category: "Travel",
    note: "Puget Sound ferries, evergreen fog, and coffee roasters."
  },
  {
    id: "chicago",
    name: "Chicago, IL",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 41.8781,
    lon: -87.6298,
    category: "Photography",
    note: "Architecture along the Chicago River and Lake Michigan."
  },
  {
    id: "atlanta",
    name: "Atlanta, GA",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 33.7490,
    lon: -84.3880,
    category: "Travel",
    note: "Southern hospitality, history, and food across Georgia."
  },
  {
    id: "orlando",
    name: "Orlando, FL",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 28.5383,
    lon: -81.3792,
    category: "Travel",
    note: "Central Florida lakes and sunshine."
  },
  {
    id: "tampa",
    name: "Tampa, FL",
    country: "United States",
    iso: "840",
    region: "North America",
    lat: 27.9506,
    lon: -82.4572,
    category: "Travel",
    note: "Gulf Coast sunsets and historic Ybor City."
  },
  {
    id: "mexico-city",
    name: "Mexico City",
    country: "Mexico",
    iso: "484",
    region: "North America",
    lat: 19.4326,
    lon: -99.1332,
    category: "History & Food",
    note: "Aztec ruins beneath colonial plazas, world-class anthropology museums, and incredible street food."
  },

  // ---------- Oceania ----------
  {
    id: "sydney",
    name: "Sydney",
    country: "Australia",
    iso: "036",
    region: "Oceania",
    lat: -33.8688,
    lon: 151.2093,
    category: "Photography",
    note: "Sydney Harbour, coastal headlands, and Pacific light in the Southern Hemisphere.",
    photo: "assets/photos/09.jpg"
  }
];
