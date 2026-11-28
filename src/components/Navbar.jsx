import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Trash2, Sparkles, LayoutDashboard, Cpu, HelpCircle, Layers, Image as ImageIcon, Users, Lightbulb, Compass } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home', icon: Sparkles },
  { path: '/about', label: 'About', icon: HelpCircle },
  { path: '/design-thinking', label: 'Design Thinking', icon: Lightbulb },
  { path: '/journey', label: 'Innovation Journey', icon: Compass },
  { path: '/hardware', label: 'Hardware', icon: Cpu },
  { path: '/how-it-works', label: 'How It Works', icon: Layers },
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/technology', label: 'Technology', icon: Cpu },
  { path: '/gallery', label: 'Gallery', icon: ImageIcon },
  { path: '/team', label: 'Our Team', icon: Users },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-header ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo & Title */}
        <Link to="/" className="navbar-brand">
          <div className="brand-icon-wrapper">
            <Trash2 className="brand-icon" size={20} />
          </div>
          <div className="brand-text-group">
            <div className="brand-team-tag">INNOVATORS CREW</div>
            <div className="brand-title">Smart Waste Tracker</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-desktop-nav" aria-label="Main Navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'nav-item-active' : ''}`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <div className="brand-text-group">
                <span className="brand-team-tag">INNOVATORS CREW</span>
                <span className="brand-title">Smart Waste Tracker</span>
              </div>
              <button
                className="mobile-close-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-nav-list">
              {navLinks.map((item) => {
                const IconComponent = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `mobile-nav-item ${isActive ? 'mobile-nav-item-active' : ''}`
                    }
                  >
                    <IconComponent size={18} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="mobile-drawer-footer">
              <span className="badge badge-demo">Demo Ready • Design Thinking</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
