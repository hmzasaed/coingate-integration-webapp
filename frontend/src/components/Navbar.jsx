import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ShoppingCart, Search, Moon, Sun, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ dark, setDark }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const { items } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const count = items.reduce((s, i) => s + i.quantity, 0);

  useEffect(() => {
    setQuery(searchParams.get('search') || '');
  }, [searchParams]);

  const onSearch = (e) => {
    e.preventDefault();
    const nextParams = new URLSearchParams(searchParams);
    const trimmed = query.trim();

    if (trimmed) nextParams.set('search', trimmed);
    else nextParams.delete('search');

    const queryString = nextParams.toString();
    navigate(queryString ? `/?${queryString}` : '/');
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 dark:bg-gray-950/80 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0 text-xl font-bold text-brand-600">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 7h16" />
              <path d="M7 7v10" />
              <path d="M17 7v10" />
              <path d="M4 17h16" />
            </svg>
          </div>
          <span>TechVerse</span>
        </Link>

        <form onSubmit={onSearch} className="hidden md:flex flex-1 max-w-xl relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search laptops, phones, accessories..."
            className="input pl-10"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </form>

        <nav className="hidden md:flex items-center gap-5 text-sm font-medium ml-auto">
          <Link to="/">Home</Link>
          <Link to="/?category=Laptops">Laptops</Link>
          <Link to="/?category=Smartphones">Phones</Link>
          <Link to="/?category=Gaming">Gaming</Link>
        </nav>

        <button onClick={() => setDark(!dark)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <Link to="/cart" className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
          <ShoppingCart className="w-5 h-5" />
          {count > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {count}
            </span>
          )}
        </Link>

        {user ? (
          <div className="hidden md:flex items-center gap-3">
            <Link to="/dashboard" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <User className="w-5 h-5" />
            </Link>
            <button onClick={logout} className="btn-secondary text-sm">Logout</button>
          </div>
        ) : (
          <Link to="/login" className="hidden md:inline btn-primary text-sm">Sign In</Link>
        )}

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          <form onSubmit={onSearch} className="relative">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="input pl-10" />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </form>
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/?category=Laptops" onClick={() => setOpen(false)}>Laptops</Link>
          <Link to="/?category=Smartphones" onClick={() => setOpen(false)}>Phones</Link>
          <Link to="/?category=Gaming" onClick={() => setOpen(false)}>Gaming</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
              <button onClick={logout} className="btn-secondary text-sm">Logout</button>
            </>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)} className="btn-primary text-center">Sign In</Link>
          )}
        </div>
      )}
    </header>
  );
}
