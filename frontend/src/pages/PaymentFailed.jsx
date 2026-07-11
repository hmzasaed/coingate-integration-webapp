import { Link, useLocation } from 'react-router-dom';
import { XCircle } from 'lucide-react';

export default function PaymentFailed() {
  const location = useLocation();
  const message = location.state?.message || "Your payment wasn't completed. No charge was made. You can try again.";

  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-2">Payment Failed or Cancelled</h1>
      <p className="text-gray-500 mb-4">{message}</p>
      <div className="text-sm text-gray-500 mb-8 space-y-2">
        <p>Make sure MetaMask is connected to the Sepolia test network and that your wallet has test ETH.</p>
        <p>If you cancelled the transaction, you can try again from the checkout page.</p>
      </div>
      <Link to="/checkout" className="btn-primary">Try Again</Link>
    </div>
  );
}
