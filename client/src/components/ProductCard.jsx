import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import { useCompareContext } from "../context/CompareContext";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, cartItems, navigate, wishlist, addToWishlist, removeFromWishlist } = useAppContext();
  const { addToCompare, isInCompareList } = useCompareContext();
  
  // Function to get the full image URL
  const getImageUrl = (imageName) => {
    return `http://localhost:5000/images/${imageName}`;
  };
  
  // Check if product is in wishlist
  const isInWishlist = wishlist.some(item => item._id === product._id);
  
  // Calculate discount percentage
  const discountPercentage = product.originalPrice > 0 
    ? Math.round(((product.originalPrice - product.offerPrice) / product.originalPrice) * 100)
    : 0;
  
  // Calculate average rating
  const averageRating = product.reviews?.length > 0 
    ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length 
    : 0;
  
  // Toggle wishlist status
  const toggleWishlist = async () => {
    if (isInWishlist) {
      await removeFromWishlist(product._id);
    } else {
      await addToWishlist(product._id);
    }
  };
  
  // Add to compare
  const handleAddToCompare = (e) => {
    e.stopPropagation();
    const result = addToCompare(product);
    if (!result.success) {
      alert(result.message);
    }
  };
  
  return (
    product && (
      <div
        onClick={() => {
          navigate(
            `/product/${product.category.toLowerCase()}/${product?._id}`
          );
          window.scrollTo(0, 0);
        }}
        className="border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
      >
        {/* Product Image */}
        <div className="relative bg-gray-50 dark:bg-gray-700 p-4 flex items-center justify-center h-48">
          {discountPercentage > 0 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              {discountPercentage}% OFF
            </div>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist();
            }}
            className="absolute top-2 right-2 bg-white dark:bg-gray-700 rounded-full p-2 shadow-md hover:bg-gray-100 dark:hover:bg-gray-600 transition z-10"
            aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            <svg
              className={`w-5 h-5 ${isInWishlist ? "text-red-500 fill-current" : "text-gray-400 dark:text-gray-300"}`}
              viewBox="0 0 24 24"
              fill={isInWishlist ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <img
            className="group-hover:scale-105 transition-transform duration-300 h-32 object-contain"
            src={getImageUrl(product.image[0])}
            alt={product.name}
            onError={(e) => {
              e.target.src = assets.placeholder; // Fallback image
            }}
          />
        </div>
        
        {/* Product Info */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
              {product.category}
            </span>
            {product.brand && (
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                {product.brand}
              </span>
            )}
          </div>
          
          <h3 className="text-gray-800 dark:text-white font-semibold text-base mb-2 line-clamp-2 h-12">
            {product.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(averageRating) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            {product.reviews?.length > 0 && (
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                ({averageRating.toFixed(1)})
              </span>
            )}
          </div>
          
          {/* Price and Actions */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                ${product.offerPrice.toFixed(2)}
              </span>
              {product.offerPrice < product.originalPrice && (
                <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCompare(e);
                }}
                className={`p-2 rounded-full ${
                  isInCompareList(product._id)
                    ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
                aria-label="Add to compare"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </button>
              
              <div
                onClick={(e) => e.stopPropagation()}
                className="text-indigo-500"
              >
                {!cartItems?.[product?._id] ? (
                  <button
                    onClick={() => addToCart(product?._id)}
                    className="flex items-center justify-center gap-1 bg-indigo-100 dark:bg-indigo-900 border border-indigo-300 dark:border-indigo-700 w-10 h-10 rounded-full text-indigo-600 dark:text-indigo-300 font-medium cursor-pointer hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-2 bg-indigo-500 dark:bg-indigo-600 rounded-full select-none">
                    <button
                      onClick={() => removeFromCart(product?._id)}
                      className="cursor-pointer text-white w-8 h-8 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="text-white font-medium w-6 text-center">
                      {cartItems[product?._id]}
                    </span>
                    <button
                      onClick={() => addToCart(product?._id)}
                      className="cursor-pointer text-white w-8 h-8 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default ProductCard;