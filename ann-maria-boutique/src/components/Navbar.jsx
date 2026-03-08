import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Search, User, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cart, setIsCartOpen } = useShop();
  const location = useLocation();
  const navigate = useNavigate();

  // Authentication State
  const token = localStorage.getItem('token');
  const adminEmail = localStorage.getItem('adminEmail');
  const role = localStorage.getItem('role');
  const isLoggedin = !!token;

  // Extract username (part before @)
  const username = adminEmail ? adminEmail.split('@')[0] : '';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminEmail');
    localStorage.removeItem('role');
    navigate('/login');
    setIsOpen(false);
  };

  // Check if we are on the Home Page
  const isHome = location.pathname === '/';

  // Effect to handle scroll styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // LOGIC: Use "Dark Mode" (White BG, Dark Text) if we are NOT on Home, OR if we scrolled down.
  const useDarkNav = !isHome || scrolled;

  return (
    <>
      {/* Top Utility Bar REMOVED for clean look */}

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${useDarkNav
          ? 'bg-white/90 backdrop-blur-xl shadow-sm py-4' // Scrolled: Compact & Blurry
          : 'bg-transparent py-6' // Top of Home: Spacious & Transparent
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

          {/* Mobile Menu Trigger */}
          <button onClick={() => setIsOpen(true)} className={`md:hidden ${useDarkNav ? 'text-brand-dark' : 'text-white'}`}>
            <Menu size={24} />
          </button>

          {/* Logo */}
          <div className="flex-grow md:flex-grow-0 text-center md:text-left">
            <Link to="/" className="group">
              <span className={`font-serif text-2xl md:text-3xl font-bold tracking-wide transition-colors duration-300 ${useDarkNav ? 'text-brand-dark' : 'text-white'
                }`}>
                ANN MARIA
              </span>
              <span className={`hidden md:block text-[8px] tracking-[0.4em] uppercase text-center -mt-1 ${useDarkNav ? 'text-brand-primary' : 'text-brand-gold'
                }`}>
                Boutique
              </span>
            </Link>
          </div>

          {/* Desktop Links with Magnetic Hover Effect */}
          <div className="hidden md:flex space-x-10">
            {[
              { name: 'Home', path: '/' }, // Added Home Link Here
              { name: 'New Arrivals', path: '/shop' },
              { name: 'Bridal', path: '/shop' },
              { name: 'Sarees', path: '/shop' },
              { name: 'Custom Stitching', path: '/custom-stitching' }
            ].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative text-sm font-medium tracking-wide group py-2 ${useDarkNav ? 'text-brand-dark hover:text-brand-primary' : 'text-white hover:text-brand-gold'
                  } transition-colors duration-300`}
              >
                {item.name}
                {/* Futuristic Underline Animation */}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${useDarkNav ? 'bg-brand-primary' : 'bg-brand-gold'
                  }`} />
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className={`flex items-center space-x-6 ${useDarkNav ? 'text-brand-dark' : 'text-white'
            }`}>
            <Search size={20} className="cursor-pointer hover:scale-110 transition-transform duration-300" />

            {/* User/Login Icon & Dropdown */}
            {isLoggedin ? (
              <div className="relative group cursor-pointer flex items-center space-x-2">
                <Link to={role === 'admin' ? '/admin-dashboard' : '/'}>
                  <span className="font-medium text-sm capitalize hidden md:block hover:text-brand-primary transition-colors">
                    {username}
                  </span>
                </Link>
                <User size={20} className="hover:scale-110 transition-transform duration-300 md:hidden" />

                {/* Dropdown for Logout */}
                <div className="absolute right-0 top-full mt-4 w-32 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right border border-gray-100 z-50">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-gray-50 font-medium rounded-lg"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login">
                <User size={20} className="cursor-pointer hover:scale-110 transition-transform duration-300" />
              </Link>
            )}

            {/* Cart Icon */}
            <div className="relative cursor-pointer group" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag size={20} className="group-hover:scale-110 transition-transform duration-300" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-bounce">
                  {cart.length}
                </span>
              )}
            </div>

            <Link to="/shop" className={`hidden md:block px-6 py-2 text-xs uppercase tracking-widest font-bold border transition-all duration-300 ${useDarkNav
              ? 'border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white'
              : 'border-white text-white hover:bg-white hover:text-brand-dark'
              }`}>
              Book Now
            </Link>

            {/* Admin Dashboard Icon (Far right, ONLY for Admins) */}
            {isLoggedin && role === 'admin' && (
              <Link to="/admin-dashboard" aria-label="Admin Dashboard" className="hidden md:block">
                <LayoutDashboard size={22} className="cursor-pointer hover:scale-110 transition-transform duration-300 text-brand-primary" />
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="fixed inset-0 bg-white z-[100] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif text-2xl font-bold text-brand-dark">Menu</span>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X size={24} /></button>
            </div>
            <div className="flex flex-col space-y-8 text-xl font-serif text-brand-dark">
              {['Home', 'New Arrivals', 'Bridal Collection', 'Sarees', 'Contact'].map((item, idx) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : '/shop'}
                  onClick={() => setIsOpen(false)}
                  className="flex justify-between items-center border-b border-gray-100 pb-4 group"
                >
                  <span className="group-hover:text-brand-primary transition-colors">{item}</span>
                  <span className="text-gray-300 text-sm">0{idx + 1}</span>
                </Link>
              ))}

              {isLoggedin ? (
                <>
                  {role === 'admin' && (
                    <Link to="/admin-dashboard" onClick={() => setIsOpen(false)} className="flex justify-between items-center border-b border-gray-100 pb-4 group">
                      <span className="group-hover:text-brand-primary transition-colors">Admin Dashboard</span>
                    </Link>
                  )}
                  <button onClick={handleLogout} className="flex justify-between items-center border-b border-gray-100 pb-4 group text-red-500 text-left">
                    <span className="group-hover:text-red-600 transition-colors">Logout ({username})</span>
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="flex justify-between items-center border-b border-gray-100 pb-4 group">
                  <span className="group-hover:text-brand-primary transition-colors">Login</span>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;