Copilot prompt 1:

Write a function that uses pokeapi v2 to get Pokemon by game and location where they can be caught.
The function should output an object keyed by game and location, and it should be used like `pokemon[game][location]`.
- For games, only include Pokemon Sword and Shield. Do not include other games.
- Within the two games, use all locations where pokemon can be caught.

The object should have the following structure, but use the correct names and pokemon from the API.

```js
const pokemon = {
  "sword": {
    "Route 1": ['squirtle', 'charmander'],
    "Route 2": ['bulbasaur', 'charmander', 'magikarp'],
    "South Wild Area": ['gyarados', 'koffing'],
  },
  "shield": {
    "Route 1": ['squirtle', 'charmander'],
    "Route 2": ['goldeen', 'charmander'],
    "South Wild Area": ['gyarados', 'koffing'],
  },
};
```

Copilot prompt 2:

Update the function:
- `pokemon.sword` and `pokemon.shield` are working, but the locations are not populated in the object, so `pokemon['shield']['South Wild Area']` doesn't work. Fix that.
- Limit the data to English only.





Prompt for claude:

Write a javascript function that uses pokeapi v2 to get Pokemon by game and location where they can be caught.
The function should output an object keyed by game and location, and it should be used like `pokemon[game][location]`.
- For games, only include Pokemon Sword and Shield. Do not include other games.
- Within the two games, use all locations where pokemon can be caught.
- Results should be English only.
- Minimize the number of API calls.

The object should have the following structure, but use the correct names and pokemon from the API.

```js
const pokemon = {
  "sword": {
    "Route 1": ['squirtle', 'charmander'],
    "Route 2": ['bulbasaur', 'charmander', 'magikarp'],
    "South Wild Area": ['gyarados', 'koffing'],
  },
  "shield": {
    "Route 1": ['squirtle', 'charmander'],
    "Route 2": ['goldeen', 'charmander'],
    "South Wild Area": ['gyarados', 'koffing'],
  },
};
```


Prompt 2 for Claude:

Scrape https://pokemondb.net/location#tab=loc-galar to get a list of pokemon by location within Galar.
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

Follow-up:

The scraper is not actually finding any pokemon. Here is some help. The data rows are in  `<tr>`  elements. The pokemon names are in elements with the selector `.ent-name`. If a given row has an element with `.cell-loc-game-Sw8`, then `'sw'` can be added to the games array for that row. f a given row has an element with `.cell-loc-game-Sh8`, then `'sh'` can be added to the games array for that row.



Scraper prompt in copilot:

Write a nodejs puppeteer script to scrape the links on https://pokemondb.net/location#tab=loc-galar to get a list of pokemon by location within Galar. The location links can be found with `document.querySelectorAll('#loc-galar a[href]')`.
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

On each location page, the data rows are in  `<tr>`  elements. The pokemon names are in elements with the selector `.ent-name`. If a given row has an element with `.cell-loc-game-Sw8`, then `'sw'` can be added to the games array for that row. f a given row has an element with `.cell-loc-game-Sh8`, then `'sh'` can be added to the games array for that row.
