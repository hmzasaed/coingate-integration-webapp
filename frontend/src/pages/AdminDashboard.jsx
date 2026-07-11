import { useEffect, useState } from 'react';
import { productsApi, ordersApi } from '../services/api';

const TABS = ['Overview', 'Products', 'Orders', 'Payments', 'Webhook Logs'];

export default function AdminDashboard() {
  const [tab, setTab] = useState('Overview');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    productsApi.list().then(({ data }) => setProducts(data.data)).catch(() => {});
    ordersApi.list().then(({ data }) => setOrders(data.data)).catch(() => {});
  }, []);

  const revenue = orders.filter((o) => o.status === 'Paid').reduce((s, o) => s + (o.total || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8">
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

      <section className="md:col-span-3 space-y-6">
        {tab === 'Overview' && (
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="card p-6"><p className="text-gray-500 text-sm">Total Orders</p><p className="text-3xl font-bold">{orders.length}</p></div>
            <div className="card p-6"><p className="text-gray-500 text-sm">Total Products</p><p className="text-3xl font-bold">{products.length}</p></div>
            <div className="card p-6"><p className="text-gray-500 text-sm">Revenue (Paid)</p><p className="text-3xl font-bold">${revenue.toFixed(2)}</p></div>
          </div>
        )}

        {tab === 'Products' && (
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">Manage Products</h2>
            <table className="w-full text-sm">
              <thead className="text-left text-gray-500">
                <tr><th className="py-2">Name</th><th>Category</th><th>Price</th><th>Stock</th></tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-t border-gray-100 dark:border-gray-800">
                    <td className="py-2">{p.name}</td>
                    <td>{p.category}</td>
                    <td>${p.price?.toFixed(2)}</td>
                    <td>{p.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'Orders' && (
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">Manage Orders</h2>
            <table className="w-full text-sm">
              <thead className="text-left text-gray-500">
                <tr><th className="py-2">Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-t border-gray-100 dark:border-gray-800">
                    <td className="py-2">{o.id.slice(0, 8)}</td>
                    <td>{o.customer?.name}</td>
                    <td>${o.total?.toFixed(2)}</td>
                    <td>{o.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'Payments' && (
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">Payments</h2>
            <p className="text-gray-500 text-sm">Each order's payment status is synced live from CoinGate sandbox webhooks (Pending → Processing → Paid/Failed/Expired/Canceled/Refunded).</p>
          </div>
        )}

        {tab === 'Webhook Logs' && (
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">Webhook Logs</h2>
            <p className="text-gray-500 text-sm">Incoming CoinGate webhook events are recorded in the `payments` Firestore collection via <code>rawWebhookStatus</code>. Extend the backend webhook handler to persist a full audit log collection if you need raw event history.</p>
          </div>
        )}
      </section>
    </div>
  );
}
