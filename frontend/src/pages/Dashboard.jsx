import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ordersApi } from '../services/api';

const TABS = ['Profile', 'Order History', 'Payment History', 'Wishlist', 'Addresses', 'Settings'];

export default function Dashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('Order History');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    ordersApi.list().then(({ data }) => setOrders(data.data)).catch(() => setOrders([]));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8">
      <aside className="card p-4 h-fit space-y-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium ${tab === t ? 'bg-brand-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
          >
            {t}
          </button>
        ))}
      </aside>

      <section className="md:col-span-3 card p-6">
        {tab === 'Profile' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Profile</h2>
            <p><strong>Name:</strong> {user?.name || '—'}</p>
            <p><strong>Email:</strong> {user?.email}</p>
          </div>
        )}

        {tab === 'Order History' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Order History</h2>
            {orders.length === 0 ? (
              <p className="text-gray-500">No orders yet.</p>
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <div key={o.id} className="border border-gray-100 dark:border-gray-800 rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Order #{o.id.slice(0, 8)}</p>
                      <p className="text-sm text-gray-500">{o.items?.length || 0} items · ${o.total?.toFixed(2)}</p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-300">
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'Payment History' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Payment History</h2>
            <p className="text-gray-500">Payments are linked to each order above and update automatically via CoinGate webhooks.</p>
          </div>
        )}

        {tab === 'Wishlist' && <p className="text-gray-500">Your saved products will appear here.</p>}
        {tab === 'Addresses' && <p className="text-gray-500">Saved shipping addresses will appear here.</p>}
        {tab === 'Settings' && <p className="text-gray-500">Account settings will appear here.</p>}
      </section>
    </div>
  );
}
