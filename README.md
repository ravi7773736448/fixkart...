# ShopHub - Production-Ready E-Commerce Platform

A modern, full-featured e-commerce platform built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

### Customer Features
- Browse featured and trending products
- Search and filter products by category and price
- View detailed product information
- Add products to cart
- Secure checkout process
- User authentication (sign up/login)
- Order history and tracking
- Responsive design for all devices

### Admin Features
- Role-based access control
- Product management (CRUD operations)
- Order management and status updates
- User management

### Technical Features
- TypeScript for type safety
- Supabase for backend (PostgreSQL database, authentication, and real-time features)
- Row Level Security (RLS) for data protection
- Modern React with hooks and context API
- Tailwind CSS for responsive styling
- Cart state management with database persistence
- Secure authentication flow

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Icons**: Lucide React
- **State Management**: React Context API

## Database Schema

### Tables
- **profiles** - User profile information
- **categories** - Product categories
- **products** - Product catalog
- **cart_items** - Shopping cart items
- **wishlist_items** - User wishlist
- **orders** - Order information
- **order_items** - Items in each order
- **reviews** - Product reviews and ratings

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Supabase account (already configured)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Environment variables are already configured in `.env`

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be created in the `dist` folder.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Input, Card)
│   ├── Navbar.tsx      # Navigation bar
│   ├── Footer.tsx      # Footer component
│   └── ProductCard.tsx # Product card component
├── contexts/           # React contexts
│   ├── AuthContext.tsx # Authentication state
│   └── CartContext.tsx # Shopping cart state
├── lib/               # Utilities and configurations
│   ├── supabase.ts    # Supabase client
│   └── database.types.ts # TypeScript types
├── pages/             # Page components
│   ├── HomePage.tsx    # Landing page
│   ├── ShopPage.tsx    # Product listing
│   ├── CartPage.tsx    # Shopping cart
│   ├── CheckoutPage.tsx # Checkout process
│   ├── AuthPage.tsx    # Login/Signup
│   └── ProfilePage.tsx # User profile and orders
└── App.tsx            # Main app component
```

## Key Features Explained

### Authentication
- Email/password authentication using Supabase Auth
- Automatic profile creation on signup
- Role-based access (user/admin)
- Protected routes and features

### Shopping Cart
- Real-time cart updates
- Persistent cart (saved to database)
- Quantity management
- Stock validation

### Product Management
- Category filtering
- Price range filtering
- Search functionality
- Featured and trending products
- Product ratings and reviews

### Order Processing
- Secure checkout flow
- Order history tracking
- Order status updates (pending, processing, shipped, delivered)
- Detailed order information

### Security
- Row Level Security (RLS) policies on all tables
- User data isolation
- Admin-only operations
- Secure authentication tokens

## Default Admin Setup

To create an admin user:

1. Sign up for a new account
2. Run this SQL in Supabase SQL Editor:

```sql
UPDATE profiles
SET role = 'admin'
WHERE id = 'YOUR_USER_ID';
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Database Migrations

All database migrations are in the `supabase/migrations` folder. The schema includes:

- User profiles with role management
- Product catalog with categories
- Shopping cart system
- Order management
- Review system
- Wishlist functionality

## Future Enhancements

Potential features to add:
- Payment integration (Stripe/PayPal)
- Product images upload to Supabase Storage
- Advanced admin dashboard
- Email notifications
- Product reviews and ratings display
- Wishlist functionality (UI)
- Order tracking system
- Multi-currency support
- Discount codes and promotions

## Contributing

This is a demo project. Feel free to fork and customize for your needs.

## License

MIT License - feel free to use this project for learning or commercial purposes.
