import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { axios, user } = useContext(AppContext);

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
          {myOrders.map((order) => (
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
                      order.status === "Delivered" ? "bg-green-100 text-green-800" :
                      "bg-gray-100 text-gray-800"
                    }`}>
                      {order.status}
                    </p>
                    <p className="text-sm text-gray-600">Payment: {order.paymentType}</p>
                  </div>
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
          ))}
        </div>
      )}
    </div>
  );
};
export default MyOrders;