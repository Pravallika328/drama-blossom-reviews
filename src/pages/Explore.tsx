import { useState, useMemo, useCallback, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Play, User, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { useDramas } from '@/hooks/useDramas';
import { convertDramaForDisplay } from '@/utils/dramaUtils';

const filterOptions = {
  contentType: ['All', 'TVSeries', 'Movie', 'Anime', 'Hollywood'],
  subtitles: ['All Subtitles', 'English', 'Korean', 'Chinese', 'Indonesian', 'Thai'],
  region: ['All Regions', 'South Korea', 'Chinese', 'United States', 'Thailand', 'Philippine', 'Japanese', 'Hong Kong', 'Taiwan'],
  status: ['All', 'Ongoing', 'Completed', 'Upcoming'],
  sort: ['Popular', 'Last Update', 'Release Date']
};

const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    contentType: 'All',
    subtitles: 'All Subtitles',
    region: 'All Regions',
    status: 'All',
    sort: 'Popular'
  });

  const pageSize = 50;

  // Set search query from URL params on component mount
  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchQuery(searchFromUrl);
    }
  }, [searchParams]);

  // Fetch dramas from Supabase with filters and pagination
  const { data: dramasResponse, isLoading, error } = useDramas({
    page: currentPage,
    pageSize,
    searchQuery,
    contentType: filters.contentType,
    region: filters.region,
    status: filters.status,
    sortBy: filters.sort
  });

  // Convert database dramas to display format
  const dramas = useMemo(() => {
    if (!dramasResponse?.data) return [];
    return dramasResponse.data.map((drama, index) => {
      const converted = convertDramaForDisplay(drama, index);
      return {
        id: converted.id,
        title: converted.title,
        poster: drama.url || 'https://placehold.co/400x600?text=No+Image',
        type: drama.category || 'TVSeries',
        region: converted.country,
        status: drama.aired && drama.aired.includes('2024') ? 'Ongoing' : 'Completed',
        episode: converted.episodes,
        label: converted.rating >= 9.0 ? 'Top Rated' : undefined,
        subtitles: ['English', converted.country === 'Korean' ? 'Korean' : converted.country === 'Chinese' ? 'Chinese' : converted.country === 'Thai' ? 'Thai' : converted.country === 'Japanese' ? 'Japanese' : 'English']
      };
    });
  }, [dramasResponse?.data]);

  const handleFilterChange = useCallback((category: keyof typeof filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [category]: value
    }));
    setCurrentPage(1); // Reset to first page when filters change
  }, []);

  const handleSearchSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1); // Reset to first page when searching
    // Update URL with search query
    if (searchQuery.trim()) {
      setSearchParams({ search: searchQuery.trim() });
    } else {
      setSearchParams({});
    }
  }, [searchQuery, setSearchParams]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      contentType: 'All',
      subtitles: 'All Subtitles',
      region: 'All Regions',
      status: 'All',
      sort: 'Popular'
    });
    setSearchQuery('');
    setCurrentPage(1);
    setSearchParams({});
  }, [setSearchParams]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Loading dramas...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😞</div>
          <h3 className="text-xl font-semibold mb-2">Failed to Load Dramas</h3>
          <p className="text-gray-400">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  const totalPages = dramasResponse?.totalPages || 1;
  const totalCount = dramasResponse?.totalCount || 0;

  // Generate pagination items
  const renderPaginationItems = () => {
    const items = [];
    const maxVisiblePages = 5;
    const halfVisible = Math.floor(maxVisiblePages / 2);
    
    let startPage = Math.max(1, currentPage - halfVisible);
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      items.push(
        <PaginationItem key={i}>
          <PaginationLink
            onClick={() => handlePageChange(i)}
            isActive={currentPage === i}
            className="cursor-pointer"
          >
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    }

    return items;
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
        <div className="flex gap-8">
          {/* Left Sidebar - Search and Filters */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-gray-800 rounded-lg p-6 space-y-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Search & Filter</h2>
              
              {/* Search */}
              <div>
                <form onSubmit={handleSearchSubmit} className="space-y-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search dramas..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-white text-black hover:bg-gray-200">
                    Search
                  </Button>
                </form>
              </div>

              {/* Content Type */}
              <div>
                <h3 className="text-sm font-medium text-gray-400 mb-3">Content Type</h3>
                <Select value={filters.contentType} onValueChange={(value) => handleFilterChange('contentType', value)}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {filterOptions.contentType.map((option) => (
                      <SelectItem key={option} value={option} className="text-white hover:bg-gray-600">
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Region */}
              <div>
                <h3 className="text-sm font-medium text-gray-400 mb-3">Region</h3>
                <Select value={filters.region} onValueChange={(value) => handleFilterChange('region', value)}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {filterOptions.region.map((option) => (
                      <SelectItem key={option} value={option} className="text-white hover:bg-gray-600">
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Status */}
              <div>
                <h3 className="text-sm font-medium text-gray-400 mb-3">Status</h3>
                <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {filterOptions.status.map((option) => (
                      <SelectItem key={option} value={option} className="text-white hover:bg-gray-600">
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort */}
              <div>
                <h3 className="text-sm font-medium text-gray-400 mb-3">Sort By</h3>
                <Select value={filters.sort} onValueChange={(value) => handleFilterChange('sort', value)}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {filterOptions.sort.map((option) => (
                      <SelectItem key={option} value={option} className="text-white hover:bg-gray-600">
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Reset Filters */}
              <Button
                onClick={resetFilters}
                variant="outline"
                className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                Reset Filters
              </Button>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-4xl font-bold">Explore Dramas</h1>
              <p className="text-gray-400">
                {totalCount} dramas found • Page {currentPage} of {totalPages}
              </p>
            </div>

            {/* Drama Grid */}
            {dramas.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                  {dramas.map((drama) => (
                    <Link
                      key={drama.id}
                      to={`/drama/${drama.id}`}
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
                    </Link>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center space-y-4">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                          className={`cursor-pointer ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        />
                      </PaginationItem>
                      
                      {currentPage > 3 && (
                        <>
                          <PaginationItem>
                            <PaginationLink onClick={() => handlePageChange(1)} className="cursor-pointer">
                              1
                            </PaginationLink>
                          </PaginationItem>
                          {currentPage > 4 && <PaginationEllipsis />}
                        </>
                      )}
                      
                      {renderPaginationItems()}
                      
                      {currentPage < totalPages - 2 && (
                        <>
                          {currentPage < totalPages - 3 && <PaginationEllipsis />}
                          <PaginationItem>
                            <PaginationLink onClick={() => handlePageChange(totalPages)} className="cursor-pointer">
                              {totalPages}
                            </PaginationLink>
                          </PaginationItem>
                        </>
                      )}
                      
                      <PaginationItem>
                        <PaginationNext
                          onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                          className={`cursor-pointer ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>

                {/* Load More Button */}
                {currentPage < totalPages && (
                  <div className="flex justify-center mt-6">
                    <Button
                      onClick={() => handlePageChange(currentPage + 1)}
                      className="bg-white text-black hover:bg-gray-200 px-8 py-3"
                    >
                      Load More
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🎭</div>
                <h3 className="text-xl font-medium text-gray-300 mb-2">No dramas found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search or filters to see more results</p>
                <Button
                  onClick={resetFilters}
                  className="bg-white text-black hover:bg-gray-200"
                >
                  Reset Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
