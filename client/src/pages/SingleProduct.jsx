import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import Reviews from "../components/Reviews";

const SingleProduct = () => {
  const { products, navigate, addToCart, updateViewedProduct } = useAppContext();
  const { id } = useParams();
  const [thumbnail, setThumbnail] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const product = products.find((product) => product._id === id);
  
  useEffect(() => {
    if (products.length > 0 && product) {
      // Filter related products by category
      const related = products.filter(
        (p) => p.category === product.category && p._id !== product._id
      ).slice(0, 5);
      setRelatedProducts(related);
      
      // Update viewed product for recommendations
      updateViewedProduct(product._id);
    }
  }, [products, product, updateViewedProduct]);

  useEffect(() => {
    if (product?.image?.length > 0) {
      setThumbnail(product.image[0]);
      setSelectedImageIndex(0);
    }
  }, [product]);
  
  if (!product) {
    return (
      <div className="mt-16 text-center py-12">
        <h1 className="text-3xl font-medium text-gray-500 dark:text-gray-400">Product not found</h1>
        <button 
          onClick={() => navigate("/products")}
          className="mt-6 px-6 py-3 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 transition"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="mt-16">
      <nav className="text-sm mb-6">
        <Link to="/" className="text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400">Products</Link>
        <span className="mx-2">/</span>
        <Link 
          to={`/products/${product.category.toLowerCase()}`} 
          className="text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400"
        >
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-indigo-500 dark:text-indigo-400">{product.name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8 mt-4">
        {/* Product Images */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Thumbnail Images */}
          <div className="flex flex-row md:flex-col gap-3">
            {product.image.map((image, index) => (
              <div
                key={index}
                onClick={() => {
                  setThumbnail(image);
                  setSelectedImageIndex(index);
                }}
                className={`border rounded-lg overflow-hidden cursor-pointer transition-all duration-200 ${
                  selectedImageIndex === index 
                    ? "border-indigo-500 dark:border-indigo-400 ring-2 ring-indigo-200 dark:ring-indigo-900" 
                    : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                }`}
              >
                <img
                  src={`http://localhost:5000/images/${image}`}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-16 h-16 md:w-24 md:h-24 object-cover"
                />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="border border-gray-300 dark:border-gray-600 rounded-xl overflow-hidden flex items-center justify-center bg-white dark:bg-gray-800">
            <img
              src={`http://localhost:5000/images/${thumbnail}`}
              alt="Selected product"
              className="max-h-96 object-contain p-4"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{product.name}</h1>
          
          <div className="flex items-center mt-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <img
                  key={i}
                  src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  alt="star"
                  className="w-5 h-5"
                />
              ))}
            </div>
            <span className="ml-2 text-gray-600 dark:text-gray-400">(4 reviews)</span>
          </div>

          <div className="mt-6">
            <div className="flex items-baseline gap-3">
              <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">${product.offerPrice}</p>
              <p className="text-xl text-gray-500 dark:text-gray-400 line-through">${product.price}</p>
              <span className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-sm font-medium px-2.5 py-0.5 rounded">
                {Math.round((1 - product.offerPrice / product.price) * 100)}% OFF
              </span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 mt-1">(inclusive of all taxes)</p>
          </div>

          {/* Stock Status */}
          <div className="mt-4">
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
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-800 dark:text-white">Description</h3>
            <ul className="mt-2 space-y-2">
              {product.description.map((desc, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-indigo-500 dark:text-indigo-400 mr-2 mt-1">•</span>
                  <span className="text-gray-600 dark:text-gray-300">{desc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-800 dark:text-white">Quantity</h3>
            <div className="flex items-center mt-2">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className={`w-10 h-10 flex items-center justify-center border rounded-l-lg ${
                  quantity <= 1 
                    ? "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed" 
                    : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                -
              </button>
              <span className="w-12 h-10 flex items-center justify-center border-t border-b bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                {quantity}
              </span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center border rounded-r-lg bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={() => {
                for (let i = 0; i < quantity; i++) {
                  addToCart(product._id);
                }
              }}
              disabled={!product.inStock}
              className={`flex-1 py-3 px-6 font-medium rounded-lg transition flex items-center justify-center gap-2 ${
                product.inStock
                  ? "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Add to Cart
            </button>
            
            <button className="flex-1 py-3 px-6 font-medium rounded-lg transition flex items-center justify-center gap-2 bg-indigo-500 dark:bg-indigo-600 text-white hover:bg-indigo-600 dark:hover:bg-indigo-700">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <Reviews productId={product._id} />
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleProduct;