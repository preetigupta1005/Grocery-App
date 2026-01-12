# Grocery MERN App

A full-stack e-commerce grocery application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
  - [Using Docker (Recommended)](#using-docker-recommended)
  - [Manual Setup](#manual-setup)
- [Default Accounts](#default-accounts)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)

## Features

### User Features
- User authentication (register/login/logout)
- Browse products by category
- Search functionality
- Add products to cart
- Manage cart items (add/remove/update quantity)
- Place orders
- View order history
- Manage delivery addresses
- **Loyalty Points System** - Earn points for purchases with tier benefits
- **Wishlist** - Save products for later
- **Product Recommendations** - Personalized product suggestions based on browsing and purchase history
- **Product Comparison** - Compare multiple products side-by-side
- **Product Reviews** - Read and write product reviews
- **Notifications** - Stay updated with order and account notifications
- **Deals & Discounts** - Special offers and discount deals
- **Customer Support** - Live chat support system
- **Enhanced Order Tracking** - Real-time order status updates
- **User Profile Management** - Manage personal information and addresses
- **Dark Mode** - Toggle between light and dark themes with custom SVG toggle

### Seller Features
- Seller authentication (login/logout)
- Add new products
- Manage product inventory
- View product list
- View and manage orders

### Advanced Features
- **Advanced Product Filtering** - Filter by category, brand, price, ratings, discounts, and stock status
- **Enhanced Search** - Improved search with better results and filtering
- **Responsive Design** - Fully responsive UI for all device sizes
- **Dark Mode Support** - Complete dark mode implementation across all components

## Tech Stack

- **Frontend**: React, Vite, TailwindCSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT, bcrypt
- **Image Storage**: Cloudinary
- **Payment Processing**: Stripe (integrated)
- **Containerization**: Docker

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Docker (for containerization)
- MongoDB (if not using Docker)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd grocery-mern-app
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   cd ..
   ```

3. Install frontend dependencies:
   ```bash
   cd client
   npm install
   cd ..
   ```

## Running the Application

### Using Docker (Recommended)

1. Start MongoDB container:
   ```bash
   docker run -d -p 27017:27017 --name grocery-mongodb mongo:latest
   ```

2. Start backend server:
   ```bash
   cd backend
   npm run dev
   ```

3. Start frontend server (in a new terminal):
   ```bash
   cd client
   npm run dev
   ```

### Manual Setup

1. Start MongoDB locally (ensure MongoDB is installed and running)

2. Start backend server:
   ```bash
   cd backend
   npm run dev
   ```

3. Start frontend server (in a new terminal):
   ```bash
   cd client
   npm run dev
   ```

## Default Accounts

### Seller Accounts

1. **Default Admin Seller**:
   - Email: admin@gmail.com
   - Password: admin123

2. **Additional Seller** (created via script):
   - Email: newseller@gmail.com
   - Password: newseller123

### User Accounts

1. **Admin User** (created via script):
   - Email: admin@gmail.com
   - Password: admin123

To create additional users, use the registration form in the application or run:
```bash
cd backend
node create-admin.js
```

## API Endpoints

### User Endpoints
- `POST /api/user/register` - Register a new user
- `POST /api/user/login` - Login as a user
- `GET /api/user/is-auth` - Check user authentication status
- `GET /api/user/logout` - Logout user
- `PUT /api/user/profile` - Update user profile information

### Seller Endpoints
- `POST /api/seller/login` - Login as a seller
- `GET /api/seller/is-auth` - Check seller authentication status
- `GET /api/seller/logout` - Logout seller

### Product Endpoints
- `GET /api/product/list` - Get all products
- `GET /api/product/:id` - Get a specific product
- `GET /api/product/related/:category` - Get related products by category
- `POST /api/product/add` - Add a new product (seller only)
- `PUT /api/product/update/:id` - Update a product (seller only)
- `DELETE /api/product/remove/:id` - Remove a product (seller only)

### Cart Endpoints
- `POST /api/cart/update` - Update cart items
- `GET /api/cart/get` - Get cart items

### Order Endpoints
- `POST /api/order/place` - Place a new order
- `GET /api/order/userorders` - Get user orders
- `GET /api/order/list` - Get all orders (seller only)
- `PUT /api/order/status/:id` - Update order status (seller only)

### Additional Endpoints
- `POST /api/wishlist/add` - Add product to wishlist
- `POST /api/wishlist/remove` - Remove product from wishlist
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/review/add` - Add product review
- `GET /api/review/:productId` - Get product reviews
- `POST /api/notification/read` - Mark notification as read
- `POST /api/notification/read-all` - Mark all notifications as read
- `GET /api/notification` - Get user notifications
- `POST /api/loyaltypoints/add` - Add loyalty points (admin only)
- `POST /api/loyaltypoints/spend` - Spend loyalty points
- `GET /api/loyaltypoints` - Get user loyalty points
- `GET /api/loyaltypoints/transactions` - Get loyalty points transaction history
- `POST /api/recommendation/view` - Update viewed product for recommendations
- `POST /api/recommendation/purchase` - Update purchased product for recommendations
- `POST /api/recommendation/cart` - Update cart product for recommendations
- `POST /api/recommendation/wishlist` - Update wishlist product for recommendations
- `GET /api/recommendation` - Get user recommendations

## Project Structure

```
grocery-mern-app/
├── backend/
│   ├── config/          # Configuration files
│   ├── controller/      # Request handlers
│   ├── middlewares/     # Custom middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── .env             # Environment variables
│   └── index.js         # Server entry point
├── client/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # React context providers
│   │   ├── modals/      # Modal components
│   │   ├── pages/       # Page components
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # React entry point
│   └── vite.config.js   # Vite configuration
└── docker-compose.yml   # Docker configuration
```

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/grocery-app
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development

# Admin seller credentials
SELLER_EMAIL="admin@gmail.com"
SELLER_PASSWORD="admin123"

# Cloudinary credentials
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

### Frontend (.env)
```env
VITE_BACKEND_URL="http://localhost:5000"
```

## Accessing the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **MongoDB**: mongodb://localhost:27017

## Additional Scripts

- `node create-admin.js` - Create admin user in database
- `node create-seller.js` - Create seller in database
- `docker-compose up -d` - Start all services with Docker Compose