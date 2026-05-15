import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/1060803/pexels-photo-1060803.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Elegant floral arrangement',
    span: 'row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/1677744/pexels-photo-1677744.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Luxury venue setup',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Bar and drinks',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Engagement ceremony setup',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Beautiful table setting',
    span: 'row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Neon sign decoration',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/1128783/pexels-photo-1128783.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Wedding cake',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/1414530/pexels-photo-1414530.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Champagne and celebrations',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/3407777/pexels-photo-3407777.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Event decoration details',
    span: '',
  },
];

export default function Gallery() {
  const { theme, language } = useApp();
  const t = translations[language].gallery;
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(() => setLightbox(i => i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : 0), []);
  const next = useCallback(() => setLightbox(i => i !== null ? (i + 1) % galleryImages.length : 0), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, close, prev, next]);

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  return (
    <section id="gallery" className={`py-24 px-6 ${theme === 'dark' ? 'bg-obsidian' : 'bg-ivory-dark'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-gold mb-4">
            {language === 'tr' ? 'Mekanımızdan' : 'From Our Venue'}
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

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="masonry-item relative group cursor-pointer overflow-hidden"
              onClick={() => setLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full block object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/40 transition-all duration-500 flex items-center justify-center">
                <ZoomIn
                  size={28}
                  className="text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              {/* Gold corner accent */}
              <div className="absolute top-0 left-0 w-6 h-px bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 left-0 h-6 w-px bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-obsidian/95 flex items-center justify-center p-4"
          onClick={close}
        >
          {/* Close */}
          <button
            onClick={close}
            className="absolute top-6 right-6 text-ivory/70 hover:text-gold transition-colors p-2"
            aria-label={t.close}
          >
            <X size={28} />
          </button>

          {/* Prev */}
          <button
            onClick={e => { e.stopPropagation(); prev(); }}
            className="absolute left-4 md:left-10 text-ivory/70 hover:text-gold transition-colors p-2"
            aria-label={t.prev}
          >
            <ChevronLeft size={36} />
          </button>

          {/* Image */}
          <div onClick={e => e.stopPropagation()} className="max-w-4xl max-h-[85vh] relative">
            <img
              src={galleryImages[lightbox].src.replace('w=800', 'w=1200')}
              alt={galleryImages[lightbox].alt}
              className="max-w-full max-h-[85vh] object-contain"
              style={{ boxShadow: '0 0 80px rgba(212, 175, 55, 0.15)' }}
            />
            {/* Counter */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-montserrat text-xs text-ivory/40 tracking-widest">
              {lightbox + 1} / {galleryImages.length}
            </div>
          </div>

          {/* Next */}
          <button
            onClick={e => { e.stopPropagation(); next(); }}
            className="absolute right-4 md:right-10 text-ivory/70 hover:text-gold transition-colors p-2"
            aria-label={t.next}
          >
            <ChevronRight size={36} />
          </button>
        </div>
      )}
    </section>
  );
}
