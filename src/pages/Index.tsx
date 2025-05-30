import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, Play, Users, Search, X, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import HeroHeader from '@/components/HeroHeader';
import AuthModal from '@/components/AuthModal';

interface Drama {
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
const mockDramas: Drama[] = [{
  id: 1,
  title: "Crash Landing on You",
  country: "Korean",
  year: 2019,
  rating: 9.1,
  episodes: 16,
  genre: ["Romance", "Comedy", "Drama"],
  poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
  description: "A South Korean heiress crash lands in North Korea and falls in love with a North Korean officer.",
  isPopular: true,
  isRecent: false
}, {
  id: 2,
  title: "Business Proposal",
  country: "Korean",
  year: 2022,
  rating: 8.7,
  episodes: 12,
  genre: ["Romance", "Comedy"],
  poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
  description: "A fake relationship between a CEO and an employee leads to unexpected romance.",
  isPopular: true,
  isRecent: true
}, {
  id: 3,
  title: "The Untamed",
  country: "Chinese",
  year: 2019,
  rating: 8.9,
  episodes: 50,
  genre: ["Fantasy", "Romance", "Action"],
  poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
  description: "Two soulmates unite to eliminate an ominous threat.",
  isPopular: true,
  isRecent: false
}, {
  id: 4,
  title: "F4 Thailand",
  country: "Thai",
  year: 2021,
  rating: 8.5,
  episodes: 16,
  genre: ["Romance", "Drama", "School"],
  poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
  description: "A poor girl stands up to the most popular boys in school.",
  isPopular: true,
  isRecent: true
}, {
  id: 5,
  title: "Alice in Borderland",
  country: "Japanese",
  year: 2020,
  rating: 8.4,
  episodes: 8,
  genre: ["Thriller", "Sci-Fi", "Mystery"],
  poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
  description: "Players compete in deadly games to survive in an empty Tokyo.",
  isPopular: true,
  isRecent: true
}, {
  id: 6,
  title: "Love is for Suckers",
  country: "Korean",
  year: 2022,
  rating: 8.2,
  episodes: 16,
  genre: ["Romance", "Comedy"],
  poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
  description: "Childhood friends reunite on a reality dating show.",
  isPopular: false,
  isRecent: true
}, {
  id: 7,
  title: "Hometown's Embrace",
  country: "Korean",
  year: 2021,
  rating: 8.6,
  episodes: 20,
  genre: ["Romance", "Drama", "Slice of Life"],
  poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
  description: "A city dentist returns to his small hometown and reconnects with his childhood love.",
  isPopular: true,
  isRecent: true
}, {
  id: 8,
  title: "Legend of Fei",
  country: "Chinese",
  year: 2020,
  rating: 8.3,
  episodes: 51,
  genre: ["Action", "Romance", "Historical"],
  poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
  description: "A young woman with exceptional martial arts skills embarks on a journey of self-discovery.",
  isPopular: false,
  isRecent: false
}, {
  id: 9,
  title: "2gether: The Series",
  country: "Thai",
  year: 2020,
  rating: 8.1,
  episodes: 13,
  genre: ["Romance", "Comedy", "Youth"],
  poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
  description: "A university student pretends to be in a relationship to avoid unwanted attention.",
  isPopular: true,
  isRecent: false
}, {
  id: 10,
  title: "Your Name Engraved Herein",
  country: "Taiwanese",
  year: 2020,
  rating: 8.4,
  episodes: 1,
  genre: ["Romance", "Drama", "LGBTQ+"],
  poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
  description: "Two high school boys navigate their feelings for each other in 1980s Taiwan.",
  isPopular: false,
  isRecent: true
}, {
  id: 11,
  title: "Tokyo Revengers",
  country: "Japanese",
  year: 2021,
  rating: 8.7,
  episodes: 24,
  genre: ["Action", "Drama", "Supernatural"],
  poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
  description: "A man travels back in time to save his ex-girlfriend from a gang.",
  isPopular: true,
  isRecent: true
}, {
  id: 12,
  title: "Squid Game",
  country: "Korean",
  year: 2021,
  rating: 9.2,
  episodes: 9,
  genre: ["Thriller", "Drama", "Horror"],
  poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
  description: "Desperate people compete in deadly children's games for a massive cash prize.",
  isPopular: true,
  isRecent: true
}, {
  id: 13,
  title: "The Empress",
  country: "Chinese",
  year: 2022,
  rating: 8.0,
  episodes: 40,
  genre: ["Historical", "Romance", "Drama"],
  poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
  description: "The rise of a young woman who becomes one of China's most powerful empresses.",
  isPopular: false,
  isRecent: true
}, {
  id: 14,
  title: "Bad Buddy",
  country: "Thai",
  year: 2021,
  rating: 8.8,
  episodes: 12,
  genre: ["Romance", "Comedy", "LGBTQ+"],
  poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
  description: "Two boys from feuding families fall in love despite their parents' rivalry.",
  isPopular: true,
  isRecent: true
}, {
  id: 15,
  title: "My School President",
  country: "Thai",
  year: 2023,
  rating: 8.9,
  episodes: 12,
  genre: ["Romance", "Comedy", "Youth", "LGBTQ+"],
  poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
  description: "A high school love story between two boys in a school band.",
  isPopular: true,
  isRecent: true
}];

const Index = () => {
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayCount, setDisplayCount] = useState(8);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [watchlist, setWatchlist] = useState<Set<number>>(new Set());

  const countries = ['All', 'Korean', 'Chinese', 'Thai', 'Japanese', 'Taiwanese'];

  const filteredDramas = useMemo(() => {
    let filtered = mockDramas;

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
  }, [selectedCountry, searchQuery]);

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
    return <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < fullStars ? 'fill-yellow-400 text-yellow-400' : i === fullStars && hasHalfStar ? 'fill-yellow-400/50 text-yellow-400' : 'text-gray-300'}`} />)}
        <span className="ml-1 text-sm font-medium text-gray-700">{rating}</span>
      </div>;
  };

  const DrameCard = ({
    drama
  }: {
    drama: Drama;
  }) => <Card className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white/80 backdrop-blur-sm border-0 shadow-lg overflow-hidden">
      <div className="relative">
        <img src={drama.poster} alt={drama.title} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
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
          <Button size="sm" className="w-full bg-drama-pink hover:bg-drama-pink-dark text-white">
            <Play className="w-4 h-4 mr-2" />
            View Details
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
            {drama.genre.slice(0, 2).map(genre => <Badge key={genre} variant="outline" className="text-xs border-drama-purple text-drama-purple">
                {genre}
              </Badge>)}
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
    </Card>;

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
              <Link to="/" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Home</Link>
              <Link to="/explore" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Explore</Link>
              <Link to="/watchlist" className="flex items-center space-x-1 text-gray-700 hover:text-drama-purple font-medium transition-colors">
                <Heart className="w-4 h-4" />
                <span>Watchlist</span>
              </Link>
            </nav>
            
            <div className="flex items-center space-x-3">
              <Button 
                variant="ghost" 
                onClick={() => openAuthModal('login')}
                className="text-gray-700 hover:text-drama-purple"
              >
                Login
              </Button>
              <Button 
                onClick={() => openAuthModal('signup')}
                className="bg-gradient-drama text-white font-semibold px-4 py-2 rounded-full hover:shadow-lg transition-all duration-300"
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Country Filter */}
        <div className="flex justify-center mb-8 sm:mb-12">
          <div className="flex flex-wrap gap-2 sm:gap-3 p-2 bg-white/70 backdrop-blur-sm rounded-full shadow-lg max-w-full overflow-x-auto">
            {countries.map(country => (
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

        {/* All Dramas Section */}
        <section>
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="w-1 h-6 sm:h-8 bg-gradient-drama rounded-full" />
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {searchQuery ? `Search Results (${filteredDramas.length})` : 'All Dramas'}
            </h3>
          </div>
          
          {filteredDramas.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">😔</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Results Found</h3>
              <p className="text-gray-500">
                {searchQuery 
                  ? `No dramas match "${searchQuery}". Try a different search term.`
                  : `No dramas available for ${selectedCountry}.`
                }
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
                {displayedDramas.map(drama => (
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
                    Load More Dramas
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
