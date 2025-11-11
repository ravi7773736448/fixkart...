import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  description?: string;
  featured?: boolean;
}

interface CategoriesPageProps {
  onNavigate: (page: string, slug?: string) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ onNavigate }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Demo categories
    const demoCategories: Category[] = [
      { id: '1', name: 'Electronics', slug: 'electronics', imageUrl: 'https://via.placeholder.com/150?text=Electronics', description: 'Latest gadgets & devices', featured: true },
      { id: '2', name: 'Clothing', slug: 'clothing', imageUrl: 'https://via.placeholder.com/150?text=Clothing', description: 'Fashionable outfits', featured: false },
      { id: '3', name: 'Books', slug: 'books', imageUrl: 'https://via.placeholder.com/150?text=Books', description: 'Bestsellers & classics', featured: false },
      { id: '4', name: 'Home & Kitchen', slug: 'home-kitchen', imageUrl: 'https://via.placeholder.com/150?text=Home+%26+Kitchen', description: 'Essentials for your home', featured: true },
      { id: '5', name: 'Toys', slug: 'toys', imageUrl: 'https://via.placeholder.com/150?text=Toys', description: 'Fun & games for kids', featured: false },
    ];
    setCategories(demoCategories);
  }, []);

  // Filtered categories based on search
  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6 text-center">Shop by Category</h1>

        {/* Search Bar */}
        <div className="mb-10 flex justify-center">
          <input
            type="text"
            placeholder="Search categories..."
            className="w-full max-w-md px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((cat) => (
              <div
                key={cat.id}
                className="group cursor-pointer bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl"
                onClick={() => onNavigate('shop', cat.id)}
              >
                <div className="relative w-full h-48 overflow-hidden">
                  <img
                    src={cat.imageUrl || 'https://via.placeholder.com/300x200?text=Category'}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  {cat.featured && (
                    <span className="absolute top-3 left-3 bg-purple-600 text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
                      Featured
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-20"></div>
                </div>
                <div className="p-6 flex flex-col justify-between h-36">
                  <h2 className="text-xl font-semibold text-gray-800">{cat.name}</h2>
                  <p className="text-gray-500 text-sm mb-4">{cat.description}</p>
                  <div className="flex justify-between items-center">
                    <button className="flex items-center text-purple-600 hover:text-purple-800 font-medium transition-colors">
                      Shop Now <ShoppingBag className="w-5 h-5 ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">No categories found.</p>
          )}
        </div>
      </div>
    </div>
  );
};
