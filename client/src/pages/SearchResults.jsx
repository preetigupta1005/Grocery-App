import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

const SearchResults = () => {
  const { products, searchQuery } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortBy, setSortBy] = useState("relevance");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (searchQuery) {
      // Filter products based on search query
      const results = products.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.some(desc => 
          desc.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
      
      // Sort products
      const sortedResults = [...results].sort((a, b) => {
        // Relevance sorting (products with name match first)
        const aNameMatch = a.name.toLowerCase().includes(searchQuery.toLowerCase());
        const bNameMatch = b.name.toLowerCase().includes(searchQuery.toLowerCase());
        
        if (aNameMatch && !bNameMatch) return -1;
        if (!aNameMatch && bNameMatch) return 1;
        
        // Then sort by name alphabetically
        return a.name.localeCompare(b.name);
      });
      
      setFilteredProducts(sortedResults);
      setLoading(false);
    } else {
      setFilteredProducts([]);
      setLoading(false);
    }
  }, [products, searchQuery]);

  if (loading) {
    return (
      <div className="mt-16 text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        <p className="mt-4 text-gray-600">Searching...</p>
      </div>
    );
  }

  return (
    <div className="mt-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Search Results</h1>
          <p className="text-gray-600 mt-2">
            {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''} for "{searchQuery}"
          </p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <label className="mr-2 text-gray-700">Sort by:</label>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          >
            <option value="relevance">Relevance</option>
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-2xl font-medium text-gray-500">No products found</h2>
          <p className="text-gray-400 mt-2">Try different search terms</p>
          <button 
            onClick={() => window.location.href = "/products"}
            className="mt-6 px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
          >
            Browse All Products
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchResults;