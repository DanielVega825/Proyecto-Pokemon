import { saveFavorite, removeFavorite } from './favorites.js';
import { searchPokemon } from './search.js';

export function renderPokemon(pokemon) {
    const container = document.getElementById("resultado");
    
    // Map types to HTML badges
    const typesHtml = pokemon.tipos.map(tipo => 
        `<span class="type-badge ${tipo}">${tipo}</span>`
    ).join('');

    // Check if it's already a favorite
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    const isFav = favoritos.some(p => p.nombre === pokemon.nombre);
    
    const btnText = isFav ? "Quitar del Equipo" : "Añadir al Equipo";
    const btnIcon = isFav ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>` : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;

    container.innerHTML = `
        <div class="pokemon-card">
            <div class="pokemon-image-container">
                <img src="${pokemon.imagen}" alt="${pokemon.nombre}" class="pokemon-img">
            </div>
            <div class="pokemon-info">
                <span class="pokemon-id">#${pokemon.id.toString().padStart(3, '0')}</span>
                <h2 class="pokemon-name">${pokemon.nombre}</h2>
                <div class="pokemon-types">
                    ${typesHtml}
                </div>
                <button id="btnToggleFav" class="btn-primary" style="${isFav ? 'background: #333;' : ''}">
                    ${btnIcon} ${btnText}
                </button>
            </div>
        </div>
    `;

    document.getElementById("btnToggleFav").addEventListener("click", () => {
        if (isFav) {
            removeFavorite(pokemon.nombre);
        } else {
            saveFavorite();
        }
        // Re-render to update button state
        renderPokemon(pokemon);
    });
}

export function renderError(nombre) {
    const container = document.getElementById("resultado");
    container.innerHTML = `
        <div class="empty-state">
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokeball" class="pokeball-icon" style="filter: grayscale(1);">
            <p>¡Ups! No pudimos encontrar a <strong>"${nombre}"</strong>.</p>
            <p style="font-size: 0.9em; margin-top: 0.5rem;">Verifica el nombre o número e intenta de nuevo.</p>
        </div>
    `;
}

export function renderLoader() {
    const container = document.getElementById("resultado");
    container.innerHTML = `
        <div class="loader-container">
            <div class="pokeball-spinner"></div>
            <p style="color: var(--text-muted); font-weight: 600;">Buscando en la Pokédex...</p>
        </div>
    `;
}

export function updateFavoritesList() {
    let favoritos = localStorage.getItem("favoritos");
    favoritos = favoritos ? JSON.parse(favoritos) : [];

    const contenedor = document.getElementById("favoritos");
    const countSpan = document.getElementById("favCount");
    
    if (!contenedor) return;

    if (countSpan) {
        countSpan.textContent = `${favoritos.length}/6`;
    }

    contenedor.innerHTML = "";

    if (favoritos.length === 0) {
        contenedor.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; padding: 2rem 0;">
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokeball" class="pokeball-icon">
                <p>Aún no tienes Pokémon en tu equipo.</p>
            </div>
        `;
        return;
    }

    favoritos.forEach(pokemon => {
        const div = document.createElement("div");
        div.className = "fav-card";
        
        div.innerHTML = `
            <button class="btn-remove-fav" data-name="${pokemon.nombre}" title="Eliminar">&times;</button>
            <img src="${pokemon.imagen}" alt="${pokemon.nombre}" class="fav-img">
            <p class="fav-name">${pokemon.nombre}</p>
        `;

        // Click on the card to search that pokemon again
        div.addEventListener("click", (e) => {
            // Prevent search if clicking the delete button
            if(e.target.classList.contains('btn-remove-fav')) return;
            searchPokemon(pokemon.nombre);
        });

        // Click to remove
        div.querySelector('.btn-remove-fav').addEventListener("click", (e) => {
            e.stopPropagation();
            removeFavorite(pokemon.nombre);
        });

        contenedor.appendChild(div);
    });
}