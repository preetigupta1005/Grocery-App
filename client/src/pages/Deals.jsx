import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

const Deals = () => {
  const { products } = useAppContext();
  const [deals, setDeals] = useState([]);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    if (products.length > 0) {
      // Calculate discounts for each product
      const productsWithDiscounts = products.map(product => {
        const discount = product.originalPrice > 0 ? 
          Math.round(((product.originalPrice - product.offerPrice) / product.originalPrice) * 100) : 0;
        return { ...product, discount };
      });
      
      // Filter products with discounts
      const discountedProducts = productsWithDiscounts.filter(product => product.discount > 0);
      
      // Sort by discount percentage (highest first)
      const sortedDeals = discountedProducts.sort((a, b) => b.discount - a.discount);
      
      setDeals(sortedDeals);
    }
  }, [products]);

  // Filter deals based on active tab
  const filteredDeals = deals.filter(deal => {
    if (activeTab === "all") return true;
    if (activeTab === "50+") return deal.discount >= 50;
    if (activeTab === "30-50") return deal.discount >= 30 && deal.discount < 50;
    if (activeTab === "10-30") return deal.discount >= 10 && deal.discount < 30;
    return true;
  });

  return (
    <div className="mt-16">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Amazing Deals & Offers</h1>
          <p className="text-xl opacity-90">Save big on your favorite grocery items</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "all"
                ? "bg-indigo-500 text-white"
                : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            All Deals
          </button>
          <button
            onClick={() => setActiveTab("50+")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "50+"
                ? "bg-indigo-500 text-white"
                : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            50% & Above
          </button>
          <button
            onClick={() => setActiveTab("30-50")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "30-50"
                ? "bg-indigo-500 text-white"
                : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            30% - 50%
          </button>
          <button
            onClick={() => setActiveTab("10-30")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "10-30"
                ? "bg-indigo-500 text-white"
                : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            10% - 30%
          </button>
        </div>

        {filteredDeals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredDeals.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-2xl font-medium text-gray-500 dark:text-gray-400">No deals available</h2>
            <p className="text-gray-400 dark:text-gray-500 mt-2">Check back later for amazing offers</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Deals;