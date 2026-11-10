import React from 'react';
import { ShieldCheck, Award, Globe, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { companyInfo, fourPillars, testimonials } from '../data/siteData';
import CollectionShowcase from './CollectionShowcase';
import ScrollReveal from './ScrollReveal';
import AnimatedCounter from './AnimatedCounter';

export default function CompanyPage({ setActivePage, lang }) {
  return (
    <div className="bg-[#fcfbf9] min-h-screen">
      
      {/* Page Hero Header */}
      <div 
        className="relative py-24 sm:py-32 bg-cover bg-center text-white"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.5)), url('/images/Wood-Furniture-Image-scaled-e1756189062958.webp')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal animation="fade-down">
            <span className="text-xs font-bold uppercase tracking-widest text-fika-accent mb-3 block">
              GRIYA FIKA / COMPANY
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
              {lang === 'en' ? 'About Griya Fika' : 'Tentang Griya Fika'}
            </h1>
            <p className="text-sm sm:text-lg text-gray-200 max-w-2xl mx-auto font-medium">
              {companyInfo.tagline} • Jepara, Central Java, Indonesia
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* Main Story & Heritage */}
      <section className="py-20 lg:py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal animation="fade-right">
                <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] block">
                  {lang === 'en' ? 'ESTABLISHED 1999 IN JEPARA' : 'BERDIRI SEJAK 1999 DI JEPARA'}
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#131217] tracking-tight leading-tight">
                  {companyInfo.about.story.split('.')[0]}.
                </h2>

                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mt-4">
                  {companyInfo.about.lead}
                </p>

                <p className="text-base text-gray-600 leading-relaxed mt-3">
                  {companyInfo.about.story}
                </p>

                {/* Sustainability Highlight */}
                <div className="bg-[#f5f8ed] p-6 rounded-2xl border border-[#e2edd0] space-y-2 mt-6">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#5A802E]">
                    <ShieldCheck className="w-5 h-5 text-[#74A63B]" />
                    <span>{lang === 'en' ? 'Certified Legal Timber (SVLK)' : 'Legalitas Kayu Resmi (SVLK)'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {companyInfo.about.sustainability}
                  </p>
                </div>

                {/* Quick stats badges with animated count-up */}
                <div className="grid grid-cols-3 gap-4 pt-6">
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-center">
                    <div className="text-2xl font-extrabold text-[#131217]">
                      <AnimatedCounter target={25} suffix="+" duration={1600} />
                    </div>
                    <div className="text-[11px] text-gray-500 uppercase tracking-wider mt-0.5">{lang === 'en' ? 'Years Active' : 'Tahun Berkarya'}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-center">
                    <div className="text-2xl font-extrabold text-[#131217]">
                      <AnimatedCounter target={100} suffix="%" duration={1800} />
                    </div>
                    <div className="text-[11px] text-gray-500 uppercase tracking-wider mt-0.5">{lang === 'en' ? 'Pure Teak' : 'Jati Asli'}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-center">
                    <div className="text-2xl font-extrabold text-[#131217]">
                      <AnimatedCounter target={30} suffix="+" duration={1800} />
                    </div>
                    <div className="text-[11px] text-gray-500 uppercase tracking-wider mt-0.5">{lang === 'en' ? 'Worldwide Ship' : 'Ekspor Dunia'}</div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Images Collage */}
            <div className="lg:col-span-5 relative">
              <ScrollReveal animation="fade-left" delay={150}>
                <div className="relative rounded-3xl overflow-hidden shadow-card border-4 border-white aspect-[4/5]">
                  <img
                    src="/images/pexels-heyho-6908354-scaled-e1756189104513.webp"
                    alt="Griya Fika Teak Workmanship"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute -bottom-8 -left-8 bg-[#131217] text-white p-6 rounded-2xl shadow-xl max-w-xs hidden sm:block border border-gray-800">
                  <p className="text-xs uppercase tracking-widest text-fika-accent font-bold mb-1">Authentic Origin</p>
                  <p className="text-sm font-semibold">Crafted in Jepara, Central Java — The World Capital of Teak Carving</p>
                </div>
              </ScrollReveal>
            </div>

          </div>

        </div>
      </section>

      {/* 4 Pillars Section */}
      <section className="py-20 lg:py-28 bg-[#fdfcf9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] mb-2 block">
                {lang === 'en' ? 'OUR CORE ADVANTAGES' : 'KEUNGGULAN KAMI'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#131217] tracking-tight">
                {lang === 'en' ? 'Built with Care and Integrity' : 'Dibuat dengan Ketelitian & Integritas'}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fourPillars.map((pillar, idx) => (
              <ScrollReveal
                key={idx}
                animation="fade-up"
                delay={idx * 120}
                className="h-full"
              >
                <div
                  className="bg-white rounded-2xl p-7 border border-gray-100 shadow-soft hover:shadow-card transition-all h-full"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#f5f8ed] flex items-center justify-center p-3 mb-5">
                    <img src={pillar.icon} alt={pillar.title} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-lg font-bold text-[#131217] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Preview banner */}
      <CollectionShowcase setActivePage={setActivePage} lang={lang} />

    </div>
  );
}
