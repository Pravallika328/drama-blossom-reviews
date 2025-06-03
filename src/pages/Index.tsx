import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, Play, Users, Search, X, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import HeroHeader from '@/components/HeroHeader';
import AuthModal from '@/components/AuthModal';
import { useDramas } from '@/hooks/useDramas';
import { convertDramaForDisplay, getUniqueCountries } from '@/utils/dramaUtils';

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
  isPopular?: boolean;
  isRecent?: boolean;
}

const Index = () => {
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayCount, setDisplayCount] = useState(8);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [watchlist, setWatchlist] = useState<Set<number>>(new Set());

  // Fetch dramas from Supabase
  const { data: dramasData, isLoading, error } = useDramas();

  // Convert database dramas to display format and filter by release year
  const dramas: DisplayDrama[] = useMemo(() => {
    if (!dramasData) return [];
    
    return dramasData
      .map((drama, index) => convertDramaForDisplay(drama, index))
      .filter(drama => drama.year > 2020); // Only show dramas released after 2020
  }, [dramasData]);

  // Get unique countries for filter (only from recent dramas)
  const countries = useMemo(() => {
    if (!dramasData) return ['All'];
    
    // Filter database dramas by year before getting countries
    const recentDramas = dramasData.filter(drama => {
      const year = drama.aired ? parseInt(drama.aired.split('-')[0]) || 2020 : 2020;
      return year > 2020;
    });
    
    return getUniqueCountries(recentDramas);
  }, [dramasData]);

  const filteredDramas = useMemo(() => {
    let filtered = dramas;

    // Filter by country
    if (selectedCountry !== 'All') {
      filtered = filtered.filter(drama => drama.country === selectedCountry);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(drama => 
        drama.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        drama.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase())) ||
        drama.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        drama.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return filtered;
  }, [dramas, selectedCountry, searchQuery]);

  const displayedDramas = filteredDramas.slice(0, displayCount);
  const hasMoreDramas = displayedDramas.length < filteredDramas.length;

  const loadMoreDramas = () => {
    setDisplayCount(prev => prev + 8);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is already handled by the useMemo effect
  };

  const openAuthModal = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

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
          
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Users className="w-4 h-4" />
              <span>1.2k reviews</span>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleWatchlist(drama.id);
                }}
                className={`h-8 w-8 transition-colors ${
                  watchlist.has(drama.id)
                    ? 'text-drama-pink hover:text-drama-pink-dark'
                    : 'text-gray-400 hover:text-drama-pink'
                }`}
              >
                <Heart className={`w-4 h-4 ${watchlist.has(drama.id) ? 'fill-current' : ''}`} />
              </Button>
            </div>
          </div>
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
      {/* Hero Header */}
      <HeroHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearch}
        onClearSearch={clearSearch}
      />

      {/* Header with Auth buttons */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-drama rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-lg font-bold bg-gradient-drama bg-clip-text text-transparent">
                DramaBlossom
              </h1>
            </Link>
            
            <nav className="hidden md:flex space-x-6">
              <Link
                to="/watchlist"
                className="flex items-center space-x-1 text-gray-700 hover:text-drama-purple font-medium transition-colors"
              >
              </Link>
            </nav>
            
            <div className="flex items-center space-x-3">
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Country Filter */}
        <div className="flex justify-center mb-8 sm:mb-12">
          <div className="flex flex-wrap gap-2 sm:gap-3 p-2 bg-white/70 backdrop-blur-sm rounded-full shadow-lg max-w-full overflow-x-auto">
            {countries.map((country) => (
              <Button
                key={country}
                variant={selectedCountry === country ? "default" : "ghost"}
                onClick={() => setSelectedCountry(country)}
                className={`rounded-full px-3 sm:px-6 py-2 font-medium transition-all duration-300 text-sm sm:text-base whitespace-nowrap ${
                  selectedCountry === country
                    ? 'bg-gradient-drama text-white shadow-lg'
                    : 'text-gray-600 hover:text-drama-purple hover:bg-drama-purple/10'
                }`}
              >
                {country}
              </Button>
            ))}
          </div>
        </div>

        {/* Recent Dramas Section */}
        <section>
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="w-1 h-6 sm:h-8 bg-gradient-drama rounded-full" />
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {searchQuery ? `Search Results (${filteredDramas.length})` : 'Recent Dramas (2021+)'}
            </h3>
          </div>
          
          {filteredDramas.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">😔</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Recent Dramas Found</h3>
              <p className="text-gray-500">
                {searchQuery
                  ? `No recent dramas (2021+) match "${searchQuery}". Try a different search term.`
                  : `No recent dramas available for ${selectedCountry}.`}
              </p>
              {searchQuery && (
                <Button
                  onClick={clearSearch}
                  className="mt-4 bg-gradient-drama text-white font-semibold px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300"
                >
                  Clear Search
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {displayedDramas.map((drama) => (
                  <Link key={drama.id} to={`/drama/${drama.id}`}>
                    <DrameCard drama={drama} />
                  </Link>
                ))}
              </div>
              
              {/* Load More Button */}
              {hasMoreDramas && (
                <div className="text-center mt-8 sm:mt-12">
                  <Button
                    onClick={loadMoreDramas}
                    size="lg"
                    className="bg-gradient-drama text-white font-semibold px-6 sm:px-8 py-3 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
                  >
                    Load More Recent Dramas
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
};

export default Index;
