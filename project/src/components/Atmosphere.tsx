import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { Users, Palette, Wine, Music } from 'lucide-react';

const featureIcons = [Users, Palette, Wine, Music];

export default function Atmosphere() {
  const { theme, language } = useApp();
  const t = translations[language].atmosphere;
  const features = [t.feature1, t.feature2, t.feature3, t.feature4];

  return (
    <section
      id="atmosphere"
      className={`${theme === 'dark' ? 'bg-[#111111]' : 'bg-ivory'}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          {/* Left: Image */}
          <div className="relative overflow-hidden min-h-[400px] lg:min-h-[600px]">
            <img
              src="https://images.pexels.com/photos/2291367/pexels-photo-2291367.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="La Sista venue atmosphere"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className={`absolute inset-0 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-transparent to-[#111111]/80'
                  : 'bg-gradient-to-r from-transparent to-ivory/70'
              }`}
            />
            {/* Neon text overlay */}
            <div className="absolute bottom-8 left-8 right-8">
              <p
                className={`font-playfair italic text-2xl md:text-3xl ${
                  theme === 'dark' ? 'neon-glow text-neon' : 'text-ivory'
                }`}
                style={{ transition: 'text-shadow 0.5s ease-in-out, color 0.5s ease-in-out' }}
              >
                "To love and to be loved"
              </p>
            </div>
          </div>

          {/* Right: Content */}
          <div className={`flex flex-col justify-center px-8 md:px-16 py-16 ${
            theme === 'dark' ? 'bg-[#111111]' : 'bg-ivory'
          }`}>
            <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-gold mb-4">
              {language === 'tr' ? 'Atmosfer' : 'Atmosphere'}
            </p>

            <h2
              className={`font-playfair text-4xl md:text-5xl mb-3 ${
                theme === 'dark' ? 'text-ivory' : 'text-obsidian'
              }`}
            >
              {t.title}
            </h2>

            <h3
              className={`font-playfair italic text-xl md:text-2xl text-gold mb-8`}
            >
              {t.subtitle}
            </h3>

            <div className="h-px w-12 bg-gold/40 mb-8" />

            <p className={`font-montserrat text-sm leading-[1.9] mb-5 font-400 ${
              theme === 'dark' ? 'text-ivory/65' : 'text-obsidian/65'
            }`}>
              {t.desc1}
            </p>
            <p className={`font-montserrat text-sm leading-[1.9] mb-10 font-400 ${
              theme === 'dark' ? 'text-ivory/65' : 'text-obsidian/65'
            }`}>
              {t.desc2}
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feat, i) => {
                const Icon = featureIcons[i];
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-8 h-8 flex items-center justify-center border border-gold/30 flex-shrink-0 ${
                      theme === 'dark' ? 'bg-gold/5' : 'bg-gold/5'
                    }`}>
                      <Icon size={14} className="text-gold" strokeWidth={1.5} />
                    </div>
                    <span className={`font-montserrat text-xs font-500 ${
                      theme === 'dark' ? 'text-ivory/70' : 'text-obsidian/70'
                    }`}>
                      {feat}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
