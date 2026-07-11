import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="card overflow-hidden group hover:shadow-lg transition-shadow">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800">
        <img
          src={product.image || 'https://placehold.co/400x400?text=Product'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {product.discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-lg">
            -{product.discount}%
          </span>
        )}
        <button className="absolute top-2 right-2 p-2 bg-white/90 dark:bg-gray-900/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className="w-4 h-4" />
        </button>
      </Link>

      <div className="p-4 space-y-2">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold line-clamp-1">{product.name}</h3>
        </Link>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{product.description}</p>

        <div className="flex items-center gap-1 text-sm text-amber-500">
          <Star className="w-4 h-4 fill-amber-500" />
          <span>{product.rating || 4.5}</span>
          <span className="text-gray-400">({product.reviewsCount || 0})</span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="font-bold text-lg">${product.price?.toFixed(2)}</span>
            {product.discount > 0 && (
              <span className="text-xs text-gray-400 line-through ml-2">
                ${(product.price / (1 - product.discount / 100)).toFixed(2)}
              </span>
            )}
          </div>
          <span className={`text-xs font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <button
          onClick={() => addItem(product, 1)}
          disabled={product.stock <= 0}
          className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
        >
          <ShoppingCart className="w-4 h-4" /> Add to Cart
        </button>
      </div>
    </div>
  );
}
