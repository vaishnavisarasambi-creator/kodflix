import { useState, useEffect } from 'react';
import axios from '../../services/tmdb';
import { requests, getImageUrl, mockMovies } from '../../services/tmdb';
import './Banner.css';

interface Movie {
  backdrop_path: string;
  title?: string;
  name?: string;
  original_name?: string;
  overview: string;
}

function Banner() {
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const request = await axios.get(requests.fetchNetflixOriginals);
        setMovie(
          request.data.results[
            Math.floor(Math.random() * request.data.results.length - 1)
          ]
        );
      } catch (error) {
        console.error('Error fetching banner data:', error);
        // Use mock data when API fails
        const randomMock = mockMovies[Math.floor(Math.random() * mockMovies.length)];
        setMovie({
          ...randomMock,
          overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl."
        });
      }
    }
    fetchData();
  }, []);

  function truncate(str: string | undefined, n: number): string {
    if (!str) return '';
    return str.length > n ? str.substring(0, n - 1) + '...' : str;
  }

  return (
    <header
      className="banner"
      style={{
        backgroundSize: 'cover',
        backgroundImage: `url("${movie ? getImageUrl(movie.backdrop_path, 'original') : ''}")`,
        backgroundPosition: 'center center',
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        <div className="banner__buttons">
          <button className="banner__button banner__buttonPlay">Play</button>
          <button className="banner__button banner__buttonMyList">My List</button>
        </div>
        <h1 className="banner__description">
          {truncate(movie?.overview, 150)}
        </h1>
      </div>
      <div className="banner--fadeBottom" />
    </header>
  );
}

export default Banner;
