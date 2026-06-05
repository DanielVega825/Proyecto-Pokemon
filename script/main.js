import { updateFavoritesList } from './render.js';
import { searchPokemon } from './search.js';
import { saveFavorite } from './favorites.js';

// Initialize events when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    const searchBtn = document.getElementById("searchBtn");
    const pokemonInput = document.getElementById("pokemonInput");

    searchBtn.addEventListener("click", () => searchPokemon());
    
    // Also search on Enter key
    pokemonInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            searchPokemon();
        }
    });

    // Initial render of favorites
    updateFavoritesList();
});