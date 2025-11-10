import { useCompareContext } from "../context/CompareContext";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const CompareBar = () => {
  const { compareList, removeFromCompare } = useCompareContext();
  const navigate = useNavigate();

  if (compareList.length === 0) return null;

  const getImageUrl = (imageName) => {
    return `http://localhost:5000/images/${imageName}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-700 mr-4">
              Comparing {compareList.length} product{compareList.length !== 1 ? 's' : ''}:
            </span>
            <div className="flex items-center space-x-2">
              {compareList.map((product) => (
                <div key={product._id} className="relative">
                  <div className="w-12 h-12 border border-gray-200 rounded flex items-center justify-center">
                    <img
                      src={getImageUrl(product.image[0])}
                      alt={product.name}
                      className="max-h-8 max-w-full object-contain"
                      onError={(e) => {
                        e.target.src = assets.placeholder;
                      }}
                    />
                  </div>
                  <button
                    onClick={() => removeFromCompare(product._id)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate("/compare")}
              className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition text-sm font-medium"
            >
              Compare Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompareBar;