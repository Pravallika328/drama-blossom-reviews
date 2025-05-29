
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, Play, Users, Search, Menu, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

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

const mockDramas: Drama[] = [
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  }
];

const Index = () => {
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayCount, setDisplayCount] = useState(8);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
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
        drama.country.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  }, [selectedCountry, searchQuery]);

  const displayedDramas = filteredDramas.slice(0, displayCount);
  const hasMoreDramas = displayedDramas.length < filteredDramas.length;

  const loadMoreDramas = () => {
    setDisplayCount(prev => prev + 8);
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

  const DrameCard = ({ drama }: { drama: Drama }) => (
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
            {drama.genre.slice(0, 2).map((genre) => (
              <Badge key={genre} variant="outline" className="text-xs border-drama-purple text-drama-purple">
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
            <Heart className="w-5 h-5 text-gray-400 hover:text-drama-red hover:fill-drama-red transition-colors cursor-pointer" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-drama rounded-full flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-drama bg-clip-text text-transparent">
                DramaBlossom
              </h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Home</Link>
              <Link to="/browse" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Browse</Link>
              <Link to="/reviews" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Reviews</Link>
              <Link to="/watchlist" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Watchlist</Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-drama-purple transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
              <div className="flex flex-col space-y-3">
                <Link to="/" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Home</Link>
                <Link to="/browse" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Browse</Link>
                <Link to="/reviews" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Reviews</Link>
                <Link to="/watchlist" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Watchlist</Link>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 animate-fade-in">
            Discover Amazing
            <span className="block bg-gradient-drama bg-clip-text text-transparent">
              Asian Dramas
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto animate-fade-in">
            Read reviews, share your thoughts, and find your next binge-worthy drama from Korea, China, Thailand, and Japan.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-6 sm:mb-8 animate-scale-in">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search dramas, genres, or countries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 w-full rounded-full border-2 border-drama-purple/20 focus:border-drama-purple bg-white/90 backdrop-blur-sm"
              />
            </div>
          </div>
          
          <div className="animate-scale-in">
            <Button size="lg" className="bg-gradient-drama text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Start Exploring
            </Button>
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
                    Load More Dramas
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default Index;
