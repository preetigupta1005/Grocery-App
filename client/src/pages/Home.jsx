import Banner from "../components/Banner";
import BestSeller from "../components/BestSeller";
import Category from "../components/Category";
import NewsLetter from "../components/NewsLetter";
import { useAppContext } from "../context/AppContext";

const Home = () => {
  const { products } = useAppContext();
  
  return (
    <div className="mt-10">
      <Banner />
      <Category />
      <BestSeller />
      <div className="mt-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-indigo-500 text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Get your groceries delivered in under 2 hours</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-indigo-500 text-4xl mb-4">💯</div>
            <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
            <p className="text-gray-600">Fresh and high-quality products guaranteed</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-indigo-500 text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
            <p className="text-gray-600">Competitive prices with regular discounts</p>
          </div>
        </div>
      </div>
      {products.length > 0 && <NewsLetter />}
    </div>
  );
};
export default Home;