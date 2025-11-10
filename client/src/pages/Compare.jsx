import { useCompareContext } from "../context/CompareContext";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const Compare = () => {
  const { compareList, removeFromCompare, clearCompareList } = useCompareContext();
  const { addToCart } = useAppContext();

  if (compareList.length === 0) {
    return (
      <div className="mt-16 text-center py-12">
        <div className="text-5xl mb-4">🔍</div>
        <h1 className="text-3xl font-medium text-gray-500">No products to compare</h1>
        <p className="text-gray-400 mt-2">Add products to compare their features</p>
        <button 
          onClick={() => window.location.href = "/products"}
          className="mt-6 px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
        >
          Browse Products
        </button>
      </div>
    );
  }

  const getImageUrl = (imageName) => {
    return `http://localhost:5000/images/${imageName}`;
  };

  return (
    <div className="mt-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Compare Products</h1>
        <button
          onClick={clearCompareList}
          className="mt-4 md:mt-0 px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition"
        >
          Clear All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow-md border border-gray-200">
          <thead>
            <tr>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider w-32">
                Feature
              </th>
              {compareList.map((product) => (
                <th key={product._id} className="px-6 py-4 text-center">
                  <div className="flex flex-col items-center">
                    <button
                      onClick={() => removeFromCompare(product._id)}
                      className="self-end text-gray-400 hover:text-red-500 mb-2"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <div className="w-24 h-24 flex items-center justify-center border border-gray-200 rounded-lg mb-2">
                      <img
                        src={getImageUrl(product.image[0])}
                        alt={product.name}
                        className="max-h-20 max-w-full object-contain"
                        onError={(e) => {
                          e.target.src = assets.placeholder;
                        }}
                      />
                    </div>
                    <h3 className="font-medium text-gray-800 text-sm">{product.name}</h3>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">
                Price
              </td>
              {compareList.map((product) => (
                <td key={product._id} className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-bold text-indigo-600">
                      ${product.offerPrice}
                    </span>
                    {product.offerPrice < product.price && (
                      <span className="text-sm text-gray-500 line-through">
                        ${product.price}
                      </span>
                    )}
                  </div>
                </td>
              ))}
            </tr>
            <tr className="bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">
                Category
              </td>
              {compareList.map((product) => (
                <td key={product._id} className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-800">
                  {product.category}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">
                In Stock
              </td>
              {compareList.map((product) => (
                <td key={product._id} className="px-6 py-4 whitespace-nowrap text-center">
                  {product.inStock ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      In Stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      Out of Stock
                    </span>
                  )}
                </td>
              ))}
            </tr>
            <tr className="bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">
                Rating
              </td>
              {compareList.map((product) => (
                <td key={product._id} className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex justify-center">
                    {[...Array(5)].map((_, i) => (
                      <img
                        key={i}
                        src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                        alt="rating"
                        className="w-4 h-4"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 mt-1">(4.0)</span>
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">
                Description
              </td>
              {compareList.map((product) => (
                <td key={product._id} className="px-6 py-4 text-sm text-gray-600">
                  <ul className="list-disc pl-5 space-y-1">
                    {product.description.slice(0, 3).map((desc, index) => (
                      <li key={index}>{desc}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr className="bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">
                Actions
              </td>
              {compareList.map((product) => (
                <td key={product._id} className="px-6 py-4 whitespace-nowrap text-center">
                  <button
                    onClick={() => addToCart(product._id)}
                    className="flex items-center justify-center gap-1 bg-indigo-100 border border-indigo-300 px-4 py-2 rounded-lg text-indigo-600 font-medium cursor-pointer hover:bg-indigo-200 transition-colors"
                  >
                    <img src={assets.cart_icon} alt="cart" className="w-4 h-4" />
                    Add to Cart
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Compare;