import { Drama } from '@/hooks/useDramas';

// Convert database drama to display format
export const convertDramaForDisplay = (drama: Drama, index: number) => {
  // Parse genres from comma-separated string
  const genres = drama.genre_names ? drama.genre_names.split(',').map(g => g.trim()) : ['Drama'];
  
  return {
    id: index + 1,
    title: drama.name,
    country: drama.country || 'Unknown',
    year: drama.aired ? parseInt(drama.aired.split('-')[0]) || 2020 : 2020,
    rating: drama.rating || 8.0,
    episodes: drama.num_episodes || 1,
    genre: genres,
    poster: drama.url || 'https://placehold.co/400x600?text=No+Image',
    description: drama.synopsis || 'No description available.',
    isPopular: (drama.rating || 0) >= 8.5,
    isRecent: drama.aired ? drama.aired.includes('202') : false
  };
};

export const getUniqueCountries = (dramas: Drama[]): string[] => {
  const countries = dramas.map(drama => drama.country).filter(Boolean) as string[];
  return ['All', ...Array.from(new Set(countries))];
};
