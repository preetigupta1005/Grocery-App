import { categories } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const ProductCategory = () => {
  const { products } = useAppContext();
  const { category } = useParams();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  
  const searchCategory = categories.find(
    (item) => item.path.toLowerCase() === category
  );

  useEffect(() => {
    let result = products.filter(
      (product) => product.category.toLowerCase() === category
    );
    
    // Sort products
    result.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case "name":
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case "price":
          aValue = a.offerPrice;
          bValue = b.offerPrice;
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
  }, [products, category, sortBy, sortOrder]);

  return (
    <div className="mt-16">
      {searchCategory && (
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <h1 className="text-3xl md:text-4xl font-medium">
            {searchCategory.text.toUpperCase()}
          </h1>
          <div className="flex gap-4 mt-4 md:mt-0">
            <div>
              <label className="mr-2">Sort by:</label>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border rounded p-2"
              >
                <option value="name">Name</option>
                <option value="price">Price</option>
              </select>
            </div>
            <div>
              <label className="mr-2">Order:</label>
              <select 
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="border rounded p-2"
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>
          </div>
        </div>
      )}     
      {filteredProducts.length > 0 ? (
        <div>
          <div className="my-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-center justify-center">
            {filteredProducts
              .filter((product) => product.inStock)
              .map((product, index) => (
                <ProductCard key={index} product={product} />
              ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <h1 className="text-3xl md:text-4xl font-medium text-gray-500">
            No products found in this category
          </h1>
          <p className="text-gray-400 mt-2">Check back later for new products</p>
        </div>
      )}
    </div>
  );
};
export default ProductCategory;