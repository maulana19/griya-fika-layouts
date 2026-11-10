import React from 'react';
import { Check, ArrowRight, MessageSquare, ShieldCheck } from 'lucide-react';
import { heroChecklist, companyInfo } from '../data/siteData';
import ScrollReveal from './ScrollReveal';

export default function Hero({ setActivePage, lang }) {
  return (
    <section className="relative min-h-[620px] lg:min-h-[740px] flex items-center bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.45) 50%, rgba(0, 0, 0, 0.25) 100%), url('/images/banner.webp')`,
        backgroundAttachment: 'scroll'
      }}
    >
      {/* Decorative grain pattern background */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url('/images/pattern.webp')`, backgroundRepeat: 'repeat' }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <div className="max-w-2xl lg:max-w-3xl">
          
          {/* Subtitle Badge */}
          <ScrollReveal animation="fade-down" delay={100}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-fika-accent animate-pulse"></span>
              <span>{lang === 'en' ? 'BESPOKE WOODWORK SERVICES' : 'LAYANAN MEBEL KAYU JATI KUSTOM'}</span>
            </div>
          </ScrollReveal>

          {/* Main Title */}
          <ScrollReveal animation="fade-up" delay={200}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6 drop-shadow-md">
              {lang === 'en' ? (
                <>Crafted Teak<br /><span className="text-[#c7ea86]">Furniture</span> for<br />Timeless Moments</>
              ) : (
                <>Furnitur Kayu Jati<br /><span className="text-[#c7ea86]">Berkualitas</span> untuk<br />Momen Penuh Makna</>
              )}
            </h1>
          </ScrollReveal>

          {/* Checklist */}
          <ScrollReveal animation="fade-up" delay={350}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 max-w-xl">
              {heroChecklist.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-white/95 font-medium text-sm sm:text-base">
                  <div className="w-5 h-5 rounded-full bg-fika-accent text-fika-dark flex items-center justify-center shrink-0 shadow-xs">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Call to Action Buttons */}
          <ScrollReveal animation="fade-up" delay={500}>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={() => {
                  setActivePage('products');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-8 py-4 rounded-full bg-white text-fika-dark font-bold text-sm tracking-wider uppercase hover:bg-fika-accent transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl group"
              >
                <span>{lang === 'en' ? 'View Collection' : 'Lihat Koleksi'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-black/50 backdrop-blur-md border border-white/30 text-white font-semibold text-sm tracking-wider uppercase hover:bg-black/70 hover:border-white transition-all duration-200 flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-fika-accent" />
                <span>{lang === 'en' ? 'Custom Order Inquiries' : 'Konsultasi Pesanan'}</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Trust Highlights */}
          <ScrollReveal animation="fade" delay={650}>
            <div className="mt-12 pt-8 border-t border-white/20 flex flex-wrap items-center gap-6 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-fika-accent" />
                <span>100% Grade-A Teak Wood</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
                <span>SVLK Indonesian Legal Timber</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
                <span>Established in Jepara since 1999</span>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
