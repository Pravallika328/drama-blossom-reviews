
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Play, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Sample drama data
const dramasData = [
  {
    id: 1,
    title: "The Prisoner of Beauty",
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
    type: "TVSeries",
    region: "South Korea",
    status: "Ongoing",
    episode: 36,
    label: "Unlock All Ep",
    subtitles: ["English", "Korean"]
  },
  {
    id: 2,
    title: "Dear Hongrang",
    poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
    type: "TVSeries",
    region: "South Korea",
    status: "Completed",
    episode: 11,
    subtitles: ["English", "Korean"]
  },
  {
    id: 3,
    title: "Ang Mutya ng Section E",
    poster: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=300&h=400&fit=crop",
    type: "TVSeries",
    region: "Philippine",
    status: "Ongoing",
    episode: 19,
    subtitles: ["English", "Filipino"]
  },
  {
    id: 4,
    title: "Be Passionately in Love",
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
    type: "TVSeries",
    region: "Chinese",
    status: "Completed",
    episode: 11,
    subtitles: ["English", "Chinese"]
  },
  {
    id: 5,
    title: "Oh My Ghost Clients",
    poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
    type: "Movie",
    region: "Thailand",
    status: "Completed",
    episode: 0,
    label: "Coming May 30",
    subtitles: ["English", "Thai"]
  },
  {
    id: 6,
    title: "Knock Out",
    poster: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=300&h=400&fit=crop",
    type: "TVSeries",
    region: "South Korea",
    status: "Ongoing",
    episode: 5,
    subtitles: ["English", "Korean"]
  },
  {
    id: 7,
    title: "Fight For You",
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
    type: "Anime",
    region: "Japanese",
    status: "Ongoing",
    episode: 12,
    subtitles: ["English", "Japanese"]
  },
  {
    id: 8,
    title: "Soul Land",
    poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=300&h=400&fit=crop",
    type: "Anime",
    region: "Chinese",
    status: "Ongoing",
    episode: 104,
    subtitles: ["English", "Chinese"]
  }
];

const filterOptions = {
  contentType: ['All', 'TVSeries', 'Movie', 'Anime', 'Hollywood'],
  subtitles: ['All Subtitles', 'English', 'Khmer', 'Indonesian', 'Malay', 'Thai', 'Arabic'],
  region: ['All Regions', 'South Korea', 'Chinese', 'United States', 'Thailand', 'Philippine', 'Japanese', 'Hong Kong', 'Taiwan'],
  status: ['All', 'Ongoing', 'Completed', 'Upcoming'],
  sort: ['Popular', 'Last Update', 'Release Date']
};

const Explore = () => {
  const [filters, setFilters] = useState({
    contentType: 'All',
    subtitles: 'All Subtitles',
    region: 'All Regions',
    status: 'All',
    sort: 'Popular'
  });

  const filteredDramas = useMemo(() => {
    let filtered = [...dramasData];

    // Apply content type filter
    if (filters.contentType !== 'All') {
      filtered = filtered.filter(drama => drama.type === filters.contentType);
    }

    // Apply subtitles filter
    if (filters.subtitles !== 'All Subtitles') {
      filtered = filtered.filter(drama => 
        drama.subtitles.some(sub => sub.toLowerCase().includes(filters.subtitles.toLowerCase()))
      );
    }

    // Apply region filter
    if (filters.region !== 'All Regions') {
      filtered = filtered.filter(drama => drama.region === filters.region);
    }

    // Apply status filter
    if (filters.status !== 'All') {
      filtered = filtered.filter(drama => drama.status === filters.status);
    }

    // Apply sorting
    if (filters.sort === 'Last Update') {
      filtered.sort((a, b) => b.episode - a.episode);
    } else if (filters.sort === 'Release Date') {
      filtered.sort((a, b) => a.id - b.id);
    }

    return filtered;
  }, [filters]);

  const handleFilterChange = (category: keyof typeof filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [category]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-black/90 backdrop-blur-md shadow-lg sticky top-0 z-50">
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
              <Link to="/" className="text-gray-300 hover:text-white font-medium transition-colors">Home</Link>
              <Link to="/browse" className="text-gray-300 hover:text-white font-medium transition-colors">Categories</Link>
              <Link to="/explore" className="text-white font-medium">Explore</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <User className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-4xl font-bold mb-8">Explore Dramas</h1>
        
        {/* Filter Section */}
        <div className="space-y-6 mb-8">
          {/* Content Type */}
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-3">Content Type</h3>
            <div className="flex flex-wrap gap-2">
              {filterOptions.contentType.map((option) => (
                <button
                  key={option}
                  onClick={() => handleFilterChange('contentType', option)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    filters.contentType === option
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Subtitles */}
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-3">Subtitles</h3>
            <div className="flex flex-wrap gap-2">
              {filterOptions.subtitles.map((option) => (
                <button
                  key={option}
                  onClick={() => handleFilterChange('subtitles', option)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    filters.subtitles === option
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Region */}
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-3">Region</h3>
            <div className="flex flex-wrap gap-2">
              {filterOptions.region.map((option) => (
                <button
                  key={option}
                  onClick={() => handleFilterChange('region', option)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    filters.region === option
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-3">Status</h3>
            <div className="flex flex-wrap gap-2">
              {filterOptions.status.map((option) => (
                <button
                  key={option}
                  onClick={() => handleFilterChange('status', option)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    filters.status === option
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-3">Sort Options</h3>
            <div className="flex flex-wrap gap-2">
              {filterOptions.sort.map((option) => (
                <button
                  key={option}
                  onClick={() => handleFilterChange('sort', option)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    filters.sort === option
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">{filteredDramas.length} dramas found</p>
        </div>

        {/* Drama Grid */}
        {filteredDramas.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDramas.map((drama) => (
              <div
                key={drama.id}
                className="group cursor-pointer transform transition-all duration-300 hover:scale-105 animate-fade-in"
              >
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gray-800">
                  <img
                    src={drama.poster}
                    alt={drama.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Episode Badge */}
                  {drama.episode > 0 && (
                    <Badge className="absolute top-2 right-2 bg-black/80 text-white text-xs">
                      EP {drama.episode}
                    </Badge>
                  )}
                  
                  {/* Label Badge */}
                  {drama.label && (
                    <Badge className="absolute top-2 left-2 bg-drama-pink text-white text-xs">
                      {drama.label}
                    </Badge>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                {/* Drama Info */}
                <div className="mt-3">
                  <h3 className="text-white font-medium text-sm leading-tight line-clamp-2">
                    {drama.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">{drama.region}</span>
                    <span className="text-xs text-gray-600">•</span>
                    <span className="text-xs text-gray-400">{drama.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎭</div>
            <h3 className="text-xl font-medium text-gray-300 mb-2">No dramas found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters to see more results</p>
            <Button
              onClick={() => setFilters({
                contentType: 'All',
                subtitles: 'All Subtitles',
                region: 'All Regions',
                status: 'All',
                sort: 'Popular'
              })}
              className="bg-white text-black hover:bg-gray-200"
            >
              Reset Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
