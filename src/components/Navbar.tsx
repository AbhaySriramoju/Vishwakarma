import { Heart, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-300">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-rose-600 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <span className="text-2xl font-serif font-bold bg-gradient-to-r from-amber-600 to-rose-700 bg-clip-text text-transparent">
              Vivah Bandhan
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition-colors duration-300 ${
                location.pathname === '/' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`font-medium transition-colors duration-300 ${
                location.pathname === '/about' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              About Us
            </Link>
            <Link
              to="/purohits"
              className={`font-medium transition-colors duration-300 ${
                location.pathname === '/purohits' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Purohits
            </Link>
            <Link
              to="/stores"
              className={`font-medium transition-colors duration-300 ${
                location.pathname === '/stores' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Stores
            </Link>
            <Link
              to="/contact"
              className={`font-medium transition-colors duration-300 ${
                location.pathname === '/contact' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Contact
            </Link>
            <Link
              to="/register"
              className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Register Now
            </Link>
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-lg shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link
              to="/"
              className={`block px-4 py-3 rounded-lg transition-colors duration-300 ${
                location.pathname === '/'
                  ? 'bg-amber-50 text-amber-600'
                  : 'text-gray-700 hover:bg-amber-50 hover:text-amber-600'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`block px-4 py-3 rounded-lg transition-colors duration-300 ${
                location.pathname === '/about'
                  ? 'bg-amber-50 text-amber-600'
                  : 'text-gray-700 hover:bg-amber-50 hover:text-amber-600'
              }`}
            >
              About Us
            </Link>
            <Link
              to="/purohits"
              className={`block px-4 py-3 rounded-lg transition-colors duration-300 ${
                location.pathname === '/purohits'
                  ? 'bg-amber-50 text-amber-600'
                  : 'text-gray-700 hover:bg-amber-50 hover:text-amber-600'
              }`}
            >
              Purohits
            </Link>
            <Link
              to="/stores"
              className={`block px-4 py-3 rounded-lg transition-colors duration-300 ${
                location.pathname === '/stores'
                  ? 'bg-amber-50 text-amber-600'
                  : 'text-gray-700 hover:bg-amber-50 hover:text-amber-600'
              }`}
            >
              Stores
            </Link>
            <Link
              to="/contact"
              className={`block px-4 py-3 rounded-lg transition-colors duration-300 ${
                location.pathname === '/contact'
                  ? 'bg-amber-50 text-amber-600'
                  : 'text-gray-700 hover:bg-amber-50 hover:text-amber-600'
              }`}
            >
              Contact
            </Link>
            <Link
              to="/register"
              className="block w-full px-6 py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-full font-medium hover:shadow-lg transition-all duration-300 text-center"
            >
              Register Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
