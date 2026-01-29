
import React, { useState } from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Our Farm', href: '#farm' },
    { name: 'Products', href: '#products' },
    { name: 'Expert', href: '#expert' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-nopGreenDark shadow-lg py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <a href="#home" className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-nopGold rounded-full flex items-center justify-center font-bold text-nopGreenDark">N</div>
          <div className="hidden sm:block">
            <h1 className="text-white font-serif font-bold text-lg leading-none">NOP Agro-Industry</h1>
            <p className="text-nopGoldLight text-[10px] tracking-widest uppercase">Ethiopia</p>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-white/90 hover:text-nopGold transition-colors font-medium text-sm"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-nopGold text-nopGreenDark px-5 py-2 rounded-sm font-bold text-sm hover:bg-nopGoldLight transition-all"
          >
            Request Offer
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-nopGreenDark border-t border-white/10 px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="block text-white/90 text-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="block bg-nopGold text-center py-3 text-nopGreenDark font-bold rounded-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            Request Offer
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
