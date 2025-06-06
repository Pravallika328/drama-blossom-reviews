import { useState, useRef, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Play, User, ChevronDown, ChevronLeft, ChevronRight, Search, X, Heart, LogIn, UserPlus, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AuthModal from './AuthModal';
import { useDramas } from '@/hooks/useDramas';
import { convertDramaForDisplay } from '@/utils/dramaUtils';

// High-quality drama images
const dramaImages = {
  "Crash Landing on You": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop",
  "Business Proposal": "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=1920&h=1080&fit=crop",
  "The Untamed": "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=1920&h=1080&fit=crop",
  "Hometown's Embrace": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&h=1080&fit=crop",
  "Twenty Five Twenty One": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1920&h=1080&fit=crop",
  "Squid Game": "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=1920&h=1080&fit=crop",
  "Vincenzo": "https://images.unsplash.com/photo-1500673922987-e212871fec22?w=1920&h=1080&fit=crop",
  "Hospital Playlist": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1920&h=1080&fit=crop",
  "Start-Up": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&h=1080&fit=crop",
  "True Beauty": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&h=1080&fit=crop"
};

interface HeroHeaderProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  onSearchSubmit?: (e: React.FormEvent) => void;
  onClearSearch?: () => void;
}

// Helper functions defined before they are used
const getTagline = (title: string, genres: string[]) => {
  const taglines: { [key: string]: string } = {
    "Crash Landing on You": "A love story that transcends borders",
    "Business Proposal": "When fake becomes real",
    "The Untamed": "An epic tale of friendship and destiny",
    "Twenty Five Twenty One": "Youth, dreams, and first love",
    "Squid Game": "A deadly game of survival",
    "Vincenzo": "Justice served with a twist",
    "Hospital Playlist": "Friendship that heals hearts",
    "Start-Up": "Dreams, love, and tech innovation",
    "True Beauty": "Beauty beyond appearances"
  };
  
  return taglines[title] || `${genres[0] || 'Drama'} • ${genres[1] || 'Romance'}`;
};

const getShortDescription = (title: string, originalDesc: string) => {
  const customDescriptions: { [key: string]: string } = {
    "Crash Landing on You": "When a South Korean heiress crash lands in North Korea, an unlikely romance blooms with a North Korean officer.",
    "Business Proposal": "A CEO and employee's fake relationship leads to unexpected romance and corporate drama.",
    "The Untamed": "Two soulmates unite to eliminate an ominous threat in this fantasy epic.",
    "Twenty Five Twenty One": "A coming-of-age story about youth chasing their dreams during difficult times.",
    "Squid Game": "Desperate people compete in deadly children's games for a massive cash prize.",
    "Vincenzo": "An Italian-Korean mafia lawyer fights corruption with his own brand of justice.",
    "Hospital Playlist": "Five doctors navigate life, friendship, and love while saving lives.",
    "Start-Up": "Young entrepreneurs chase their dreams in Korea's competitive tech industry.",
    "True Beauty": "A girl transforms her appearance and learns about real beauty and self-acceptance."
  };
  
  return customDescriptions[title] || originalDesc.slice(0, 150) + '...';
};

const HeroHeader = ({ searchQuery = '', onSearchChange, onSearchSubmit, onClearSearch }: HeroHeaderProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: 'John Doe', email: 'john@example.com' });
  const [watchlist, setWatchlist] = useState<Set<number>>(new Set());
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch dramas from database
  const { data: dramasResponse, isLoading } = useDramas();

  // Get top 5 dramas from 2022+
  const topDramas = useMemo(() => {
    if (!dramasResponse?.data) return [];
    
    const convertedDramas = dramasResponse.data.map((drama, index) => convertDramaForDisplay(drama, index));
    
    // Filter dramas from 2022+ and sort by rating
    const recentDramas = convertedDramas
      .filter(drama => drama.year >= 2022)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);

    // Add custom images and taglines
    return recentDramas.map(drama => ({
      ...drama,
      image: dramaImages[drama.title as keyof typeof dramaImages] || drama.poster,
      tagline: getTagline(drama.title, drama.genre),
      shortDescription: getShortDescription(drama.title, drama.description)
    }));
  }, [dramasResponse]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto-advance slider every 5 seconds
  useEffect(() => {
    if (topDramas.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % topDramas.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [topDramas.length]);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % topDramas.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + topDramas.length) % topDramas.length);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit?.(e);
  };

  const clearSearch = () => {
    onClearSearch?.();
  };

  const handleLogin = (mode: 'login' | 'signup') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
    setIsUserDropdownOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser({ name: '', email: '' });
    setIsUserDropdownOpen(false);
  };

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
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

  // Show loading state
  if (isLoading || topDramas.length === 0) {
    return (
      <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-red-50">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-drama-pink"></div>
        </div>
      </div>
    );
  }

  const currentDrama = topDramas[currentSlide];

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={currentDrama.image} 
          alt={currentDrama.title} 
          className="w-full h-full object-cover transition-all duration-1000 ease-in-out" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>

      {/* Header Navigation */}
      <header className="relative z-50 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-drama rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">
                DramaBlossom
              </h1>
            </Link>

            {/* Center - Navigation Menu and Search */}
            <div className="hidden md:flex items-center space-x-6">
              <nav className="flex space-x-8">
                <Link to="/" className="text-white hover:text-drama-pink font-medium transition-colors">
                  Home
                </Link>
                
                <Link to="/explore" className="text-white hover:text-drama-pink font-medium transition-colors">
                  Explore
                </Link>
              </nav>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="relative">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search for dramas, actors, or titles..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="w-80 pl-4 pr-20 py-2 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white placeholder-white/70 focus:border-drama-pink focus:ring-2 focus:ring-drama-pink/20 transition-all duration-300"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                    {searchQuery && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={clearSearch}
                        className="h-6 w-6 p-0 hover:bg-white/20 rounded-full text-white/70 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      type="submit"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 p-0 hover:bg-white/20 rounded-full text-white/70 hover:text-white"
                    >
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </form>
            </div>

            {/* Right Side - Watchlist, User & Language */}
            <div className="flex items-center space-x-4">
              {/* Watchlist */}
              <Link to="/watchlist" className="hidden md:flex items-center space-x-2 text-white hover:text-drama-pink font-medium transition-colors">
                <Heart className="w-5 h-5" />
                <span>Watchlist</span>
              </Link>

              {/* User Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={toggleUserDropdown}
                  className="text-white hover:bg-white/20 border border-white/30 transition-all duration-200"
                >
                  <User className="w-5 h-5" />
                </Button>

                {/* Dropdown Menu */}
                {isUserDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-lg shadow-2xl overflow-hidden z-50 animate-fade-in">
                    <div className="py-2">
                      {!isLoggedIn ? (
                        <>
                          <button
                            onClick={() => handleLogin('login')}
                            className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors flex items-center space-x-3"
                          >
                            <LogIn className="w-4 h-4" />
                            <span>Login</span>
                          </button>
                          <button
                            onClick={() => handleLogin('signup')}
                            className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors flex items-center space-x-3"
                          >
                            <UserPlus className="w-4 h-4" />
                            <span>Sign Up</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="px-4 py-3 border-b border-gray-700/50">
                            <p className="text-white font-medium">{user.name}</p>
                            <p className="text-gray-400 text-sm">{user.email}</p>
                          </div>
                          <Link
                            to="/profile"
                            onClick={() => setIsUserDropdownOpen(false)}
                            className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors flex items-center space-x-3 block"
                          >
                            <Settings className="w-4 h-4" />
                            <span>My Profile</span>
                          </Link>
                          <Link
                            to="/watchlist"
                            onClick={() => setIsUserDropdownOpen(false)}
                            className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors flex items-center space-x-3 block"
                          >
                            <Heart className="w-4 h-4" />
                            <span>My Watchlist</span>
                          </Link>
                          <div className="border-t border-gray-700/50 mt-1 pt-1">
                            <button
                              onClick={handleLogout}
                              className="w-full px-4 py-3 text-left text-red-400 hover:bg-red-500/10 transition-colors flex items-center space-x-3"
                            >
                              <LogOut className="w-4 h-4" />
                              <span>Logout</span>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/20">
                <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                  <div className="w-full h-0.5 bg-white"></div>
                  <div className="w-full h-0.5 bg-white"></div>
                  <div className="w-full h-0.5 bg-white"></div>
                </div>
              </Button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden mt-4">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search for dramas, actors, or titles..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  className="w-full pl-4 pr-20 py-2 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white placeholder-white/70 focus:border-drama-pink focus:ring-2 focus:ring-drama-pink/20 transition-all duration-300"
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                  {searchQuery && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={clearSearch}
                      className="h-6 w-6 p-0 hover:bg-white/20 rounded-full text-white/70 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                  <Button
                    type="submit"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 p-0 hover:bg-white/20 rounded-full text-white/70 hover:text-white"
                  >
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <div className="relative z-40 h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <div className="mb-4">
              <span className="inline-block bg-drama-pink/20 backdrop-blur-sm text-drama-pink px-4 py-2 rounded-full text-sm font-medium border border-drama-pink/30">
                #{currentSlide + 1} Trending Now
              </span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {currentDrama.title}
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-6 font-medium">
              {currentDrama.tagline}
            </p>
            
            <p className="text-gray-300 mb-8 leading-relaxed max-w-2xl text-base md:text-lg">
              {currentDrama.shortDescription}
            </p>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-2 text-yellow-400">
                <span className="text-2xl">⭐</span>
                <span className="text-white font-semibold">{currentDrama.rating}</span>
              </div>
              <div className="text-gray-300">
                {currentDrama.year} • {currentDrama.episodes} episodes
              </div>
              <div className="text-gray-300">
                {currentDrama.country}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-drama-pink hover:bg-drama-pink-dark text-white font-semibold px-8 py-4 text-lg hover:scale-105 transition-all duration-300"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Now
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => toggleWatchlist(currentDrama.id)}
                className={`border-white text-white hover:text-black font-semibold px-8 py-4 text-lg transition-all duration-300 ${
                  watchlist.has(currentDrama.id) 
                    ? 'bg-drama-pink border-drama-pink' 
                    : 'bg-white/10 backdrop-blur-sm hover:bg-white'
                }`}
              >
                <Heart className={`w-5 h-5 mr-2 ${watchlist.has(currentDrama.id) ? 'fill-current' : ''}`} />
                {watchlist.has(currentDrama.id) ? 'Added to Watchlist' : 'Add to Watchlist'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Navigation */}
      <button 
        onClick={prevSlide} 
        className="absolute left-4 md:left-6 top-1/2 transform -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm hover:scale-110"
        aria-label="Previous drama"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button 
        onClick={nextSlide} 
        className="absolute right-4 md:right-6 top-1/2 transform -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm hover:scale-110"
        aria-label="Next drama"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex space-x-3">
        {topDramas.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20 z-50">
        <div 
          className="h-full bg-drama-pink transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / topDramas.length) * 100}%` }}
        />
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
      />
    </div>
  );
};

export default HeroHeader;
