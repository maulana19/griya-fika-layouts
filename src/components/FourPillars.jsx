import React from 'react';
import { fourPillars, companyInfo } from '../data/siteData';
import ScrollReveal from './ScrollReveal';

export default function FourPillars({ lang }) {
  return (
    <section className="py-20 lg:py-28 bg-[#fdfcf9] relative overflow-hidden">
      {/* Background soft wooden pattern watermark */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `url('/images/pattern.webp')`, backgroundRepeat: 'repeat' }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16">
          <div className="lg:col-span-5">
            <ScrollReveal animation="fade-right">
              <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] mb-2 block">
                {lang === 'en' ? 'OUR PHILOSOPHY' : 'FILOSOFI KAMI'}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#131217] tracking-tight leading-tight">
                {lang === 'en' ? (
                  <>Where Teak<br className="hidden sm:inline" /> Tells a Story</>
                ) : (
                  <>Kisah Di Balik<br className="hidden sm:inline" /> Setiap Serat Jati</>
                )}
              </h2>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed">
            <ScrollReveal animation="fade-left" delay={150}>
              <p>
                {companyInfo.about.lead}
              </p>
              <p className="mt-3">
                {companyInfo.about.detail}
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* 4 Pillars Grid with Staggered Scroll Animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {fourPillars.map((pillar, idx) => (
            <ScrollReveal 
              key={idx} 
              animation="fade-up" 
              delay={idx * 120}
              className="h-full"
            >
              <div 
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#f5f8ed] border border-[#e2edd0] flex items-center justify-center p-3 mb-6 transition-transform group-hover:scale-110 duration-200">
                    <img src={pillar.icon} alt={pillar.title} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-[#131217] mb-3 group-hover:text-[#5A802E] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-400">
                  <span>0{idx + 1}</span>
                  <span className="w-8 h-0.5 bg-gray-200 group-hover:bg-[#8FC54D] transition-colors"></span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
