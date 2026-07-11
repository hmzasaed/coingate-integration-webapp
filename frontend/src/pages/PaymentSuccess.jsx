import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export default function PaymentSuccess() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-2">Payment Successful!</h1>
      <p className="text-gray-500 mb-8">
        Your crypto payment was received. We'll email you once it's confirmed on-chain and your order ships.
      </p>
      <Link to="/dashboard" className="btn-primary">View Order Status</Link>
    </div>
  );
}
