import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const Reviews = ({ productId }) => {
  const { axios, user } = useAppContext();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/review/product/${productId}`);
      if (data.success) {
        setReviews(data.reviews);
      }
      
      // Fetch average rating
      const ratingData = await axios.get(`/api/review/rating/${productId}`);
      if (ratingData.data.success) {
        setAverageRating(ratingData.data.averageRating);
        setTotalReviews(ratingData.data.totalReviews);
      }
    } catch (error) {
      console.error("Failed to fetch reviews", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId) {
      fetchReviews();
    }
  }, [productId]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to submit a review");
      return;
    }
    
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }
    
    if (comment.trim() === "") {
      alert("Please enter a comment");
      return;
    }
    
    setSubmitting(true);
    try {
      const { data } = await axios.post("/api/review/add", {
        productId,
        rating,
        comment
      });
      
      if (data.success) {
        setRating(0);
        setComment("");
        fetchReviews(); // Refresh reviews
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  const handleHelpful = async (reviewId) => {
    try {
      const { data } = await axios.post("/api/review/helpful", { reviewId });
      if (data.success) {
        // Update the review in state
        setReviews(reviews.map(review => 
          review._id === reviewId 
            ? { 
                ...review, 
                helpful: [...review.helpful, user._id],
                notHelpful: review.notHelpful.filter(id => id !== user._id)
              } 
            : review
        ));
      }
    } catch (error) {
      console.error("Failed to mark review as helpful", error);
    }
  };

  const handleNotHelpful = async (reviewId) => {
    try {
      const { data } = await axios.post("/api/review/not-helpful", { reviewId });
      if (data.success) {
        // Update the review in state
        setReviews(reviews.map(review => 
          review._id === reviewId 
            ? { 
                ...review, 
                notHelpful: [...review.notHelpful, user._id],
                helpful: review.helpful.filter(id => id !== user._id)
              } 
            : review
        ));
      }
    } catch (error) {
      console.error("Failed to mark review as not helpful", error);
    }
  };

  const getUserVote = (review) => {
    if (!user) return null;
    if (review.helpful.includes(user._id)) return "helpful";
    if (review.notHelpful.includes(user._id)) return "notHelpful";
    return null;
  };

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h2>
      
      {/* Rating Summary */}
      <div className="bg-gray-50 rounded-xl p-6 mb-8">
        <div className="flex flex-col md:flex-row items-center">
          <div className="text-center mb-4 md:mb-0 md:mr-8">
            <div className="text-5xl font-bold text-gray-800">{averageRating.toFixed(1)}</div>
            <div className="flex justify-center mt-2">
              {[...Array(5)].map((_, i) => (
                <img
                  key={i}
                  src={i < Math.floor(averageRating) ? assets.star_icon : assets.star_dull_icon}
                  alt="star"
                  className="w-5 h-5"
                />
              ))}
            </div>
            <div className="text-gray-600 mt-2">{totalReviews} reviews</div>
          </div>
          
          <div className="flex-1 w-full">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = reviews.filter(r => r.rating === star).length;
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
              return (
                <div key={star} className="flex items-center mb-2">
                  <div className="flex items-center w-12">
                    <span className="text-sm text-gray-600">{star}</span>
                    <img src={assets.star_icon} alt="star" className="w-4 h-4 ml-1" />
                  </div>
                  <div className="flex-1 mx-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-indigo-500 h-2 rounded-full" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="w-10 text-right text-sm text-gray-600">{count}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Add Review Form */}
      {user && (
        <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-200">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Write a Review</h3>
          <form onSubmit={handleSubmitReview}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Rating</label>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="text-2xl focus:outline-none"
                  >
                    <span className={star <= rating ? "text-yellow-400" : "text-gray-300"}>★</span>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
                Your Review
              </label>
              <textarea
                id="comment"
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                placeholder="Share your thoughts about this product..."
              ></textarea>
            </div>
            
            <button
              type="submit"
              disabled={submitting}
              className={`px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition ${
                submitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </div>
      )}
      
      {/* Reviews List */}
      <div>
        <h3 className="text-lg font-medium text-gray-800 mb-4">
          {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
        </h3>
        
        {reviews.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review._id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex justify-between">
                  <div>
                    <h4 className="font-medium text-gray-800">{review.user.name}</h4>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <img
                          key={i}
                          src={i < review.rating ? assets.star_icon : assets.star_dull_icon}
                          alt="star"
                          className="w-4 h-4"
                        />
                      ))}
                      <span className="text-sm text-gray-500 ml-2">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="mt-3 text-gray-600">{review.comment}</p>
                
                {user && user._id !== review.user._id && (
                  <div className="mt-4 flex items-center">
                    <span className="text-sm text-gray-500 mr-2">Was this helpful?</span>
                    <button
                      onClick={() => handleHelpful(review._id)}
                      className={`text-sm px-3 py-1 rounded-full ${
                        getUserVote(review) === "helpful"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      Yes ({review.helpful.length})
                    </button>
                    <button
                      onClick={() => handleNotHelpful(review._id)}
                      className={`text-sm px-3 py-1 rounded-full ml-2 ${
                        getUserVote(review) === "notHelpful"
                          ? "bg-red-100 text-red-800"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      No ({review.notHelpful.length})
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;