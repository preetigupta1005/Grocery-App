import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link } from "react-router-dom";
import { FaCoins, FaGift, FaHistory, FaCrown } from "react-icons/fa";

const LoyaltyPoints = () => {
  const { axios, user } = useAppContext();
  const [loyaltyPoints, setLoyaltyPoints] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLoyaltyPointsData = async () => {
      try {
        setLoading(true);
        // Fetch loyalty points balance
        const pointsResponse = await axios.get("/api/loyaltypoints");
        setLoyaltyPoints(pointsResponse.data.loyaltyPoints);
        
        // Fetch transaction history
        const transactionsResponse = await axios.get("/api/loyaltypoints/transactions");
        setTransactions(transactionsResponse.data.transactions);
      } catch (err) {
        setError("Failed to load loyalty points data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchLoyaltyPointsData();
    }
  }, [user, axios]);

  // Get tier benefits based on tier level
  const getTierBenefits = (tier) => {
    switch (tier) {
      case 'Platinum':
        return {
          discount: '15%',
          color: 'from-purple-600 to-indigo-600',
          icon: <FaCrown className="text-yellow-300" />
        };
      case 'Gold':
        return {
          discount: '10%',
          color: 'from-yellow-500 to-yellow-600',
          icon: <FaCrown className="text-yellow-200" />
        };
      case 'Silver':
        return {
          discount: '5%',
          color: 'from-gray-300 to-gray-400',
          icon: <FaCrown className="text-gray-100" />
        };
      default:
        return {
          discount: '0%',
          color: 'from-amber-800 to-amber-900',
          icon: <FaCrown className="text-amber-200" />
        };
    }
  };

  // Get next tier requirement
  const getNextTierRequirement = (currentPoints, currentTier) => {
    switch (currentTier) {
      case 'Bronze':
        return { next: 'Silver', pointsNeeded: Math.max(0, 1000 - currentPoints) };
      case 'Silver':
        return { next: 'Gold', pointsNeeded: Math.max(0, 5000 - currentPoints) };
      case 'Gold':
        return { next: 'Platinum', pointsNeeded: Math.max(0, 10000 - currentPoints) };
      default:
        return { next: null, pointsNeeded: 0 };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error! </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  if (!loyaltyPoints) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-blue-100 dark:bg-blue-900 border border-blue-400 dark:border-blue-700 text-blue-700 dark:text-blue-200 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">No loyalty points data available</span>
        </div>
      </div>
    );
  }

  const tierBenefits = getTierBenefits(loyaltyPoints.tier);
  const nextTier = getNextTierRequirement(loyaltyPoints.points, loyaltyPoints.tier);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">Loyalty Points</h1>
        
        {/* Points Summary Card */}
        <div className={`bg-gradient-to-r ${tierBenefits.color} rounded-xl shadow-lg p-6 mb-8 text-white`}>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="bg-white bg-opacity-20 rounded-full p-3 mr-4">
                <FaCoins className="text-2xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{loyaltyPoints.points} Points</h2>
                <p className="opacity-90">Current Balance</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="mr-4 text-right">
                <div className="flex items-center">
                  <span className="text-xl font-bold mr-2">{tierBenefits.icon}</span>
                  <span className="text-xl font-bold">{loyaltyPoints.tier} Tier</span>
                </div>
                <p className="opacity-90">{tierBenefits.discount} Discount</p>
              </div>
            </div>
          </div>
          
          {nextTier.next && (
            <div className="mt-4 pt-4 border-t border-white border-opacity-20">
              <p className="opacity-90">
                Earn {nextTier.pointsNeeded} more points to reach {nextTier.next} Tier
              </p>
              <div className="w-full bg-white bg-opacity-20 rounded-full h-2 mt-2">
                <div 
                  className="bg-white h-2 rounded-full" 
                  style={{ width: `${Math.min(100, ((loyaltyPoints.points + nextTier.pointsNeeded) - (nextTier.pointsNeeded)) / (nextTier.pointsNeeded > 0 ? nextTier.pointsNeeded : 1)) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
        
        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full mr-3">
                <FaCoins className="text-blue-600 dark:text-blue-400 text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Earn Points</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Earn 1 point for every $1 spent on purchases. Points never expire!
            </p>
            <Link to="/products" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
              Start Shopping →
            </Link>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full mr-3">
                <FaGift className="text-green-600 dark:text-green-400 text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Redeem Rewards</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Redeem your points for discounts on future purchases. 100 points = $1 discount.
            </p>
            <button className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 font-medium">
              Coming Soon
            </button>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full mr-3">
                <FaCrown className="text-purple-600 dark:text-purple-400 text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Exclusive Benefits</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Higher tiers unlock exclusive discounts, early access to sales, and free shipping.
            </p>
            <div className="text-sm">
              <p className="font-medium text-gray-800 dark:text-white">Current Tier Benefits:</p>
              <ul className="list-disc pl-5 mt-2 text-gray-600 dark:text-gray-300">
                <li>{tierBenefits.discount} off all purchases</li>
                <li>Priority customer support</li>
                {loyaltyPoints.tier !== 'Bronze' && <li>Free shipping on orders over $30</li>}
                {loyaltyPoints.tier === 'Gold' && <li>Early access to new products</li>}
                {loyaltyPoints.tier === 'Platinum' && <li>Exclusive Platinum member events</li>}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Transaction History */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center mb-6">
            <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full mr-3">
              <FaHistory className="text-gray-600 dark:text-gray-300 text-xl" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">Transaction History</h2>
          </div>
          
          {transactions.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No transactions yet. Start shopping to earn points!</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Description
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Points
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Type
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {transactions.slice(0, 10).map((transaction) => (
                    <tr key={transaction._id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {new Date(transaction.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {transaction.description}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                        transaction.type === 'EARNED' ? 'text-green-600 dark:text-green-400' : 
                        transaction.type === 'SPENT' ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'
                      }`}>
                        {transaction.type === 'EARNED' ? '+' : ''}{transaction.points}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          transaction.type === 'EARNED' ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' :
                          transaction.type === 'SPENT' ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200' : 
                          'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                        }`}>
                          {transaction.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoyaltyPoints;