import React, { useState, useMemo, useEffect } from 'react';
import { Search, Eye, X, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { companyInfo } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import ScrollReveal from './ScrollReveal';

// WhatsApp SVG Icon
function WhatsAppIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}

export default function ProductsSection({ selectedFilter, onSelectFilter, lang, isStandalonePage = false, onSelectProduct }) {
  const { products } = useSiteData();
  const [activeCategory, setActiveCategory] = useState(selectedFilter || 'ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (selectedFilter) {
      setActiveCategory(selectedFilter);
    }
  }, [selectedFilter]);

  const categories = useMemo(() => {
    const unique = [];
    products.forEach((p) => {
      if (p.category && !unique.some((c) => c.toLowerCase() === p.category.toLowerCase())) {
        unique.push(p.category);
      }
    });
    return ['ALL', ...unique];
  }, [products]);

  // Filter products based on category and search
  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'ALL' || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getWhatsAppMessage = (prodName) => {
    return encodeURIComponent(`Hello Griya Fika, I would like to inquire about "${prodName}". Could you share pricing, availability, and custom size options?`);
  };

  const handleProductClick = (productId) => {
    if (onSelectProduct) {
      onSelectProduct(productId);
    }
  };

  return (
    <section className={`py-16 sm:py-24 ${isStandalonePage ? 'bg-[#fcfbf9] min-h-screen' : 'bg-[#faf9f5]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] mb-2 block">
                {lang === 'en' ? 'OUR TIMELESS CRAFT' : 'KARYA TERBAIK KAMI'}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#131217] tracking-tight">
                {lang === 'en' ? 'Featured Products' : 'Koleksi Produk Pilihan'}
              </h2>
              <p className="mt-3 text-gray-500 text-sm sm:text-base max-w-xl">
                {lang === 'en' 
                  ? 'Handmade solid teak furniture built for comfort, strength, and decades of outdoor and indoor luxury.'
                  : 'Mebel kayu jati solid buatan tangan untuk kenyamanan, kekokohan, dan keindahan abadi.'}
              </p>
            </div>

            {/* Search bar */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'en' ? 'Search furniture...' : 'Cari perabot...'}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:border-fika-accent shadow-xs"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Filter Categories Pills */}
        <ScrollReveal animation="fade-up" delay={100}>
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
            <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0 mr-1 hidden sm:block" />
            {categories.map((cat) => {
              const isSelected = activeCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    if (onSelectFilter) onSelectFilter(cat);
                  }}
                  className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shrink-0 ${
                    isSelected
                      ? 'bg-[#131217] text-white shadow-sm'
                      : 'bg-white text-gray-600 hover:text-black border border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {cat === 'ALL' ? (lang === 'en' ? 'All Products' : 'Semua') : cat}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 max-w-md mx-auto">
            <p className="text-gray-500 font-medium">
              {lang === 'en' ? 'No products found matching your search.' : 'Tidak ada produk yang cocok dengan pencarian Anda.'}
            </p>
            <button 
              onClick={() => { setActiveCategory('ALL'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 rounded-full bg-gray-100 text-xs font-bold uppercase tracking-wider text-black hover:bg-gray-200 transition-colors"
            >
              {lang === 'en' ? 'Reset Filters' : 'Reset Filter'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, idx) => (
              <ScrollReveal
                key={product.id}
                animation="fade-up"
                delay={(idx % 3) * 120}
              >
                <div
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col group h-full justify-between"
                >
                  {/* Product Image Box */}
                  <div 
                    className="relative aspect-[4/3] bg-gray-100 overflow-hidden cursor-pointer"
                    onClick={() => handleProductClick(product.id)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#131217] text-xs font-bold tracking-wider uppercase shadow-xs">
                        {product.tag}
                      </span>
                    </div>

                    {/* Category Chip */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full bg-black/60 text-white backdrop-blur-md text-xs font-medium tracking-wide">
                        {product.category}
                      </span>
                    </div>

                    {/* Quick View Hover overlay */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="px-4 py-2 rounded-full bg-white text-fika-dark text-xs font-bold tracking-wider uppercase flex items-center gap-2 shadow-lg">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{lang === 'en' ? 'View Details' : 'Lihat Rincian'}</span>
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 
                        onClick={() => handleProductClick(product.id)}
                        className="text-xl font-bold text-[#131217] mb-2 hover:text-fika-accent transition-colors cursor-pointer"
                      >
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">
                        {product.shortDesc}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      <button
                        onClick={() => handleProductClick(product.id)}
                        className="text-xs font-bold uppercase tracking-wider text-gray-700 hover:text-black flex items-center gap-1 group/btn"
                      >
                        <span>{lang === 'en' ? 'Details' : 'Spesifikasi'}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                      </button>

                      <a
                        href={`${companyInfo.whatsappUrl}?text=${getWhatsAppMessage(product.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/waBtn px-4 py-2 rounded-full bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark active:bg-[#78a939] active:scale-95 transition-all text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-xs"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 fill-white group-hover/waBtn:fill-[#131217] group-active/waBtn:fill-[#131217] transition-colors" />
                        <span>{lang === 'en' ? 'Inquire' : 'Pesan'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
