import { categories } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Category = () => {
  const { navigate } = useAppContext();
  
  return (
    <div className="mt-16">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Shop by Category</h2>
        <button 
          onClick={() => navigate("/products")}
          className="mt-4 md:mt-0 text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
        >
          View All Categories
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4">
        {categories.map((category, index) => (
          <div
            key={index}
            className="group cursor-pointer rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            style={{ backgroundColor: category.bgColor }}
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`);
              scrollTo(0, 0);
            }}
          >
            <div className="flex flex-col items-center justify-center p-4 md:p-6">
              <div className="bg-white/20 rounded-full p-3 mb-3 group-hover:scale-110 transition-transform duration-300">
                <img
                  src={category.image}
                  alt={category.text}
                  className="w-12 h-12 object-contain"
                />
              </div>
              <p className="text-sm font-semibold text-center text-gray-800 group-hover:text-gray-900">
                {category.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Category;