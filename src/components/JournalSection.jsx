import React from 'react';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import ScrollReveal from './ScrollReveal';

export default function JournalSection({ lang, isStandalonePage = false, onSelectArticle, onViewAll }) {
  const { journals } = useSiteData();
  const displayedJournals = isStandalonePage ? journals : journals.slice(0, 3);

  const handleArticleClick = (articleId) => {
    if (onSelectArticle) {
      onSelectArticle(articleId);
    }
  };

  return (
    <section className={`py-20 lg:py-28 ${isStandalonePage ? 'bg-[#fcfbf9]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] mb-2 block">
                {lang === 'en' ? 'INSIGHTS & STORIES' : 'WAWASAN & ARTIKEL'}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#131217] tracking-tight">
                {lang === 'en' ? 'Griya Fika Journal' : 'Jurnal Griya Fika'}
              </h2>
              <p className="mt-3 text-gray-500 text-sm sm:text-base max-w-xl">
                {lang === 'en'
                  ? 'Read our thoughts on living well with timeless wooden furniture.'
                  : 'Ulasan dan panduan seputar seni kayu jati, keindahan alami, dan perawatan mebel.'}
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-gray-400">
              <BookOpen className="w-4 h-4 text-[#74A63B]" />
              <span>{journals.length} {lang === 'en' ? 'Articles Published' : 'Artikel Diterbitkan'}</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Journals Grid */}
        {displayedJournals.length === 0 ? (
          <div className="bg-[#fcfbf9] rounded-2xl p-12 text-center border border-gray-100 max-w-md mx-auto">
            <p className="text-gray-500 font-medium">
              {lang === 'en' ? 'No articles published yet.' : 'Belum ada artikel diterbitkan.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedJournals.map((article, idx) => (
              <ScrollReveal
                key={article.id}
                animation="fade-up"
                delay={(idx % 3) * 140}
                className="h-full"
              >
                <article
                  className="bg-[#fcfbf9] rounded-2xl overflow-hidden border border-gray-100 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col group cursor-pointer h-full justify-between"
                  onClick={() => handleArticleClick(article.id)}
                >
                  {/* Image Box */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-xs font-bold tracking-wider uppercase text-[#131217] shadow-xs">
                      {article.category}
                    </span>
                  </div>

                  {/* Text Info */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Date & Author */}
                      <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{article.date}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" />
                          <span>{article.author}</span>
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-[#131217] mb-3 group-hover:text-fika-accent transition-colors leading-snug">
                        {article.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mb-6">
                        {article.excerpt}
                      </p>
                    </div>

                    {/* Read More Trigger */}
                    <div className="pt-4 border-t border-gray-200/60 flex items-center justify-between text-xs font-bold tracking-wider uppercase text-gray-900 group-hover:text-[#5A802E] transition-colors">
                      <span>{lang === 'en' ? 'Read Article' : 'Baca Selengkapnya'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}

        {!isStandalonePage && onViewAll && journals.length > 3 && (
          <div className="mt-12 text-center">
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark font-bold text-xs tracking-wider uppercase transition-all shadow-sm group"
            >
              <span>{lang === 'en' ? 'Read All Journals' : 'Lihat Semua Artikel'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
