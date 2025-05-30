import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, User, ChevronDown, ChevronLeft, ChevronRight, Search, X, Heart, LogIn, UserPlus, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AuthModal from './AuthModal';

const heroImages = [{
  id: 1,
  title: "Crash Landing on You",
  subtitle: "A love story that transcends borders",
  image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop",
  description: "When a South Korean heiress crash lands in North Korea, an unlikely romance blooms with a North Korean officer."
}, {
  id: 2,
  title: "Business Proposal",
  subtitle: "When fake becomes real",
  image: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=1920&h=1080&fit=crop",
  description: "A CEO and employee's fake relationship leads to unexpected romance and corporate drama."
}, {
  id: 3,
  title: "The Untamed",
  subtitle: "An epic tale of friendship and destiny",
  image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=1920&h=1080&fit=crop",
  description: "Two soulmates unite to eliminate an ominous threat in this fantasy epic."
}];

interface HeroHeaderProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  onSearchSubmit?: (e: React.FormEvent) => void;
  onClearSearch?: () => void;
}

const HeroHeader = ({ searchQuery = '', onSearchChange, onSearchSubmit, onClearSearch }: HeroHeaderProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('EN');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // This would come from your auth context
  const [user, setUser] = useState({ name: 'John Doe', email: 'john@example.com' }); // Mock user data
  
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const currentImage = heroImages[currentSlide];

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

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={currentImage.image} alt={currentImage.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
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
          <div className="max-w-2xl">
            <h2 className="text-5xl font-bold text-white mb-4 leading-tight md:text-3xl">
              {currentImage.title}
            </h2>
            
            <p className="text-xl text-gray-200 mb-6 font-medium md:text-lg">
              {currentImage.subtitle}
            </p>
            
            <p className="text-gray-300 mb-8 leading-relaxed max-w-xl text-sm">
              {currentImage.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-drama-pink hover:bg-drama-pink-dark text-white font-semibold px-8 py-4 text-lg">
                <Play className="w-5 h-5 mr-2" />
                Watch Now
              </Button>
              
              <Button size="lg" variant="outline" className="border-white text-white hover:text-black font-semibold px-8 py-4 text-lg bg-fuchsia-400 hover:bg-fuchsia-300">
                Add to Watchlist
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Navigation */}
      <button onClick={prevSlide} className="absolute left-6 top-1/2 transform -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm">
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button onClick={nextSlide} className="absolute right-6 top-1/2 transform -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm">
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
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
