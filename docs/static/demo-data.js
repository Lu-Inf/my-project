const demoSeed = {
  "shipments": [],
  "events": [],
  "warehouses": [
    {
      "id": 1,
      "name": "Almaty Hub"
    },
    {
      "id": 2,
      "name": "Astana Hub"
    },
    {
      "id": 3,
      "name": "Shymkent Hub"
    }
  ],
  "products": [
    {
      "id": 1,
      "name": "Electronics"
    },
    {
      "id": 2,
      "name": "Packaging"
    },
    {
      "id": 3,
      "name": "Spare parts"
    }
  ],
  "stock": [
    {
      "warehouse": "Almaty Hub",
      "product": "Electronics",
      "qty": 120
    },
    {
      "warehouse": "Almaty Hub",
      "product": "Packaging",
      "qty": 340
    },
    {
      "warehouse": "Astana Hub",
      "product": "Electronics",
      "qty": 75
    },
    {
      "warehouse": "Astana Hub",
      "product": "Spare parts",
      "qty": 90
    },
    {
      "warehouse": "Shymkent Hub",
      "product": "Packaging",
      "qty": 180
    }
  ]
};
const demoRoutes = {
  "Almaty|Taraz|shortest": {
    "route": "Almaty → Taraz",
    "km": 500,
    "hours": 7
  },
  "Almaty|Taraz|fastest": {
    "route": "Almaty → Taraz",
    "km": 500,
    "hours": 7
  },
  "Almaty|Shymkent|shortest": {
    "route": "Almaty → Taraz → Shymkent",
    "km": 670,
    "hours": 10
  },
  "Almaty|Shymkent|fastest": {
    "route": "Almaty → Taraz → Shymkent",
    "km": 670,
    "hours": 10
  },
  "Almaty|Balkhash|shortest": {
    "route": "Almaty → Balkhash",
    "km": 640,
    "hours": 8
  },
  "Almaty|Balkhash|fastest": {
    "route": "Almaty → Balkhash",
    "km": 640,
    "hours": 8
  },
  "Almaty|Astana|shortest": {
    "route": "Almaty → Astana",
    "km": 1250,
    "hours": 15
  },
  "Almaty|Astana|fastest": {
    "route": "Almaty → Balkhash → Astana",
    "km": 1250,
    "hours": 14
  },
  "Taraz|Almaty|shortest": {
    "route": "Taraz → Almaty",
    "km": 500,
    "hours": 7
  },
  "Taraz|Almaty|fastest": {
    "route": "Taraz → Almaty",
    "km": 500,
    "hours": 7
  },
  "Taraz|Shymkent|shortest": {
    "route": "Taraz → Shymkent",
    "km": 170,
    "hours": 3
  },
  "Taraz|Shymkent|fastest": {
    "route": "Taraz → Shymkent",
    "km": 170,
    "hours": 3
  },
  "Taraz|Balkhash|shortest": {
    "route": "Taraz → Almaty → Balkhash",
    "km": 1140,
    "hours": 15
  },
  "Taraz|Balkhash|fastest": {
    "route": "Taraz → Almaty → Balkhash",
    "km": 1140,
    "hours": 15
  },
  "Taraz|Astana|shortest": {
    "route": "Taraz → Shymkent → Astana",
    "km": 1620,
    "hours": 21
  },
  "Taraz|Astana|fastest": {
    "route": "Taraz → Almaty → Balkhash → Astana",
    "km": 1750,
    "hours": 21
  },
  "Shymkent|Almaty|shortest": {
    "route": "Shymkent → Taraz → Almaty",
    "km": 670,
    "hours": 10
  },
  "Shymkent|Almaty|fastest": {
    "route": "Shymkent → Taraz → Almaty",
    "km": 670,
    "hours": 10
  },
  "Shymkent|Taraz|shortest": {
    "route": "Shymkent → Taraz",
    "km": 170,
    "hours": 3
  },
  "Shymkent|Taraz|fastest": {
    "route": "Shymkent → Taraz",
    "km": 170,
    "hours": 3
  },
  "Shymkent|Balkhash|shortest": {
    "route": "Shymkent → Taraz → Almaty → Balkhash",
    "km": 1310,
    "hours": 18
  },
  "Shymkent|Balkhash|fastest": {
    "route": "Shymkent → Taraz → Almaty → Balkhash",
    "km": 1310,
    "hours": 18
  },
  "Shymkent|Astana|shortest": {
    "route": "Shymkent → Astana",
    "km": 1450,
    "hours": 18
  },
  "Shymkent|Astana|fastest": {
    "route": "Shymkent → Astana",
    "km": 1450,
    "hours": 18
  },
  "Balkhash|Almaty|shortest": {
    "route": "Balkhash → Almaty",
    "km": 640,
    "hours": 8
  },
  "Balkhash|Almaty|fastest": {
    "route": "Balkhash → Almaty",
    "km": 640,
    "hours": 8
  },
  "Balkhash|Taraz|shortest": {
    "route": "Balkhash → Almaty → Taraz",
    "km": 1140,
    "hours": 15
  },
  "Balkhash|Taraz|fastest": {
    "route": "Balkhash → Almaty → Taraz",
    "km": 1140,
    "hours": 15
  },
  "Balkhash|Shymkent|shortest": {
    "route": "Balkhash → Almaty → Taraz → Shymkent",
    "km": 1310,
    "hours": 18
  },
  "Balkhash|Shymkent|fastest": {
    "route": "Balkhash → Almaty → Taraz → Shymkent",
    "km": 1310,
    "hours": 18
  },
  "Balkhash|Astana|shortest": {
    "route": "Balkhash → Astana",
    "km": 610,
    "hours": 6
  },
  "Balkhash|Astana|fastest": {
    "route": "Balkhash → Astana",
    "km": 610,
    "hours": 6
  },
  "Astana|Almaty|shortest": {
    "route": "Astana → Almaty",
    "km": 1250,
    "hours": 15
  },
  "Astana|Almaty|fastest": {
    "route": "Astana → Balkhash → Almaty",
    "km": 1250,
    "hours": 14
  },
  "Astana|Taraz|shortest": {
    "route": "Astana → Shymkent → Taraz",
    "km": 1620,
    "hours": 21
  },
  "Astana|Taraz|fastest": {
    "route": "Astana → Balkhash → Almaty → Taraz",
    "km": 1750,
    "hours": 21
  },
  "Astana|Shymkent|shortest": {
    "route": "Astana → Shymkent",
    "km": 1450,
    "hours": 18
  },
  "Astana|Shymkent|fastest": {
    "route": "Astana → Shymkent",
    "km": 1450,
    "hours": 18
  },
  "Astana|Balkhash|shortest": {
    "route": "Astana → Balkhash",
    "km": 610,
    "hours": 6
  },
  "Astana|Balkhash|fastest": {
    "route": "Astana → Balkhash",
    "km": 610,
    "hours": 6
  }
};
