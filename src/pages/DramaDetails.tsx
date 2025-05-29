
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Play, Users, Calendar, Clock, ArrowLeft, ThumbsUp, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

interface Actor {
  id: number;
  name: string;
  role: string;
  image: string;
}

interface Review {
  id: number;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  likes: number;
  hasLiked: boolean;
}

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
  fullDescription: string;
  director: string;
  writer: string;
  network: string;
  status: string;
  cast: Actor[];
  reviews: Review[];
}

const mockDrama: Drama = {
  id: 1,
  title: "Crash Landing on You",
  country: "Korean",
  year: 2019,
  rating: 9.1,
  episodes: 16,
  genre: ["Romance", "Comedy", "Drama"],
  poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
  description: "A South Korean heiress crash lands in North Korea and falls in love with a North Korean officer.",
  fullDescription: "Yoon Se-ri is an heiress to a conglomerate in South Korea. One day, while paragliding, an accident caused by strong winds leads Yoon Se-ri to make an emergency landing in North Korea. There, she meets Lee Jung-hyuk, a North Korean army officer, who decides to help her hide. As they spend time together, they fall in love, despite the divide and dispute between their respective countries.",
  director: "Lee Jung-hyo",
  writer: "Park Ji-eun",
  network: "tvN",
  status: "Completed",
  cast: [
    {
      id: 1,
      name: "Hyun Bin",
      role: "Lee Jung-hyuk",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Son Ye-jin",
      role: "Yoon Se-ri",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Seo Ji-hye",
      role: "Seo Dan",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Kim Jung-hyun",
      role: "Gu Seung-jun",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    }
  ],
  reviews: [
    {
      id: 1,
      userId: "user1",
      userName: "DramaLover123",
      userAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      rating: 10,
      comment: "This drama is absolutely perfect! The chemistry between the leads is incredible, and the story kept me hooked from start to finish. The way they portrayed the cultural differences was both touching and educational.",
      date: "2023-12-15",
      likes: 245,
      hasLiked: false
    },
    {
      id: 2,
      userId: "user2",
      userName: "KDramaAddict",
      userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      rating: 9,
      comment: "One of the best romantic dramas I've ever watched. The supporting characters were also well-developed, and the humor balanced perfectly with the emotional moments.",
      date: "2023-12-10",
      likes: 189,
      hasLiked: true
    },
    {
      id: 3,
      userId: "user3",
      userName: "AsianDramaFan",
      userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
      rating: 8,
      comment: "Beautiful cinematography and excellent acting. Some episodes felt a bit slow, but overall a wonderful drama that I would definitely recommend.",
      date: "2023-12-08",
      likes: 92,
      hasLiked: false
    }
  ]
};

const relatedDramas = [
  {
    id: 2,
    title: "Business Proposal",
    rating: 8.7,
    poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=200&h=280&fit=crop"
  },
  {
    id: 3,
    title: "Hometown's Embrace",
    rating: 8.9,
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=280&fit=crop"
  },
  {
    id: 4,
    title: "Secret Garden",
    rating: 8.5,
    poster: "https://images.unsplash.com/photo-1594736797933-d0400847d7b6?w=200&h=280&fit=crop"
  }
];

const DramaDetails = () => {
  const { id } = useParams();
  const [newReview, setNewReview] = useState('');
  const [userRating, setUserRating] = useState(0);
  const [reviews, setReviews] = useState(mockDrama.reviews);

  const renderStars = (rating: number, interactive = false, onRate?: (rating: number) => void) => {
    const fullStars = Math.floor(rating / 2);
    const hasHalfStar = rating % 2 >= 1;
    
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 transition-colors cursor-pointer ${
              interactive ? 'hover:text-yellow-400' : ''
            } ${
              i < fullStars
                ? 'fill-yellow-400 text-yellow-400'
                : i === fullStars && hasHalfStar
                ? 'fill-yellow-400/50 text-yellow-400'
                : 'text-gray-300'
            }`}
            onClick={() => interactive && onRate && onRate((i + 1) * 2)}
          />
        ))}
        {!interactive && (
          <span className="ml-2 text-lg font-semibold text-gray-700">{rating}</span>
        )}
      </div>
    );
  };

  const handleSubmitReview = () => {
    if (newReview.trim() && userRating > 0) {
      const review: Review = {
        id: reviews.length + 1,
        userId: "currentUser",
        userName: "You",
        userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
        rating: userRating,
        comment: newReview,
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        hasLiked: false
      };
      setReviews([review, ...reviews]);
      setNewReview('');
      setUserRating(0);
    }
  };

  const toggleLike = (reviewId: number) => {
    setReviews(reviews.map(review => 
      review.id === reviewId 
        ? { 
            ...review, 
            hasLiked: !review.hasLiked,
            likes: review.hasLiked ? review.likes - 1 : review.likes + 1
          }
        : review
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2 text-drama-purple hover:text-drama-purple-dark transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-drama rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-drama bg-clip-text text-transparent">
                DramaBlossom
              </h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Drama Info Section */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Poster */}
          <div className="lg:col-span-1">
            <div className="relative group">
              <img 
                src={mockDrama.poster} 
                alt={mockDrama.title}
                className="w-full rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Button className="absolute bottom-6 left-1/2 transform -translate-x-1/2 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-drama-pink hover:bg-drama-pink-dark text-white">
                <Play className="w-4 h-4 mr-2" />
                Watch Trailer
              </Button>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold text-gray-900">{mockDrama.title}</h1>
                <Badge variant="secondary" className="bg-drama-purple/10 text-drama-purple border-drama-purple">
                  {mockDrama.country}
                </Badge>
              </div>
              
              <div className="flex items-center gap-6 text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{mockDrama.year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{mockDrama.episodes} episodes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{reviews.length} reviews</span>
                </div>
              </div>

              {renderStars(mockDrama.rating)}
            </div>

            <div className="flex flex-wrap gap-2">
              {mockDrama.genre.map((genre) => (
                <Badge key={genre} variant="outline" className="border-drama-purple text-drama-purple hover:bg-drama-purple/10">
                  {genre}
                </Badge>
              ))}
            </div>

            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">{mockDrama.fullDescription}</p>
              
              <div className="grid md:grid-cols-2 gap-4 p-4 bg-white/50 rounded-xl">
                <div>
                  <span className="font-semibold text-gray-900">Director:</span>
                  <span className="ml-2 text-gray-700">{mockDrama.director}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Writer:</span>
                  <span className="ml-2 text-gray-700">{mockDrama.writer}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Network:</span>
                  <span className="ml-2 text-gray-700">{mockDrama.network}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Status:</span>
                  <span className="ml-2 text-drama-purple font-medium">{mockDrama.status}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button className="bg-gradient-drama text-white hover:shadow-lg transition-all duration-300">
                <Heart className="w-4 h-4 mr-2" />
                Add to Watchlist
              </Button>
              <Button variant="outline" className="border-drama-purple text-drama-purple hover:bg-drama-purple/10">
                <MessageCircle className="w-4 h-4 mr-2" />
                Write Review
              </Button>
            </div>
          </div>
        </div>

        {/* Cast Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Cast</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {mockDrama.cast.map((actor) => (
              <Card key={actor.id} className="text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-4">
                  <Avatar className="w-20 h-20 mx-auto mb-3 ring-4 ring-drama-pink/20">
                    <AvatarImage src={actor.image} alt={actor.name} />
                    <AvatarFallback>{actor.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold text-gray-900">{actor.name}</h3>
                  <p className="text-sm text-gray-600">{actor.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Related Dramas */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Related Dramas</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {relatedDramas.map((drama) => (
              <Link key={drama.id} to={`/drama/${drama.id}`}>
                <Card className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/70 backdrop-blur-sm border-0 shadow-lg overflow-hidden">
                  <div className="relative">
                    <img 
                      src={drama.poster} 
                      alt={drama.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 group-hover:text-drama-purple transition-colors">
                      {drama.title}
                    </h3>
                    <div className="flex items-center gap-1 mt-2">
                      {renderStars(drama.rating)}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-drama rounded-full" />
            <h2 className="text-3xl font-bold text-gray-900">Reviews & Comments</h2>
          </div>

          {/* Write Review */}
          <Card className="mb-8 bg-white/70 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Write Your Review</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Rating</label>
                {renderStars(userRating, true, setUserRating)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                <Textarea
                  placeholder="Share your thoughts about this drama..."
                  value={newReview}
                  onChange={(e) => setNewReview(e.target.value)}
                  className="min-h-[100px] border-drama-purple/20 focus:border-drama-purple"
                />
              </div>
              <Button 
                onClick={handleSubmitReview}
                disabled={!newReview.trim() || userRating === 0}
                className="bg-gradient-drama text-white hover:shadow-lg transition-all duration-300"
              >
                Submit Review
              </Button>
            </CardContent>
          </Card>

          {/* Reviews List */}
          <div className="space-y-6">
            {reviews.map((review) => (
              <Card key={review.id} className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="ring-2 ring-drama-pink/20">
                        <AvatarImage src={review.userAvatar} alt={review.userName} />
                        <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                        <p className="text-sm text-gray-500">{review.date}</p>
                      </div>
                    </div>
                    {renderStars(review.rating)}
                  </div>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>
                  
                  <div className="flex items-center gap-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleLike(review.id)}
                      className={`${review.hasLiked ? 'text-drama-red' : 'text-gray-500'} hover:text-drama-red transition-colors`}
                    >
                      <ThumbsUp className={`w-4 h-4 mr-2 ${review.hasLiked ? 'fill-current' : ''}`} />
                      {review.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-500 hover:text-drama-purple">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Reply
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DramaDetails;
