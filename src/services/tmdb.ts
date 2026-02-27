import axios from 'axios';

// Using TMDB demo API key for testing - users should replace with their own
// Get your own API key from https://www.themoviedb.org/settings/api
const API_KEY = 'e8080576';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Mock data for when API is unavailable
export const mockMovies = [
  { id: 1, title: "Stranger Things", name: "Stranger Things", poster_path: "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg", backdrop_path: "/56v2KjBlU4XaOv9rVYEQypROD7P.jpg" },
  { id: 2, title: "The Witcher", name: "The Witcher", poster_path: "/cZ0d3rtvXPVvuiX22sP79K3HmjZ.jpg", backdrop_path: "/jBJWaqoSCiARWtfV0GlqHrcdidd.jpg" },
  { id: 3, title: "Money Heist", name: "Money Heist", poster_path: "/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg", backdrop_path: "/gFZriCkpJYsApPZEF3jhxL4yLzG.jpg" },
  { id: 4, title: "Dark", name: "Dark", poster_path: "/apbrbWs8M9lyOpJYU5WXrFku1Jd.jpg", backdrop_path: "/3lBDg3i6nnwR8i9xm5ssZTvn1ey.jpg" },
  { id: 5, title: "Black Mirror", name: "Black Mirror", poster_path: "/5UaYsGZOFhjFDwQh6GuLjjA1WlF.jpg", backdrop_path: "/6Lw54zxm6BAEKJeGlabyzzR5Juu.jpg" },
  { id: 6, title: "Ozark", name: "Ozark", poster_path: "/hNaBXkeYMe1XgLWh5p2TpUoH9HX.jpg", backdrop_path: "/81dH4Rx8NmfKsHzQ2Uj6h4t4tMV.jpg" },
  { id: 7, title: "Narcos", name: "Narcos", poster_path: "/rTmal9fDbwh5F0waol2hq35U4Tr.jpg", backdrop_path: "/mBDMN8pNZ4VBj3TGv9Kd5n2PvLy.jpg" },
  { id: 8, title: "The Crown", name: "The Crown", poster_path: "/1M876KPJZ2PUvJ4jhp6j8Nv3p22.jpg", backdrop_path: "/u0XUBnqWlC6cNWrh8CZ7YgVl4HK.jpg" },
];

export const requests = {
  fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
  fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27`,
  fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99`,
};

const instance = axios.create({
  baseURL: BASE_URL,
});

export const getImageUrl = (path: string, size: string = 'original') => {
  if (!path) return 'https://via.placeholder.com/300x450?text=No+Image';
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export default instance;
