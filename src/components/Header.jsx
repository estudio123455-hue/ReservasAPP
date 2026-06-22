import React, { useState } from 'react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary-950 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="flex-shrink-0">
              <span className="text-2xl font-heading font-bold text-white">
                Summit Air & Heating
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-primary-100 hover:text-white transition-colors">
              Services
            </a>
            <a href="#why-us" className="text-primary-100 hover:text-white transition-colors">
              Why Us
            </a>
            <a href="#testimonials" className="text-primary-100 hover:text-white transition-colors">
              Reviews
            </a>
            <a href="#contact" className="text-primary-100 hover:text-white transition-colors">
              Contact
            </a>
            <a
              href="tel:5125550199"
              className="bg-accent-600 hover:bg-accent-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
            >
              Call (512) 555-0199
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2 rounded-md hover:bg-primary-800 transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-primary-900 border-t border-primary-800">
          <div className="px-4 py-4 space-y-3">
            <a href="#services" className="block text-primary-100 hover:text-white py-2">
              Services
            </a>
            <a href="#why-us" className="block text-primary-100 hover:text-white py-2">
              Why Us
            </a>
            <a href="#testimonials" className="block text-primary-100 hover:text-white py-2">
              Reviews
            </a>
            <a href="#contact" className="block text-primary-100 hover:text-white py-2">
              Contact
            </a>
            <a
              href="tel:5125550199"
              className="block bg-accent-600 hover:bg-accent-700 text-white font-semibold px-4 py-3 rounded-lg text-center transition-colors"
            >
              Call (512) 555-0199
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
