// script.js — Frontend logic for Travel Explorer (talks to the Express API)

const destinationGrid = document.getElementById('destinationGrid');
const favoritesGrid = document.getElementById('favoritesGrid');
const emptyFavMsg = document.getElementById('emptyFavMsg');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterButtons = document.querySelectorAll('.filter-btn');

let allDestinations = [];
let favoriteIds = new Set();
let activeCategory = 'all';

// ---------- Card builder ----------
function createCard(dest) {
  const isSaved = favoriteIds.has(dest.id);
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <img src="${dest.image}" alt="${dest.name}" loading="lazy" />
    <div class="card-body">
      <p class="country">${dest.country}</p>
      <h3>${dest.name}</h3>
      <p class="desc">${dest.description}</p>
      <div class="card-footer">
        <span class="tag">${dest.category}</span>
        <button class="fav-btn ${isSaved ? 'saved' : ''}" data-id="${dest.id}">
          ${isSaved ? '♥ Saved' : '♡ Save'}
        </button>
      </div>
    </div>
  `;
  card.querySelector('.fav-btn').addEventListener('click', () => toggleFavorite(dest.id));
  return card;
}

// ---------- Render helpers ----------
function renderDestinations() {
  destinationGrid.innerHTML = '';
  const filtered = activeCategory === 'all'
    ? allDestinations
    : allDestinations.filter(d => d.category === activeCategory);

  if (filtered.length === 0) {
    destinationGrid.innerHTML = '<p class="empty-msg">No destinations found.</p>';
    return;
  }
  filtered.forEach(dest => destinationGrid.appendChild(createCard(dest)));
}

async function renderFavorites() {
  const res = await fetch('/api/favorites');
  const favs = await res.json();
  favoriteIds = new Set(favs.map(f => f.id));

  favoritesGrid.innerHTML = '';
  if (favs.length === 0) {
    favoritesGrid.appendChild(emptyFavMsg);
    return;
  }
  favs.forEach(dest => favoritesGrid.appendChild(createCard(dest)));
}

// ---------- API actions ----------
async function fetchDestinations(search = '') {
  const url = search ? `/api/destinations?search=${encodeURIComponent(search)}` : '/api/destinations';
  const res = await fetch(url);
  allDestinations = await res.json();
  renderDestinations();
}

async function toggleFavorite(id) {
  if (favoriteIds.has(id)) {
    await fetch(`/api/favorites/${id}`, { method: 'DELETE' });
  } else {
    await fetch(`/api/favorites/${id}`, { method: 'POST' });
  }
  await renderFavorites();
  renderDestinations(); // refresh save buttons on explore grid too
}

// ---------- Event listeners ----------
searchBtn.addEventListener('click', () => fetchDestinations(searchInput.value.trim()));
searchInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') fetchDestinations(searchInput.value.trim());
});

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderDestinations();
  });
});

// ---------- Init ----------
(async function init() {
  await fetchDestinations();
  await renderFavorites();
  renderDestinations(); // re-render so save buttons reflect loaded favorites
})();
