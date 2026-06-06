// don't use this


async function getPokemonByGameAndLocation() {
  const apiBase = 'https://pokeapi.co/api/v2';
  const games = ['sword', 'shield'];
  const pokemonByGameAndLocation = Object.fromEntries(games.map(game => [game, {}]));

  const listResponse = await fetch(`${apiBase}/location-area/?limit=10000`);
  if (!listResponse.ok) {
    throw new Error(`Failed to load location-area list: ${listResponse.status}`);
  }

  const listData = await listResponse.json();
  const locationAreas = listData.results;
  const concurrency = 12;
  const queue = [...locationAreas];
  const locationAreaDetails = [];

  async function worker() {
    while (queue.length) {
      const entry = queue.shift();
      try {
        const response = await fetch(entry.url);
        if (!response.ok) continue;
        const detail = await response.json();
        locationAreaDetails.push(detail);
      } catch (error) {
        console.warn('Skipping location-area due to fetch error:', entry.name, error);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));

  const normalizeName = name =>
    name
      .replace(/-/g, ' ')
      .replace(/\b[a-z]/g, char => char.toUpperCase());

  for (const area of locationAreaDetails) {
    const locationName = area.location?.name;
    if (!locationName) continue;

    const displayLocation = normalizeName(locationName);
    const encounteredPokemon = new Map();

    for (const encounter of area.pokemon_encounters || []) {
      const pokemonName = encounter.pokemon?.name;
      if (!pokemonName) continue;

      const versions = encounter.version_details?.map(detail => detail.version?.name).filter(Boolean) || [];
      const hasSword = versions.includes('sword');
      const hasShield = versions.includes('shield');
      if (!hasSword && !hasShield) continue;

      encounteredPokemon.set(pokemonName, { pokemonName, hasSword, hasShield });
    }

    if (!encounteredPokemon.size) continue;

    for (const { pokemonName, hasSword, hasShield } of encounteredPokemon.values()) {
      if (hasSword) {
        const swordLocations = pokemonByGameAndLocation.sword;
        swordLocations[displayLocation] = swordLocations[displayLocation] || [];
        if (!swordLocations[displayLocation].includes(pokemonName)) {
          swordLocations[displayLocation].push(pokemonName);
        }
      }
      if (hasShield) {
        const shieldLocations = pokemonByGameAndLocation.shield;
        shieldLocations[displayLocation] = shieldLocations[displayLocation] || [];
        if (!shieldLocations[displayLocation].includes(pokemonName)) {
          shieldLocations[displayLocation].push(pokemonName);
        }
      }
    }
  }

  for (const game of games) {
    for (const location of Object.keys(pokemonByGameAndLocation[game])) {
      pokemonByGameAndLocation[game][location].sort();
    }
  }

  return pokemonByGameAndLocation;
}

getPokemonByGameAndLocation()
  .then(pokemon => {
    window.pokemon = pokemon;
    console.log('pokemon', pokemon);
  })
  .catch(error => {
    console.error('Error loading Pokemon by game and location:', error);
  });