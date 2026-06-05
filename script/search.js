import { renderPokemon, renderError, renderLoader } from './render.js';

export let pokemonActual = null;

export async function searchPokemon(query = null) {
    const input = document.getElementById("pokemonInput");
    
    // Support searching by explicit query or by input field
    let nombre = query || input.value.trim().toLowerCase();

    if (!nombre) {
        return;
    }

    renderLoader();

    try {
        // Updated logic using async/await and robust error handling
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Extract relevant data, preferring high-res official artwork
        pokemonActual = {
            id: data.id,
            nombre: data.name,
            imagen: data.sprites.other['official-artwork'].front_default || data.sprites.front_default,
            tipos: data.types.map(t => t.type.name)
        };

        renderPokemon(pokemonActual);
        
        // Update input field if search came from a click on a favorite
        if (query) {
            input.value = data.name;
        }

    } catch (error) {
        console.error("Error al buscar el Pokémon:", error);
        renderError(nombre);
        pokemonActual = null;
    }
}