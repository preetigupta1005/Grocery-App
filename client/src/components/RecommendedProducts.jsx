import { useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import ProductCard from "./ProductCard";

const RecommendedProducts = ({ title = "Recommended For You", limit = 5 }) => {
  const { recommendations, products } = useAppContext();

  // If we don't have personalized recommendations, show popular products
  const displayedProducts = recommendations.length > 0 
    ? recommendations.slice(0, limit)
    : products.slice(0, limit);

  if (displayedProducts.length === 0) {
    return null;
  }

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {displayedProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default RecommendedProducts;