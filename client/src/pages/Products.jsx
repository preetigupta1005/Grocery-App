import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";

const Products = () => {
  const { products, searchQuery } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [discountFilter, setDiscountFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  
  // Get unique categories, brands, and calculate discounts
  const categories = [...new Set(products.map(product => product.category))];
  const brands = [...new Set(products.map(product => product.brand || "Unknown"))];
  
  // Calculate discounts for each product
  const productsWithDiscounts = products.map(product => {
    const discount = product.originalPrice > 0 ? 
      Math.round(((product.originalPrice - product.offerPrice) / product.originalPrice) * 100) : 0;
    return { ...product, discount };
  });
  
  useEffect(() => {
    let result = [...productsWithDiscounts];
    
    // Filter by search query
    if (searchQuery.length > 0) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter((product) => product.category === selectedCategory);
    }
    
    // Filter by brand
    if (selectedBrands.length > 0) {
      result = result.filter((product) => selectedBrands.includes(product.brand || "Unknown"));
    }
    
    // Filter by price range
    result = result.filter((product) => 
      product.offerPrice >= priceRange[0] && product.offerPrice <= priceRange[1]
    );
    
    // Filter by rating
    if (selectedRatings.length > 0) {
      result = result.filter((product) => {
        const avgRating = product.reviews?.length > 0 
          ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length 
          : 0;
        return selectedRatings.some(rating => avgRating >= rating && avgRating < rating + 1);
      });
    }
    
    // Filter by stock status
    if (inStockOnly) {
      result = result.filter((product) => product.inStock);
    }
    
    // Filter by discount
    if (discountFilter !== "all") {
      switch (discountFilter) {
        case "10":
          result = result.filter((product) => product.discount >= 10);
          break;
        case "20":
          result = result.filter((product) => product.discount >= 20);
          break;
        case "30":
          result = result.filter((product) => product.discount >= 30);
          break;
        case "50":
          result = result.filter((product) => product.discount >= 50);
          break;
        default:
          break;
      }
    }
    
    // Sort products
    result.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case "name":
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case "price-low":
          aValue = a.offerPrice;
          bValue = b.offerPrice;
          break;
        case "price-high":
          aValue = b.offerPrice;
          bValue = a.offerPrice;
          break;
        case "rating":
          aValue = a.reviews?.length > 0 
            ? a.reviews.reduce((sum, review) => sum + review.rating, 0) / a.reviews.length 
            : 0;
          bValue = b.reviews?.length > 0 
            ? b.reviews.reduce((sum, review) => sum + review.rating, 0) / b.reviews.length 
            : 0;
          break;
        case "discount":
          aValue = a.discount;
          bValue = b.discount;
          break;
        case "newest":
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }
      
      if (sortOrder === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });
    
    setFilteredProducts(result);
  }, [products, searchQuery, selectedCategory, priceRange, sortBy, sortOrder, selectedBrands, selectedRatings, inStockOnly, discountFilter]);
  
  // Get min and max prices for price filter
  const minPrice = Math.min(...productsWithDiscounts.map(p => p.offerPrice), 0);
  const maxPrice = Math.max(...productsWithDiscounts.map(p => p.offerPrice), 100);
  
  // Handle brand selection
  const toggleBrand = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand) 
        : [...prev, brand]
    );
  };
  
  // Handle rating selection
  const toggleRating = (rating) => {
    setSelectedRatings(prev => 
      prev.includes(rating) 
        ? prev.filter(r => r !== rating) 
        : [...prev, rating]
    );
  };
  
  // Reset filters
  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedBrands([]);
    setSelectedRatings([]);
    setPriceRange([minPrice, maxPrice]);
    setInStockOnly(false);
    setDiscountFilter("all");
    setSortBy("name");
    setSortOrder("asc");
  };
  
  return (
    <div className="mt-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white">All Products</h1>
        <div className="flex flex-wrap gap-4 mt-4 md:mt-0">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-white"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
          </button>
          <div className="flex gap-2">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="discount">Highest Discount</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Filters Panel */}
      {showFilters && (
        <div className="mb-8 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Filters</h2>
            <button 
              onClick={resetFilters}
              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 text-sm font-medium"
            >
              Reset Filters
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
              >
                <option value="all">All Categories</option>
                {categories.map((category, index) => (
                  <option key={index} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            {/* Price Range Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Price Range: ${priceRange[0]} - ${priceRange[1]}
              </label>
              <div className="px-2">
                <input 
                  type="range" 
                  min={minPrice} 
                  max={maxPrice} 
                  value={priceRange[1]} 
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span>${minPrice}</span>
                  <span>${maxPrice}</span>
                </div>
              </div>
            </div>
            
            {/* Brand Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Brand</label>
              <div className="max-h-40 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-white dark:bg-gray-800">
                {brands.map((brand, index) => (
                  <div key={index} className="flex items-center mb-1">
                    <input
                      type="checkbox"
                      id={`brand-${index}`}
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <label htmlFor={`brand-${index}`} className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      {brand}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Additional Filters */}
            <div className="space-y-4">
              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Rating</label>
                {[4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center mb-1">
                    <input
                      type="checkbox"
                      id={`rating-${rating}`}
                      checked={selectedRatings.includes(rating)}
                      onChange={() => toggleRating(rating)}
                      className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <label htmlFor={`rating-${rating}`} className="ml-2 text-sm text-gray-700 dark:text-gray-300 flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-1">&amp; Up</span>
                    </label>
                  </div>
                ))}
              </div>
              
              {/* Discount Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Discount</label>
                <select 
                  value={discountFilter}
                  onChange={(e) => setDiscountFilter(e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
                >
                  <option value="all">All Discounts</option>
                  <option value="10">10% &amp; Above</option>
                  <option value="20">20% &amp; Above</option>
                  <option value="30">30% &amp; Above</option>
                  <option value="50">50% &amp; Above</option>
                </select>
              </div>
              
              {/* In Stock Filter */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="in-stock"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
                />
                <label htmlFor="in-stock" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  In Stock Only
                </label>
              </div>
              
              {/* Apply Button */}
              <div className="pt-2">
                <button 
                  onClick={() => setShowFilters(false)}
                  className="w-full py-2 px-4 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 transition"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Results Info */}
      <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
        Showing {filteredProducts.length} of {products.length} products
        {selectedCategory !== "all" && ` in ${selectedCategory}`}
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="my-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 items-center justify-center">
          {filteredProducts
            .filter((product) => !inStockOnly || product.inStock)
            .map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-2xl font-medium text-gray-500 dark:text-gray-400">No products found</h2>
          <p className="text-gray-400 dark:text-gray-500 mt-2">Try adjusting your filters or search terms</p>
          <button 
            onClick={resetFilters}
            className="mt-6 px-6 py-3 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 transition"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;