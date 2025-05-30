
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, User, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const heroImages = [
  {
    id: 1,
    title: "Crash Landing on You",
    subtitle: "A love story that transcends borders",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop",
    description: "When a South Korean heiress crash lands in North Korea, an unlikely romance blooms with a North Korean officer."
  },
  {
    id: 2,
    title: "Business Proposal", 
    subtitle: "When fake becomes real",
    image: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=1920&h=1080&fit=crop",
    description: "A CEO and employee's fake relationship leads to unexpected romance and corporate drama."
  },
  {
    id: 3,
    title: "The Untamed",
    subtitle: "An epic tale of friendship and destiny",
    image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=1920&h=1080&fit=crop", 
    description: "Two soulmates unite to eliminate an ominous threat in this fantasy epic."
  }
];

const HeroHeader = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('EN');

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const currentImage = heroImages[currentSlide];

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={currentImage.image}
          alt={currentImage.title}
          className="w-full h-full object-cover"
        />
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

            {/* Navigation Menu */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-white hover:text-drama-pink font-medium transition-colors">
                Home
              </Link>
              <Link to="/browse" className="text-white hover:text-drama-pink font-medium transition-colors">
                Categories
              </Link>
              <Link to="/explore" className="text-white hover:text-drama-pink font-medium transition-colors">
                Explore
              </Link>
            </nav>

            {/* Right Side - User & Language */}
            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <div className="relative">
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white/20 border border-white/30 px-3 py-2"
                  onClick={() => setSelectedLanguage(selectedLanguage === 'EN' ? 'KO' : 'EN')}
                >
                  {selectedLanguage}
                  <ChevronDown className="w-4 h-4 ml-1" />
                </Button>
              </div>

              {/* User Icon */}
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20 border border-white/30"
              >
                <User className="w-5 h-5" />
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-white hover:bg-white/20"
              >
                <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                  <div className="w-full h-0.5 bg-white"></div>
                  <div className="w-full h-0.5 bg-white"></div>
                  <div className="w-full h-0.5 bg-white"></div>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <div className="relative z-40 h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-drama-pink/80 text-white text-sm font-medium rounded-full">
                Featured Drama
              </span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
              {currentImage.title}
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-6 font-medium">
              {currentImage.subtitle}
            </p>
            
            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl">
              {currentImage.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-drama-pink hover:bg-drama-pink-dark text-white font-semibold px-8 py-4 text-lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Now
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-4 text-lg"
              >
                Add to Watchlist
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
      >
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
    </div>
  );
};

export default HeroHeader;
