import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-brand-600 mb-4">404</h1>
      <p className="text-gray-500 mb-8">Page not found.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  );
}
