import { useCompareContext } from "../context/CompareContext";
import { useNavigate } from "react-router-dom";

const Compare = () => {
  const { compareList, removeFromCompare } = useCompareContext();
  const navigate = useNavigate();

  if (compareList.length === 0) {
    return (
      <div className="mt-16 text-center py-12">
        <div className="text-5xl mb-4">🔍</div>
        <h1 className="text-3xl font-medium text-gray-500 dark:text-gray-400">No products to compare</h1>
        <p className="text-gray-400 dark:text-gray-500 mt-2">Add products to compare from the product listings</p>
        <button 
          onClick={() => navigate("/products")}
          className="mt-6 px-6 py-3 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 transition"
        >
          Browse Products
        </button>
      </div>
    );
  }

  // Get unique categories from compare list
  const categories = [...new Set(compareList.map(product => product.category))];

  return (
    <div className="mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Product Comparison</h1>
          <button
            onClick={() => navigate("/products")}
            className="px-4 py-2 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 transition"
          >
            Add More Products
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="border border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-800 text-left">Product</th>
                {compareList.map((product, index) => (
                  <th key={index} className="border border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-800 text-center relative">
                    <button
                      onClick={() => removeFromCompare(product._id)}
                      className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <div className="flex flex-col items-center">
                      <div className="w-24 h-24 flex items-center justify-center mb-2">
                        <img
                          src={`http://localhost:5000/images/${product.image[0]}`}
                          alt={product.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <h3 className="font-medium text-gray-800 dark:text-white">{product.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{product.category}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-200 dark:border-gray-700 p-4 font-medium bg-gray-50 dark:bg-gray-800">Price</td>
                {compareList.map((product, index) => (
                  <td key={index} className="border border-gray-200 dark:border-gray-700 p-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                        ${product.offerPrice}
                      </span>
                      {product.originalPrice > product.offerPrice && (
                        <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </td>
                ))}
              </tr>
              
              <tr>
                <td className="border border-gray-200 dark:border-gray-700 p-4 font-medium bg-gray-50 dark:bg-gray-800">Rating</td>
                {compareList.map((product, index) => {
                  const avgRating = product.reviews?.length > 0 
                    ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length 
                    : 0;
                  const ratingRounded = Math.round(avgRating * 10) / 10;
                  
                  return (
                    <td key={index} className="border border-gray-200 dark:border-gray-700 p-4 text-center">
                      <div className="flex flex-col items-center">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-5 h-5 ${i < Math.floor(ratingRounded) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {ratingRounded > 0 ? `${ratingRounded} (${product.reviews?.length || 0} reviews)` : "No reviews"}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>
              
              <tr>
                <td className="border border-gray-200 dark:border-gray-700 p-4 font-medium bg-gray-50 dark:bg-gray-800">Brand</td>
                {compareList.map((product, index) => (
                  <td key={index} className="border border-gray-200 dark:border-gray-700 p-4 text-center">
                    {product.brand || "N/A"}
                  </td>
                ))}
              </tr>
              
              <tr>
                <td className="border border-gray-200 dark:border-gray-700 p-4 font-medium bg-gray-50 dark:bg-gray-800">In Stock</td>
                {compareList.map((product, index) => (
                  <td key={index} className="border border-gray-200 dark:border-gray-700 p-4 text-center">
                    {product.inStock ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                        <svg className="mr-1.5 h-2 w-2 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 8 8">
                          <circle cx="4" cy="4" r="3" />
                        </svg>
                        In Stock
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200">
                        <svg className="mr-1.5 h-2 w-2 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 8 8">
                          <circle cx="4" cy="4" r="3" />
                        </svg>
                        Out of Stock
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              
              <tr>
                <td className="border border-gray-200 dark:border-gray-700 p-4 font-medium bg-gray-50 dark:bg-gray-800">Description</td>
                {compareList.map((product, index) => (
                  <td key={index} className="border border-gray-200 dark:border-gray-700 p-4">
                    <ul className="space-y-1">
                      {product.description.slice(0, 3).map((desc, i) => (
                        <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                          <span className="text-indigo-500 dark:text-indigo-400 mr-2">•</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                      {product.description.length > 3 && (
                        <li className="text-sm text-indigo-500 dark:text-indigo-400">+{product.description.length - 3} more features</li>
                      )}
                    </ul>
                  </td>
                ))}
              </tr>
              
              <tr>
                <td className="border border-gray-200 dark:border-gray-700 p-4 font-medium bg-gray-50 dark:bg-gray-800">Actions</td>
                {compareList.map((product, index) => (
                  <td key={index} className="border border-gray-200 dark:border-gray-700 p-4 text-center">
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => navigate(`/product/${product.category}/${product._id}`)}
                        className="w-full py-2 px-4 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 transition"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => {
                          // Add to cart functionality would go here
                          alert(`Add ${product.name} to cart`);
                        }}
                        className="w-full py-2 px-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        
        {categories.length > 1 && (
          <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-yellow-700 dark:text-yellow-300">
                <span className="font-medium">Note:</span> You're comparing products from different categories: {categories.join(", ")}. 
                For best comparison results, we recommend comparing products within the same category.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Compare;