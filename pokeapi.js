/**
 * Fetches all Pokémon catchable in Pokémon Sword and Shield,
 * organized by game version and location, using PokéAPI v2.
 *
 * Strategy (minimizing API calls):
 *  1. Fetch the Galar region to get all location URLs           — 1 call
 *  2. Fetch all locations in parallel                           — N calls (one per location)
 *  3. Collect every location-area URL and fetch them in parallel — M calls (one per area)
 *  4. For each area, filter pokemon_encounters to sword / shield
 *     versions only and extract English location names.
 *
 * @returns {Promise<{sword: Object.<string, string[]>, shield: Object.<string, string[]>}>}
 */
async function getPokemonByGameAndLocation() {
  const BASE = "https://pokeapi.co/api/v2";
  const TARGET_VERSIONS = new Set(["sword", "shield"]);

  // ── Helper: fetch JSON with basic error handling ──────────────────────────
  async function fetchJSON(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return res.json();
  }

  // ── Helper: run promises in parallel batches to avoid rate-limiting ───────
  async function batchAll(items, asyncFn, batchSize = 20) {
    const results = [];
    for (let i = 0; i < items.length; i += batchSize) {
      const batch = items.slice(i, i + batchSize).map(asyncFn);
      results.push(...(await Promise.all(batch)));
    }
    return results;
  }

  // ── Step 1: Galar region → list of location URLs (1 API call) ────────────
  const galar = await fetchJSON(`${BASE}/region/galar`);
  const locationUrls = galar.locations.map((l) => l.url);

  // ── Step 2: Fetch every location in parallel (N calls) ───────────────────
  const locations = await batchAll(locationUrls, fetchJSON, 20);

  // ── Step 3: Collect all location-area URLs across every location ──────────
  // Each location has an `areas` array of { name, url } objects.
  const areaUrls = locations.flatMap((loc) => loc.areas.map((a) => a.url));

  // ── Step 4: Fetch every location-area in parallel (M calls) ──────────────
  const areas = await batchAll(areaUrls, fetchJSON, 20);

  // ── Step 5: Build result object ───────────────────────────────────────────
  const result = { sword: {}, shield: {} };

  for (const area of areas) {
    // Get the English display name for this area.
    // `names` is an array of { name, language: { name } } objects.
    const englishNameEntry = area.names.find(
      (n) => n.language.name === "en"
    );
    // Fall back to the slug name if no English translation exists.
    const locationName = englishNameEntry ? englishNameEntry.name : area.name;

    // `pokemon_encounters` is an array of:
    //   { pokemon: { name }, version_details: [{ version: { name }, ... }] }
    for (const encounter of area.pokemon_encounters) {
      const pokemonName = encounter.pokemon.name;

      for (const vd of encounter.version_details) {
        const version = vd.version.name; // e.g. "sword" | "shield" | "red" …
        if (!TARGET_VERSIONS.has(version)) continue;

        if (!result[version][locationName]) {
          result[version][locationName] = [];
        }

        // Avoid duplicates (a Pokémon can have multiple encounter methods
        // within the same area and version).
        if (!result[version][locationName].includes(pokemonName)) {
          result[version][locationName].push(pokemonName);
        }
      }
    }
  }

  // ── Step 6: Remove empty locations (areas with no Sword/Shield encounters) ─
  for (const version of TARGET_VERSIONS) {
    for (const loc of Object.keys(result[version])) {
      if (result[version][loc].length === 0) {
        delete result[version][loc];
      }
    }
  }

  return result;
}

// ── Example usage ─────────────────────────────────────────────────────────────
// Uncomment the block below to run this file directly with Node.js:
//
// (async () => {
//   console.log("Fetching Pokémon data… this may take a moment.");
//   const pokemon = await getPokemonByGameAndLocation();
//
//   // Print a summary
//   for (const [version, locations] of Object.entries(pokemon)) {
//     console.log(`\n=== ${version.toUpperCase()} ===`);
//     for (const [location, mons] of Object.entries(locations)) {
//       console.log(`  ${location}: ${mons.join(", ")}`);
//     }
//   }
// })();
