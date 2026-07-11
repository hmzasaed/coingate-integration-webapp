import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, ShoppingCart, Zap } from 'lucide-react';
import { productsApi } from '../services/api';
import { sampleProducts } from '../utils/sampleProducts';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addItem } = useCart();

  useEffect(() => {
    productsApi
      .get(id)
      .then(({ data }) => setProduct(data.data))
      .catch(() => setProduct(sampleProducts.find((p) => p.id === id) || sampleProducts[0]));
  }, [id]);

  if (!product) return <div className="max-w-7xl mx-auto px-4 py-16 text-center">Loading product...</div>;

  const images = product.images?.length ? product.images : [product.image];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
      <div>
        <div className="card overflow-hidden aspect-square mb-4">
          <img src={images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex gap-2">
          {images.map((img, i) => (
            <button key={i} onClick={() => setActiveImage(i)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${activeImage === i ? 'border-brand-600' : 'border-transparent'}`}>
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm text-brand-600 font-medium mb-1">{product.category}</p>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">{product.name}</h1>

        <div className="flex items-center gap-2 text-amber-500 mb-4">
          <Star className="w-4 h-4 fill-amber-500" />
          <span>{product.rating || 4.5}</span>
          <span className="text-gray-400 text-sm">({product.reviewsCount || 0} reviews)</span>
        </div>

        <p className="text-3xl font-bold mb-1">${product.price?.toFixed(2)}</p>
        <p className={`text-sm font-medium mb-6 ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
          {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
        </p>

        <p className="text-gray-600 dark:text-gray-300 mb-6">{product.description}</p>

        {product.features?.length > 0 && (
          <ul className="mb-6 list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1">
            {product.features.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        )}

        <div className="flex items-center gap-4 mb-6">
          <label className="text-sm font-medium">Quantity</label>
          <div className="flex items-center border rounded-xl border-gray-300 dark:border-gray-700">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-1">-</button>
            <span className="px-4">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="px-3 py-1">+</button>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={() => addItem(product, qty)} className="btn-secondary flex-1 flex items-center justify-center gap-2">
            <ShoppingCart className="w-4 h-4" /> Add to Cart
          </button>
          <a href="/checkout" onClick={() => addItem(product, qty)} className="btn-primary flex-1 flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" /> Buy Now
          </a>
        </div>
      </div>
    </div>
  );
}
