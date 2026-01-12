import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, axios } = useAppContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [addresses, setAddresses] = useState([]);
  const [loyaltyPoints, setLoyaltyPoints] = useState(null);

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || ""
      });
      
      // Fetch addresses
      fetchAddresses();
      
      // Fetch loyalty points
      fetchLoyaltyPoints();
    }
  }, [user]);

  const fetchAddresses = async () => {
    try {
      const { data } = await axios.get("/api/address/get");
      if (data.success) {
        setAddresses(data.addresses);
      }
    } catch (error) {
      console.error("Failed to fetch addresses", error);
    }
  };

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

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put("/api/user/profile", profileData);
      if (data.success) {
        alert("Profile updated successfully");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Failed to update profile");
    }
  };

  if (!user) {
    return (
      <div className="mt-16 text-center py-12">
        <h1 className="text-3xl font-medium text-gray-500">Please login to view profile</h1>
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
    <div className="mt-16 max-w-6xl mx-auto px-4 pb-16">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Profile</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="md:w-1/4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-indigo-700">
                  {user.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">{user.name}</h2>
              <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
            </div>
            
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  activeTab === "profile"
                    ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                Profile Information
              </button>
              <button
                onClick={() => setActiveTab("addresses")}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  activeTab === "addresses"
                    ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                Addresses
              </button>
              <button
                onClick={() => setActiveTab("loyalty")}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  activeTab === "loyalty"
                    ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                Loyalty Points
              </button>
              <button
                onClick={() => navigate("/my-orders")}
                className="w-full text-left px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                My Orders
              </button>
              <button
                onClick={() => navigate("/wishlist")}
                className="w-full text-left px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                My Wishlist
              </button>
            </nav>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="md:w-3/4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
            {activeTab === "profile" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Profile Information</h2>
                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
                    />
                  </div>
                  
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 font-medium transition"
                    >
                      Update Profile
                    </button>
                  </div>
                </form>
              </div>
            )}
            
            {activeTab === "addresses" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">My Addresses</h2>
                  <button
                    onClick={() => navigate("/add-address")}
                    className="px-4 py-2 bg-indigo-500 dark:bg-indigo-600 text-white rounded-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 font-medium transition"
                  >
                    Add New Address
                  </button>
                </div>
                
                {addresses.length > 0 ? (
                  <div className="space-y-4">
                    {addresses.map((address) => (
                      <div key={address._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex justify-between">
                          <div>
                            <h3 className="font-medium text-gray-800 dark:text-white">{address.name}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{address.address}</p>
                            <p className="text-gray-600 dark:text-gray-400">{address.city}, {address.state} {address.zipCode}</p>
                            <p className="text-gray-600 dark:text-gray-400">Phone: {address.phone}</p>
                          </div>
                          <button
                            onClick={() => navigate(`/edit-address/${address._id}`)}
                            className="text-indigo-500 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">No addresses found</p>
                    <button
                      onClick={() => navigate("/add-address")}
                      className="mt-4 text-indigo-500 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
                    >
                      Add New Address
                    </button>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === "loyalty" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Loyalty Points</h2>
                
                {loyaltyPoints ? (
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-indigo-100">Your Current Points</p>
                        <p className="text-4xl font-bold mt-2">{loyaltyPoints.points}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-indigo-100">Tier</p>
                        <p className="text-xl font-bold mt-2">
                          {loyaltyPoints.points >= 1000 ? "Gold" : 
                           loyaltyPoints.points >= 500 ? "Silver" : 
                           loyaltyPoints.points >= 100 ? "Bronze" : "Starter"}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <div className="flex justify-between text-sm text-indigo-100 mb-2">
                        <span>Progress to next tier</span>
                        <span>
                          {loyaltyPoints.points >= 1000 ? "Max tier reached" : 
                           loyaltyPoints.points >= 500 ? `${1000 - loyaltyPoints.points} points to Gold` : 
                           loyaltyPoints.points >= 100 ? `${500 - loyaltyPoints.points} points to Silver` : 
                           `${100 - loyaltyPoints.points} points to Bronze`}
                        </span>
                      </div>
                      <div className="w-full bg-indigo-400 rounded-full h-2">
                        <div 
                          className="bg-white h-2 rounded-full" 
                          style={{ 
                            width: `${loyaltyPoints.points >= 1000 ? 100 : 
                                    loyaltyPoints.points >= 500 ? (loyaltyPoints.points / 1000) * 100 : 
                                    loyaltyPoints.points >= 100 ? (loyaltyPoints.points / 500) * 100 : 
                                    (loyaltyPoints.points / 100) * 100}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-indigo-400/30 rounded-lg p-4">
                        <p className="text-indigo-100">Points Earned</p>
                        <p className="text-2xl font-bold">{loyaltyPoints.pointsEarned || 0}</p>
                      </div>
                      <div className="bg-indigo-400/30 rounded-lg p-4">
                        <p className="text-indigo-100">Points Spent</p>
                        <p className="text-2xl font-bold">{loyaltyPoints.pointsSpent || 0}</p>
                      </div>
                      <div className="bg-indigo-400/30 rounded-lg p-4">
                        <p className="text-indigo-100">Total Orders</p>
                        <p className="text-2xl font-bold">{loyaltyPoints.totalOrders || 0}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">Loading loyalty points...</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;