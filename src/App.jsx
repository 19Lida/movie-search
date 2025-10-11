import { useState, useEffect } from "react";
import "./App.css";
import MovieModal from "./components/SearchBar/MovieModal/MovieModal.jsx";
import SearchBar from "./components/SearchBar/SearchBar.jsx";
import { searchMovies, getMovieDetails } from "./api.js";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(false);
  const [visiblePlaceholder, setVisiblePlaceholder] = useState(false);
 
  useEffect(() => {
    document.body.style.overflow = selectedMovie ? "hidden" : "auto";
  }, [selectedMovie]);
  // Пошук фільмів
  const handleSearch = async () => {
    if (!query.trim()) {
      setMovies([]);
      setError("Введіть назву для пошуку"); 
      setShowPlaceholder(false);
      return;
    }
   
    try {
      setLoading(true);
      const data = await searchMovies(query);
   
      if (data.Response === "True") {
        setMovies(data.Search || []);
        setError(null);
      } else {
        setMovies([]);
        setError("Фільм не знайдено 😢");
        setShowPlaceholder(true);
      }
    } catch (err) {
      console.error("Помилка запиту:", err);
      setMovies([]);
      setError("Сталася помилка при запиті");
    } finally {
      setLoading(false);
     
    }
  };
  //  Відкриття модалки
  const handleOpenMovie = async (id) => { 
    try {
      setLoading(true);
      const data = await getMovieDetails(id);
      setSelectedMovie(data);
    } catch (err) {
      console.error("Помилка деталей:", err);
    } finally {
      setLoading(false);
    }
  };
  // коли користувач починає новий ввод — плавно ховаємо заглушку
  useEffect(() => {
    if (query.trim() === "") {
      setShowPlaceholder(false);
      setError("");
    }
  }, [query]);

  useEffect(() => {
    if (showPlaceholder) {
      setVisiblePlaceholder(true);
    } else if (visiblePlaceholder) {
      const timeout = setTimeout(() => setVisiblePlaceholder(false), 400);
      return () => clearTimeout(timeout);
    }
  }, [showPlaceholder,visiblePlaceholder]);

  return (
    <div className="app">
       <h1 className="title">🎬 Movie Search App</h1>
      {/* Пошуковий інпут */}
      <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />
      {(selectedMovie || loading) && <div className="overlay active"></div>}
      {loading && <p className="loader">⏳ Завантаження...</p>}
     
      {/* Головна секція з фільмами */}
      <div className="movie-list">
        {/* Якщо є результати */}
        {movies.length > 0
          ? movies.map((movie) => (
              <div
                key={movie.imdbID}
                className="movie-card"
                onClick={() => handleOpenMovie(movie.imdbID)}
              >
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://via.placeholder.com/150?text=No+Image"
                  }
                  alt={movie.Title}
                />
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
              </div>
            ))
          : visiblePlaceholder && (
              <div
                className={`placeholder centered ${
                  showPlaceholder ? "visible" : "hidden"
                }`}
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3062/3062634.png"
                  alt="Нічого не знайдено"
                  className="placeholder-img"
                />
                <p>{error}</p>
              </div>
            )}
      </div>
      {/* Модалка */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default App;
