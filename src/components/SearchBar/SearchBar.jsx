// import React, { useState } from "react";
// import { searchMovies } from "../../api";
import "../../App.css";
import { FaSearch } from "react-icons/fa";

// функція,яка відповідає за пошук в інпут
function SearchBar({ query, setQuery, onSearch }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Введіть назву фільму..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={onSearch}>
        <FaSearch />
      </button>
    </div>
  );
}

export default SearchBar;
