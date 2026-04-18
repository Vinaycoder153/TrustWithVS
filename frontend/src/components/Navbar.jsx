import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Shield, Menu, X, Bell, LogOut, LayoutDashboard, User } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, subscription } = useAuthStore();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/services', label: 'Services' },
    { to: '/offers', label: 'Offers' },
    { to: '/subscription', label: 'Premium' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glassmorphism shadow-lg' : 'bg-transparent'
        }`}
        style={{ borderBottom: scrolled ? '1px solid var(--border)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Shield
                  size={32}
                  className="text-cyan-400 group-hover:animate-glow-pulse transition-all"
                  style={{ filter: 'drop-shadow(0 0 6px #00D9FF)' }}
                />
              </div>
              <span
                className="font-orbitron text-xl font-bold gradient-text"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                TrustWithVs
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-medium transition-all duration-200 hover:text-cyan-400 ${
                    isActive(link.to)
                      ? 'neon-text-cyan border-b border-cyan-400'
                      : 'text-gray-300'
                  }`}
                  style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1rem', letterSpacing: '0.05em' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Auth section */}
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <>
                  <button className="relative p-2 text-gray-400 hover:text-cyan-400 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full animate-pulse" />
                  </button>
                  {subscription === 'premium' && (
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-bold"
                      style={{ background: 'linear-gradient(135deg, #00D9FF, #0066FF)', color: '#0A0E27', fontFamily: 'Orbitron, sans-serif' }}
                    >
                      PREMIUM
                    </span>
                  )}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold cursor-pointer"
                    style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}
                  >
                    {user.name ? user.name[0].toUpperCase() : user.email?.[0].toUpperCase() || 'U'}
                  </div>
                  <Link to="/dashboard" className="text-gray-400 hover:text-cyan-400 transition-colors">
                    <LayoutDashboard size={18} />
                  </Link>
                  <button onClick={handleLogout} className="text-gray-400 hover:text-pink-400 transition-colors">
                    <LogOut size={18} />
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary py-2 px-4 text-sm">Login</Link>
                  <Link to="/register" className="btn-primary py-2 px-4 text-sm">Sign Up</Link>
                </>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 text-gray-400 hover:text-cyan-400 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 ${
          mobileOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 left-0 h-full w-72 transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ background: 'var(--bg-secondary)', borderRight: '1px solid var(--border)' }}
        >
          <div className="p-6 pt-20">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-lg font-semibold py-2 border-b transition-colors ${
                    isActive(link.to) ? 'neon-text-cyan border-cyan-400/30' : 'text-gray-300 border-transparent'
                  } hover:text-cyan-400`}
                  style={{ fontFamily: 'Rajdhani, sans-serif', borderBottomColor: 'var(--border)' }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                {user ? (
                  <>
                    <Link to="/dashboard" className="btn-secondary text-center text-sm py-2">Dashboard</Link>
                    <Link to="/profile" className="btn-secondary text-center text-sm py-2">Profile</Link>
                    <button onClick={handleLogout} className="btn-secondary text-sm py-2 text-pink-400 border-pink-400">Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="btn-secondary text-center text-sm">Login</Link>
                    <Link to="/register" className="btn-primary text-center text-sm">Sign Up</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
