const API_URL = "http://localhost:3000/movies";

const movieList = document.getElementById("movie-list");
const searchInput = document.getElementById("search-input");
const form = document.getElementById("add-movie-form");

let movies = [];

// SHOW MOVIES

function showMovies(list) {
    movieList.innerHTML = "";

    if (list.length === 0) {
        movieList.innerHTML = "<p>No movies found.</p>";
        return;
    }

    list.forEach(m => {
        movieList.innerHTML += `
            <div class="movie-item">
                <p><strong>${m.title}</strong> (${m.year}) - ${m.genre}</p>
                <button onclick="editMovie(${m.id}, '${m.title}', ${m.year}, '${m.genre}')">Edit</button>
                <button onclick="deleteMovie(${m.id})">Delete</button>
            </div>
        `;
    });
}

// GET MOVIES

function loadMovies() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            movies = data;
            showMovies(movies);
        });
}

loadMovies();

// SEARCH

searchInput.addEventListener("input", () => {
    const text = searchInput.value.toLowerCase();

    const filtered = movies.filter(m =>
        m.title.toLowerCase().includes(text) ||
        m.genre.toLowerCase().includes(text)
    );

    showMovies(filtered);
});

// ADD MOVIE

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newMovie = {
        title: document.getElementById("title").value,
        genre: document.getElementById("genre").value,
        year: Number(document.getElementById("year").value)
    };

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMovie)
    })
    .then(() => {
        form.reset();
        loadMovies();
    });
});

// UPDATE MOVIE

function editMovie(id, oldTitle, oldYear, oldGenre) {
    const title = prompt("New title:", oldTitle);
    const year = prompt("New year:", oldYear);
    const genre = prompt("New genre:", oldGenre);

    if (!title || !year || !genre) return;

    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id,
            title,
            year: Number(year),
            genre
        })
    })
    .then(() => loadMovies());
}

// ----------------- DELETE MOVIE -----------------
function deleteMovie(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => loadMovies());
}