import { useEffect, useState } from 'react';
import { Filter } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  compare_at_price: number | null;
  image_url: string | null;
  rating: number;
  review_count: number;
  stock: number;
  category_id: string | null;
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface ShopPageProps {
  onNavigate: (page: string, slug?: string) => void;
  searchQuery?: string;
}

export function ShopPage({ onNavigate, searchQuery = '' }: ShopPageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState('name');

  // Demo product data
  const allProducts: Product[] = [
    { id: '1', name: 'Smartphone', slug: 'smartphone', price: 499, compare_at_price: 599, image_url: 'https://via.placeholder.com/150', rating: 4.5, review_count: 10, stock: 20, category_id: '1' },
    { id: '2', name: 'T-Shirt', slug: 't-shirt', price: 25, compare_at_price: 35, image_url: 'https://via.placeholder.com/150', rating: 4, review_count: 5, stock: 50, category_id: '2' },
    { id: '3', name: 'Novel Book', slug: 'novel-book', price: 15, compare_at_price: null, image_url: 'https://via.placeholder.com/150', rating: 5, review_count: 20, stock: 30, category_id: '3' },
    { id: '4', name: 'Laptop', slug: 'laptop', price: 899, compare_at_price: 999, image_url: 'https://via.placeholder.com/150', rating: 4.7, review_count: 8, stock: 15, category_id: '1' },
    { id: '5', name: 'Jeans', slug: 'jeans', price: 50, compare_at_price: 70, image_url: 'https://via.placeholder.com/150', rating: 4.2, review_count: 12, stock: 40, category_id: '2' },
    { id: '6', name: 'Cookbook', slug: 'cookbook', price: 30, compare_at_price: null, image_url: 'https://via.placeholder.com/150', rating: 4.8, review_count: 6, stock: 25, category_id: '3' },
    { id: '7', name: 'Headphones', slug: 'headphones', price: 150, compare_at_price: 200, image_url: 'https://via.placeholder.com/150', rating: 4.3, review_count: 18, stock: 35, category_id: '1' },
    { id: '8', name: 'Jacket', slug: 'jacket', price: 120, compare_at_price: 150, image_url: 'https://via.placeholder.com/150', rating: 4.6, review_count: 7, stock: 22, category_id: '2' },
    { id: '9', name: 'Science Fiction Book', slug: 'sci-fi-book', price: 20, compare_at_price: 25, image_url: 'https://via.placeholder.com/150', rating: 5, review_count: 15, stock: 28, category_id: '3' },
  ];

  // Demo categories
  const demoCategories: Category[] = [
    { id: '1', name: 'Electronics', slug: 'electronics' },
    { id: '2', name: 'Clothing', slug: 'clothing' },
    { id: '3', name: 'Books', slug: 'books' },
  ];

  useEffect(() => {
    setCategories(demoCategories);
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [selectedCategory, searchQuery, sortBy, priceRange]);

  const filterAndSortProducts = () => {
    setLoading(true);

    let filtered = allProducts.filter(
      (p) =>
        (!selectedCategory || p.category_id === selectedCategory) &&
        p.price >= priceRange[0] &&
        p.price <= priceRange[1] &&
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      return a.name.localeCompare(b.name);
    });

    setProducts(filtered);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shop All Products</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </h3>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={selectedCategory || ''}
                  onChange={(e) => setSelectedCategory(e.target.value || null)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="name">Name</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  onMouseUp={filterAndSortProducts}
                  onTouchEnd={filterAndSortProducts}
                  className="w-full"
                />
              </div>
            </div>
          </aside>

          <main className="flex-1">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No products found</p>
              </div>
            ) : (
              <>
                <p className="text-gray-600 mb-6">{products.length} products found</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onNavigate={(slug) => onNavigate('product', slug)}
                    />
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
