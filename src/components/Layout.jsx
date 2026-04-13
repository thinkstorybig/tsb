import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Message', id: 'message' },
    { name: 'Works', id: 'works' },
    { name: 'Contact', id: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Account for sticky header
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="flex-col" style={{ minHeight: '100vh', display: 'flex' }}>
      <header style={{ padding: 'var(--spacing-lg) 0', borderBottom: '1px solid rgba(0,0,0,0.05)', background: 'var(--color-bg)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="container flex justify-between items-center">
          <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="font-serif" style={{ fontSize: '1.25rem', fontWeight: 500, letterSpacing: '0.05em', color: 'var(--color-text-main)' }}>
            Think Story Big
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden-mobile flex gap-md" style={{ display: 'none' }}>
            {navLinks.map((link) => (
              <a 
                key={link.id} 
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                style={{
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  color: activeSection === link.id ? 'var(--color-text-main)' : 'var(--color-text-muted)',
                  borderBottom: activeSection === link.id ? '1px solid var(--color-text-main)' : '1px solid transparent',
                  paddingBottom: '0.2rem',
                  textTransform: 'uppercase'
                }}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <style>{`
            @media (min-width: 768px) {
              .hidden-mobile { display: flex !important; gap: 2rem !important; }
              .menu-btn { display: none !important; }
            }
          `}</style>

          {/* Mobile Menu Toggle */}
          <button 
            className="menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-main)' }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div style={{
          position: 'fixed', top: '70px', left: 0, right: 0, bottom: 0, 
          background: 'var(--color-bg)', zIndex: 40,
          padding: 'var(--spacing-xl) 2rem',
          display: 'flex', flexDirection: 'column', gap: '2rem'
        }}>
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`}
              onClick={(e) => scrollToSection(e, link.id)}
              className="font-serif animate-fade-in"
              style={{
                fontSize: '2rem',
                color: activeSection === link.id ? 'var(--color-text-main)' : 'var(--color-text-muted)'
              }}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

      <main style={{ flex: 1 }}>
        {children}
      </main>

      <footer style={{ padding: 'var(--spacing-xl) 0', borderTop: '1px solid rgba(0,0,0,0.05)', marginTop: 'auto' }}>
        <div className="container flex-col items-center gap-md text-center text-muted" style={{ fontSize: '0.9rem' }}>
          <p className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Think Story Big</p>
          <p>삶은 하나의 이야기입니다.</p>
          <p style={{ marginTop: '2rem', fontSize: '0.8rem' }}>© {new Date().getFullYear()} 최명덕. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
