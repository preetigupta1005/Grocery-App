import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const SingleProduct = () => {
  const { products, navigate, addToCart } = useAppContext();
  const { id } = useParams();
  const [thumbnail, setThumbnail] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const product = products.find((product) => product._id === id);
  
  useEffect(() => {
    if (products.length > 0 && product) {
      // Filter related products by category
      const related = products.filter(
        (p) => p.category === product.category && p._id !== product._id
      ).slice(0, 5);
      setRelatedProducts(related);
    }
  }, [products, product]);

  useEffect(() => {
    setThumbnail(product?.image[0] ? product.image[0] : null);
  }, [product]);
  
  if (!product) {
    return (
      <div className="mt-16 text-center py-12">
        <h1 className="text-3xl font-medium text-gray-500">Product not found</h1>
        <button 
          onClick={() => navigate("/products")}
          className="mt-6 px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="mt-16">
      <nav className="text-sm mb-6">
        <Link to="/" className="text-gray-500 hover:text-indigo-500">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="text-gray-500 hover:text-indigo-500">Products</Link>
        <span className="mx-2">/</span>
        <Link 
          to={`/products/${product.category.toLowerCase()}`} 
          className="text-gray-500 hover:text-indigo-500"
        >
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-indigo-500">{product.name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8 mt-4">
        {/* Product Images */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex flex-row md:flex-col gap-3">
            {product.image.map((image, index) => (
              <div
                key={index}
                onClick={() => setThumbnail(image)}
                className={`border rounded-lg overflow-hidden cursor-pointer ${
                  thumbnail === image ? "border-indigo-500" : "border-gray-300"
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

          <div className="border border-gray-300 rounded-lg overflow-hidden flex items-center justify-center">
            <img
              src={`http://localhost:5000/images/${thumbnail}`}
              alt="Selected product"
              className="max-h-96 object-contain p-4"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
          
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
            <span className="ml-2 text-gray-600">(4 reviews)</span>
          </div>

          <div className="mt-6">
            <div className="flex items-baseline gap-3">
              <p className="text-3xl font-bold text-indigo-600">${product.offerPrice}</p>
              <p className="text-xl text-gray-500 line-through">${product.price}</p>
              <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded">
                {Math.round((1 - product.offerPrice / product.price) * 100)}% OFF
              </span>
            </div>
            <p className="text-gray-500 mt-1">(inclusive of all taxes)</p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-800">Description</h3>
            <ul className="mt-2 space-y-2">
              {product.description.map((desc, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-indigo-500 mr-2">•</span>
                  <span className="text-gray-600">{desc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-800">Quantity</h3>
            <div className="flex items-center mt-2">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-l"
              >
                -
              </button>
              <span className="w-12 h-10 flex items-center justify-center border-t border-b border-gray-300">
                {quantity}
              </span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-r"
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
              className="flex-1 py-3 px-6 bg-gray-100 text-gray-800 font-medium rounded-lg hover:bg-gray-200 transition flex items-center justify-center gap-2"
            >
              <img src={assets.cart_icon} alt="cart" className="w-5 h-5" />
              Add to Cart
            </button>
            <button
              onClick={() => {
                for (let i = 0; i < quantity; i++) {
                  addToCart(product._id);
                }
                navigate("/cart");
                scrollTo(0, 0);
              }}
              className="flex-1 py-3 px-6 bg-indigo-500 text-white font-medium rounded-lg hover:bg-indigo-600 transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <div className="flex flex-col items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Related Products</h2>
            <div className="w-20 h-1 bg-indigo-500 rounded-full mt-2"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {relatedProducts
              .filter((product) => product.inStock)
              .map((product, index) => (
                <ProductCard key={index} product={product} />
              ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => {
                navigate(`/products/${product.category.toLowerCase()}`);
                scrollTo(0, 0);
              }}
              className="px-6 py-3 bg-indigo-500 text-white font-medium rounded-lg hover:bg-indigo-600 transition"
            >
              View All {product.category} Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default SingleProduct;