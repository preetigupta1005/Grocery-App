import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { dummyAddress } from "../assets/assets";
import axios from "axios";
import toast from "react-hot-toast";

const Cart = () => {
  const {
    products,
    navigate,
    cartCount,
    totalCartAmount,
    cartItems,
    setCartItems,
    removeFromCart,
    updateCartItem,
    axios,
    user,
    updateCartProduct // Add this to track cart products for recommendations
  } = useAppContext();

  // state to store the products available in cart
  const [cartArray, setCartArray] = useState([]);
  // state to address
  const [address, setAddress] = useState([]);
  const [showAddress, setShowAddress] = useState(false);
  // state for selected address
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [isCouponApplied, setIsCouponApplied] = useState(false);

  const getCart = () => {
    let tempArray = [];
    for (const key in cartItems) {
      const product = products.find((product) => product._id === key);
      if (product) {
        product.quantity = cartItems[key];
        tempArray.push(product);
      }
    }
    setCartArray(tempArray);
  };

  const getAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get");
      if (data.success) {
        setAddress(data.addresses);
        if (data.addresses.length > 0) {
          setSelectedAddress(data.addresses[0]);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) {
      getAddress();
    }
  }, [user]);

  useEffect(() => {
    if (products.length > 0 && cartItems) {
      getCart();
    }
  }, [products, cartItems]);

  // Update cart products for recommendations when cart items change
  useEffect(() => {
    if (user && cartItems) {
      // For each product in cart, update recommendation data
      Object.keys(cartItems).forEach(productId => {
        if (cartItems[productId] > 0) {
          updateCartProduct(productId);
        }
      });
    }
  }, [cartItems, user, updateCartProduct]);

  const applyCoupon = () => {
    // Simple coupon logic - in a real app, this would be validated on the server
    if (couponCode === "SAVE10") {
      setDiscount(10);
      setIsCouponApplied(true);
      toast.success("Coupon applied! 10% discount");
    } else if (couponCode === "SAVE20") {
      setDiscount(20);
      setIsCouponApplied(true);
      toast.success("Coupon applied! 20% discount");
    } else {
      setDiscount(0);
      setIsCouponApplied(false);
      toast.error("Invalid coupon code");
    }
  };

  const removeCoupon = () => {
    setDiscount(0);
    setIsCouponApplied(false);
    setCouponCode("");
    toast.success("Coupon removed");
  };

  const subtotal = totalCartAmount();
  const tax = (subtotal * 2) / 100;
  const discountAmount = (subtotal * discount) / 100;
  const totalAmount = subtotal + tax - discountAmount;

  const placeOrder = async () => {
    try {
      if (!selectedAddress) {
        return toast.error("Please select an address");
      }
      // place order with cod
      if (paymentOption === "COD") {
        const { data } = await axios.post("/api/order/cod", {
          items: cartArray.map((item) => ({
            product: item._id,
            quantity: item.quantity,
          })),
          address: selectedAddress._id,
        });
        if (data.success) {
          toast.success(data.message);
          setCartItems({});
          navigate("/my-orders");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (!products.length || !cartItems) {
    return (
      <div className="mt-16 text-center py-12">
        <h1 className="text-3xl font-medium text-gray-500 dark:text-gray-400">Your cart is empty</h1>
        <p className="text-gray-400 dark:text-gray-500 mt-2">Add some products to your cart</p>
        <button 
          onClick={() => navigate("/products")}
          className="mt-6 px-6 py-3 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-4 mx-auto gap-8">
      <div className="flex-1">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Shopping Cart{" "}
            <span className="text-sm text-indigo-500 dark:text-indigo-400">({cartCount()} Items)</span>
          </h1>
          <button
            onClick={() => navigate("/products")}
            className="hidden md:flex items-center gap-2 text-indigo-500 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
          >
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1" stroke="#615fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Continue Shopping
          </button>
        </div>

        <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] text-gray-500 dark:text-gray-400 text-base font-medium pb-3 border-b border-gray-200 dark:border-gray-700">
          <p className="text-left">Product Details</p>
          <p className="text-center">Price</p>
          <p className="text-center">Quantity</p>
          <p className="text-center">Total</p>
        </div>

        {cartArray.map((product, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] text-gray-500 dark:text-gray-400 items-center py-4 border-b border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-4">
              <div
                onClick={() => {
                  navigate(`/product/${product.category}/${product._id}`);
                  scrollTo(0, 0);
                }}
                className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-500 transition"
              >
                <img
                  className="max-w-full h-full object-contain p-2"
                  src={`http://localhost:5000/images/${product.image[0]}`}
                  alt={product.name}
                />
              </div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-white">{product.name}</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{product.category}</p>
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm mt-2 flex items-center gap-1"
                >
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0" stroke="#FF532E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Remove
                </button>
              </div>
            </div>
            <div className="text-center">
              <p className="font-medium text-gray-800 dark:text-white">${product.offerPrice}</p>
            </div>
            <div className="flex items-center justify-center">
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                <button
                  onClick={() => updateCartItem(product._id, product.quantity - 1)}
                  disabled={product.quantity <= 1}
                  className={`w-8 h-8 flex items-center justify-center ${
                    product.quantity <= 1
                      ? "text-gray-400 dark:text-gray-500 cursor-not-allowed"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <span className="w-10 h-8 flex items-center justify-center text-gray-800 dark:text-white">
                  {product.quantity}
                </span>
                <button
                  onClick={() => updateCartItem(product._id, product.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="text-center font-medium text-gray-800 dark:text-white">
              ${(product.offerPrice * product.quantity).toFixed(2)}
            </div>
          </div>
        ))}

        <div className="mt-8 flex flex-col md:flex-row gap-4">
          <button
            onClick={() => navigate("/products")}
            className="flex items-center gap-2 text-indigo-500 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium py-3 px-6 border border-indigo-500 dark:border-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition"
          >
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1" stroke="#615fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Continue Shopping
          </button>
          <button
            onClick={() => setCartItems({})}
            className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium py-3 px-6 border border-red-500 dark:border-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition"
          >
            Clear Cart
          </button>
        </div>
      </div>

      <div className="w-full md:w-96">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Order Summary</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
              <span className="font-medium text-gray-800 dark:text-white">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Tax (2%)</span>
              <span className="font-medium text-gray-800 dark:text-white">${tax.toFixed(2)}</span>
            </div>
            {isCouponApplied && (
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Discount ({discount}%)</span>
                <span className="font-medium text-green-600 dark:text-green-400">-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between">
              <span className="text-lg font-bold text-gray-800 dark:text-white">Total</span>
              <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">${totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
              />
              <button
                onClick={applyCoupon}
                disabled={!couponCode.trim()}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  couponCode.trim()
                    ? "bg-indigo-500 dark:bg-indigo-600 text-white hover:bg-indigo-600 dark:hover:bg-indigo-700"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                }`}
              >
                Apply
              </button>
            </div>
            {isCouponApplied && (
              <button
                onClick={removeCoupon}
                className="text-sm text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium"
              >
                Remove Coupon
              </button>
            )}
          </div>

          <button
            onClick={() => setShowAddress(true)}
            className="w-full mt-6 py-3 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 font-medium transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      {/* Address Modal */}
      {showAddress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">Select Delivery Address</h3>
                <button
                  onClick={() => setShowAddress(false)}
                  className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                {address.length > 0 ? (
                  address.map((addr) => (
                    <div
                      key={addr._id}
                      onClick={() => setSelectedAddress(addr)}
                      className={`border rounded-lg p-4 cursor-pointer transition ${
                        selectedAddress?._id === addr._id
                          ? "border-indigo-500 dark:border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20"
                          : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                      }`}
                    >
                      <div className="flex items-start">
                        <input
                          type="radio"
                          checked={selectedAddress?._id === addr._id}
                          onChange={() => setSelectedAddress(addr)}
                          className="mt-1 h-4 w-4 text-indigo-600 dark:text-indigo-400 focus:ring-indigo-500"
                        />
                        <div className="ml-3">
                          <p className="font-medium text-gray-800 dark:text-white">{addr.name}</p>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">{addr.address}, {addr.city}, {addr.state} {addr.zipCode}</p>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">Phone: {addr.phone}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">No addresses found</p>
                    <button
                      onClick={() => {
                        setShowAddress(false);
                        navigate("/add-address");
                      }}
                      className="mt-4 text-indigo-500 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
                    >
                      Add New Address
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    setShowAddress(false);
                    navigate("/add-address");
                  }}
                  className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  Add New Address
                </button>
                <button
                  onClick={() => {
                    if (selectedAddress) {
                      setShowAddress(false);
                    } else {
                      toast.error("Please select an address");
                    }
                  }}
                  disabled={!selectedAddress}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                    selectedAddress
                      ? "bg-indigo-500 dark:bg-indigo-600 text-white hover:bg-indigo-600 dark:hover:bg-indigo-700"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;