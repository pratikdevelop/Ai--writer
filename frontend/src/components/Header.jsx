import React from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="header-nav">
      <div className="logo">AI Writer</div>
      
      <nav className="nav-actions">
        <button 
          className="btn-secondary"
          onClick={() => scrollToSection('demo')}
          style={{ display: window.innerWidth > 768 ? 'inline-flex' : 'none' }}
        >
          Try Demo
        </button>
        <button 
          className="btn-secondary"
          onClick={() => scrollToSection('pricing')}
          style={{ display: window.innerWidth > 768 ? 'inline-flex' : 'none' }}
        >
          Pricing
        </button>
        <button className="btn-primary">Get Started</button>
      </nav>
    </header>
  );
};

export default Header;