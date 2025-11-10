import ProductCard from "./ProductCard";
import { useAppContext } from "../context/AppContext";

const BestSeller = () => {
  const { products } = useAppContext();
  
  // Get best selling products (for now we'll just take the first 5 in stock)
  const bestSellers = products
    .filter((product) => product.inStock)
    .slice(0, 5);
  
  return (
    <div className="mt-16">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Best Sellers</h2>
        <p className="mt-2 md:mt-0 text-gray-600">Most popular items this week</p>
      </div>
      
      {bestSellers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {bestSellers.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <h3 className="text-xl font-medium text-gray-500">No best sellers available</h3>
          <p className="text-gray-400 mt-2">Check back later for popular products</p>
        </div>
      )}
    </div>
  );
};
export default BestSeller;