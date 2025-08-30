// src/content.js
export default {
  packages: [
    {
      id: "A",
      name: "Package A — Essentials",
      price: "$$",
      includes: [
        "1 bartender (up to 3 hrs)",
        "Basic cocktail menu (5 classics)",
        "Well spirits + standard mixers",
        "Ice, cups, napkins",
        "Setup & teardown"
      ],
      idealFor: "intimate events (≤40 guests)",
      notes: "Add-ons available: extra hour, premium spirit swap."
    },
    {
      id: "B",
      name: "Package B — Signature",
      price: "$$$",
      includes: [
        "1–2 bartenders (up to 4 hrs)",
        "Basic + 2 specialty cocktails",
        "Well + select premium spirits",
        "Garnish bar (citrus, herbs, salts)",
        "Ice, cups, napkins, bar tools"
      ],
      idealFor: "showcase events (40–80 guests)",
      notes: "Most popular."
    },
    {
      id: "C",
      name: "Package C — Deluxe",
      price: "$$$$",
      includes: [
        "2 bartenders (up to 5 hrs)",
        "Curated specialty menu (4 drinks)",
        "Premium spirits",
        "Expanded garnish & mixer selection",
        "Custom menu signage"
      ],
      idealFor: "weddings, corporate mixers (80–150 guests)",
      notes: "Includes 30-min tasting/consult."
    },
    {
      id: "D",
      name: "Package D — Bespoke",
      price: "Custom",
      includes: [
        "Menu design workshop",
        "Themed bar decor",
        "Seasonal ingredients & house syrups",
        "On-site mocktail options"
      ],
      idealFor: "brand activations & high-touch events",
      notes: "Built to brief and budget."
    }
  ],

  about: {
    title: "About Us",
    body:
      "Aura Dorada is a mobile bar service focused on elegant, guest-friendly experiences. We tailor menus to your event, source quality ingredients, and prioritize smooth service from setup to last call."
  },

  menu: {
    productsOverview:
      "Choose from a solid core of classics or elevate with our specialty signatures.",
    basicCocktails: [
      { name: "Gin & Tonic", desc: "gin, tonic, lime" },
      { name: "Vodka Soda", desc: "vodka, soda, citrus" },
      { name: "Rum & Coke", desc: "light rum, cola, lime" },
      { name: "Whiskey Ginger", desc: "whiskey, ginger ale" },
      { name: "Tequila Soda", desc: "blanco tequila, soda, lime" }
    ],
    specialtyCocktails: [
      { name: "Golden Aura Spritz", desc: "sparkling, citrus, honey, bitters" },
      { name: "Honeyed Old Fashioned", desc: "bourbon, honey, orange bitters" },
      { name: "Lavender Collins", desc: "gin, lemon, lavender syrup, soda" },
      { name: "Hibiscus Paloma", desc: "tequila, grapefruit, hibiscus" }
    ]
  },

  mixers: [
    "Tonic water", "Soda water", "Ginger beer", "Ginger ale",
    "Cola", "Lemonade", "Iced tea",
    "Cranberry", "Pineapple", "Orange",
    "Simple syrup", "Agave", "Sour mix"
  ],

  alcohol: {
    well: ["Vodka", "Gin", "Light Rum", "Blanco Tequila", "Whiskey"],
    premium: ["Premium Vodka", "Botanical Gin", "Añejo Tequila", "Bourbon", "Spiced Rum"]
  },

  garnishes: [
    "Lime wedges", "Lemon wheels", "Orange peels",
    "Luxardo cherries", "Olives", "Cucumber",
    "Mint", "Rosemary", "Salt/Sugar/Tajín rims"
  ],

  utensilsSupplies: [
    "Shakers, strainers, jiggers",
    "Bar spoon, muddler, pour spouts",
    "Cutting board & knife",
    "Ice buckets & scoops",
    "Coolers, towels, trash bags",
    "Cocktail napkins, garnish picks, disposable cups"
  ],

  contact: {
    title: "Contact Us",
    phone: "(555) 123-4567",
    email: "hello@auradorada.example",
    note: "Tell us your date, guest count, venue, and vibe. We’ll reply with availability and a draft menu."
  },

  terms: [
    "Booking: 50% non-refundable deposit to reserve your date.",
    "Final headcount & menu lock 10 days prior.",
    "Travel: base package includes 25 miles; additional fees beyond.",
    "Service: valid ID required; we reserve the right to refuse service to intoxicated guests.",
    "Client provides venue approval, power, and water access if required.",
    "Allergy disclosure recommended; we practice careful but non-certified handling.",
    "Balance due 48 hours before event unless otherwise agreed."
  ]
};
