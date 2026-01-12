import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { useDarkMode } from "../context/DarkModeContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";
import { FaCoins } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const {
    user,
    setUser,
    showUserLogin,
    setShowUserLogin,
    searchQuery,
    setSearchQuery,
    cartCount,
    axios,
    wishlist,
    notifications,
    loyaltyPoints
  } = useAppContext();

  const { darkMode, toggleDarkMode } = useDarkMode();

  const navigate = useNavigate();

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      if (data.success) {
        setUser(null);
        navigate("/");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Count unread notifications
  const unreadNotifications = notifications.filter(n => !n.read).length;
  
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate("/search");
    }
  };

  return (
    <nav className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 transition-all duration-300 ${
      scrolled ? "bg-white shadow-md fixed top-0 left-0 right-0 z-50" : "bg-white/90 backdrop-blur-sm"
    }`}>
      <Link to="/">
        <h2 className="text-2xl font-bold text-indigo-600">Grocery<span className="text-gray-800">App</span></h2>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <Link to={"/"} className="hover:text-indigo-600 transition-colors">Home</Link>
        <Link to={"/products"} className="hover:text-indigo-600 transition-colors">All Products</Link>
        <Link to={"/deals"} className="hover:text-indigo-600 transition-colors">Deals</Link>

        <form onSubmit={handleSearch} className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full focus-within:ring-2 focus-within:ring-indigo-500">
          <input
            onChange={(e) => setSearchQuery(e.target.value)}
            value={searchQuery}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products..."
          />
          <button type="submit" className="text-gray-500">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-gray-500"
            >
              <path
                d="M10.836 10.615 15 14.695"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                clipRule="evenodd"
                d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </form>

        <div className="flex items-center gap-4">
          <Link
            to="/wishlist"
            className="relative cursor-pointer p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-gray-700"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <div
            onClick={() => navigate("/cart")}
            className="relative cursor-pointer p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-gray-700"
            >
              <path
                d="M3 3H5L6.5 8.5M7 20C7 20.5523 7.44772 21 8 21C8.55228 21 9 20.5523 9 20M18 20C18 20.5523 17.5523 21 17 21C16.4477 21 16 20.5523 16 20M9 20L10.2 11.5M16 20L14.8 11.5M10.2 11.5L11.5 8.5M10.2 11.5H14.8M14.8 11.5L16.5 8.5M11.5 8.5H16.5M11.5 8.5H6.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {cartCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount()}
              </span>
            )}
          </div>

          {user && loyaltyPoints && (
            <Link
              to="/loyalty-points"
              className="relative cursor-pointer p-2 rounded-full hover:bg-gray-100 transition-colors flex items-center"
              title={`${loyaltyPoints.points} Loyalty Points`}
            >
              <FaCoins className="text-yellow-500 text-xl" />
              <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center text-[10px]">
                {loyaltyPoints.points > 99 ? '99+' : loyaltyPoints.points}
              </span>
            </Link>
          )}

          <div className="cursor-pointer p-2 rounded-full hover:bg-gray-100 transition-colors">
            <button 
              onClick={toggleDarkMode}
              className="w-5 h-5 focus:outline-none"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                // Sun icon for light mode
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                // Moon icon for dark mode
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>
          </div>

          {user ? (
            <div className="relative group">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center cursor-pointer">
                <span className="font-semibold text-indigo-700">
                  {user.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
              <ul className="hidden group-hover:block absolute right-0 mt-2 bg-white shadow-lg border border-gray-200 py-2 w-48 rounded-md z-50">
                <li className="px-4 py-2 text-sm text-gray-700 font-medium border-b border-gray-100">
                  Hello, {user.name?.split(' ')[0] || 'User'}!
                </li>
                <li
                  onClick={() => {
                    navigate("/profile");
                    setOpen(false);
                  }}
                  className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  My Profile
                </li>
                <li
                  onClick={() => {
                    navigate("/my-orders");
                    setOpen(false);
                  }}
                  className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  My Orders
                </li>
                <li
                  onClick={() => {
                    navigate("/wishlist");
                    setOpen(false);
                  }}
                  className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  My Wishlist
                </li>
                <li
                  onClick={() => {
                    navigate("/notifications");
                    setOpen(false);
                  }}
                  className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer relative"
                >
                  Notifications
                  {unreadNotifications > 0 && (
                    <span className="absolute right-3 top-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </li>
                <li
                  onClick={() => {
                    navigate("/loyalty-points");
                    setOpen(false);
                  }}
                  className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  Loyalty Points
                </li>
                <li 
                  className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                >
                  Logout
                </li>
              </ul>
            </div>
          ) : (
            <button
              onClick={() => {
                setOpen(false);
                setShowUserLogin(true);
              }}
              className="cursor-pointer px-6 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full font-medium shadow hover:shadow-md"
            >
              Login
            </button>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-4 md:hidden">
        <Link
          to="/wishlist"
          className="relative cursor-pointer p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-gray-700"
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill={wishlist.length > 0 ? "currentColor" : "none"}
            />
          </svg>
          {wishlist.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {wishlist.length}
            </span>
          )}
        </Link>
        
        <div
          className="relative cursor-pointer p-2 rounded-full hover:bg-gray-100 transition-colors"
          onClick={() => navigate("/cart")}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-gray-700"
          >
            <path
              d="M3 3H5L6.5 8.5M7 20C7 20.5523 7.44772 21 8 21C8.55228 21 9 20.5523 9 20M18 20C18 20.5523 17.5523 21 17 21C16.4477 21 16 20.5523 16 20M9 20L10.2 11.5M16 20L14.8 11.5M10.2 11.5L11.5 8.5M10.2 11.5H14.8M14.8 11.5L16.5 8.5M11.5 8.5H16.5M11.5 8.5H6.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {cartCount() > 0 && (
            <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {cartCount()}
            </span>
          )}
        </div>
        
        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          className="p-2 rounded-md hover:bg-gray-100 transition-colors"
        >
          {open ? (
            <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${
          open ? "block" : "hidden"
        } absolute top-full left-0 right-0 bg-white shadow-lg py-4 px-6 md:hidden z-50`}
      >
        <div className="mb-4">
          <form onSubmit={handleSearch} className="flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
            <input
              onChange={(e) => setSearchQuery(e.target.value)}
              value={searchQuery}
              className="py-2 w-full bg-transparent outline-none placeholder-gray-500"
              type="text"
              placeholder="Search products..."
            />
            <button type="submit" className="text-gray-500">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-gray-500"
              >
                <path
                  d="M10.836 10.615 15 14.695"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  clipRule="evenodd"
                  d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </div>
        
        <div className="flex flex-col space-y-3">
          <Link 
            onClick={() => setOpen(false)} 
            to={"/"} 
            className="py-2 px-4 rounded-lg hover:bg-gray-100"
          >
            Home
          </Link>
          <Link 
            onClick={() => setOpen(false)} 
            to={"/products"} 
            className="py-2 px-4 rounded-lg hover:bg-gray-100"
          >
            All Products
          </Link>
          <Link 
            onClick={() => setOpen(false)} 
            to={"/deals"} 
            className="py-2 px-4 rounded-lg hover:bg-gray-100"
          >
            Deals & Offers
          </Link>
          <Link 
            onClick={() => setOpen(false)} 
            to={"/wishlist"} 
            className="py-2 px-4 rounded-lg hover:bg-gray-100"
          >
            My Wishlist
          </Link>
          <Link 
            onClick={() => setOpen(false)} 
            to={"/notifications"} 
            className="py-2 px-4 rounded-lg hover:bg-gray-100 relative"
          >
            Notifications
            {unreadNotifications > 0 && (
              <span className="absolute right-4 top-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {unreadNotifications}
              </span>
            )}
          </Link>
          <Link 
            onClick={() => setOpen(false)} 
            to={"/loyalty-points"} 
            className="py-2 px-4 rounded-lg hover:bg-gray-100"
          >
            Loyalty Points
          </Link>
          
          {user ? (
            <div className="pt-2 border-t border-gray-200">
              <div className="px-4 py-2 text-sm text-gray-700 font-medium">
                Hello, {user.name?.split(' ')[0] || 'User'}!
              </div>
              <Link
                onClick={() => setOpen(false)}
                to="/profile"
                className="block py-2 px-4 rounded-lg hover:bg-gray-100"
              >
                My Profile
              </Link>
              <Link
                onClick={() => setOpen(false)}
                to="/my-orders"
                className="block py-2 px-4 rounded-lg hover:bg-gray-100"
              >
                My Orders
              </Link>
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
                className="w-full text-left py-2 px-4 rounded-lg hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setOpen(false);
                setShowUserLogin(true);
              }}
              className="mt-2 w-full py-2 px-4 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-lg font-medium"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;