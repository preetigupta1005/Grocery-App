import { useAppContext } from "../context/AppContext";
import { useEffect, useState } from "react";

const Notifications = () => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useAppContext();
  const [filteredNotifications, setFilteredNotifications] = useState("all");

  const handleMarkAsRead = async (id) => {
    await markNotificationAsRead(id);
  };

  const handleMarkAllAsRead = async () => {
    await markAllNotificationsAsRead();
  };

  const getFilteredNotifications = () => {
    if (filteredNotifications === "unread") {
      return notifications.filter(n => !n.read);
    } else if (filteredNotifications === "read") {
      return notifications.filter(n => n.read);
    }
    return notifications;
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "order":
        return "📦";
      case "promotion":
        return "🎉";
      case "reminder":
        return "⏰";
      default:
        return "🔔";
    }
  };

  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
  };

  if (notifications.length === 0) {
    return (
      <div className="mt-16 text-center py-12">
        <div className="text-5xl mb-4">🔔</div>
        <h1 className="text-3xl font-medium text-gray-500">No notifications</h1>
        <p className="text-gray-400 mt-2">You'll see notifications here when they arrive</p>
      </div>
    );
  }

  return (
    <div className="mt-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Notifications</h1>
        <div className="flex flex-wrap gap-4 mt-4 md:mt-0">
          <select
            value={filteredNotifications}
            onChange={(e) => setFilteredNotifications(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          >
            <option value="all">All Notifications</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
          <button
            onClick={handleMarkAllAsRead}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
          >
            Mark All as Read
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
        <ul className="divide-y divide-gray-200">
          {getFilteredNotifications().map((notification) => (
            <li 
              key={notification._id} 
              className={`p-4 hover:bg-gray-50 transition ${
                notification.read ? "bg-white" : "bg-blue-50"
              }`}
            >
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                </div>
                <div className="ml-4 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-sm font-medium ${
                      notification.read ? "text-gray-900" : "text-gray-900 font-semibold"
                    }`}>
                      {notification.title}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {getTimeAgo(notification.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">
                    {notification.message}
                  </p>
                  <div className="mt-2 flex items-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                    </span>
                    {!notification.read && (
                      <button
                        onClick={() => handleMarkAsRead(notification._id)}
                        className="ml-4 text-xs text-indigo-600 hover:text-indigo-800"
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Notifications;