import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsApi } from '../services/api';
import { sampleProducts, categories } from '../utils/sampleProducts';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';

export default function Home() {
  const [params] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('newest');

  const activeCategory = params.get('category') || '';
  const search = (params.get('search') || '').toLowerCase();

  useEffect(() => {
    setLoading(true);
    productsApi
      .list(activeCategory || undefined)
      .then(({ data }) => setProducts(data.data?.length ? data.data : sampleProducts))
      .catch(() => setProducts(sampleProducts))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const filtered = useMemo(() => {
    let list = products;
    if (activeCategory) list = list.filter((p) => p.category === activeCategory);
    if (search) list = list.filter((p) => p.name.toLowerCase().includes(search));

    switch (sort) {
      case 'price-asc': return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price);
      case 'top-rated': return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default: return list;
    }
  }, [products, activeCategory, search, sort]);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Tech that pays how you want</h1>
          <p className="text-brand-50/90 max-w-2xl mx-auto mb-8">
            Shop the latest laptops, phones, and gaming gear — checkout with card or crypto via CoinGate.
          </p>
          <a href="#products" className="inline-block bg-white text-brand-700 font-semibold rounded-xl px-6 py-3">
            Shop Now
          </a>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-8 overflow-x-auto">
        <div className="flex gap-3 min-w-max">
          <a href="/" className={`px-4 py-2 rounded-full text-sm font-medium border ${!activeCategory ? 'bg-brand-600 text-white border-brand-600' : 'border-gray-200 dark:border-gray-700'}`}>
            All
          </a>
          {categories.map((c) => (
            <a
              key={c}
              href={`/?category=${encodeURIComponent(c)}`}
              className={`px-4 py-2 rounded-full text-sm font-medium border whitespace-nowrap ${activeCategory === c ? 'bg-brand-600 text-white border-brand-600' : 'border-gray-200 dark:border-gray-700'}`}
            >
              {c}
            </a>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">{activeCategory || 'Featured Products'}</h2>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input w-auto">
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="top-rated">Top Rated</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : filtered.length
            ? filtered.map((p) => <ProductCard key={p.id} product={p} />)
            : <p className="col-span-full text-center text-gray-500 py-12">No products found.</p>}
        </div>
      </section>
    </div>
  );
}
