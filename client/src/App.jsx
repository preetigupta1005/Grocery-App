import { Routes, Route, useLocation } from "react-router-dom";
import Products from "./pages/Products";
import SingleProduct from "./pages/SingleProduct";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import { useAppContext } from "./context/AppContext";
import Auth from "./modals/Auth";
import ProductCategory from "./pages/ProductCategory";
import Address from "./pages/Address";
import MyOrders from "./pages/MyOrders";
import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProduct from "./pages/seller/AddProduct";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";
import StaticPage from "./pages/StaticPage";
import Dashboard from "./pages/seller/Dashboard";
import Wishlist from "./pages/Wishlist";
import Notifications from "./pages/Notifications";
import SearchResults from "./pages/SearchResults";
import Compare from "./pages/Compare";
import LoyaltyPoints from "./pages/LoyaltyPoints";
import Profile from "./pages/Profile";
import Deals from "./pages/Deals";
import { CompareProvider } from "./context/CompareContext";
import CompareBar from "./components/CompareBar";
import CustomerSupport from "./components/CustomerSupport";

const App = () => {
  const isSellerPath = useLocation().pathname.includes("seller");
  const { showUserLogin, isSeller, searchQuery } = useAppContext();
  
  return (
    <CompareProvider>
      <div className="text-default min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        {isSellerPath ? null : <Navbar />}
        {showUserLogin ? <Auth /> : null}
        <Toaster />
        <div
          className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32 pb-16"}`}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:category" element={<ProductCategory />} />
            <Route path="/product/:category/:id" element={<SingleProduct />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/add-address" element={<Address />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/loyalty-points" element={<LoyaltyPoints />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/deals" element={<Deals />} />
            
            {/* Static Pages */}
            <Route path="/about" element={<StaticPage page="about" />} />
            <Route path="/careers" element={<StaticPage page="careers" />} />
            <Route path="/press" element={<StaticPage page="press" />} />
            <Route path="/blog" element={<StaticPage page="blog" />} />
            <Route path="/partners" element={<StaticPage page="partners" />} />
            <Route path="/help" element={<StaticPage page="help" />} />
            <Route path="/safety" element={<StaticPage page="safety" />} />
            <Route path="/cancellation" element={<StaticPage page="cancellation" />} />
            <Route path="/contact" element={<StaticPage page="contact" />} />
            <Route path="/accessibility" element={<StaticPage page="accessibility" />} />
            <Route path="/privacy" element={<StaticPage page="privacy" />} />
            <Route path="/terms" element={<StaticPage page="terms" />} />
            <Route path="/sitemap" element={<StaticPage page="sitemap" />} />
            
            <Route
              path="/seller"
              element={isSeller ? <SellerLayout /> : <SellerLogin />}
            >
              <Route index element={isSeller ? <Dashboard /> : null} />
              <Route path="product-list" element={isSeller ? <ProductList /> : null} />
              <Route path="orders" element={isSeller ? <Orders /> : null} />
            </Route>
          </Routes>
        </div>
        {isSellerPath ? null : <CompareBar />}
        {isSellerPath ? null : <Footer />}
        {isSellerPath ? null : <CustomerSupport />}
      </div>
    </CompareProvider>
  );
};

export default App;