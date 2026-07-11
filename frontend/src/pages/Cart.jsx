import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal, shipping, tax, total } = useCart();

  if (!items.length) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-3">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold mb-2">Shopping Cart</h1>
        {items.map((item) => (
          <div key={item.id} className="card flex gap-4 p-4">
            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-gray-500 text-sm">${item.price.toFixed(2)} each</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center border rounded-xl border-gray-300 dark:border-gray-700">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5"><Minus className="w-3 h-3" /></button>
                  <span className="px-3 text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5"><Plus className="w-3 h-3" /></button>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-red-500 text-sm flex items-center gap-1">
                  <Trash2 className="w-4 h-4" /> Remove
                </button>
              </div>
            </div>
            <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
        <Link to="/" className="btn-secondary inline-block">Continue Shopping</Link>
      </div>

      <div className="card p-6 h-fit sticky top-20">
        <h2 className="font-bold text-lg mb-4">Order Summary</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
          <div className="border-t border-gray-200 dark:border-gray-700 my-2 pt-2 flex justify-between font-bold text-base">
            <span>Grand Total</span><span>${total.toFixed(2)}</span>
          </div>
        </div>
        <Link to="/checkout" className="btn-primary w-full text-center mt-4 block">Checkout</Link>
      </div>
    </div>
  );
}
