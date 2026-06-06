/*
Data scraped from:
https://pokemondb.net/location#tab=loc-galar

Scraping instructions:

Write a nodejs puppeteer script to scrape the links on https://pokemondb.net/location#tab=loc-galar to get a list of pokemon by location within Galar.
The location links can be found with `document.querySelectorAll('#loc-galar a[href]')`.
Parallelize as much as possible.

Format the data in the following shape:

```
const pokemonByLocation = {
  "Route 1": [
    { name: 'Skwovet', games: ['sw', 'sh'] },
    { name: 'Blipbug', games: ['sw', 'sh'] },
  ],
  "Route 2": [
    ...
  ],
};
```

On each location page, the data rows are in  `<tr>`  elements.
The pokemon names are in elements with the selector `.ent-name`.
If a given row has an element with `.cell-loc-game-Sw8`, then `'sw'` can be added to the games array for that row.
If a given row has an element with `.cell-loc-game-Sh8`, then `'sh'` can be added to the games array for that row.
*/
const pokemonByLocation = {
  "Route 1": [
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Caterpie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rookidee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Route 2": [
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rookidee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lotad",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seedot",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rookidee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gossifleur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lotad",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seedot",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Feebas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Route 3": [
    {
      "name": "Rookidee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sizzlipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gossifleur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Trubbish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Trubbish",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Route 4": [
    {
      "name": "Meowth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Milcery",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Eevee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Eevee",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Route 6": [
    {
      "name": "Silicobra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Heatmor",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Durant",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hippopotas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Heatmor",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Durant",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hawlucha",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drednaw",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamask",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Helioptile",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Maractus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Trapinch",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Axew",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Trapinch",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Axew",
      "games": [
        "sh"
      ]
    }
  ],
  "Route 7": [
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Perrserker",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Galvantula",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Thievul",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Route 5": [
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Espurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Swirlix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nincada",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Swirlix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Farfetch'd",
      "games": [
        "sw"
      ]
    }
  ],
  "Route 9": [
    {
      "name": "Cramorant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Octillery",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kingler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Octillery",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pyukumuku",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gastrodon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Pyukumuku",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cramorant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastrodon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailord",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lapras",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Octillery",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barbaracle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Toxapex",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Barbaracle",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxapex",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Perrserker",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Thievul",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxapex",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Brawlers' Cave": [
    {
      "name": "Poliwag",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whismur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Azurill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whismur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Poliwag",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Azurill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whismur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Poliwag",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Azurill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whismur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Azurill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whismur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Poliwag",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Azurill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whismur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Azurill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whismur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Poliwag",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Azurill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whismur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Poliwag",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Azurill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whismur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Poliwag",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Azurill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Bridge Field": [
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mawile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Thievul",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Togepi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Thievul",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Togepi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Milcery",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Litwick",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elgyem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Togepi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Thievul",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sudowoodo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Thievul",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Litwick",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Thievul",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Carkol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drednaw",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lanturn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elgyem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Elgyem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Throh",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sawk",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elgyem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cramorant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bonsly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Maractus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Challenge Road": [
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fletchling",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Jangmo-o",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Fletchling",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Fletchling",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mienfoo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skarmory",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rockruff",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    }
  ],
  "Axew's Eye": [
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Unfezant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Steenee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roselia",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Unfezant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Unfezant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Charjabug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Unfezant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Crustle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudsdale",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Unfezant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Unfezant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudsdale",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Crawdaunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Manectric",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Unfezant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Octillery",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kingler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Axew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Axew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kingler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifblim",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Axew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Crawdaunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Axew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudsdale",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Crustle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Crustle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudsdale",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Crawdaunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kingler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Ballimere Lake": [
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cottonee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gossifleur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cottonee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gossifleur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elekid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Anorith",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dratini",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Relicanth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Anorith",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dratini",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Relicanth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Anorith",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dratini",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Relicanth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Anorith",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dratini",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Relicanth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Anorith",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dratini",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Relicanth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Anorith",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dratini",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Relicanth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cottonee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gossifleur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eevee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Linoone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noivern",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cottonee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noivern",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Carkol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magmar",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gossifleur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Galvantula",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electabuzz",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Route 8": [
    {
      "name": "Sandaconda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dusclops",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Haunter",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hippowdon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drapion",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Falinks",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gurdurr",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gurdurr",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lunatone",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Solrock",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Togedemaru",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Darumaka",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Throh",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sawk",
      "games": [
        "sw"
      ]
    }
  ],
  "Route 10": [
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abomasnow",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beartic",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Darumaka",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Klang",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Klang",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhydon",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhydon",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Darumaka",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Glalie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanilluxe",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Dappled Grove": [
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lotad",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seedot",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lotad",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seedot",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lotad",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seedot",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lotad",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seedot",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lotad",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seedot",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    }
  ],
  "Courageous Cavern": [
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cloyster",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Challenge Beach": [
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magnemite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dedenne",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magnemite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dedenne",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magnemite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dedenne",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magnemite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dedenne",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magnemite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dedenne",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magnemite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dedenne",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magnemite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dedenne",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magnemite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dedenne",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magnemite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Psyduck",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dedenne",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacruel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cramorant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Staryu",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Dusty Bowl": [
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klang",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferrothorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skuntank",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roselia",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Meowstic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gardevoir",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barbaracle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sudowoodo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Piloswine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abomasnow",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gurdurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhydon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudsdale",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Coalossal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drednaw",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Charjabug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lanturn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mawile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hitmonlee",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Hitmonchan",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sableye",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gothorita",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Duosion",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hippopotas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hippopotas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Togekiss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    }
  ],
  "East Lake Axewell": [
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Onix",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Onix",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chinchou",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Galar Mine": [
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Timburr",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Timburr",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Timburr",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Timburr",
      "games": [
        "sh"
      ]
    }
  ],
  "Frostpoint Field": [
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gothita",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Solosis",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abomasnow",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abomasnow",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abomasnow",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abomasnow",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gothorita",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Duosion",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abomasnow",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abomasnow",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magmar",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Giant's Bed": [
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elekid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whiscash",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lileep",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Absol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gurdurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eevee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Linoone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lampent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Lampent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clefairy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Magmar",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Heatmor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Durant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Electabuzz",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Galvantula",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Fields of Honor": [
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacruel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Octillery",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klefki",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klefki",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klefki",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klefki",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klefki",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klefki",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klefki",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klefki",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Buneary",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jigglypuff",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klefki",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Slowpoke",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Frigid Sea": [
    {
      "name": "Spheal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elekid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lapras",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lapras",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dhelmise",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beartic",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Absol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beartic",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spheal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Electabuzz",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tirtouga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Giant's Cap": [
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Linoone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Riolu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Linoone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Linoone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gothita",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Solosis",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clefairy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Linoone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drednaw",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Quagsire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Linoone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Carkol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Linoone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Carkol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Quagsire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drednaw",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Manectric",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Riolu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gothita",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Solosis",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clefairy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Riolu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gothorita",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Solosis",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Clefairy",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clefairy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lunatone",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Solrock",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sh"
      ]
    }
  ],
  "Giant's Foot": [
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sizzlipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sizzlipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elekid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cufant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whiscash",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lileep",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Archen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Absol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Centiskorch",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gurdurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Archen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Archen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Archen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Archen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Archen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Archen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Centiskorch",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Magmar",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Archen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Electabuzz",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Archen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Galvantula",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Giant's Mirror": [
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roselia",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Milcery",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hippowdon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drednaw",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chinchou",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Throh",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sawk",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Farfetch'd",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Corsola",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Swirlix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Morelull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Heatmor",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Durant",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Heatmor",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Durant",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Helioptile",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    }
  ],
  "Forest of Focus": [
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zorua",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cramorant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Emolga",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tangela",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tangela",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tangela",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tangela",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zorua",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tangela",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tangela",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tangela",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tangela",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Venipede",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tangela",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Foongus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Galar Mine No. 2": [
    {
      "name": "Noibat",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Hulbury": [
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chinchou",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Honeycalm Sea": [
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacruel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fletchinder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chinchou",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lanturn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sharpedo",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Lake of Outrage": [
    {
      "name": "Perrserker",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Doublade",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Togedemaru",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Duraludon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Obstagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Orbeetle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skuntank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skuntank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Grimmsnarl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pangoro",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Pangoro",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Falinks",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Larvitar",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Jangmo-o",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dreepy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dreepy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gardevoir",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cramorant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Quagsire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Deino",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Barbaracle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goomy",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hippowdon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pupitar",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Obstagoon",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Piloswine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mr. Mime",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Obstagoon",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Eiscue",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhydon",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhydon",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Coalossal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandaconda",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandaconda",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Larvitar",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Jangmo-o",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Turtonator",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stonjourner",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Drednaw",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Drednaw",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Zweilous",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sliggoo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Drampa",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hakamo-o",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dreepy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lanturn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Qwilfish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klinklang",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bisharp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanilluxe",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Copperajah",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beheeyem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Braviary",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mandibuzz",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Garbodor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drapion",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Weezing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hitmontop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatterene",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gothitelle",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Reuniclus",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Seismitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golisopod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rotom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Excadrill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pupitar",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Zweilous",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Glalie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanilluxe",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Abomasnow",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ninetales",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Arcanine",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Heatmor",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Durant",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lampent",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lampent",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Flygon",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Heatmor",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Durant",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Flygon",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Galvantula",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Galvantula",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Noivern",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Noivern",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Haxorus",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Morpeko",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rotom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Haxorus",
      "games": [
        "sh"
      ]
    }
  ],
  "Lakeside Cave": [
    {
      "name": "Zubat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Aron",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Carbink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Carkol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sableye",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mawile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noivern",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Hammerlocke Hills": [
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Honedge",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Espurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Thievul",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Espurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hawlucha",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Espurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dugtrio",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Espurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Espurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Espurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Charjabug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Espurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sudowoodo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Honedge",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morelull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sudowoodo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Trapinch",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Axew",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sudowoodo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Maractus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pumpkaboo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Unfezant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Motostoke": [
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Insular Sea": [
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Horsea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Horsea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Horsea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacruel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Horsea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Horsea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Horsea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Horsea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Horsea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fletchinder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Horsea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chinchou",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lanturn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Motostoke Outskirts": [
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sudowoodo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Throh",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sawk",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    }
  ],
  "Loop Lagoon": [
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fletchling",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacruel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fletchinder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cloyster",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fletchling",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clobbopus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pincurchin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandygast",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Honeycalm Island": [
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacruel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fletchinder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wailmer",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chinchou",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lanturn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Petilil",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Path to the Peak": [
    {
      "name": "Frosmoth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Absol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frosmoth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Druddigon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frosmoth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frosmoth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frosmoth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frosmoth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frosmoth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frosmoth",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Druddigon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frosmoth",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Motostoke Riverbank": [
    {
      "name": "Pawniard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Espurr",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elgyem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Binacle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Onix",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Litwick",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noctowl",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boltund",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corvisquire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Barraskewda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gossifleur",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gossifleur",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Munchlax",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Koffing",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rookidee",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rookidee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Throh",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sawk",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Clefairy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Clefairy",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wobbuffet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wimpod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sudowoodo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sudowoodo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Cutiefly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rolycoly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mareanie",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sh"
      ]
    }
  ],
  "North Lake Miloch": [
    {
      "name": "Delibird",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gloom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Giant's Seat": [
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Onix",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diggersby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Onix",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Haunter",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Xatu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Liepard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Quagsire",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudsdale",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Onix",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Onix",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudsdale",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Manectric",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bewear",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Crawdaunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pyukumuku",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cloyster",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stufful",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Palpitoad",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Roaring-Sea Caves": [
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Omanyte",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Kabuto",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Feebas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Omanyte",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Kabuto",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Feebas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Omanyte",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Kabuto",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Feebas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Omanyte",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Kabuto",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Feebas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Omanyte",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Kabuto",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Feebas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Omanyte",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Kabuto",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Feebas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Omanyte",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Kabuto",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Feebas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Omanyte",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Kabuto",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Feebas",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zubat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Carbink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Piloswine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Larvitar",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Deino",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Riolu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Potbottom Desert": [
    {
      "name": "Sandile",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Jangmo-o",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Fletchling",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Fletchling",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sandile",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    }
  ],
  "Old Cemetery": [
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elekid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Karrablast",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Absol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lampent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lampent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magmar",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Heatmor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Durant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♀",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nidoran♂",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electabuzz",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Galvantula",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drakloak",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Glimwood Tangle": [
    {
      "name": "Shiinotic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Swirlix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Swirlix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Passimian",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shiinotic",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sinistea",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Ponyta",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Indeedee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Oranguru",
      "games": [
        "sh"
      ]
    }
  ],
  "Rolling Fields": [
    {
      "name": "Swinub",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lotad",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Minccino",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Combee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Metapod",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Diglett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Slumbering Weald": [
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Weezing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rookidee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hoothoot",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Orbeetle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Butterfree",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunfisk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whiscash",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Weezing",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Orbeetle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corviknight",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rookidee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Slippery Slope": [
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gothita",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Solosis",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swinub",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Smoochum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Greedent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Piloswine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Piloswine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Piloswine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Piloswine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gothorita",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Duosion",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Piloswine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Piloswine",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jynx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magmar",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Snowslide Slope": [
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Basculin",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beartic",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Darumaka",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Absol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Druddigon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Morgrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Clefairy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beartic",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snom",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magmar",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Druddigon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Amaura",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Beldum",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Soothing Wetlands": [
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shelmet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Whiscash",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bouffalant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bouffalant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bouffalant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bouffalant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Goomy",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bouffalant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bouffalant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bouffalant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bouffalant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skorupi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dunsparce",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Goomy",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lickitung",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bouffalant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chewtle",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "South Lake Miloch": [
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roselia",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nincada",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Roselia",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nincada",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pyukumuku",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lombre",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nuzleaf",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pyukumuku",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Stunky",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Stepping-Stone Sea": [
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacruel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fletchinder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chinchou",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lanturn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Flapple",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Appletun",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Three-Point Pass": [
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooloo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Elekid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mime Jr.",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bergmite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Absol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Swablu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Phantump",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golurk",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hattrem",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mimikyu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cryogonal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magmar",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Druddigon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dubwool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Heatmor",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Durant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bronzong",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Avalugg",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Claydol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electabuzz",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Galvantula",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Araquanid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Stony Wilderness": [
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pawniard",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gurdurr",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Ribombee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Eldegoss",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cottonee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Spritzee",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Swirlix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Ribombee",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Thievul",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dottler",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Togetic",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Barboach",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellos",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rhyhorn",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gurdurr",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Carkol",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gurdurr",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drilbur",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Boldore",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gurdurr",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Impidimp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ninjask",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ninjask",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cramorant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bonsly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Maractus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Zigzagoon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bronzor",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ninjask",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Machoke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxicroak",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ninjask",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bonsly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Maractus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Roggenrola",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Yamper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Rufflet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Vullaby",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ferroseed",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Croagunk",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scraggy",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Hatenna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Munna",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nickit",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cramorant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bonsly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubchoo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sneasel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Maractus",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Salandit",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Dewpider",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Toxel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pikachu",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tranquill",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sigilyph",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Tunnel to the Top": [
    {
      "name": "Zubat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Carbink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bagon",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gible",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clefairy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Audino",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Warm-Up Tunnel": [
    {
      "name": "Sandshrew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kangaskhan",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandshrew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kangaskhan",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandshrew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kangaskhan",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandshrew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kangaskhan",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandshrew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kangaskhan",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandshrew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kangaskhan",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandshrew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kangaskhan",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandshrew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kangaskhan",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sandshrew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cubone",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Kangaskhan",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Torkoal",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Watchtower Ruins": [
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Machop",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snover",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Grubbin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pidove",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cherubi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Golett",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Oddish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shuckle",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Gastly",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Duskull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Noibat",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Woobat",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Training Lowlands": [
    {
      "name": "Lillipup",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Corphish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Arrokuda",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Cramorant",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Carvanha",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Sharpedo",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pinsir",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Heracross",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pinsir",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Heracross",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Inkay",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pinsir",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Heracross",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pinsir",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Heracross",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pinsir",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Heracross",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Silicobra",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pinsir",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Heracross",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pinsir",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Heracross",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Fomantis",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pinsir",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Heracross",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Lillipup",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Shinx",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Tauros",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Miltank",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Scyther",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Pinsir",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Heracross",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Staryu",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "West Lake Axewell": [
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bounsweet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tyrogue",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ralts",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Nincada",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mudbray",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Delibird",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Baltoy",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pancham",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Joltik",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Shellder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Frillish",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chinchou",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Goldeen",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wishiwashi",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Klink",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lotad",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Seedot",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Budew",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Natu",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Krabby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Snorunt",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vanillite",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dwebble",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Vulpix",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Growlithe",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Bunnelby",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Purrloin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wooper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Electrike",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tympole",
      "games": [
        "sw",
        "sh"
      ]
    }
  ],
  "Workout Sea": [
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blipbug",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Happiny",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacruel",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Drifloon",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Jellicent",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Fletchinder",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Wingull",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Tentacool",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Mantyke",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Pelipper",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chinchou",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skrelp",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clauncher",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Gyarados",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Lanturn",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Dragalge",
      "games": [
        "sh"
      ]
    },
    {
      "name": "Clawitzer",
      "games": [
        "sw"
      ]
    },
    {
      "name": "Magikarp",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Remoraid",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Octillery",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Skwovet",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Applin",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Blissey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Ditto",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Exeggcute",
      "games": [
        "sw",
        "sh"
      ]
    },
    {
      "name": "Chansey",
      "games": [
        "sw",
        "sh"
      ]
    }
  ]
};
