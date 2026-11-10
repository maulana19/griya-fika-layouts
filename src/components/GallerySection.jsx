import React, { useState, useEffect } from 'react';
import { Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../data/siteData';
import ScrollReveal from './ScrollReveal';

export default function GallerySection({ lang, isStandalonePage = false }) {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['ALL', 'Dining', 'Outdoor', 'Patio', 'Workshop', 'Living'];

  const filteredImages = galleryImages.filter(img => 
    activeCategory === 'ALL' || img.category.toLowerCase() === activeCategory.toLowerCase()
  );

  const displayedImages = isStandalonePage ? filteredImages : filteredImages.slice(0, 8);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const showPrev = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  // Lock body scroll and handle keyboard navigation when modal is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          closeLightbox();
        } else if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [lightboxIndex, filteredImages.length]);

  return (
    <section className={`py-16 sm:py-24 ${isStandalonePage ? 'bg-[#fcfbf9] min-h-screen' : 'bg-[#faf9f5]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] mb-2 block">
              {lang === 'en' ? 'PORTFOLIO & INSTALLATIONS' : 'GALERI & PORTOFOLIO'}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#131217] tracking-tight">
              {lang === 'en' ? 'Our Project Gallery' : 'Galeri Karya Kami'}
            </h2>
            <p className="mt-3 text-gray-500 text-sm sm:text-base">
              {lang === 'en'
                ? 'A glimpse of our teak furniture installed in luxury private villas, resorts, and modern homes.'
                : 'Dokumentasi karya mebel kayu jati kami di berbagai vila mewah, resor, dan hunian kontemporer.'}
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Tabs */}
        {isStandalonePage && (
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
              {categories.map((cat) => {
                const isSelected = activeCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shrink-0 ${
                      isSelected
                        ? 'bg-[#131217] text-white shadow-sm'
                        : 'bg-white text-gray-600 hover:text-black border border-gray-200'
                    }`}
                  >
                    {cat === 'ALL' ? (lang === 'en' ? 'All' : 'Semua') : cat}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        )}

        {/* Gallery Grid with Staggered Scroll Animation */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayedImages.map((img, idx) => (
            <ScrollReveal
              key={img.id}
              animation="zoom-in"
              delay={(idx % 4) * 100}
            >
              <div
                onClick={() => openLightbox(idx)}
                className="relative aspect-square rounded-2xl overflow-hidden shadow-soft hover:shadow-card bg-gray-200 cursor-pointer group"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
                  <span className="self-end px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-semibold tracking-wider uppercase">
                    {img.category}
                  </span>

                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold truncate max-w-[80%]">
                      {img.title}
                    </h4>
                    <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center shrink-0">
                      <Eye className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Lightbox Modal: Backdrop covers whole screen under the top header */}
      {lightboxIndex !== null && (
        <div 
          onClick={closeLightbox}
          className="fixed inset-x-0 bottom-0 top-[65px] sm:top-[76px] z-40 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 select-none animate-fade-in cursor-zoom-out"
        >
          {/* Close Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            className="absolute top-4 sm:top-6 right-4 sm:right-6 z-30 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image (Centered exactly vertically and horizontally) */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex items-center justify-center max-w-4xl max-h-[75vh] w-full cursor-default"
          >
            <img
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].title}
              className="max-h-[72vh] w-auto max-w-[85vw] object-contain rounded-2xl shadow-2xl transition-all"
            />
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Caption floating at bottom without pushing the image off-center */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-4 sm:bottom-6 inset-x-0 flex justify-center pointer-events-none z-20 px-4"
          >
            <div className="pointer-events-auto bg-black/60 backdrop-blur-md border border-white/15 px-5 py-2.5 rounded-full text-center text-white shadow-xl max-w-md">
              <h3 className="text-sm sm:text-base font-bold truncate">
                {filteredImages[lightboxIndex].title}
              </h3>
              <p className="text-[11px] text-gray-300 uppercase tracking-widest mt-0.5">
                {filteredImages[lightboxIndex].category} • Griya Fika Teak Wood Portfolio
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
