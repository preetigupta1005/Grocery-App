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
        <h1 className="text-3xl font-medium text-gray-500">Your cart is empty</h1>
        <p className="text-gray-400 mt-2">Add some products to your cart</p>
        <button 
          onClick={() => navigate("/products")}
          className="mt-6 px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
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
          <h1 className="text-3xl font-bold text-gray-800">
            Shopping Cart{" "}
            <span className="text-sm text-indigo-500">({cartCount()} Items)</span>
          </h1>
          <button
            onClick={() => navigate("/products")}
            className="hidden md:flex items-center gap-2 text-indigo-500 hover:text-indigo-700 font-medium"
          >
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1" stroke="#615fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Continue Shopping
          </button>
        </div>

        <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] text-gray-500 text-base font-medium pb-3 border-b border-gray-200">
          <p className="text-left">Product Details</p>
          <p className="text-center">Price</p>
          <p className="text-center">Quantity</p>
          <p className="text-center">Total</p>
        </div>

        {cartArray.map((product, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] text-gray-500 items-center py-4 border-b border-gray-200"
          >
            <div className="flex items-center gap-4">
              <div
                onClick={() => {
                  navigate(`/product/${product.category}/${product._id}`);
                  scrollTo(0, 0);
                }}
                className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded-lg cursor-pointer hover:border-indigo-300 transition"
              >
                <img
                  className="max-w-full h-full object-contain p-2"
                  src={`http://localhost:5000/images/${product.image[0]}`}
                  alt={product.name}
                />
              </div>
              <div>
                <p className="font-semibold text-gray-800">{product.name}</p>
                <p className="text-gray-500 text-sm">{product.category}</p>
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="text-red-500 hover:text-red-700 text-sm mt-2 flex items-center gap-1"
                >
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0" stroke="#FF532E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Remove
                </button>
              </div>
            </div>
            
            <div className="md:text-center mt-4 md:mt-0">
              <p className="font-medium text-gray-800">${product.offerPrice}</p>
            </div>
            
            <div className="md:text-center mt-4 md:mt-0">
              <div className="flex items-center justify-center border border-gray-300 rounded-lg w-fit mx-auto">
                <button
                  onClick={() => updateCartItem(product._id, Math.max(1, cartItems[product._id] - 1))}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-lg"
                >
                  -
                </button>
                <span className="px-3 py-1">{cartItems[product._id]}</span>
                <button
                  onClick={() => updateCartItem(product._id, cartItems[product._id] + 1)}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-lg"
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="md:text-center mt-4 md:mt-0">
              <p className="font-medium text-gray-800">${(product.offerPrice * product.quantity).toFixed(2)}</p>
            </div>
          </div>
        ))}

        <button
          onClick={() => navigate("/products")}
          className="md:hidden flex items-center mt-6 gap-2 text-indigo-500 font-medium"
        >
          <svg width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1" stroke="#615fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Continue Shopping
        </button>
      </div>
      
      <div className="md:max-w-[360px] w-full bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
        
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium uppercase text-gray-500 mb-2">Delivery Address</p>
            <div className="relative">
              <div className="bg-gray-50 p-3 border border-gray-300 rounded-lg">
                {selectedAddress ? (
                  <p className="text-gray-700">
                    {selectedAddress.firstName} {selectedAddress.lastName}
                    <br />
                    {selectedAddress.street}, {selectedAddress.city}
                    <br />
                    {selectedAddress.state}, {selectedAddress.zipCode}
                    <br />
                    {selectedAddress.country}
                  </p>
                ) : (
                  <p className="text-gray-500">No address selected</p>
                )}
              </div>
              <button
                onClick={() => navigate("/add-address")}
                className="mt-2 text-indigo-500 hover:text-indigo-700 text-sm font-medium"
              >
                {selectedAddress ? "Change Address" : "Add Address"}
              </button>
              
              {showAddress && address.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 py-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                  {address.map((addr, index) => (
                    <p
                      key={index}
                      onClick={() => {
                        setSelectedAddress(addr);
                        setShowAddress(false);
                      }}
                      className="text-gray-700 p-3 hover:bg-gray-100 cursor-pointer"
                    >
                      {addr.firstName} {addr.lastName}
                      <br />
                      <span className="text-sm text-gray-500">
                        {addr.street}, {addr.city}, {addr.state}
                      </span>
                    </p>
                  ))}
                  <p
                    onClick={() => navigate("/add-address")}
                    className="text-indigo-500 text-center cursor-pointer p-3 hover:bg-indigo-50"
                  >
                    Add New Address
                  </p>
                </div>
              )}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium uppercase text-gray-500 mb-2">Coupon Code</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                disabled={isCouponApplied}
              />
              {isCouponApplied ? (
                <button
                  onClick={removeCoupon}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600"
                >
                  Remove
                </button>
              ) : (
                <button
                  onClick={applyCoupon}
                  className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-600"
                >
                  Apply
                </button>
              )}
            </div>
            {isCouponApplied && (
              <p className="text-green-600 text-sm mt-1">Coupon applied! {discount}% discount</p>
            )}
          </div>

          <div>
            <p className="text-sm font-medium uppercase text-gray-500 mb-2">Payment Method</p>
            <select
              onChange={(e) => setPaymentOption(e.target.value)}
              value={paymentOption}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="COD">Cash On Delivery</option>
              <option value="Online">Online Payment</option>
            </select>
          </div>
        </div>

        <div className="border-t border-gray-200 my-6 pt-6 space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax (2%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount ({discount}%)</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-bold mt-3 text-gray-800">
            <span>Total</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={placeOrder}
          disabled={!selectedAddress}
          className={`w-full py-3 mt-4 font-medium rounded-lg transition ${
            selectedAddress 
              ? "bg-indigo-500 text-white hover:bg-indigo-600 cursor-pointer" 
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {paymentOption === "COD" ? "Place Order" : "Proceed to Checkout"}
        </button>
      </div>
    </div>
  );
};
export default Cart;