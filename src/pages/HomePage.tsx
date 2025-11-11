import { useEffect, useState } from 'react';
import { TrendingUp, Star, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/Button';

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
}

interface HomePageProps {
  onNavigate: (page: string, slug?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const [featured, trending] = await Promise.all([
        supabase
          .from('products')
          .select('id, name, slug, price, compare_at_price, image_url, rating, review_count, stock')
          .eq('is_featured', true)
          .limit(4),
        supabase
          .from('products')
          .select('id, name, slug, price, compare_at_price, image_url, rating, review_count, stock')
          .eq('is_trending', true)
          .limit(8),
      ]);

      if (featured.data) setFeaturedProducts(featured.data);
      if (trending.data) setTrendingProducts(trending.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-center">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-28 flex flex-col items-center justify-center">
        <h1 className="text-6xl font-extrabold mb-6 leading-tight">Welcome to FixKart</h1>
        <p className="text-2xl mb-10 text-purple-100 max-w-2xl">
          Discover amazing products at unbeatable prices. Shop the latest trends and find everything you need.
        </p>
        <Button
          size="lg"
          variant="secondary"
          onClick={() => onNavigate('shop')}
          className="flex items-center gap-2 mx-auto"
        >
          Shop Now <ArrowRight className="w-5 h-5" />
        </Button>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white flex flex-col items-center gap-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Free Shipping', desc: 'On orders over $50', color: 'blue' },
            { title: 'Secure Payment', desc: '100% secure transactions', color: 'green' },
            { title: 'Easy Returns', desc: '30-day return policy', color: 'orange' },
          ].map((feature) => (
            <div
              key={feature.title}
              className="text-center p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 flex flex-col items-center"
            >
              <div className={`w-20 h-20 bg-${feature.color}-100 rounded-full flex items-center justify-center mb-4`}>
                <Star className={`w-10 h-10 text-${feature.color}-600`} />
              </div>
              <h3 className="text-2xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 flex justify-center items-center gap-2">
          <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" /> Featured Products
        </h2>
        <p className="text-gray-600 mb-12 text-center">Hand-picked items just for you</p>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={(slug) => onNavigate('product', slug)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Trending Products */}
      <section className="py-20 bg-gray-50">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 flex justify-center items-center gap-2">
          <TrendingUp className="w-8 h-8 text-purple-600" /> Trending Now
        </h2>
        <p className="text-gray-600 mb-12 text-center">Popular items this week</p>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {trendingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={(slug) => onNavigate('product', slug)}
              />
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="py-28 bg-gradient-to-r from-gray-900 to-gray-800 text-white flex flex-col items-center">
        <h2 className="text-5xl font-bold mb-4">Ready to Start Shopping?</h2>
        <p className="text-xl text-gray-300 mb-10 max-w-xl">
          Join thousands of satisfied customers today
        </p>
        <Button
          size="lg"
          variant="primary"
          onClick={() => onNavigate('shop')}
          className="flex items-center gap-2"
        >
          Browse Products <ArrowRight className="w-5 h-5" />
        </Button>
      </section>
    </div>
  );
}
