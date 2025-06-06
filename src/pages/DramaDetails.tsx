import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Play, Users, Clock, Calendar, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useDramas } from '@/hooks/useDramas';
import { getWatchlistFromCookie, saveWatchlistToCookie, hasCookieConsent } from '@/utils/cookieUtils';
import { convertDramaForDisplay } from '@/utils/dramaUtils';
import { CookieConsent } from '@/components/CookieConsent';
import { useToast } from '@/hooks/use-toast';

const DramaDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [watchlist, setWatchlist] = useState<Set<number>>(new Set());
  const { data: dramasResponse, isLoading, error } = useDramas({
    pageSize: 100
  });
  const { toast } = useToast();

  // Load watchlist from cookie on component mount
  useEffect(() => {
    const savedWatchlist = getWatchlistFromCookie();
    setWatchlist(savedWatchlist);
  }, []);

  const drama = dramasResponse?.data?.find((_, index) => index + 1 === Number(id));
  const displayDrama = drama ? convertDramaForDisplay(drama, Number(id) - 1) : null;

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
            className={`w-5 h-5 ${
              i < fullStars
                ? 'fill-yellow-400 text-yellow-400'
                : i === fullStars && hasHalfStar
                ? 'fill-yellow-400/50 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-2 text-lg font-medium text-gray-700">{rating}</span>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-drama-pink mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading drama details...</p>
        </div>
      </div>
    );
  }

  if (error || !displayDrama) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😞</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Drama Not Found</h3>
          <p className="text-gray-500 mb-4">The drama you're looking for doesn't exist or has been removed.</p>
          <Link to="/explore">
            <Button className="bg-drama-pink hover:bg-drama-pink-dark text-white">
              Back to Explore
            </Button>
          </Link>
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
              <Link to="/watchlist" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Watchlist</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Drama Details */}
      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Poster */}
          <div className="lg:col-span-1">
            <Card className="overflow-hidden">
              <img
                src={displayDrama.poster}
                alt={displayDrama.title}
                className="w-full h-auto object-cover"
              />
              <CardContent className="p-6">
                <div className="flex flex-col gap-4">
                  <Button
                    size="lg"
                    className="w-full bg-drama-pink hover:bg-drama-pink-dark text-white"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Watch Now
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => toggleWatchlist(displayDrama.id)}
                    className={`w-full ${
                      watchlist.has(displayDrama.id)
                        ? 'border-drama-pink text-drama-pink hover:bg-drama-pink/10'
                        : 'hover:border-drama-pink hover:text-drama-pink'
                    }`}
                  >
                    <Heart className={`w-5 h-5 mr-2 ${watchlist.has(displayDrama.id) ? 'fill-current' : ''}`} />
                    {watchlist.has(displayDrama.id) ? 'Remove from Watchlist' : 'Add to Watchlist'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{displayDrama.title}</h1>
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="flex items-center">
                    <Globe className="w-5 h-5 mr-2" />
                    <span>{displayDrama.country}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    <span>{displayDrama.year}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    <span>{displayDrama.episodes} Episodes</span>
                  </div>
                </div>
              </div>

              {renderStars(displayDrama.rating)}

              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Genres</h2>
                <div className="flex flex-wrap gap-2">
                  {displayDrama.genre.map((genre) => (
                    <Badge
                      key={genre}
                      variant="secondary"
                      className="bg-drama-purple/10 text-drama-purple"
                    >
                      {genre}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Synopsis</h2>
                <p className="text-gray-600 leading-relaxed">
                  {displayDrama.description}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Reviews</h2>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-5 h-5" />
                  <span>1.2k reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Cookie Consent Banner at the bottom */}
      <CookieConsent />
    </div>
  );
};

export default DramaDetails;
