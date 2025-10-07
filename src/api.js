import axios from "axios";
const API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_KEY;
export const searchMovies = async (query) => {
  const res = await axios.get(API_URL, {
    params: {
      s: query, // search
      apikey: API_KEY,
    },
  });
  return (await res).data;
};

// Деталі фільму
export const getMovieDetails = async (id) => {
  const res = await axios.get(API_URL, {
    params: {
      i: id,
      apikey: API_KEY,
    },
  });
  return res.data;
};
