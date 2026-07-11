import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <h4 className="font-bold text-brand-600 text-lg mb-3">TechVerse</h4>
          <p className="text-gray-500 dark:text-gray-400">Modern tech, paid your way — including crypto.</p>
        </div>
        <div>
          <h5 className="font-semibold mb-3">Shop</h5>
          <ul className="space-y-2 text-gray-500 dark:text-gray-400">
            <li><Link to="/?category=Laptops">Laptops</Link></li>
            <li><Link to="/?category=Smartphones">Smartphones</Link></li>
            <li><Link to="/?category=Gaming">Gaming</Link></li>
            <li><Link to="/?category=Headphones">Headphones</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-3">Support</h5>
          <ul className="space-y-2 text-gray-500 dark:text-gray-400">
            <li>Shipping & Returns</li>
            <li>Order Tracking</li>
            <li>Contact Us</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-3">Payments</h5>
          <p className="text-gray-500 dark:text-gray-400">Secured crypto checkout via CoinGate Sandbox — BTC, ETH, LTC & more.</p>
        </div>
      </div>
      <div className="text-center text-xs text-gray-400 py-4 border-t border-gray-100 dark:border-gray-800">
        © {new Date().getFullYear()} TechVerse Crypto Store. All rights reserved.
      </div>
    </footer>
  );
}
