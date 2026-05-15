import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';

const PHONE = '05347877911';
const WA_URL = `https://wa.me/${PHONE}`;

export default function Footer() {
  const { theme, language } = useApp();
  const t = translations[language].footer;
  const nav = translations[language].nav;

  const links = [
    { href: '#services', label: nav.services },
    { href: '#gallery', label: nav.gallery },
    { href: '#atmosphere', label: nav.atmosphere },
    { href: '#contact', label: nav.contact },
  ];

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <footer
        className={`py-16 px-6 border-t ${
          theme === 'dark'
            ? 'bg-[#0D0D0D] border-gold/10'
            : 'bg-obsidian border-gold/10'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="font-playfair text-3xl text-gold mb-4">La Sista</h3>
              <p className="font-montserrat text-xs text-ivory/50 leading-relaxed font-400 max-w-xs">
                {t.tagline}
              </p>
              {/* Gold divider */}
              <div className="mt-6 h-px w-8 bg-gold/40" />
            </div>

            {/* Navigation */}
            <div>
              <p className="font-montserrat text-xs tracking-[0.25em] uppercase text-gold/70 mb-5 font-500">
                {language === 'tr' ? 'Menü' : 'Menu'}
              </p>
              <div className="flex flex-col gap-3">
                {links.map(link => (
                  <button
                    key={link.href}
                    onClick={() => handleNav(link.href)}
                    className="text-left font-montserrat text-xs tracking-widest uppercase text-ivory/40 hover:text-gold transition-colors duration-300 font-400"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Social */}
            <div>
              <p className="font-montserrat text-xs tracking-[0.25em] uppercase text-gold/70 mb-5 font-500">
                {t.social}
              </p>
              <div className="flex items-center gap-4 mb-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 flex items-center justify-center border border-ivory/10 text-ivory/40 hover:border-gold hover:text-gold transition-all duration-300"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 flex items-center justify-center border border-ivory/10 text-ivory/40 hover:border-gold hover:text-gold transition-all duration-300"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 flex items-center justify-center border border-ivory/10 text-ivory/40 hover:border-green-500 hover:text-green-500 transition-all duration-300"
                >
                  <MessageCircle size={16} />
                </a>
              </div>

              <a
                href={`tel:05347877911`}
                className="font-playfair text-lg text-gold hover:text-gold-light transition-colors"
              >
                0534 787 79 11
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-ivory/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-montserrat text-xs text-ivory/25 font-400">
              © {new Date().getFullYear()} La Sista. {t.rights}
            </p>
            <p className="font-montserrat text-xs text-ivory/20 font-400">
              Mersin, Türkiye
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp language={language} tooltip={translations[language].whatsapp.tooltip} />
    </>
  );
}

function FloatingWhatsApp({ tooltip }: { language: string; tooltip: string }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white shadow-lg animate-float"
        style={{
          transition: 'background 0.3s ease, transform 0.3s ease',
          padding: '14px 18px',
        }}
      >
        <MessageCircle size={20} />
        <span className="font-montserrat text-xs font-600 tracking-wider uppercase">
          {tooltip}
        </span>
      </a>
    </div>
  );
}
