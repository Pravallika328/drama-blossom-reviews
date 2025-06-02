
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Drama {
  name: string;
  category: string | null;
  country: string | null;
  num_episodes: number | null;
  aired: string | null;
  orginal_network: string | null;
  duration: string | null;
  watchers: string | null;
  director: string | null;
  screenwriter: string | null;
  rating: number | null;
  num_raters: string | null;
  cast_names: string | null;
  genre_names: string | null;
  tag_names: string | null;
  synopsis: string | null;
  url: string | null;
}

export const useDramas = () => {
  return useQuery({
    queryKey: ['dramas'],
    queryFn: async () => {
      console.log('Fetching dramas from Supabase...');
      const { data, error } = await supabase
        .from('asiandramas')
        .select('*')
        .order('rating', { ascending: false });

      if (error) {
        console.error('Error fetching dramas:', error);
        throw error;
      }

      console.log('Fetched dramas:', data);
      return data as Drama[];
    },
  });
};
