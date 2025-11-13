import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { axios, user } = useContext(AppContext);
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/order/user");
      if (data.success) {
        // Sort orders by date (newest first)
        const sortedOrders = data.orders.sort((a, b) => 
          new Date(b.createdAt) - new Date(a.createdAt)
        );
        setMyOrders(sortedOrders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  // Function to get status timeline for order tracking
  const getOrderTimeline = (status) => {
    const statuses = ["Processing", "Shipped", "Out for Delivery", "Delivered"];
    const statusIndex = statuses.indexOf(status);
    
    return statuses.map((s, index) => ({
      status: s,
      completed: index <= statusIndex,
      active: index === statusIndex
    }));
  };

  if (loading) {
    return (
      <div className="mt-16 text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        <p className="mt-4 text-gray-600">Loading your orders...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mt-16 text-center py-12">
        <h1 className="text-3xl font-medium text-gray-500">Please login to view orders</h1>
        <button 
          onClick={() => window.location.reload()}
          className="mt-6 px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="mt-8 max-w-6xl mx-auto px-4 pb-16">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Orders</h1>
      
      {myOrders.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">📦</div>
          <h2 className="text-2xl font-medium text-gray-500">No orders yet</h2>
          <p className="text-gray-400 mt-2">Your orders will appear here once you make a purchase</p>
          <button 
            onClick={() => navigate("/products")}
            className="mt-6 px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {myOrders.map((order) => {
            const timeline = getOrderTimeline(order.status);
            
            return (
              <div key={order._id} className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 p-4 border-b">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="font-medium">Order ID: {order._id}</p>
                      <p className="text-sm text-gray-600">
                        Placed on {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <p className="font-medium">Total: ${order.amount.toFixed(2)}</p>
                      <p className={`px-3 py-1 rounded-full text-sm font-medium ${
                        order.status === "Processing" ? "bg-yellow-100 text-yellow-800" :
                        order.status === "Shipped" ? "bg-blue-100 text-blue-800" :
                        order.status === "Out for Delivery" ? "bg-purple-100 text-purple-800" :
                        order.status === "Delivered" ? "bg-green-100 text-green-800" :
                        "bg-gray-100 text-gray-800"
                      }`}>
                        {order.status}
                      </p>
                      <p className="text-sm text-gray-600">Payment: {order.paymentType}</p>
                    </div>
                  </div>
                </div>
                
                {/* Order Tracking Timeline */}
                <div className="p-4 border-b">
                  <h3 className="font-medium text-lg mb-3">Order Tracking</h3>
                  <div className="flex items-center justify-between relative">
                    {/* Progress line */}
                    <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-200 z-0"></div>
                    
                    {timeline.map((step, index) => (
                      <div key={index} className="flex flex-col items-center z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          step.completed 
                            ? "bg-indigo-500 text-white" 
                            : "bg-gray-200 text-gray-500"
                        } ${
                          step.active ? "ring-4 ring-indigo-200" : ""
                        }`}>
                          {step.completed ? (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <span className="text-sm font-medium">{index + 1}</span>
                          )}
                        </div>
                        <p className={`text-xs mt-2 text-center w-24 ${
                          step.completed ? "text-gray-800" : "text-gray-500"
                        }`}>
                          {step.status}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-medium text-lg mb-3">Items in this order</h3>
                  <div className="space-y-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 border-b border-gray-100 last:border-b-0">
                        <div className="w-16 h-16 flex items-center justify-center border border-gray-200 rounded">
                          <img
                            src={`http://localhost:5000/images/${item.product.image[0]}`}
                            alt={item.product.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{item.product.name}</h4>
                          <p className="text-sm text-gray-600">{item.product.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${item.product.offerPrice.toFixed(2)}</p>
                          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 border-t">
                  <div className="flex justify-between">
                    <p className="text-gray-600">Order Total</p>
                    <p className="font-bold">${order.amount.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;