const API_KEY = '6db9ccf8'; 
const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#searchInput');
const moviesGrid = document.querySelector('#moviesGrid');
const sortSelect = document.querySelector('#sortSelect');
const spinner = document.querySelector('.loading__spinner');

let currentMovies = [];

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const searchTerm = searchInput.value.trim();
  fetchMovies(searchTerm);
})

async function fetchMovies(searchTerm) {
  spinner.classList.add('active');
  console.log("Showing the loading spinner -- it should be active");
  console.log(`Fetching movies for search term: ${searchTerm}`); 
  const movies = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`); 
  console.log("Fetched movies");
  const movieData = await movies.json(); 
  currentMovies = movieData.Search;
  moviesGrid.innerHTML = currentMovies.map(movie => movieHTML(movie)).join("");
  spinner.classList.remove('active');
}


function movieHTML(movie) { 
  return `<div class="movie-card">
          <img
            class="movie-card__img"
            src=${movie.Poster}
            alt=""
          >
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>`
}

sortSelect.addEventListener('change', (e) => {
  sortMovies(e.target.value);
});


async function sortMovies(sortedValue) {
  let sortedMovies = [...currentMovies]; // The ...before currentMovies is called a spread operator and basically makes a photocopy of currentMovies from which we can sort.

  if (sortedValue === 'a-z') {
    sortedMovies.sort((a,b) => a.Title.localeCompare(b.Title));
  } else if (sortedValue === 'z-a') {
    sortedMovies.sort((a,b) => b.Title.localeCompare(a.Title));
  } else if (sortedValue === 'newest') {
    sortedMovies.sort((a,b) => Number(b.Year) - Number(a.Year));
  } else if (sortedValue === 'oldest') {
    sortedMovies.sort((a,b) => Number(a.Year) - Number(b.Year)); 
  }

  moviesGrid.innerHTML = sortedMovies.map(movie => movieHTML(movie)).join("");
}
