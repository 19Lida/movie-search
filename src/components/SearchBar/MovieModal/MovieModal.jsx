import React, { useEffect, useState } from "react";
// import { getMovieDetailsApi } from "../../../api";
import "./MovieModal.css";

function MovieModal({ movie, onClose }) {
  // const [closing, setClosing] = useState(false);
  const [visible, setVisible] = useState(false);

  // Закриття по Esc
  useEffect(() => {
    setVisible(true);

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Плавне закриття з delay
  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300); // 300ms = час анімації
  };

  return (
    <div
      className={`modal-backdrop ${visible ? "fade-in" : "fade-out"}`}
      onClick={handleClose}
    >
      <div
        className={`modal ${visible ? "scale-in" : "scale-out"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={handleClose}>
          ❌
        </button>

        <div className="modal-content">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/150?text=No+Image"
            }
            alt={movie.Title}
            className="modal-poster"
            onError={(e) =>
              (e.target.src = "https://via.placeholder.com/150?text=No+Image")
            }
          />
        </div>
        <div className="modal-info">
          <h2>{movie.Title}</h2>
          <p>📅 {movie.Year}</p>
          <p>{movie.Plot}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
