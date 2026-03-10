const API_BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemonData = async (limit = 151) => {
    try {
        // 1. Fetch initial list of Pokémon
        const response = await fetch(`${API_BASE_URL}/pokemon?limit=${limit}`);
        if (!response.ok) {
            throw new Error('Failed to fetch Pokémon list');
        }
        const data = await response.json();

        // 2. Fetch details for each Pokémon
        const detailedPokemonPromises = data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            if (!res.ok) {
                throw new Error(`Failed to fetch details for ${pokemon.name}`);
            }
            const details = await res.json();

            // 3. Fetch species for Flavor Text and Genera
            const speciesRes = await fetch(`${API_BASE_URL}/pokemon-species/${pokemon.name}`);
            let flavorText = "No description available.";
            let genera = "Unknown Pokémon";

            if (speciesRes.ok) {
                const speciesData = await speciesRes.json();

                // Get english flavor text
                const englishFlavor = speciesData.flavor_text_entries.find(
                    entry => entry.language.name === 'en' && entry.version.name === 'firered'
                ) || speciesData.flavor_text_entries.find(entry => entry.language.name === 'en');

                if (englishFlavor) {
                    flavorText = englishFlavor.flavor_text.replace(/\f/g, ' ').replace(/\n/g, ' ');
                }

                // Get english genera (e.g. "Seed Pokémon")
                const englishGenera = speciesData.genera.find(g => g.language.name === 'en');
                if (englishGenera) {
                    genera = englishGenera.genus;
                }
            }

            // Extract only the necessary data including new v2 features
            return {
                id: details.id,
                name: details.name,
                image: details.sprites.other['official-artwork'].front_default || details.sprites.front_default,
                types: details.types.map(t => t.type.name),
                stats: details.stats.map(s => ({
                    name: s.stat.name,
                    value: s.base_stat
                })),
                height: details.height / 10, // Convert to meters
                weight: details.weight / 10, // Convert to kg
                cry: details.cries?.latest || '',
                flavorText,
                genera,
            };
        });

        const detailedPokemonList = await Promise.all(detailedPokemonPromises);
        return detailedPokemonList;

    } catch (error) {
        console.error("Error fetching Pokémon:", error);
        throw error;
    }
};
