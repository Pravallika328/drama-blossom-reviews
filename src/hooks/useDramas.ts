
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

interface UseDramasParams {
  page?: number;
  pageSize?: number;
  searchQuery?: string;
  contentType?: string;
  region?: string;
  status?: string;
  sortBy?: string;
}

export const useDramas = (params: UseDramasParams = {}) => {
  const { 
    page = 1, 
    pageSize = 50, 
    searchQuery = '', 
    contentType = 'All',
    region = 'All Regions',
    status = 'All',
    sortBy = 'Popular'
  } = params;

  return useQuery({
    queryKey: ['dramas', page, pageSize, searchQuery, contentType, region, status, sortBy],
    queryFn: async () => {
      console.log('Fetching dramas from Supabase with params:', params);
      
      let query = supabase
        .from('asiandramas')
        .select('*', { count: 'exact' });

      // Apply search filter
      if (searchQuery) {
        query = query.or(`name.ilike.%${searchQuery}%,synopsis.ilike.%${searchQuery}%,cast_names.ilike.%${searchQuery}%,genre_names.ilike.%${searchQuery}%`);
      }

      // Apply content type filter
      if (contentType !== 'All') {
        query = query.eq('category', contentType);
      }

      // Apply region filter
      if (region !== 'All Regions') {
        query = query.eq('country', region);
      }

      // Apply status filter (based on aired date)
      if (status !== 'All') {
        const currentYear = new Date().getFullYear();
        if (status === 'Ongoing') {
          query = query.like('aired', `%${currentYear}%`);
        } else if (status === 'Completed') {
          query = query.not('aired', 'like', `%${currentYear}%`);
        }
      }

      // Apply sorting
      if (sortBy === 'Popular') {
        query = query.order('rating', { ascending: false });
      } else if (sortBy === 'Last Update') {
        query = query.order('aired', { ascending: false });
      } else if (sortBy === 'Release Date') {
        query = query.order('aired', { ascending: false });
      }

      // Apply pagination
      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) {
        console.error('Error fetching dramas:', error);
        throw error;
      }

      console.log('Fetched dramas:', data);
      return {
        data: data as Drama[],
        totalCount: count || 0,
        totalPages: Math.ceil((count || 0) / pageSize),
        currentPage: page
      };
    },
  });
};
