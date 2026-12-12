import React, { useEffect, useState } from 'react';
import { ArrowLeft, Share2, ShieldCheck, Check, Sparkles, ArrowRight, Tag, Ruler, Truck, Award } from 'lucide-react';
import { companyInfo } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import ScrollReveal from './ScrollReveal';

// WhatsApp SVG Icon
function WhatsAppIcon({ className = "w-4 h-4" }) {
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

export default function ProductDetailPage({ productId, onBack, onSelectProduct, lang }) {
  const { products } = useSiteData();
  const [activeTab, setActiveTab] = useState('specs');

  // Find product by id, fallback to first
  const product = products.find(p => p.id === productId) || products[0];

  // Related products (exclude current)
  const relatedProducts = product ? products.filter(p => p.id !== product.id).slice(0, 3) : [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product?.id]);

  if (!product) {
    return (
      <div className="bg-[#fcfbf9] min-h-screen py-24 text-center px-4">
        <p className="text-gray-500 mb-4">{lang === 'en' ? 'No product found.' : 'Produk tidak ditemukan.'}</p>
        <button onClick={onBack} className="px-6 py-2.5 rounded-full bg-[#131217] text-white text-xs font-bold uppercase tracking-wider">
          {lang === 'en' ? 'Back to Products' : 'Kembali ke Produk'}
        </button>
      </div>
    );
  }

  const getWhatsAppMessage = () => {
    return encodeURIComponent(
      `Hello Griya Fika, I am interested in ordering/inquiring about the "${product.name}". Could you share pricing, lead time, and customization options?`
    );
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.shortDesc,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(lang === 'en' ? 'Product link copied to clipboard!' : 'Tautan produk disalin ke clipboard!');
    }
  };

  return (
    <div className="bg-[#fcfbf9] min-h-screen pb-24">
      
      {/* Top Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-100 py-4 sticky top-[73px] z-30 shadow-xs backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:text-black transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>{lang === 'en' ? 'Back to All Products' : 'Kembali ke Semua Produk'}</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs text-gray-400 font-medium">
              Products / {product.category} / <span className="text-gray-800 font-semibold">{product.name}</span>
            </span>
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-600 hover:text-black transition-colors"
              title={lang === 'en' ? 'Share product' : 'Bagikan produk'}
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Product Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Product Visuals */}
          <div className="lg:col-span-7">
            <ScrollReveal animation="fade-right">
              <div className="relative rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-card aspect-[4/3] flex items-center justify-center p-6 sm:p-10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain max-h-[500px] transition-transform duration-500 hover:scale-105"
                />

                {/* Badges */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#131217] text-white text-xs font-bold tracking-wider uppercase shadow-md">
                    {product.tag}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#131217] text-xs font-semibold tracking-wide shadow-xs border border-gray-100">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Quality Trust Badges */}
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-soft text-center flex flex-col items-center">
                  <ShieldCheck className="w-5 h-5 text-[#74A63B] mb-1.5" />
                  <span className="text-xs font-bold text-gray-900">100% Solid Teak</span>
                  <span className="text-[10px] text-gray-400">Indonesian Heartwood</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-soft text-center flex flex-col items-center">
                  <Award className="w-5 h-5 text-[#74A63B] mb-1.5" />
                  <span className="text-xs font-bold text-gray-900">Jepara Mastercraft</span>
                  <span className="text-[10px] text-gray-400">Generational Joinery</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-soft text-center flex flex-col items-center">
                  <Truck className="w-5 h-5 text-[#74A63B] mb-1.5" />
                  <span className="text-xs font-bold text-gray-900">Global Shipping</span>
                  <span className="text-[10px] text-gray-400">Export Certified SVLK</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Product Information & Inquiries */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <ScrollReveal animation="fade-left" delay={150}>
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-[#74A63B] mb-2 block">
                  {lang === 'en' ? 'GENUINE INDONESIAN TEAK' : 'KAYU JATI ASLI JEPARA'}
                </span>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#131217] mb-3 leading-tight">
                  {product.name}
                </h1>

                <p className="text-base text-gray-600 mb-6 leading-relaxed">
                  {product.shortDesc}
                </p>

                {/* Primary CTA Buttons */}
                <div className="space-y-3 mb-8">
                  <a
                    href={`${companyInfo.whatsappUrl}?text=${getWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/waOrder w-full py-4 rounded-2xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark active:bg-[#78a939] active:scale-98 transition-all duration-200 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2.5 shadow-md"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-white group-hover/waOrder:fill-[#131217] group-active/waOrder:fill-[#131217] transition-colors" />
                    <span>{lang === 'en' ? 'Order via WhatsApp' : 'Pesan via WhatsApp'}</span>
                  </a>

                  <a
                    href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent(`Hello Griya Fika, I would like to request a custom size/custom design quote for ${product.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-2xl bg-white border border-gray-200 text-gray-800 hover:border-black transition-all text-center text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2"
                  >
                    <Ruler className="w-3.5 h-3.5 text-gray-500" />
                    <span>{lang === 'en' ? 'Request Custom Size' : 'Ajukan Ukuran Kustom'}</span>
                  </a>
                </div>

                {/* Tabs: Specifications & Description */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft">
                  <div className="flex border-b border-gray-100 pb-3 mb-4 text-xs font-bold tracking-wider uppercase gap-6">
                    <button
                      onClick={() => setActiveTab('specs')}
                      className={`pb-2 transition-colors border-b-2 ${
                        activeTab === 'specs'
                          ? 'border-fika-accent text-black font-extrabold'
                          : 'border-transparent text-gray-400 hover:text-black'
                      }`}
                    >
                      {lang === 'en' ? 'Specifications' : 'Spesifikasi Teknis'}
                    </button>
                    <button
                      onClick={() => setActiveTab('description')}
                      className={`pb-2 transition-colors border-b-2 ${
                        activeTab === 'description'
                          ? 'border-fika-accent text-black font-extrabold'
                          : 'border-transparent text-gray-400 hover:text-black'
                      }`}
                    >
                      {lang === 'en' ? 'Overview' : 'Deskripsi'}
                    </button>
                  </div>

                  {activeTab === 'specs' ? (
                    <div className="space-y-2.5 text-xs">
                      {Object.entries(product.specifications || {}).length > 0 ? (
                        Object.entries(product.specifications).map(([key, val]) => (
                          <div key={key} className="flex justify-between py-2 border-b border-gray-50">
                            <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                            <span className="font-semibold text-gray-800 text-right max-w-[65%]">{val}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-400 py-2">
                          {lang === 'en' ? 'Contact our team for detailed specifications.' : 'Hubungi tim kami untuk spesifikasi detail.'}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="text-xs sm:text-sm text-gray-600 space-y-3 leading-relaxed">
                      <p>{product.description}</p>
                      <p className="text-[11px] text-gray-400 italic">
                        {lang === 'en'
                          ? 'Our workshop welcomes hospitality contract orders and bespoke dimensions.'
                          : 'Bengkel kami melayani proyek hotel, vila, serta pembuatan perabot ukuran kustom.'}
                      </p>
                    </div>
                  )}
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>

        {/* Craftsmanship Details Banner */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-[#131217] text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-xl">
            <div 
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{ backgroundImage: `url('/images/pattern.webp')`, backgroundRepeat: 'repeat' }}
            ></div>

            <div className="relative z-10 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-fika-accent mb-2 block">
                {lang === 'en' ? 'HANDMADE IN JEPARA' : 'BUATAN TANGAN JEPARA'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
                {lang === 'en' ? 'Need Custom Woodwork or Contract Quantities?' : 'Butuh Pesanan Grosir atau Desain Kustom?'}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                {lang === 'en'
                  ? 'We collaborate directly with interior designers, architects, and private estate owners worldwide to craft bespoke teak furniture with verified SVLK legal timber.'
                  : 'Kami bekerja sama dengan desainer interior, arsitek, dan pemilik vila untuk menciptakan perabot kayu jati pilihan bersertifikasi resmi SVLK.'}
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-fika-accent text-fika-dark font-bold text-xs tracking-wider uppercase hover:bg-white transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>{lang === 'en' ? 'Chat with Artisan' : 'Konsultasi Pengrajin'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-16 border-t border-gray-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] mb-1 block">
                  {lang === 'en' ? 'MORE FROM OUR CATALOG' : 'KOLEKSI LAINNYA'}
                </span>
                <h3 className="text-2xl font-bold text-[#131217]">
                  {lang === 'en' ? 'Related Products' : 'Produk Terkait'}
                </h3>
              </div>
              <button
                onClick={onBack}
                className="text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-black flex items-center gap-1"
              >
                <span>{lang === 'en' ? 'View All Catalog' : 'Lihat Semua Katalog'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onSelectProduct(rel.id)}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-soft hover:shadow-card transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative p-4 flex items-center justify-center">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white text-[10px] font-bold uppercase tracking-wider text-black shadow-xs">
                      {rel.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-base text-[#131217] group-hover:text-fika-accent transition-colors mb-1">
                        {rel.name}
                      </h4>
                      <p className="text-xs text-gray-500 line-clamp-2">
                        {rel.shortDesc}
                      </p>
                    </div>

                    <div className="pt-4 mt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-800">
                      <span>{lang === 'en' ? 'View Details' : 'Lihat Rincian'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
