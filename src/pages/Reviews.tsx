
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Reviews = () => {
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
              <Link to="/browse" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Browse</Link>
              <Link to="/reviews" className="text-drama-purple font-medium">Reviews</Link>
              <Link to="/watchlist" className="text-gray-700 hover:text-drama-purple font-medium transition-colors">Watchlist</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Latest Reviews</h1>
          <p className="text-xl text-gray-600 mb-8">Read what the community thinks about the latest dramas</p>
          <div className="text-6xl mb-4">📝</div>
          <p className="text-gray-500 mb-8">This page is coming soon! Soon you'll be able to read all user reviews here.</p>
          <Link to="/">
            <Button className="bg-gradient-drama text-white font-semibold px-8 py-3 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
