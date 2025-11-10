import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const {
    user,
    setUser,
    showUserLogin,
    setShowUserLogin,
    navigate,
    searchQuery,
    setSearchQuery,
    cartCount,
    axios,
  } = useAppContext();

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

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full focus-within:ring-2 focus-within:ring-indigo-500">
          <input
            onChange={(e) => setSearchQuery(e.target.value)}
            value={searchQuery}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products..."
          />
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
        </div>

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
                  navigate("/my-orders");
                  setOpen(false);
                }}
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                My Orders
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
      
      <div className="flex items-center gap-4 md:hidden">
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
          <div className="flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
            <input
              onChange={(e) => setSearchQuery(e.target.value)}
              value={searchQuery}
              className="py-2 w-full bg-transparent outline-none placeholder-gray-500"
              type="text"
              placeholder="Search products..."
            />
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
          </div>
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
          
          {user ? (
            <div className="pt-2 border-t border-gray-200">
              <div className="px-4 py-2 text-sm text-gray-700 font-medium">
                Hello, {user.name?.split(' ')[0] || 'User'}!
              </div>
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