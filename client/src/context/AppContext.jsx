import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";
import axios from "axios";
axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
export const AppContext = createContext(null);

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loyaltyPoints, setLoyaltyPoints] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  // check seller status
  const fetchSeller = async () => {
    try {
      const { data } = await axios.get("/api/seller/is-auth");
      if (data.success) {
        setIsSeller(true);
      } else {
        setIsSeller(false);
      }
    } catch (error) {
      setIsSeller(false);
    }
  };

  // fetch user auth status ,user Data and cart items
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/user/is-auth");
      if (data.success) {
        setUser(data.user);
        setCartItems(data.user.cart);
        // Fetch wishlist and notifications for authenticated users
        if (data.user) {
          fetchWishlist();
          fetchNotifications();
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // fetch products
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/api/product/list");
      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // fetch wishlist
  const fetchWishlist = async () => {
    try {
      const { data } = await axios.get("/api/wishlist");
      if (data.success) {
        setWishlist(data.wishlist.products || []);
      }
    } catch (error) {
      console.error("Failed to fetch wishlist", error);
    }
  };

  // fetch notifications
  const fetchNotifications = async () => {
    try {
      const { data } = await axios.get("/api/notification");
      if (data.success) {
        setNotifications(data.notifications || []);
      }
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    }
  };

  // add product to wishlist
  const addToWishlist = async (productId) => {
    try {
      const { data } = await axios.post("/api/wishlist/add", { productId });
      if (data.success) {
        setWishlist(data.wishlist.products);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add to wishlist");
    }
  };

  // remove product from wishlist
  const removeFromWishlist = async (productId) => {
    try {
      const { data } = await axios.post("/api/wishlist/remove", { productId });
      if (data.success) {
        setWishlist(data.wishlist.products);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to remove from wishlist");
    }
  };

  // mark notification as read
  const markNotificationAsRead = async (notificationId) => {
    try {
      const { data } = await axios.post("/api/notification/read", { notificationId });
      if (data.success) {
        setNotifications(notifications.map(n => 
          n._id === notificationId ? { ...n, read: true } : n
        ));
      }
    } catch (error) {
      console.error("Failed to mark notification as read", error);
    }
  };

  // mark all notifications as read
  const markAllNotificationsAsRead = async () => {
    try {
      const { data } = await axios.post("/api/notification/read-all");
      if (data.success) {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
      }
    } catch (error) {
      console.error("Failed to mark all notifications as read", error);
    }
  };

  // add product to recently viewed
  const addToRecentlyViewed = (product) => {
    setRecentlyViewed(prev => {
      // Remove if already exists
      const filtered = prev.filter(item => item._id !== product._id);
      // Add to beginning
      const newRecentlyViewed = [product, ...filtered];
      // Keep only last 10 items
      return newRecentlyViewed.slice(0, 10);
    });
  };

  // fetch loyalty points
  const fetchLoyaltyPoints = async () => {
    try {
      const { data } = await axios.get("/api/loyaltypoints");
      if (data.success) {
        setLoyaltyPoints(data.loyaltyPoints);
      }
    } catch (error) {
      console.error("Failed to fetch loyalty points", error);
    }
  };

  // fetch recommendations
  const fetchRecommendations = async () => {
    try {
      const { data } = await axios.get("/api/recommendation");
      if (data.success) {
        setRecommendations(data.recommendations);
      }
    } catch (error) {
      console.error("Failed to fetch recommendations", error);
    }
  };

  // update viewed product
  const updateViewedProduct = async (productId) => {
    try {
      await axios.post("/api/recommendation/view", { productId });
      // Refresh recommendations after updating
      fetchRecommendations();
    } catch (error) {
      console.error("Failed to update viewed product", error);
    }
  };

  // update purchased product
  const updatePurchasedProduct = async (productId, quantity) => {
    try {
      await axios.post("/api/recommendation/purchase", { productId, quantity });
      // Refresh recommendations after updating
      fetchRecommendations();
    } catch (error) {
      console.error("Failed to update purchased product", error);
    }
  };

  // update cart product
  const updateCartProduct = async (productId) => {
    try {
      await axios.post("/api/recommendation/cart", { productId });
      // Refresh recommendations after updating
      fetchRecommendations();
    } catch (error) {
      console.error("Failed to update cart product", error);
    }
  };

  // update wishlist product
  const updateWishlistProduct = async (productId) => {
    try {
      await axios.post("/api/recommendation/wishlist", { productId });
      // Refresh recommendations after updating
      fetchRecommendations();
    } catch (error) {
      console.error("Failed to update wishlist product", error);
    }
  };

  // add product to cart
  const addToCart = (itemId) => {
    let cartData = structuredClone(cartItems || {}); // safeguard for undefined

    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }

    setCartItems(cartData);
    toast.success("Added to cart");
  };

  // update cart item quantity
  const updateCartItem = (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;
    setCartItems(cartData);
    toast.success(`cart updated`);
  };

  // total cart items
  const cartCount = () => {
    let totalCount = 0;
    for (const item in cartItems) {
      totalCount += cartItems[item];
    }
    return totalCount;
  };
  // total cart amount
  const totalCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      if (cartItems[items] > 0) {
        totalAmount += cartItems[items] * itemInfo.offerPrice;
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };
  // remove product from cart
  const removeFromCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
      toast.success(`remove from cart`);
      setCartItems(cartData);
    }
  };
  useEffect(() => {
    fetchSeller();
    fetchProducts();
    fetchUser();
  }, []);

  // update database cart items
  useEffect(() => {
    const updateCart = async () => {
      try {
        const { data } = await axios.post("/api/cart/update", { cartItems });

        if (!data.success) {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(error.message);
      }
    };

    if (user) {
      updateCart();
    }
  }, [cartItems]);

  // Add useEffect to fetch loyalty points when user is authenticated
  useEffect(() => {
    if (user) {
      fetchLoyaltyPoints();
      fetchRecommendations();
    }
  }, [user]);

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    showUserLogin,
    setShowUserLogin,
    products,
    cartItems,
    addToCart,
    updateCartItem,
    removeFromCart,
    searchQuery,
    setSearchQuery,
    cartCount,
    totalCartAmount,
    axios,
    fetchProducts,
    setCartItems,
    // Wishlist functions
    wishlist,
    fetchWishlist,
    addToWishlist,
    removeFromWishlist,
    // Notification functions
    notifications,
    fetchNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    // Recently viewed functions
    recentlyViewed,
    addToRecentlyViewed,
    // Loyalty points functions
    loyaltyPoints,
    fetchLoyaltyPoints,
    // Recommendation functions
    recommendations,
    fetchRecommendations,
    updateViewedProduct,
    updatePurchasedProduct,
    updateCartProduct,
    updateWishlistProduct
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};