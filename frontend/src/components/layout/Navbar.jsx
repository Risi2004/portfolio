import { useState, useEffect } from 'react';
import { FileText, Sun, Moon, Menu, X, Sparkles } from 'lucide-react';
import { personalData } from '../../data/portfolioData';

export default function Navbar({ theme, toggleTheme, onOpenResume, onOpenHire }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section spy
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Brand Logo */}
        <a href="#hero" className="navbar-logo" onClick={(e) => handleNavClick(e, '#hero')}>
          <div className="logo-symbol">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-initials">RJ</span>
            <span className="logo-bracket">/&gt;</span>
          </div>
          <div className="logo-text">
            <span className="brand-name">{personalData.name} {personalData.surname}</span>
            <span className="brand-sub">Full-Stack Engineer</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {link.name}
                {isActive && <span className="nav-indicator" />}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="navbar-actions">
          {/* Resume Trigger */}
          <button 
            onClick={onOpenResume} 
            className="btn btn-sm btn-outline-cyber"
            title="Open Interactive Resume"
          >
            <FileText size={15} />
            <span className="hidden sm:inline">Resume</span>
          </button>

          {/* Hire Me / Fast-Track */}
          <button 
            onClick={onOpenHire} 
            className="btn btn-sm btn-primary glow-effect"
            title="Recruiter Fast-Track"
          >
            <Sparkles size={14} />
            <span>Hire Me</span>
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn"
            aria-label="Toggle Theme"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <nav className="mobile-nav-list">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`mobile-nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
              >
                {link.name}
              </a>
            ))}
            <div className="mobile-drawer-actions">
              <button onClick={() => { setMobileMenuOpen(false); onOpenResume(); }} className="btn btn-outline-cyber w-full">
                <FileText size={16} /> View Resume
              </button>
              <button onClick={() => { setMobileMenuOpen(false); onOpenHire(); }} className="btn btn-primary w-full">
                <Sparkles size={16} /> Contact / Hire Me
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
