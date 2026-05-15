import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';

export default function Header() {
  const { theme, language, toggleTheme, setLanguage } = useApp();
  const t = translations[language].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: t.services },
    { href: '#gallery', label: t.gallery },
    { href: '#atmosphere', label: t.atmosphere },
    { href: '#contact', label: t.contact },
  ];

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 ${
        scrolled
          ? theme === 'dark' ? 'glass-dark' : 'glass-light'
          : 'bg-transparent border-transparent'
      }`}
      style={{ transition: 'background 0.5s ease-in-out, border-color 0.5s ease-in-out' }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className={`font-playfair text-2xl tracking-wide ${
            theme === 'dark' ? 'text-gold' : scrolled ? 'text-obsidian' : 'text-ivory'
          }`}
          style={{ transition: 'color 0.5s ease-in-out' }}
        >
          La Sista
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`font-montserrat text-xs tracking-widest uppercase font-500 hover:text-gold transition-colors duration-300 ${
                theme === 'dark' ? 'text-ivory/80' : scrolled ? 'text-obsidian/70' : 'text-ivory/90'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="flex items-center gap-1">
            {(['tr', 'en'] as const).map(lang => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`font-montserrat text-xs font-600 tracking-widest uppercase px-2 py-1 rounded transition-all duration-300 ${
                  language === lang
                    ? 'text-gold'
                    : theme === 'dark'
                    ? 'text-ivory/50 hover:text-ivory'
                    : scrolled
                    ? 'text-obsidian/40 hover:text-obsidian'
                    : 'text-ivory/50 hover:text-ivory'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`p-2 rounded-full transition-all duration-300 hover:bg-gold/10 ${
              theme === 'dark' ? 'text-gold' : scrolled ? 'text-obsidian' : 'text-ivory'
            }`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Reserve Button (Desktop) */}
          <button
            onClick={() => handleNav('#contact')}
            className="hidden md:block gold-border-btn text-xs"
          >
            {t.reserve}
          </button>

          {/* Mobile Menu */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className={`md:hidden p-2 ${
              theme === 'dark' ? 'text-ivory' : scrolled ? 'text-obsidian' : 'text-ivory'
            }`}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } ${theme === 'dark' ? 'bg-obsidian/95' : 'bg-ivory/95'}`}
      >
        <div className="px-6 py-6 flex flex-col gap-5 border-t border-gold/20">
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`text-left font-montserrat text-sm tracking-widest uppercase font-500 hover:text-gold transition-colors ${
                theme === 'dark' ? 'text-ivory/80' : 'text-obsidian/70'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('#contact')}
            className="gold-border-btn text-xs w-full text-center mt-2"
          >
            {t.reserve}
          </button>
        </div>
      </div>
    </header>
  );
}
