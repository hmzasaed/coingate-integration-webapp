import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage } from '../utils/authErrors';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle, resetPassword } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Login successful');
      navigate('/');
    } catch (err) {
      toast.error(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    try {
      await loginWithGoogle();
      toast.success('Login successful');
      navigate('/');
    } catch (err) {
      toast.error(err.message.replace('Firebase: ', ''));
    }
  };

  const forgotPassword = async () => {
    if (!email) return toast.error('Enter your email above first');
    try {
      await resetPassword(email);
      toast.success('Password reset email sent');
    } catch (err) {
      toast.error(err.message.replace('Firebase: ', ''));
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Welcome Back</h1>
        <form onSubmit={submit} className="space-y-4">
          <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
          <input required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" />
          <button type="button" onClick={forgotPassword} className="text-sm text-brand-600 float-right">Forgot Password?</button>
          <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
        <div className="my-4 text-center text-gray-400 text-sm">or</div>
        <button onClick={google} className="btn-secondary w-full">Continue with Google</button>
        <p className="text-center text-sm mt-6">
          Don't have an account? <Link to="/register" className="text-brand-600 font-medium">Register</Link>
        </p>
      </div>
    </div>
  );
}
