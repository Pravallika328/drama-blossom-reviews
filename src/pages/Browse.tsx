
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Play, Star, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useDramas } from '@/hooks/useDramas';
import { convertDramaForDisplay } from '@/utils/dramaUtils';

interface DisplayDrama {
  id: number;
  title: string;
  country: string;
  year: number;
  rating: number;
  episodes: number;
  genre: string[];
  poster: string;
  description: string;
  category: string;
}

const Browse = () => {
  const [watchlist, setWatchlist] = useState<Set<number>>(new Set());

  // Fetch all dramas
  const { data: dramasResponse, isLoading, error } = useDramas({
    pageSize: 200, // Get more dramas to have better category selection
    sortBy: 'Popular'
  });

  // Group dramas by category and get top-rated in each
  const dramasByCategory = useMemo(() => {
    if (!dramasResponse?.data) return {};
    
    const dramas = dramasResponse.data.map((drama, index) => ({
      ...convertDramaForDisplay(drama, index),
      category: drama.category || 'Other'
    }));

    // Group by category
    const grouped = dramas.reduce((acc, drama) => {
      const category = drama.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(drama);
      return acc;
    }, {} as Record<string, DisplayDrama[]>);

    // Sort each category by rating and take top 6
    Object.keys(grouped).forEach(category => {
      grouped[category] = grouped[category]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);
    });

    return grouped;
  }, [dramasResponse]);

  const toggleWatchlist = (dramaId: number) => {
    setWatchlist(prev => {
      const newWatchlist = new Set(prev);
      if (newWatchlist.has(dramaId)) {
        newWatchlist.delete(dramaId);
      } else {
        newWatchlist.add(dramaId);
      }
      return newWatchlist;
    });
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating / 2);
    const hasHalfStar = rating % 2 >= 1;
    
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < fullStars
                ? 'fill-yellow-400 text-yellow-400'
                : i === fullStars && hasHalfStar
                ? 'fill-yellow-400/50 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-sm font-medium text-gray-700">{rating}</span>
      </div>
    );
  };

  const DrameCard = ({ drama }: { drama: DisplayDrama }) => (
    <Card className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white/80 backdrop-blur-sm border-0 shadow-lg overflow-hidden">
      <div className="relative">
        <img
          src={drama.poster}
          alt={drama.title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/90 text-gray-800 font-medium">
            {drama.country}
          </Badge>
        </div>
        <div className="absolute top-4 left-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWatchlist(drama.id);
            }}
            className={`h-8 w-8 rounded-full backdrop-blur-sm transition-all duration-300 ${
              watchlist.has(drama.id)
                ? 'bg-drama-pink text-white'
                : 'bg-black/30 text-white hover:bg-drama-pink'
            }`}
          >
            <Heart className={`w-4 h-4 ${watchlist.has(drama.id) ? 'fill-current' : ''}`} />
          </Button>
        </div>
        <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <Button
            size="sm"
            className="w-full bg-drama-pink hover:bg-drama-pink-dark text-white"
          >
            <Play className="w-4 h-4 mr-2" />
            Watch Now
          </Button>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="space-y-3">
          <div>
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-drama-purple transition-colors">
              {drama.title}
            </h3>
            <p className="text-sm text-gray-600">{drama.year} • {drama.episodes} episodes</p>
          </div>
          
          {renderStars(drama.rating)}
          
          <div className="flex flex-wrap gap-1">
            {drama.genre.slice(0, 2).map((genre) => (
              <Badge
                key={genre}
                variant="outline"
                className="text-xs border-drama-purple text-drama-purple"
              >
                {genre}
              </Badge>
            ))}
          </div>
          
          <p className="text-sm text-gray-600 line-clamp-2">
            {drama.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-drama-pink mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading dramas...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😞</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Failed to Load Dramas</h3>
          <p className="text-gray-500">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-drama rounded-full flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-drama bg-clip-text text-transparent">
                DramaBlossom
              </h1>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Home</Link>
              <Link to="/browse" className="text-drama-purple font-medium">Browse</Link>
              <Link to="/explore" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Explore</Link>
              <Link to="/watchlist" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Watchlist</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Browse by Category</h1>
          <p className="text-xl text-gray-600">Discover top-rated dramas in each category</p>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {Object.entries(dramasByCategory).map(([category, dramas]) => (
            <section key={category}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-drama rounded-full" />
                <h2 className="text-3xl font-bold text-gray-900">
                  {category} - Top Rated
                </h2>
                <Badge className="bg-drama-pink text-white">
                  {dramas.length} shows
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                {dramas.map((drama) => (
                  <Link key={drama.id} to={`/drama/${drama.id}`}>
                    <DrameCard drama={drama} />
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {Object.keys(dramasByCategory).length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎭</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No dramas found</h3>
            <p className="text-gray-500 mb-6">Unable to load drama categories at this time</p>
            <Link to="/">
              <Button className="bg-gradient-drama text-white font-semibold px-8 py-3 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Back to Home
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;
