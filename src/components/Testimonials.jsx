import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/siteData';
import ScrollReveal from './ScrollReveal';
import AnimatedCounter from './AnimatedCounter';

export default function Testimonials({ lang }) {
  return (
    <section className="py-20 lg:py-28 bg-[#131217] text-white relative overflow-hidden">
      {/* Background grain texture */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: `url('/images/pattern.webp')`, backgroundRepeat: 'repeat' }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-fika-accent mb-2 block">
              {lang === 'en' ? 'TRUSTED BY MANY' : 'DIPERCAYA BANYAK PELANGGAN'}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {lang === 'en' ? (
                <>Elegance in every grain.<br className="hidden sm:inline" /> Trust in every piece.</>
              ) : (
                <>Keanggunan di Setiap Serat.<br className="hidden sm:inline" /> Kepercayaan di Setiap Karya.</>
              )}
            </h2>
            <p className="mt-4 text-gray-400 text-sm sm:text-base">
              {lang === 'en'
                ? 'Handcrafted teak furniture shipped to homes and hospitality spaces worldwide.'
                : 'Mebel kayu jati buatan tangan yang telah dikirim ke berbagai hunian, resor, dan vila di seluruh dunia.'}
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <ScrollReveal
              key={idx}
              animation="fade-up"
              delay={idx * 150}
              className="h-full"
            >
              <div
                className="bg-[#1c1b22] rounded-3xl p-8 border border-gray-800/80 shadow-soft hover:border-gray-700 transition-all duration-300 flex flex-col justify-between relative group h-full"
              >
                <div>
                  {/* 5 Stars */}
                  <div className="flex items-center gap-1 mb-6 text-fika-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed italic mb-8">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-800">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-fika-accent/40"
                  />
                  <div>
                    <h4 className="font-bold text-white text-base">
                      {item.name}
                    </h4>
                    <p className="text-xs text-gray-400">
                      {item.location}
                    </p>
                  </div>
                </div>

                {/* Decorative Quote Mark */}
                <Quote className="w-10 h-10 text-gray-800 absolute top-6 right-6 pointer-events-none group-hover:text-gray-700 transition-colors" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Global Clients Stat bar with Count-Up Animations */}
        <ScrollReveal animation="fade-up" delay={250}>
          <div className="mt-16 pt-12 border-t border-gray-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
                <AnimatedCounter target={1999} start={1900} duration={2200} />
              </div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">
                {lang === 'en' ? 'Established In Jepara' : 'Berdiri di Jepara'}
              </p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
                <AnimatedCounter target={100} suffix="%" duration={1800} />
              </div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">
                {lang === 'en' ? 'Grade-A Solid Teak' : 'Kayu Jati Grade A'}
              </p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
                <AnimatedCounter target={25} suffix="+" duration={1600} />
              </div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">
                {lang === 'en' ? 'Years of Mastery' : 'Tahun Pengalaman'}
              </p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-serif text-fika-accent">
                SVLK
              </div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">
                {lang === 'en' ? 'Legal Timber Certified' : 'Sertifikasi Legal Kayu'}
              </p>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
