import { Heart, Sparkles, Cake, Briefcase, PartyPopper, Gem } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';

const icons = [Heart, Sparkles, Cake, Briefcase, PartyPopper, Gem];

export default function Services() {
  const { theme, language } = useApp();
  const t = translations[language].services;

  return (
    <section id="services" className={`py-24 px-6 ${theme === 'dark' ? 'bg-obsidian' : 'bg-ivory'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-gold mb-4">
            {language === 'tr' ? 'Ne Sunuyoruz' : 'What We Offer'}
          </p>
          <h2 className={`section-title mb-4 ${theme === 'dark' ? 'text-ivory' : 'text-obsidian'}`}>
            {t.title}
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-10 bg-gold/40" />
            <div className="w-1 h-1 rounded-full bg-gold" />
            <div className="h-px w-10 bg-gold/40" />
          </div>
          <p className={`font-montserrat text-sm md:text-base font-400 max-w-xl mx-auto leading-relaxed ${
            theme === 'dark' ? 'text-ivory/60' : 'text-obsidian/60'
          }`}>
            {t.subtitle}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className={`service-card group relative p-8 border ${
                  theme === 'dark'
                    ? 'bg-white/[0.03] border-gold/10 hover:border-gold/40'
                    : 'bg-white border-gold/15 hover:border-gold/40'
                }`}
                style={{
                  boxShadow: 'none',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = theme === 'dark'
                    ? '0 8px 40px rgba(212, 175, 55, 0.12)'
                    : '0 8px 40px rgba(212, 175, 55, 0.18)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div
                    className={`w-12 h-12 flex items-center justify-center border ${
                      theme === 'dark' ? 'border-gold/30 bg-gold/5' : 'border-gold/30 bg-gold/5'
                    }`}
                    style={{ transition: 'background 0.3s ease' }}
                  >
                    <Icon size={20} className="text-gold" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <h3 className={`font-playfair text-xl mb-3 ${
                  theme === 'dark' ? 'text-ivory' : 'text-obsidian'
                }`}>
                  {item.title}
                </h3>
                <p className={`font-montserrat text-sm leading-relaxed font-400 ${
                  theme === 'dark' ? 'text-ivory/55' : 'text-obsidian/55'
                }`}>
                  {item.desc}
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 h-0.5 bg-gold"
                  style={{
                    width: '0%',
                    transition: 'width 0.4s ease',
                  }}
                  ref={el => {
                    if (!el) return;
                    const parent = el.parentElement;
                    if (!parent) return;
                    parent.addEventListener('mouseenter', () => { el.style.width = '100%'; });
                    parent.addEventListener('mouseleave', () => { el.style.width = '0%'; });
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
