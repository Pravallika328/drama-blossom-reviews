
import { Drama } from '@/hooks/useDramas';

// Convert database drama to display format
export const convertDramaForDisplay = (drama: Drama, index: number) => {
  // Parse genres from comma-separated string
  const genres = drama.genre_names ? drama.genre_names.split(', ') : ['Drama'];
  
  // Generate a poster URL (you can replace with actual poster URLs later)
  const posterUrls = [
    "https://m.media-amazon.com/images/M/MV5BMzRiZWUyN2YtNDI4YS00NTg2LTg0OTgtMGI2ZjU4ODQ4Yjk3XkEyXkFqcGdeQXVyNTI5NjIyMw@@._V1_.jpg",
    "https://m.media-amazon.com/images/M/MV5BODJkZjEzYzgtNzQ5YS00ZmRjLWFkMzktODZjOGZmNGE5MjNlXkEyXkFqcGdeQXVyNjI4NDY5ODM@._V1_.jpg",
    "https://m.media-amazon.com/images/M/MV5BNTk0ZjVhMDAtZjc3Zi00ZmFmLWE5NmYtZjZmYzhkNzVhMzlkXkEyXkFqcGdeQXVyMjg0MTI5NzQ@._V1_.jpg",
    "https://i.mydramalist.com/2wo7w_4f.jpg",
    "https://m.media-amazon.com/images/M/MV5BZmUwMGI4M2QtYmRlYy00NDQ1LThjNDAtYTI4NDNiNDg5MDViXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_.jpg",
    "https://i.mydramalist.com/1Ej4O_4f.jpg",
    "https://i.mydramalist.com/48PX2_4f.jpg",
    "https://i.mydramalist.com/vKz1x_4f.jpg"
  ];

  return {
    id: index + 1,
    title: drama.name,
    country: drama.country || 'Unknown',
    year: drama.aired ? parseInt(drama.aired.split('-')[0]) || 2020 : 2020,
    rating: drama.rating || 8.0,
    episodes: drama.num_episodes || 1,
    genre: genres,
    poster: posterUrls[index % posterUrls.length],
    description: drama.synopsis || 'No description available.',
    isPopular: (drama.rating || 0) >= 8.5,
    isRecent: drama.aired ? drama.aired.includes('202') : false
  };
};

export const getUniqueCountries = (dramas: Drama[]): string[] => {
  const countries = dramas.map(drama => drama.country).filter(Boolean) as string[];
  return ['All', ...Array.from(new Set(countries))];
};
