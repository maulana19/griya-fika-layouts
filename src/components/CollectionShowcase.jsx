import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { collections } from '../data/siteData';
import ScrollReveal from './ScrollReveal';

export default function CollectionShowcase({ setActivePage, setProductFilter, lang }) {
  const handleCollectionClick = (filterCategory) => {
    if (setProductFilter) {
      setProductFilter(filterCategory);
    }
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 lg:py-28 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] mb-2 block">
              {lang === 'en' ? 'CATEGORIES' : 'KATEGORI KOLEKSI'}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#131217] tracking-tight">
              {lang === 'en' ? 'View by Our Collection' : 'Jelajahi Koleksi Kami'}
            </h2>
            <p className="mt-4 text-gray-500 text-sm sm:text-base">
              {lang === 'en'
                ? 'Hand-selected teak designs meticulously sculpted for dining, poolside, and outdoor living environments.'
                : 'Desain kayu jati pilihan yang dirancang presisi untuk ruang makan, area kolam renang, dan luar ruangan.'}
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Large Showcase Cards with Stagger Animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((col, idx) => (
            <ScrollReveal
              key={col.id}
              animation="fade-up"
              delay={idx * 160}
            >
              <div
                onClick={() => handleCollectionClick(col.linkCategory)}
                className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-hover cursor-pointer transition-all duration-300 aspect-[4/5] bg-gray-900"
              >
                {/* Background Image */}
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                {/* Top Badge */}
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/20 text-xs font-semibold tracking-wider uppercase">
                    {col.badge}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-fika-accent transition-colors">
                      {col.title}
                    </h3>
                    <p className="text-sm text-gray-300 line-clamp-2">
                      {col.subtitle}
                    </p>
                  </div>

                  <div className="w-11 h-11 rounded-full bg-white text-fika-dark flex items-center justify-center shrink-0 shadow-lg group-hover:bg-fika-accent transition-colors ml-4">
                    <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
