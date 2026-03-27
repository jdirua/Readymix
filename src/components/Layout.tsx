import * as React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-primary">
            PNG Readymix
          </Link>
          
          {/* DO NOT MODIFY - !important needed for reliable responsive behavior */}
          <div className="hidden md:!flex items-center gap-8 ml-auto">
            <nav className="flex items-center space-x-6">
              <Link to="/" className="hover:text-secondary">Home</Link>
              <Link to="/about" className="hover:text-secondary">About</Link>
              <Link to="/products" className="hover:text-secondary">Products</Link>
              <Link to="/services" className="hover:text-secondary">Services</Link>
              <Link to="/locations" className="hover:text-secondary">Locations</Link>
            </nav>
            <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition">Login</Link>
          </div>

          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-white py-4">
            <nav className="flex flex-col items-center space-y-4">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/products" onClick={() => setIsMenuOpen(false)}>Products</Link>
              <Link to="/services" onClick={() => setIsMenuOpen(false)}>Services</Link>
              <Link to="/locations" onClick={() => setIsMenuOpen(false)}>Locations</Link>
              <Link to="/login" className="mt-4" onClick={() => setIsMenuOpen(false)}>Login</Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">PNG Readymix</h3>
            <p>Your trusted partner for quality concrete solutions.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-secondary">About Us</Link></li>
              <li><Link to="/services" className="hover:text-secondary">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-secondary">Contact</Link></li>
              <li><Link to="/login" className="hover:text-secondary">Login</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <p>Port Moresby, PNG</p>
            <p>+675 123 4567</p>
            <p>info@pngreadymix.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
