import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import { useEffect } from "react";

const Wishlist = () => {
  const { wishlist, fetchWishlist, removeFromWishlist, updateWishlistProduct } = useAppContext();

  useEffect(() => {
    fetchWishlist();
  }, []);

  // Update wishlist products for recommendations
  useEffect(() => {
    if (wishlist.length > 0) {
      wishlist.forEach(product => {
        updateWishlistProduct(product._id);
      });
    }
  }, [wishlist, updateWishlistProduct]);

  const handleRemoveFromWishlist = async (productId) => {
    await removeFromWishlist(productId);
  };

  if (wishlist.length === 0) {
    return (
      <div className="mt-16 text-center py-12">
        <div className="text-5xl mb-4">❤️</div>
        <h1 className="text-3xl font-medium text-gray-500 dark:text-gray-400">Your wishlist is empty</h1>
        <p className="text-gray-400 dark:text-gray-500 mt-2">Add products to your wishlist to save them for later</p>
        <button 
          onClick={() => window.location.href = "/products"}
          className="mt-6 px-6 py-3 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="mt-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">My Wishlist</h1>
        <span className="text-gray-600 dark:text-gray-400">{wishlist.length} items</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {wishlist.map((product) => (
          <div key={product._id} className="relative">
            <ProductCard product={product} />
            <button
              onClick={() => handleRemoveFromWishlist(product._id)}
              className="absolute top-2 right-2 bg-white dark:bg-gray-800 rounded-full p-2 shadow-md hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              aria-label="Remove from wishlist"
            >
              <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;