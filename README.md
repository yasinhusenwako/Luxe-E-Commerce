# LUXE - Premium E-Commerce Platform

A modern, full-stack e-commerce application built with React, Vite, and Node.js. LUXE offers a seamless shopping experience with product browsing, cart management, wishlist functionality, and a powerful admin dashboard.

## Features

### Customer Features
- 🛍️ **Product Catalog** - Browse and search products with filters and categories
- ❤️ **Wishlist** - Save favorite items for later
- 🛒 **Shopping Cart** - Add/remove items with real-time updates
- 💳 **Checkout** - Secure checkout process with order confirmation
- 📦 **Order Management** - View order history and status
- 👤 **User Authentication** - Sign up and login with Firebase
- 🔍 **Smart Search** - Search products by name and tags
- ⭐ **Product Reviews** - Star rating system for products

### Admin Features
- 📊 **Dashboard** - Comprehensive analytics and management interface
- 📝 **Product Management** - Create, update, and delete products
- 📋 **Order Management** - View and manage customer orders
- 👥 **User Management** - Manage user accounts and roles
- 💰 **Sales Analytics** - Track revenue and performance metrics

## Tech Stack

### Frontend
- **React** 19.2.6 - UI framework
- **Vite** 8.0.12 - Build tool with HMR
- **React Router DOM** 7.17.0 - Client-side routing
- **Tailwind CSS** 3.4.19 - Utility-first CSS framework
- **Firebase** 12.14.0 - Authentication and database
- **Axios** 1.17.0 - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** 4.18.3 - Server framework
- **MongoDB** - NoSQL database with Mongoose 8.2.1
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing

## Project Structure

```
E-Commerce/
├── src/                    # Frontend source code
│   ├── components/         # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Modal.jsx
│   │   ├── Badge.jsx
│   │   ├── StarRating.jsx
│   │   └── Pagination.jsx
│   ├── pages/             # Page components
│   │   ├── HomePage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── ProductDetailPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── OrderSuccessPage.jsx
│   │   ├── LoginRegisterPage.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── OrdersPage.jsx
│   │   ├── WishlistPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── context/           # React Context providers
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   ├── ProductContext.jsx
│   │   ├── ToastContext.jsx
│   │   └── WishlistContext.jsx
│   ├── services/          # API service functions
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── cartService.js
│   │   ├── orderService.js
│   │   ├── productService.js
│   │   └── index.js
│   ├── firebase/          # Firebase configuration
│   │   ├── config.js
│   │   ├── auth.js
│   │   ├── firestore.js
│   │   └── storage.js
│   ├── data/              # Mock data
│   │   └── mockData.js
│   ├── assets/            # Static assets
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css           # Global styles
├── server/                # Backend source code
│   ├── models/            # MongoDB models
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/            # API endpoints
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── middleware/        # Express middleware
│   │   └── auth.js
│   ├── db.js              # Database connection
│   ├── server.js          # Main server file
│   ├── seed.js            # Database seeding
│   └── package.json
├── public/                # Static files
├── package.json           # Frontend dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
└── README.md              # This file
```

## Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn
- MongoDB instance (local or cloud)
- Firebase account

### Frontend Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Backend Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/luxe
JWT_SECRET=your_jwt_secret_key_here
```

4. Seed the database (optional):
```bash
npm run seed
```

5. Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

## Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

### Backend
- `npm run start` - Start server
- `npm run dev` - Start with nodemon (auto-reload)
- `npm run seed` - Seed database with initial data

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove item from cart

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details

## State Management

The application uses React Context API for state management:

- **AuthContext** - User authentication and profile
- **CartContext** - Shopping cart state
- **ProductContext** - Product listing and filters
- **WishlistContext** - Wishlist management
- **ToastContext** - Toast notifications

## Styling

The project uses Tailwind CSS for styling with custom configuration for:
- Color schemes
- Typography
- Spacing
- Component utilities

Material Symbols icons are used throughout the UI for a clean, modern appearance.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Code splitting with React Router
- Lazy loading of images
- Optimized bundle size with Vite
- Efficient state management with Context API
- MongoDB indexing for fast queries

## Security Features

- JWT authentication
- Password hashing with bcryptjs
- CORS protection
- Input validation
- Firestore security rules

## Database Schema

### Users
- Email, password, name, role (user/admin)
- Timestamps for creation and updates

### Products
- Name, description, price, images
- Category, tags, ratings
- Inventory tracking

### Orders
- User reference, order items
- Status, total amount
- Shipping and billing information

### Cart
- User reference, product items
- Quantity and pricing information

## Deployment

### Frontend Deployment (Vercel)
```bash
npm run build
vercel
```

### Backend Deployment (Heroku/Railway)
```bash
cd server
npm install
heroku create your-app-name
git push heroku main
```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@luxe-store.com or open an issue on GitHub.

## Acknowledgments

- React and Vite communities
- Firebase documentation
- Tailwind CSS framework
- Material Design Icons
