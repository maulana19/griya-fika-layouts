import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { Eye, X, ChevronLeft, ChevronRight, ArrowRight, ImageOff } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import ScrollReveal from './ScrollReveal';

export default function GallerySection({ lang, isStandalonePage = false, onViewAll }) {
  const { galleryImages } = useSiteData();
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [headerOffset, setHeaderOffset] = useState(72);
  const [imgError, setImgError] = useState(false);

  // Dynamically build categories from current gallery items
  const categories = useMemo(() => {
    const unique = [];
    galleryImages.forEach((img) => {
      if (img.category && !unique.some((c) => c.toLowerCase() === img.category.toLowerCase())) {
        unique.push(img.category);
      }
    });
    return ['ALL', ...unique];
  }, [galleryImages]);

  // Reset active category if it no longer exists
  useEffect(() => {
    if (activeCategory !== 'ALL' && !categories.some((c) => c.toLowerCase() === activeCategory.toLowerCase())) {
      setActiveCategory('ALL');
    }
  }, [categories, activeCategory]);

  const filteredImages = useMemo(
    () =>
      galleryImages.filter(
        (img) => activeCategory === 'ALL' || img.category.toLowerCase() === activeCategory.toLowerCase()
      ),
    [galleryImages, activeCategory]
  );

  const displayedImages = isStandalonePage ? filteredImages : filteredImages.slice(0, 8);

  // Measure header bottom so modal backdrop never covers the top header
  useEffect(() => {
    const updateOffset = () => {
      const header = document.querySelector('header');
      if (header) {
        const rect = header.getBoundingClientRect();
        setHeaderOffset(Math.max(0, Math.round(rect.bottom)));
      }
    };

    if (lightboxIndex !== null) {
      updateOffset();
      window.addEventListener('resize', updateOffset);
      return () => window.removeEventListener('resize', updateOffset);
    }
  }, [lightboxIndex]);

  const openLightbox = (index) => {
    setImgError(false);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = () => {
    if (filteredImages.length === 0) return;
    setImgError(false);
    setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const showPrev = () => {
    if (filteredImages.length === 0) return;
    setImgError(false);
    setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  // Close lightbox if filteredImages becomes empty or out of bounds
  useEffect(() => {
    if (lightboxIndex !== null && (filteredImages.length === 0 || lightboxIndex >= filteredImages.length)) {
      setLightboxIndex(null);
    }
  }, [filteredImages.length, lightboxIndex]);

  // Lock body scroll and handle keyboard navigation when modal is open
  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setImgError(false);
        setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
      } else if (e.key === 'ArrowLeft') {
        setImgError(false);
        setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredImages.length]);

  const currentImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  const lightboxModal =
    currentImage &&
    createPortal(
      <div
        role="dialog"
        aria-modal="true"
        aria-label={currentImage.title}
        onClick={closeLightbox}
        style={{ top: `${headerOffset}px` }}
        className="fixed inset-x-0 bottom-0 z-40 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 select-none animate-modal-fade cursor-zoom-out"
      >
        {/* Close Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            closeLightbox();
          }}
          className="absolute top-4 sm:top-6 right-4 sm:right-6 z-30 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Prev Button */}
        {filteredImages.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Centered Image Wrapper (fits tightly around image so surrounding backdrop clicks still close) */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 inline-flex items-center justify-center cursor-default"
        >
          {imgError ? (
            <div className="flex flex-col items-center justify-center gap-3 px-8 py-12 rounded-2xl bg-[#1c1b22] border border-white/15 text-gray-300">
              <ImageOff className="w-10 h-10 text-gray-500" />
              <p className="text-sm font-medium">
                {lang === 'en' ? 'Unable to load image' : 'Gambar tidak dapat dimuat'}
              </p>
            </div>
          ) : (
            <img
              key={currentImage.id}
              src={currentImage.src}
              alt={currentImage.title}
              onError={() => setImgError(true)}
              style={{ maxHeight: `calc(100vh - ${headerOffset + 130}px)` }}
              className="block w-auto h-auto max-w-[calc(100vw-110px)] sm:max-w-[calc(100vw-180px)] object-contain rounded-2xl shadow-2xl bg-black/40"
            />
          )}
        </div>

        {/* Next Button */}
        {filteredImages.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Caption floating at bottom without pushing the image off-center */}
        <div className="absolute bottom-4 sm:bottom-6 inset-x-0 flex justify-center pointer-events-none z-20 px-4">
          <div
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto cursor-default bg-black/70 backdrop-blur-md border border-white/15 px-5 py-2.5 rounded-full text-center text-white shadow-xl max-w-md"
          >
            <h3 className="text-sm sm:text-base font-bold truncate">
              {currentImage.title}
            </h3>
            <p className="text-[11px] text-gray-300 uppercase tracking-widest mt-0.5">
              {currentImage.category} • {lightboxIndex + 1} / {filteredImages.length}
            </p>
          </div>
        </div>
      </div>,
      document.body
    );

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
        {categories.length > 2 && (
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
              {categories.map((cat) => {
                const isSelected = activeCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      setLightboxIndex(null);
                    }}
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

        {/* Empty State */}
        {displayedImages.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 max-w-md mx-auto">
            <p className="text-gray-500 font-medium">
              {lang === 'en' ? 'No gallery photos available yet.' : 'Belum ada foto galeri tersedia.'}
            </p>
          </div>
        ) : (
          /* Gallery Grid with Staggered Scroll Animation */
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
        )}

        {/* View All CTA on Home page */}
        {!isStandalonePage && onViewAll && galleryImages.length > 8 && (
          <div className="mt-12 text-center">
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark font-bold text-xs tracking-wider uppercase transition-all shadow-sm group"
            >
              <span>{lang === 'en' ? 'View Full Gallery' : 'Lihat Semua Galeri'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}

      </div>

      {lightboxModal}
    </section>
  );
}
