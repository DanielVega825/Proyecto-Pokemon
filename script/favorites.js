import { updateFavoritesList, renderPokemon } from "./render.js";
import { pokemonActual } from "./search.js";

export function saveFavorite() {
    if (!pokemonActual) {
        alert("Primero busca un pokémon");
        return;
    }

    let texto = localStorage.getItem("favoritos");
    let lista = JSON.parse(texto) || [];

    let yaExiste = lista.find(p => p.nombre === pokemonActual.nombre);
    
    if (yaExiste) {
        return; // Already in favorites
    }

    // Limit to 6 to simulate a Pokemon team
    if (lista.length >= 6) {
        alert("¡Tu equipo Pokémon ya está lleno (máximo 6)! Elimina uno para agregar otro.");
        return;
    }

    lista.push(pokemonActual);
    localStorage.setItem("favoritos", JSON.stringify(lista));
    updateFavoritesList();
}

export function removeFavorite(nombre) {
    let texto = localStorage.getItem("favoritos");
    let lista = JSON.parse(texto) || [];
    
    lista = lista.filter(p => p.nombre !== nombre);
    localStorage.setItem("favoritos", JSON.stringify(lista));
    updateFavoritesList();
    
    // Re-render currently displayed pokemon to update the button state
    if (pokemonActual && pokemonActual.nombre === nombre) {
        renderPokemon(pokemonActual);
    }
}