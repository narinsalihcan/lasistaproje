import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';

const PHONE = '05347877911';
const PHONE_DISPLAY = '0534 787 79 11';
const WA_URL = `https://wa.me/${PHONE}`;

export default function Contact() {
  const { theme, language } = useApp();
  const t = translations[language].contact;

  const cardBase = `p-6 border ${
    theme === 'dark'
      ? 'bg-white/[0.03] border-gold/10'
      : 'bg-white border-gold/15'
  }`;

  return (
    <section id="contact" className={`py-24 px-6 ${theme === 'dark' ? 'bg-obsidian' : 'bg-ivory-dark'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-gold mb-4">
            {language === 'tr' ? 'Ulaşın' : 'Reach Us'}
          </p>
          <h2 className={`section-title mb-4 ${theme === 'dark' ? 'text-ivory' : 'text-obsidian'}`}>
            {t.title}
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-10 bg-gold/40" />
            <div className="w-1 h-1 rounded-full bg-gold" />
            <div className="h-px w-10 bg-gold/40" />
          </div>
          <p className={`font-montserrat text-sm font-400 ${theme === 'dark' ? 'text-ivory/60' : 'text-obsidian/60'}`}>
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Cards */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Phone */}
            <div className={cardBase}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/30 bg-gold/5 flex-shrink-0">
                  <Phone size={16} className="text-gold" strokeWidth={1.5} />
                </div>
                <div>
                  <p className={`font-montserrat text-xs tracking-widest uppercase mb-1 ${
                    theme === 'dark' ? 'text-ivory/40' : 'text-obsidian/40'
                  }`}>{t.phone}</p>
                  <a
                    href={`tel:${PHONE}`}
                    className={`font-playfair text-2xl hover:text-gold transition-colors ${
                      theme === 'dark' ? 'text-ivory' : 'text-obsidian'
                    }`}
                  >
                    {PHONE_DISPLAY}
                  </a>
                  <div className="mt-4 flex gap-3">
                    <a
                      href={`tel:${PHONE}`}
                      className="gold-border-btn text-xs py-2 px-5"
                    >
                      {t.callNow}
                    </a>
                    <a
                      href={WA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-montserrat font-500 text-xs tracking-widest uppercase px-5 py-2"
                      style={{ transition: 'all 0.4s ease-in-out' }}
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className={cardBase}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/30 bg-gold/5 flex-shrink-0">
                  <MapPin size={16} className="text-gold" strokeWidth={1.5} />
                </div>
                <div>
                  <p className={`font-montserrat text-xs tracking-widest uppercase mb-1 ${
                    theme === 'dark' ? 'text-ivory/40' : 'text-obsidian/40'
                  }`}>{t.address}</p>
                  <p className={`font-montserrat text-sm font-500 ${
                    theme === 'dark' ? 'text-ivory' : 'text-obsidian'
                  }`}>{t.addressText}</p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className={cardBase}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/30 bg-gold/5 flex-shrink-0">
                  <Clock size={16} className="text-gold" strokeWidth={1.5} />
                </div>
                <div>
                  <p className={`font-montserrat text-xs tracking-widest uppercase mb-1 ${
                    theme === 'dark' ? 'text-ivory/40' : 'text-obsidian/40'
                  }`}>{t.hours}</p>
                  <p className={`font-montserrat text-sm font-500 ${
                    theme === 'dark' ? 'text-ivory' : 'text-obsidian'
                  }`}>{t.hoursText}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Promo */}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-4 p-6 border border-green-600/30 hover:border-green-600/60 group ${
                theme === 'dark' ? 'bg-green-900/10' : 'bg-green-50'
              }`}
              style={{ transition: 'all 0.3s ease-in-out' }}
            >
              <MessageCircle size={24} className="text-green-600 flex-shrink-0" />
              <div>
                <p className={`font-montserrat text-xs tracking-widest uppercase font-600 text-green-600 mb-0.5`}>
                  {t.whatsapp}
                </p>
                <p className={`font-montserrat text-xs font-400 ${
                  theme === 'dark' ? 'text-ivory/50' : 'text-obsidian/50'
                }`}>
                  {PHONE_DISPLAY}
                </p>
              </div>
            </a>
          </div>

          {/* Map */}
          <div className="lg:col-span-3">
            <div className={`relative overflow-hidden h-full min-h-[400px] border ${
              theme === 'dark' ? 'border-gold/10' : 'border-gold/15'
            }`}>
              <iframe
                title="La Sista Mersin Location"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3189.6!2d34.6415!3d36.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ4JzAwLjAiTiAzNMKwMzgnMzAuMCJF!5e0!3m2!1str!2str!4v1000000000000!5m2!1str!2str&${theme === 'dark' ? 'style=dark' : ''}`}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  minHeight: '400px',
                  filter: theme === 'dark' ? 'invert(90%) hue-rotate(180deg) saturate(0.3) brightness(0.8)' : 'saturate(0.9) brightness(1.05)',
                  transition: 'filter 0.5s ease-in-out',
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-4 left-4">
                <a
                  href="https://maps.google.com/?q=Mersin,Turkey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-montserrat text-xs tracking-widest uppercase px-4 py-2 border border-gold/50 hover:bg-gold hover:text-obsidian transition-all duration-300 ${
                    theme === 'dark' ? 'bg-obsidian/80 text-gold' : 'bg-ivory/80 text-obsidian'
                  }`}
                >
                  {t.mapNote}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
