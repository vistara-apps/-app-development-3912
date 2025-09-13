import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, Heart } from 'lucide-react';
import Button from './Button';

const AppShell = ({ children, variant = 'default' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Subscription', href: '/subscription' },
    { name: 'For Makers', href: '/suppliers' },
    { name: 'About', href: '/about' }
  ];
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className={`bg-surface border-b border-warm-200 sticky top-0 z-50 ${variant === 'transparent' ? 'bg-opacity-95 backdrop-blur-sm' : ''}`}>
        <div className="container">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <ShoppingBag className="h-8 w-8 text-accent" />
              <span className="text-xl lg:text-2xl font-bold text-text-primary">LocalBox</span>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm lg:text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-accent'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <User className="h-4 w-4 mr-2" />
                Sign In
              </Button>
              <Button variant="accent" size="sm">
                Subscribe
              </Button>
            </div>
            
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-surface border-t border-warm-200">
            <div className="container py-4 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-accent'
                      : 'text-text-secondary'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
                <Button variant="accent" size="sm" className="w-full">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
      
      {/* Main Content */}
      <main className={variant === 'withSidebar' ? 'flex' : ''}>
        {children}
      </main>
      
      {/* Footer */}
      <footer className="bg-warm-900 text-warm-100 mt-16 lg:mt-24">
        <div className="container py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ShoppingBag className="h-6 w-6 text-accent" />
                <span className="text-lg font-bold">LocalBox</span>
              </div>
              <p className="text-warm-300 text-sm leading-relaxed">
                Discover and deliver the best of your local community through curated subscription boxes.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Subscription</h3>
              <ul className="space-y-2 text-sm text-warm-300">
                <li><Link to="/subscription" className="hover:text-warm-100">How it Works</Link></li>
                <li><Link to="/subscription" className="hover:text-warm-100">Pricing</Link></li>
                <li><Link to="/subscription" className="hover:text-warm-100">Gift Subscriptions</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">For Makers</h3>
              <ul className="space-y-2 text-sm text-warm-300">
                <li><Link to="/suppliers" className="hover:text-warm-100">Join Our Network</Link></li>
                <li><Link to="/suppliers" className="hover:text-warm-100">Supplier Portal</Link></li>
                <li><Link to="/suppliers" className="hover:text-warm-100">Requirements</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-warm-300">
                <li><Link to="/about" className="hover:text-warm-100">About Us</Link></li>
                <li><a href="#" className="hover:text-warm-100">Contact</a></li>
                <li><a href="#" className="hover:text-warm-100">FAQ</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-warm-800 mt-8 pt-8 text-center">
            <p className="text-warm-400 text-sm">
              © 2024 LocalBox. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;