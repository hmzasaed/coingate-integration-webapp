import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Bitcoin, CheckCircle2, ExternalLink } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ordersApi, paymentsApi } from '../services/api';

const initialForm = {
  name: '', email: '', phone: '', address: '', country: '', city: '', postalCode: '',
};

export default function Checkout() {
  const { items, subtotal, shipping, tax, total } = useCart();
  const { user } = useAuth();
  const [form, setForm] = useState({ ...initialForm, name: user?.name || '', email: user?.email || '' });
  const [submitting, setSubmitting] = useState(false);
  const [invoice, setInvoice] = useState(null);
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const startCryptoPayment = async (e) => {
    e.preventDefault();
    if (!items.length) return toast.error('Your cart is empty');

    setSubmitting(true);

    try {
      const { data: orderRes } = await ordersApi.create({
        userId: user?.uid || null,
        customer: form,
        items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity })),
        subtotal,
        shipping,
        tax,
        total,
      });

      const orderId = orderRes.data.id;
      const { data: paymentRes } = await paymentsApi.create({
        orderId,
        amount: total,
        currency: 'USD',
        receiveCurrency: 'BTC',
        customerEmail: form.email,
      });

      setInvoice(paymentRes.data);
      toast.success('Sandbox CoinGate payment is ready');
    } catch (err) {
      console.error(err);
      toast.error('Could not start the real crypto payment');
      navigate('/payment-failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 card p-6 space-y-4">
        {!invoice ? (
          <form onSubmit={startCryptoPayment} className="space-y-4">
            <h1 className="text-2xl font-bold mb-2">Checkout</h1>

            <div className="grid md:grid-cols-2 gap-4">
              <input required name="name" value={form.name} onChange={onChange} placeholder="Full Name" className="input" />
              <input required type="email" name="email" value={form.email} onChange={onChange} placeholder="Email" className="input" />
              <input required name="phone" value={form.phone} onChange={onChange} placeholder="Phone Number" className="input" />
              <input required name="country" value={form.country} onChange={onChange} placeholder="Country" className="input" />
              <input required name="city" value={form.city} onChange={onChange} placeholder="City" className="input" />
              <input required name="postalCode" value={form.postalCode} onChange={onChange} placeholder="Postal Code" className="input" />
            </div>
            <input required name="address" value={form.address} onChange={onChange} placeholder="Shipping Address" className="input" />

            <button type="submit" disabled={submitting} className="btn-primary w-full flex items-center justify-center gap-2">
              <Bitcoin className="w-5 h-5" /> {submitting ? 'Creating checkout...' : 'Proceed to Crypto Payment'}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">CoinGate Sandbox Checkout</p>
                <h2 className="text-xl font-bold">Order #{invoice.orderId || invoice.invoiceId}</h2>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">Pending</span>
            </div>

            <div className="rounded-2xl border border-gray-200 p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 className="w-4 h-4" /> Payment Status</div>
              <div className="text-3xl font-bold">${Number(invoice.amount || total).toFixed(2)} {invoice.currency || 'USD'}</div>
              <div className="text-sm text-gray-500">Invoice ID: {invoice.invoiceId}</div>
              <div className="text-sm text-gray-500">Receiving currency: {invoice.receiveCurrency || 'BTC'}</div>
              <div className="text-sm text-gray-500">CoinGate order ID: {invoice.coingateOrderId || 'Pending'}</div>
              {invoice.paymentUrl ? (
                <a href={invoice.paymentUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white">
                  <ExternalLink className="w-4 h-4" /> Open sandbox CoinGate payment page
                </a>
              ) : null}
            </div>
          </div>
        )}
      </div>

      <div className="card p-6 h-fit">
        <h2 className="font-bold text-lg mb-4">Order Summary</h2>
        <div className="space-y-2 text-sm mb-4 max-h-64 overflow-y-auto">
          {items.map((i) => (
            <div key={i.id} className="flex justify-between">
              <span>{i.name} × {i.quantity}</span>
              <span>${(i.price * i.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700 pt-3 space-y-1 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
          <div className="flex justify-between font-bold text-base pt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  );
}
