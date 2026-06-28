const API_URL = 'https://imdb236.p.rapidapi.com/api/imdb/top250-movies';

const API_OPTIONS = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': '987ed01a89msh9efd451162e6fcdp1d9fd9jsndd5bd214a456', // ⚠️ Move to backend before deploying to production
    'x-rapidapi-host': 'imdb236.p.rapidapi.com'
  }
};

let allMovies = []; // Cache fetched movies for filtering

// Fetch movies from the API
async function fetchMovies() {
  const response = await fetch(API_URL, API_OPTIONS);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

// Render a list of movies to the container
function renderMovies(movies) {
  const container = document.getElementById('movies-container');
  container.innerHTML = '';

  if (!movies || movies.length === 0) {
    container.innerHTML = '<p>No movies found.</p>';
    return;
  }

  movies.slice(0, 12).forEach(movie => {
    const movieCard = document.createElement('div');
    movieCard.className = 'movie-card';

    const img = document.createElement('img');
    img.src = movie.image || 'https://dummyimage.com/300x450/000/fff&text=No+Image';
    img.alt = movie.title || 'Movie poster';

    const title = document.createElement('h3');
    title.textContent = movie.title || 'Unknown Title';

    const rating = document.createElement('p');
    rating.textContent = `⭐ ${movie.rating || 'N/A'}`;

    const link = document.createElement('a');
    link.href = `https://www.imdb.com/title/${movie.id}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View on IMDb';

    movieCard.appendChild(img);
    movieCard.appendChild(title);
    movieCard.appendChild(rating);
    movieCard.appendChild(link);

    container.appendChild(movieCard);
  });
}

// Filter movies by genre keyword (for nav buttons)
function filterMovies(genre) {
  if (!genre) {
    renderMovies(allMovies);
    return;
  }

  const filtered = allMovies.filter(movie =>
    movie.genre?.toLowerCase().includes(genre.toLowerCase()) ||
    movie.title?.toLowerCase().includes(genre.toLowerCase())
  );

  renderMovies(filtered);
}

// Set up genre filter buttons
function setupFilterButtons() {
  const buttons = document.querySelectorAll('#button button');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active state
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const genre = btn.textContent.trim();
      filterMovies(genre);
    });
  });
}

// Set up search input
function setupSearch() {
  const searchInput = document.querySelector('.search-input');
  const searchButton = document.querySelector('.search-button');

  function doSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      renderMovies(allMovies);
      return;
    }

    const results = allMovies.filter(movie =>
      movie.title?.toLowerCase().includes(query)
    );
    renderMovies(results);
  }

  searchButton.addEventListener('click', doSearch);
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') doSearch();
  });
}

// Main init
async function init() {
  const container = document.getElementById('movies-container');
  container.innerHTML = '<p>Loading movies...</p>';

  try {
    allMovies = await fetchMovies();
    renderMovies(allMovies);
    setupFilterButtons();
    setupSearch();
  } catch (error) {
    console.error('Error loading movies:', error);
    container.innerHTML = '<p>Failed to load movies. Connect to the internet and try again.</p>';
  }
}

document.addEventListener('DOMContentLoaded', init);
