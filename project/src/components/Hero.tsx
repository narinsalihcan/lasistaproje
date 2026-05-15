import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';

export default function Hero() {
  const { theme, language } = useApp();
  const t = translations[language].hero;
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 scale-110"
        style={{
          backgroundImage: `url(https://images.pexels.com/photos/1679825/pexels-photo-1679825.jpeg?auto=compress&cs=tinysrgb&w=1920)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform',
        }}
      />

      {/* Overlay */}
      <div
        className={`absolute inset-0 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-obsidian/80 via-obsidian/60 to-obsidian/90'
            : 'bg-gradient-to-b from-obsidian/60 via-obsidian/40 to-obsidian/75'
        }`}
        style={{ transition: 'background 0.5s ease-in-out' }}
      />

      {/* Gold horizontal line accents */}
      <div className="absolute top-1/2 left-0 w-16 md:w-32 h-px bg-gold/50" />
      <div className="absolute top-1/2 right-0 w-16 md:w-32 h-px bg-gold/50" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-in">
        {/* Tagline */}
        <p
          className="font-montserrat text-xs md:text-sm tracking-[0.3em] uppercase text-gold mb-6"
        >
          {t.tagline}
        </p>

        {/* Main Heading */}
        <h1
          className={`font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-8 text-ivory ${
            theme === 'dark' ? 'gold-glow' : ''
          }`}
          style={{ whiteSpace: 'pre-line' }}
        >
          {t.heading}
        </h1>

        {/* Gold divider */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-12 bg-gold/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold" />
          <div className="h-px w-12 bg-gold/60" />
        </div>

        {/* CTA Button */}
        <button
          onClick={() => {
            const el = document.querySelector('#contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-block border-2 border-gold text-gold hover:bg-gold hover:text-obsidian font-montserrat font-600 text-xs tracking-[0.25em] uppercase px-10 py-4"
          style={{ transition: 'all 0.4s ease-in-out' }}
        >
          {t.cta}
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="font-montserrat text-xs tracking-widest uppercase text-ivory/60">{t.scroll}</span>
        <ChevronDown size={18} className="text-gold" />
      </div>
    </section>
  );
}
