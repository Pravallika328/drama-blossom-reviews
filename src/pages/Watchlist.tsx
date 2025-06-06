import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Heart, Clock, Star, Trash2, Eye, Users, Calendar, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useDramas } from '@/hooks/useDramas';
import { getWatchlistFromCookie, saveWatchlistToCookie, hasCookieConsent } from '@/utils/cookieUtils';
import { convertDramaForDisplay } from '@/utils/dramaUtils';
import { CookieConsent } from '@/components/CookieConsent';
import { useToast } from '@/hooks/use-toast';

interface WatchlistDrama {
  id: number;
  title: string;
  country: string;
  year: number;
  rating: number;
  episodes: number;
  poster: string;
  genre: string[];
  dateAdded: string;
  watched?: boolean;
}

const mockWatchlistDramas: WatchlistDrama[] = [
  {
    id: 1,
    title: "Crash Landing on You",
    country: "Korean",
    year: 2019,
    rating: 9.1,
    episodes: 16,
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
    genre: ["Romance", "Comedy", "Drama"],
    dateAdded: "2023-12-15",
    watched: false
  },
  {
    id: 2,
    title: "Business Proposal",
    country: "Korean",
    year: 2022,
    rating: 8.7,
    episodes: 12,
    poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
    genre: ["Romance", "Comedy"],
    dateAdded: "2023-12-10",
    watched: true
  },
  {
    id: 3,
    title: "The Untamed",
    country: "Chinese",
    year: 2019,
    rating: 8.9,
    episodes: 50,
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
    genre: ["Fantasy", "Romance", "Action"],
    dateAdded: "2023-12-08",
    watched: false
  }
];

const mockWatchLaterDramas: WatchlistDrama[] = [
  {
    id: 4,
    title: "Squid Game",
    country: "Korean",
    year: 2021,
    rating: 9.2,
    episodes: 9,
    poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
    genre: ["Thriller", "Drama", "Horror"],
    dateAdded: "2023-12-12"
  },
  {
    id: 5,
    title: "Bad Buddy",
    country: "Thai",
    year: 2021,
    rating: 8.8,
    episodes: 12,
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
    genre: ["Romance", "Comedy", "LGBTQ+"],
    dateAdded: "2023-12-05"
  }
];

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState<Set<number>>(new Set());
  const [watchedDramas, setWatchedDramas] = useState<Set<number>>(new Set());
  const [activeTab, setActiveTab] = useState('watchlist');
  const { data: dramasResponse, isLoading } = useDramas({
    pageSize: 100
  });
  const { toast } = useToast();

  // Load watchlist and watched dramas from cookies on component mount
  useEffect(() => {
    const savedWatchlist = getWatchlistFromCookie();
    setWatchlist(savedWatchlist);
    // You can add another cookie for watched dramas if needed
  }, []);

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
        // Also remove from watched if it was watched
        setWatchedDramas(prev => {
          const newWatched = new Set(prev);
          newWatched.delete(dramaId);
          return newWatched;
        });
      } else {
        newWatchlist.add(dramaId);
      }
      saveWatchlistToCookie(newWatchlist);
      return newWatchlist;
    });
  };

  const toggleWatched = (dramaId: number) => {
    setWatchedDramas(prev => {
      const newWatched = new Set(prev);
      if (newWatched.has(dramaId)) {
        newWatched.delete(dramaId);
      } else {
        newWatched.add(dramaId);
      }
      return newWatched;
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

  const WatchlistCard = ({ drama }: { drama: WatchlistDrama }) => (
    <Card className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/80 backdrop-blur-sm border-0 shadow-lg overflow-hidden">
      <div className="relative">
        <img 
          src={drama.poster} 
          alt={drama.title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {watchedDramas.has(drama.id) && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              ✓ Watched
            </div>
          </div>
        )}
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/90 text-gray-800 font-medium">
            {drama.country}
          </Badge>
        </div>
        <div className="absolute top-4 left-4 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWatchlist(drama.id);
            }}
            className="h-8 w-8 rounded-full bg-red-500/80 text-white hover:bg-red-600 backdrop-blur-sm transition-all duration-300"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWatched(drama.id);
            }}
            className={`h-8 w-8 rounded-full backdrop-blur-sm transition-all duration-300 ${
              watchedDramas.has(drama.id)
                ? 'bg-green-500/80 text-white hover:bg-green-600'
                : 'bg-blue-500/80 text-white hover:bg-blue-600'
            }`}
          >
            <Eye className="w-4 h-4" />
          </Button>
        </div>
        <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <Link to={`/drama/${drama.id}`}>
            <Button size="sm" className="w-full bg-drama-pink hover:bg-drama-pink-dark text-white">
              <Play className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </Link>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="space-y-3">
          <div>
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-drama-purple transition-colors">
              {drama.title}
            </h3>
            <p className="text-sm text-gray-600">{drama.year} • {drama.episodes} episodes</p>
            <p className="text-xs text-gray-500">Added: {new Date(drama.dateAdded).toLocaleDateString()}</p>
          </div>
          
          {renderStars(drama.rating)}
          
          <div className="flex flex-wrap gap-1">
            {drama.genre.slice(0, 2).map(genre => (
              <Badge key={genre} variant="outline" className="text-xs border-drama-purple text-drama-purple">
                {genre}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  // Convert API dramas to watchlist format
  const watchlistDramas = dramasResponse?.data
    ?.filter((_, index) => watchlist.has(index + 1))
    .map((drama, index) => {
      const displayDrama = convertDramaForDisplay(drama, index);
      return {
        ...displayDrama,
        dateAdded: new Date().toISOString(), // You might want to store this in a separate cookie
        watched: watchedDramas.has(index + 1)
      };
    }) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-drama-pink mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading your watchlist...</p>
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
              <Link to="/explore" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Explore</Link>
              <Link to="/watchlist" className="text-drama-purple font-medium">Watchlist</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Watchlist</h1>
          <p className="text-xl text-gray-600">Keep track of your favorite dramas and plan your next binge session</p>
        </div>

        {watchlistDramas.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Your watchlist is empty</h3>
            <p className="text-gray-500 mb-6">Start adding dramas you love or want to watch!</p>
            <Link to="/">
              <Button className="bg-gradient-drama text-white font-semibold px-8 py-3 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Explore Dramas
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {watchlistDramas.map(drama => (
              <WatchlistCard key={drama.id} drama={drama} />
            ))}
          </div>
        )}
      </div>

      {/* Add Cookie Consent Banner at the bottom */}
      <CookieConsent />
    </div>
  );
};

export default Watchlist;
