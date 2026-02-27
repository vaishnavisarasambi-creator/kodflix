import { useState, useEffect } from 'react';
import axios from '../../services/tmdb';
import { getImageUrl, mockMovies } from '../../services/tmdb';
import './Row.css';

interface Movie {
  id: number;
  poster_path: string;
  backdrop_path: string;
  title?: string;
  name?: string;
  original_name?: string;
}

interface RowProps {
  title: string;
  fetchUrl: string;
  isLargeRow?: boolean;
}

function Row({ title, fetchUrl, isLargeRow = false }: RowProps) {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const request = await axios.get(fetchUrl);
        setMovies(request.data.results);
      } catch (error) {
        console.error('Error fetching row data:', error);
        // Use mock data when API fails
        setMovies(mockMovies.map((m, i) => ({ ...m, id: m.id + title.length + i })));
      }
    }
    fetchData();
  }, [fetchUrl, title]);

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className={`row__poster ${isLargeRow && 'row__posterLarge'}`}
            src={getImageUrl(
              isLargeRow ? movie.poster_path : movie.backdrop_path,
              isLargeRow ? 'w500' : 'w300'
            )}
            alt={movie.name || movie.title || movie.original_name}
          />
        ))}
      </div>
    </div>
  );
}

export default Row;
