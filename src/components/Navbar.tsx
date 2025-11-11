import React from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => onNavigate('home')}>
            <h1 className="text-2xl font-bold text-purple-600">FixKart</h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('shop')}
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              Shop
            </button>
            <button
              onClick={() => onNavigate('categories')}
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              Categories
            </button>
            <button
              onClick={() => onNavigate('orders')}
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              Orders
            </button>
            
          </div>

          {/* Login/Register */}
          <div className="hidden md:flex space-x-4">
            <button
              onClick={() => onNavigate('login')}
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              Login
            </button>
            <button
              onClick={() => onNavigate('register')}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 font-medium"
            >
              Register
            </button>
          </div>

          {/* Mobile Menu Button (optional) */}
          {/* Can be implemented if you plan responsive mobile navbar */}
        </div>
      </div>
    </nav>
  );
};
