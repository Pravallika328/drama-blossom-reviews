import { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, Heart, Play, Users, Search, Menu, X, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import HeroHeader from '@/components/HeroHeader';
import AuthModal from '@/components/AuthModal';
import { useDramas } from '@/hooks/useDramas';
import { convertDramaForDisplay, getUniqueCountries } from '@/utils/dramaUtils';
import { getWatchlistFromCookie, saveWatchlistToCookie, hasCookieConsent } from '@/utils/cookieUtils';
import { CookieConsent } from '@/components/CookieConsent';
import { useToast } from '@/hooks/use-toast';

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
  
  const navigate = useNavigate();
  const { toast } = useToast();

  // Load watchlist from cookie on component mount
  useEffect(() => {
    const savedWatchlist = getWatchlistFromCookie();
    setWatchlist(savedWatchlist);
  }, []);

  // Fetch dramas from Supabase without search for home page
  const { data: dramasResponse, isLoading, error } = useDramas({
    pageSize: 100
  });

  // Convert database dramas to display format and filter by release year
  const dramas: DisplayDrama[] = useMemo(() => {
    if (!dramasResponse?.data) return [];
    
    return dramasResponse.data
      .map((drama, index) => convertDramaForDisplay(drama, index))
      .filter(drama => drama.year > 2020); // Only show dramas released after 2020
  }, [dramasResponse]);

  // Get unique countries for filter (only from recent dramas)
  const countries = useMemo(() => {
    if (!dramas.length) return ['All'];
    
    // Use the already filtered dramas array instead of processing dramasData again
    const countryList = dramas.map(drama => drama.country).filter(Boolean);
    return ['All', ...Array.from(new Set(countryList))];
  }, [dramas]);

  const filteredDramas = useMemo(() => {
    let filtered = dramas;

    // Filter by country
    if (selectedCountry !== 'All') {
      filtered = filtered.filter(drama => drama.country === selectedCountry);
    }

    return filtered;
  }, [dramas, selectedCountry]);

  const popularDramas = filteredDramas.filter(drama => drama.isPopular);
  const recentDramas = filteredDramas.filter(drama => drama.isRecent);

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
    if (searchQuery.trim()) {
      // Navigate to explore page with search query
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const openAuthModal = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const toggleWatchlist = (dramaId: number) => {
    if (!hasCookieConsent()) {
      toast({
        title: "Cookie Consent Required",
        description: "Please accept cookies to use the watchlist feature.",
        variant: "destructive",
      });
      return;
    }

    setWatchlist(prev => {
      const newWatchlist = new Set(prev);
      if (newWatchlist.has(dramaId)) {
        newWatchlist.delete(dramaId);
      } else {
        newWatchlist.add(dramaId);
      }
      saveWatchlistToCookie(newWatchlist);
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
      {/* Navigation Bar */}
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
              <Link to="/" className="text-drama-purple font-medium">Home</Link>
              <Link to="/explore" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Explore</Link>
              <Link to="/watchlist" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Watchlist</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="text-gray-700 hover:text-drama-purple">
                <User className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-purple-950 to-gray-900 py-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop&q=80')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Search Section */}
            <div className="text-left lg:pr-12">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight animate-fade-in">
                Discover Your Next
                <span className="block bg-gradient-to-r from-drama-pink to-drama-purple bg-clip-text text-transparent mt-2">
                  Obsession in Asian Drama
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-xl animate-fade-in opacity-90">
                Dive into a curated world of Korean, Chinese, Thai, and Japanese dramas. Read reviews, connect with fans, and find your perfect watch.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-lg animate-scale-in">
                <form onSubmit={handleSearch} className="relative rounded-full shadow-xl overflow-hidden">
                  <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="Search for dramas, actors, genres..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-14 pr-4 py-4 w-full bg-white/15 backdrop-blur-md border-0 text-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-drama-purple focus:ring-opacity-50 outline-none transition-all duration-300"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </form>
              </div>
              
              <div className="flex flex-wrap gap-4 mt-10 animate-scale-in">
                <Link to="/explore">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-drama-pink to-drama-red text-white font-semibold px-10 py-7 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.03] transition-all duration-300 text-lg tracking-wide"
                  >
                    Start Exploring
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Side - Top 5 Dramas */}
            <div className="relative lg:pl-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-drama rounded-full" />
                <h3 className="text-2xl font-bold text-white">Top 5 Dramas This Week</h3>
              </div>
              <div className="grid grid-cols-1 gap-5">
                {popularDramas.slice(0, 5).map((drama, index) => (
                  <Link 
                    key={drama.id} 
                    to={`/drama/${drama.id}`}
                    className="group block bg-white/10 backdrop-blur-md rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-center">
                      <div className="relative w-24 h-36 flex-shrink-0">
                        <img
                          src={drama.poster}
                          alt={drama.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 w-7 h-7 bg-drama-pink rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                          {index + 1}
                        </div>
                        {/* Country Badge */}
                        <div className="absolute bottom-2 left-2">
                           <Badge variant="secondary" className="bg-white/30 text-white text-xs font-medium py-1 px-2 rounded-full">
                             {drama.country}
                           </Badge>
                         </div>
                      </div>
                      <div className="flex-1 p-4">
                        <h4 className="font-semibold text-lg text-white group-hover:text-drama-pink transition-colors line-clamp-2">
                          {drama.title}
                        </h4>
                        <p className="text-sm text-gray-400 mb-2">{drama.year} • {drama.episodes} episodes</p>
                        {renderStars(drama.rating)}
                        <div className="flex flex-wrap gap-1 mt-3">
                          {drama.genre.slice(0, 2).map((genre) => (
                            <Badge
                              key={genre}
                              variant="outline"
                              className="text-xs border-drama-pink/50 text-drama-pink bg-drama-pink/10"
                            >
                              {genre}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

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

        {/* Popular Dramas */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-drama rounded-full" />
            <h3 className="text-3xl font-bold text-gray-900">Popular Dramas</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {popularDramas.map((drama) => (
              <Link key={drama.id} to={`/drama/${drama.id}`}>
                <DrameCard drama={drama} />
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Dramas */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-drama-red to-drama-pink rounded-full" />
            <h3 className="text-3xl font-bold text-gray-900">Recent Releases</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {recentDramas.map((drama) => (
              <Link key={drama.id} to={`/drama/${drama.id}`}>
                <DrameCard drama={drama} />
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
      />

      {/* Add Cookie Consent Banner at the bottom */}
      <CookieConsent />
    </div>
  );
};

export default Index;
