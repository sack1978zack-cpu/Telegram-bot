/* PickADip — directory data (demo catalogue of UK dip makers) */

const BRANDS = [
  {
    id: "the-dip-shed",
    name: "The Dip Shed",
    location: "London",
    region: "London",
    since: 2019,
    color: "#C85A2E",
    tagline: "Small-batch hummus with a smoky twist",
    story: "What started as a Sunday market stall in Peckham is now a little shed full of chickpeas, tahini and big ideas. We stone-ground our own spices and smoke our chipotles in-house — no shortcuts, just proper flavour.",
    website: "https://thedipshed.example.co.uk",
    buyLocal: "Borough Market, Maltby Street & 40+ London delis",
    email: "hello@thedipshed.example.co.uk"
  },
  {
    id: "verde-kitchen",
    name: "Verde Kitchen",
    location: "Bristol",
    region: "South West",
    since: 2020,
    color: "#5A8F3E",
    tagline: "Fresh, zingy dips made every morning",
    story: "We're a tiny team of avocado obsessives in Bristol. Every batch of guacamole is made by hand each morning with Hass avocados, lime and a little chilli kick. If it isn't fresh, it doesn't leave the kitchen.",
    website: "https://verdekitchen.example.co.uk",
    buyLocal: "St Nicholas Market, Bristol & online delivery",
    email: "hola@verdekitchen.example.co.uk"
  },
  {
    id: "fiesta-fresh",
    name: "Fiesta Fresh",
    location: "Manchester",
    region: "North West",
    since: 2018,
    color: "#D96C3F",
    tagline: "Fire-roasted salsas with real fiesta flavour",
    story: "Born in the kitchens of Manchester's Northern Quarter, Fiesta Fresh roasts every tomato and pepper over open flame before it goes anywhere near a pot. The result? Salsa that tastes like summer.",
    website: "https://fiestafresh.example.co.uk",
    buyLocal: "Mackie Mayor, Ancoats & Northern Quarter delis",
    email: "hola@fiestafresh.example.co.uk"
  },
  {
    id: "sweet-tooth",
    name: "Sweet Tooth Co.",
    location: "Bath",
    region: "South West",
    since: 2021,
    color: "#D96C9F",
    tagline: "Dessert dips for grown-ups",
    story: "We make the dips you eat with a spoon after dinner. Salted caramel, chocolate hazelnut, strawberry cheesecake — all small-batch, all dangerously moreish. Made in our Bath kitchen with proper butter and real vanilla.",
    website: "https://sweettoothco.example.co.uk",
    buyLocal: "Bath Farmers' Market & independent food shops",
    email: "hello@sweettoothco.example.co.uk"
  },
  {
    id: "olive-thyme",
    name: "Olive & Thyme",
    location: "Cotswolds",
    region: "South West",
    since: 2017,
    color: "#8A6BC8",
    tagline: "Farmhouse dips, Cotswold-made",
    story: "Two friends, one farmhouse kitchen and a love of good cheese. Our whipped feta and spinach dips use milk and cream from a neighbouring dairy — proper farmhouse stuff, made the slow way.",
    website: "https://oliveandthyme.example.co.uk",
    buyLocal: "Cotswold farm shops & Stroud Farmers' Market",
    email: "hello@oliveandthyme.example.co.uk"
  },
  {
    id: "northern-roots",
    name: "Northern Roots",
    location: "Leeds",
    region: "Yorkshire",
    since: 2022,
    color: "#4A90B8",
    tagline: "Bold northern flavours, zero fuss",
    story: "Leeds-born and proud of it. We grow what we can, source the rest from Yorkshire farms, and turn it into dips with real punch. Beetroot horseradish is our signature — you've been warned.",
    website: "https://northernroots.example.co.uk",
    buyLocal: "Kirkgate Market, Leeds & Yorkshire farm shops",
    email: "hello@northernroots.example.co.uk"
  },
  {
    id: "nutty-nibbles",
    name: "Nutty Nibbles",
    location: "Kent",
    region: "South East",
    since: 2020,
    color: "#B07D3C",
    tagline: "Nut butters & dips from the Garden of England",
    story: "Kentish hazelnuts, roasted in small batches and stone-ground into the silkiest dips. Our chocolate hazelnut dip started as a market-stall free sample — it never made it to the stall.",
    website: "https://nuttynibbles.example.co.uk",
    buyLocal: "Canterbury & Tunbridge Wells food halls",
    email: "hello@nuttynibbles.example.co.uk"
  },
  {
    id: "flame-co",
    name: "Flame & Co.",
    location: "Birmingham",
    region: "Midlands",
    since: 2019,
    color: "#C0392B",
    tagline: "Heat with heart — peri-peri everything",
    story: "Birmingham's home of peri-peri. We ferment our own chillies for 90 days before blending them into mayos and dips with real depth. Choose your heat — we'll bring the flavour.",
    website: "https://flameandco.example.co.uk",
    buyLocal: "Bullring & Brindleyplace food markets",
    email: "hello@flameandco.example.co.uk"
  },
  {
    id: "berry-bliss",
    name: "Berry Bliss",
    location: "Edinburgh",
    region: "Scotland",
    since: 2021,
    color: "#C85A7A",
    tagline: "Scottish berries, sweet dips",
    story: "Perthshire strawberries and a little bit of Scottish cream make our cheesecake dip taste like the best part of summer. Small batches, big smiles, straight from Edinburgh.",
    website: "https://berrybliss.example.co.uk",
    buyLocal: "Edinburgh Farmers' Market & Stockbridge shops",
    email: "hello@berrybliss.example.co.uk"
  }
];

const DIPS = [
  {
    id: "smoky-chipotle-hummus",
    name: "Smoky Chipotle Hummus",
    brandId: "the-dip-shed",
    type: "Savoury",
    price: 3.49,
    image: "images/dip-hummus.jpg",
    description: "Silky hummus with in-house smoked chipotle, paprika oil and a whisper of lime. Seriously addictive.",
    badges: ["Vegan", "Gluten-Free"],
    featured: true,
    rating: 4.9
  },
  {
    id: "classic-guacamole",
    name: "Classic Guacamole",
    brandId: "verde-kitchen",
    type: "Savoury",
    price: 3.99,
    image: "images/dip-guacamole.jpg",
    description: "Chunky Hass avocado, lime, red onion and fresh coriander. Made by hand every single morning.",
    badges: ["Vegan", "Gluten-Free"],
    featured: true,
    rating: 4.8
  },
  {
    id: "roasted-tomato-salsa",
    name: "Roasted Tomato Salsa",
    brandId: "fiesta-fresh",
    type: "Savoury",
    price: 2.99,
    image: "images/dip-salsa.jpg",
    description: "Fire-roasted tomatoes and peppers with jalapeño and lime. Bright, smoky and full of sunshine.",
    badges: ["Vegan", "Gluten-Free"],
    featured: true,
    rating: 4.7
  },
  {
    id: "salted-caramel-dip",
    name: "Salted Caramel Dip",
    brandId: "sweet-tooth",
    type: "Sweet",
    price: 4.49,
    image: "images/dip-caramel.jpg",
    description: "Buttery caramel with flaky sea salt. Made for apple slices, pretzels and spoons.",
    badges: ["Vegetarian"],
    featured: true,
    rating: 5.0
  },
  {
    id: "whipped-feta-hot-honey",
    name: "Whipped Feta & Hot Honey",
    brandId: "olive-thyme",
    type: "Savoury",
    price: 4.99,
    image: "images/dip-feta.jpg",
    description: "Cloud-whipped feta drizzled with chilli hot honey and thyme. Sweet, salty, spicy — all at once.",
    badges: ["Vegetarian", "Gluten-Free"],
    featured: true,
    rating: 4.9
  },
  {
    id: "beetroot-horseradish",
    name: "Beetroot & Horseradish",
    brandId: "northern-roots",
    type: "Savoury",
    price: 3.29,
    image: "images/dip-beetroot.jpg",
    description: "Earthy Yorkshire beetroot with a proper horseradish kick. Vibrant, bold and unmistakably northern.",
    badges: ["Vegan", "Gluten-Free"],
    featured: true,
    rating: 4.6
  },
  {
    id: "chocolate-hazelnut-dip",
    name: "Chocolate Hazelnut Dip",
    brandId: "nutty-nibbles",
    type: "Sweet",
    price: 4.29,
    image: "images/dip-chocolate.jpg",
    description: "Stone-ground Kentish hazelnuts folded through dark chocolate. Dangerously spoonable.",
    badges: ["Vegetarian"],
    featured: false,
    rating: 4.8
  },
  {
    id: "spinach-artichoke-dip",
    name: "Spinach & Artichoke Dip",
    brandId: "olive-thyme",
    type: "Savoury",
    price: 3.79,
    image: "images/dip-spinach.jpg",
    description: "Warm, creamy and cheesy with farmhouse cream and a golden top. Best served straight from the oven.",
    badges: ["Vegetarian"],
    featured: false,
    rating: 4.7
  },
  {
    id: "peri-peri-mayo",
    name: "Peri-Peri Mayo",
    brandId: "flame-co",
    type: "Savoury",
    price: 3.49,
    image: "images/dip-peri.jpg",
    description: "90-day fermented chillies blended into creamy mayo. Fiery, tangy and impossible to put down.",
    badges: ["Dairy-Free"],
    featured: false,
    rating: 4.6
  },
  {
    id: "strawberry-cheesecake-dip",
    name: "Strawberry Cheesecake Dip",
    brandId: "berry-bliss",
    type: "Sweet",
    price: 4.59,
    image: "images/dip-strawberry.jpg",
    description: "Perthshire strawberries swirled through Scottish cream cheese with a buttery biscuit crumb.",
    badges: ["Vegetarian"],
    featured: false,
    rating: 4.9
  }
];

const REGIONS = ["London", "South East", "South West", "North West", "Midlands", "Yorkshire", "Scotland"];
const DIETARY = ["Vegan", "Vegetarian", "Dairy-Free", "Gluten-Free"];
