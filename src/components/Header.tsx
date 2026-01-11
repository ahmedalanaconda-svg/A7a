import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#about', label: 'About' },
    { href: '#plans', label: 'Plans' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#bmi', label: 'BMI' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 py-4 px-[9%] flex items-center justify-between transition-all duration-300 ${
        isScrolled ? 'bg-background/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <a href="#home" className="text-2xl font-bold text-foreground">
        Royal<span className="text-primary">.</span>
      </a>

      <nav className={`md:flex items-center gap-8 ${isMobileMenuOpen ? 'absolute top-full left-0 w-full bg-background/95 backdrop-blur-md flex flex-col py-6 gap-4' : 'hidden md:flex'}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-foreground font-medium text-lg hover:text-primary transition-colors duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <a 
          href="#plans" 
          className="hidden md:inline-block px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full transition-all duration-300 hover:shadow-neon hover:scale-105"
        >
          Join Us
        </a>

        <button 
          className="md:hidden text-foreground p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
