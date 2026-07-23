const movies = [
  { title: "The Boss Baby", year: 2008, rating: 9.0, genre: "Action" },
  { title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi" },
  { title: "Pulp Fiction", year: 1994, rating: 8.9, genre: "Crime" },
  { title: "The Shawshank Redemption", year: 1994, rating: 9.3, genre: "Drama" },
  { title: "Interstellar", year: 2014, rating: 8.6, genre: "Sci-Fi" },
  { title: "Spirited Away", year: 2001, rating: 8.6, genre: "Animation" },
  { title: "The Godfather", year: 1972, rating: 9.2, genre: "Crime" },
  { title: "Fight Club", year: 1999, rating: 8.8, genre: "Drama" },
  { title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi" },
  { title: "Gladiator", year: 2000, rating: 8.5, genre: "Action" },
  { title: "Frozen", year: 2018, rating: 8.4, genre: "Animation" },
  { title: "Inside-Out", year: 2019, rating: 8.4, genre: "Action" },
  { title: "Raponzel", year: 2014, rating: 8.5, genre: "Drama" },
  { title: "Snow-White", year: 2019, rating: 8.5, genre: "Drama" },
  { title: "Mininus", year: 1995, rating: 8.6, genre: "Crime" },
  { title: "WALL-E", year: 2008, rating: 8.4, genre: "Animation" },
  { title: "Mad Max: Fury Road", year: 2015, rating: 8.1, genre: "Action" },
  { title: "Blade Runner 2049", year: 2017, rating: 8.0, genre: "Sci-Fi" },
  { title: "Goodfellas", year: 1990, rating: 8.7, genre: "Crime" },
  { title: "The Lion King", year: 1994, rating: 8.5, genre: "Animation" },
  { title: "Forrest Gump", year: 1994, rating: 8.8, genre: "Drama" }
];

let isSortedByRating = false;

const container = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const topRatedBtn = document.getElementById("topRatedBtn");

function renderMovies(movieList) {
  if (movieList.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-slate-400 py-8">No movies found matching your criteria.</p>`;
    return;
  }

  container.innerHTML = movieList
    .map(movie => 
      `<div class="bg-slate-800 border border-slate-700 hover:border-purple-500 transition-all rounded-xl p-5 flex flex-col justify-between shadow-md">
        <div>
          <div class="flex justify-between items-start mb-2">
            <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-900/60 text-purple-300 border border-purple-700">
              ${movie.genre}
            </span>
            <span class="text-xs font-semibold text-slate-400">
              ${movie.year}
            </span>
          </div>
          <h2 class="text-lg font-bold text-slate-100 mb-1">${movie.title}</h2>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-700/60 flex justify-between items-center text-sm">
          <span class="text-slate-400">Rating</span>
          <span class="font-bold text-amber-400">★ ${movie.rating}</span>
        </div>
      </div>`
    )
    .join("");
}

function applyFilters() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedGenre = genreFilter.value;

  let filtered = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
    const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  if (isSortedByRating) {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

  renderMovies(filtered);
}

searchInput.addEventListener("input", applyFilters);
genreFilter.addEventListener("change", applyFilters);
topRatedBtn.addEventListener("click", () => {
  isSortedByRating = !isSortedByRating;
  topRatedBtn.classList.toggle("bg-amber-600");
  topRatedBtn.classList.toggle("bg-purple-600");
  topRatedBtn.innerHTML = isSortedByRating ? "⚡ Default Order" : "⭐ Top Rated First";
  applyFilters();
}
);
renderMovies(movies);
function applyFilters() {

  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedGenre = genreFilter.value;

  let filtered = movies.filter(movie => {
    
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
    const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  if (isSortedByRating) {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

  renderMovies(filtered);
}