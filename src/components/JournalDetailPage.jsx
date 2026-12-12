import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, User, Clock, Share2, MessageSquare, ArrowRight, Tag } from 'lucide-react';
import { companyInfo } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import ScrollReveal from './ScrollReveal';

export default function JournalDetailPage({ articleId, onBack, onSelectArticle, lang }) {
  const { journals } = useSiteData();
  // Find article by id or slug, or fallback to first
  const article = journals.find(j => j.id === articleId || j.slug === articleId) || journals[0];

  // Related articles (other articles)
  const relatedArticles = article ? journals.filter(j => j.id !== article.id).slice(0, 3) : [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article?.id]);

  if (!article) {
    return (
      <div className="bg-[#fcfbf9] min-h-screen py-24 text-center px-4">
        <p className="text-gray-500 mb-4">{lang === 'en' ? 'Article not found.' : 'Artikel tidak ditemukan.'}</p>
        <button onClick={onBack} className="px-6 py-2.5 rounded-full bg-[#131217] text-white text-xs font-bold uppercase tracking-wider">
          {lang === 'en' ? 'Back to Journals' : 'Kembali ke Jurnal'}
        </button>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(lang === 'en' ? 'Article link copied to clipboard!' : 'Tautan artikel disalin ke clipboard!');
    }
  };

  const getWhatsAppDiscussionLink = () => {
    const text = encodeURIComponent(
      `Hello Griya Fika, I just read your journal article "${article.title}". I would like to consult with your team regarding teak furniture.`
    );
    return `${companyInfo.whatsappUrl}?text=${text}`;
  };

  return (
    <article className="bg-[#fcfbf9] min-h-screen pb-24">
      
      {/* Top Breadcrumb & Navigation Bar */}
      <div className="bg-white border-b border-gray-100 py-4 sticky top-[73px] z-30 shadow-xs backdrop-blur-md bg-white/95">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:text-black transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>{lang === 'en' ? 'Back to Journals' : 'Kembali ke Jurnal'}</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-600 hover:text-black transition-colors"
              title={lang === 'en' ? 'Share article' : 'Bagikan artikel'}
            >
              <Share2 className="w-4 h-4" />
            </button>
            <a
              href={getWhatsAppDiscussionLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all text-xs font-semibold"
            >
              <MessageSquare className="w-3.5 h-3.5 text-fika-accent" />
              <span>{lang === 'en' ? 'Discuss on WhatsApp' : 'Tanya via WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Article Header Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
        <ScrollReveal animation="fade-up">
          {/* Category Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-[#f5f8ed] text-[#5A802E] border border-[#e2edd0] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
              <Tag className="w-3 h-3" />
              <span>{article.category}</span>
            </span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs text-gray-500 font-medium">Griya Fika Journal</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#131217] tracking-tight leading-tight mb-6">
            {article.title}
          </h1>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 pb-8 border-b border-gray-200 text-xs sm:text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#131217] text-white flex items-center justify-center font-bold text-xs">
                GF
              </div>
              <span className="font-semibold text-gray-900">{article.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gray-400" />
              <span>4 min read</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Featured Image */}
        <ScrollReveal animation="fade-up" delay={150}>
          <div className="my-10 rounded-3xl overflow-hidden shadow-card border border-gray-100 bg-gray-100 aspect-[16/9]">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </ScrollReveal>

        {/* Excerpt Lead Paragraph */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="bg-[#f5f8ed]/60 border-l-4 border-[#74A63B] p-6 rounded-r-2xl mb-10 text-base sm:text-lg text-gray-800 leading-relaxed font-medium italic">
            "{article.excerpt}"
          </div>
        </ScrollReveal>

        {/* Full Article Content */}
        <ScrollReveal animation="fade-up" delay={250}>
          <div className="prose prose-stone max-w-none text-gray-700 leading-relaxed text-base sm:text-lg space-y-6">
            <div className="whitespace-pre-line">
              {article.content}
            </div>
          </div>
        </ScrollReveal>

        {/* Workshop Consultation Box */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-[#131217] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
            <div 
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{ backgroundImage: `url('/images/pattern.webp')`, backgroundRepeat: 'repeat' }}
            ></div>

            <div className="relative z-10 max-w-lg">
              <span className="px-3 py-1 rounded-full bg-fika-accent/20 border border-fika-accent/30 text-fika-accent text-xs font-bold tracking-wider uppercase inline-block mb-3">
                {lang === 'en' ? 'Bespoke Custom Furniture' : 'Pemesanan Kustom'}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                {lang === 'en' ? 'Inspired by this article?' : 'Tertarik dengan karya jati ini?'}
              </h3>
              <p className="text-sm text-gray-300">
                {lang === 'en'
                  ? 'Our artisans in Jepara can tailor sizes, shapes, and finishes for your residential or commercial project.'
                  : 'Pengrajin kami di Jepara siap membuat perabot kustom sesuai ukuran dan gaya ruang Anda.'}
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <a
                href={getWhatsAppDiscussionLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-fika-accent text-fika-dark font-bold text-xs tracking-wider uppercase hover:bg-white transition-all shadow-md inline-flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{lang === 'en' ? 'Consult Our Artisans' : 'Hubungi Tim Pengrajin'}</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <div className="mt-20 pt-16 border-t border-gray-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] mb-1 block">
                  {lang === 'en' ? 'MORE FROM GRIYA FIKA' : 'ARTIKEL LAINNYA'}
                </span>
                <h3 className="text-2xl font-bold text-[#131217]">
                  {lang === 'en' ? 'Related Journals' : 'Artikel Terkait'}
                </h3>
              </div>
              <button
                onClick={onBack}
                className="text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-black flex items-center gap-1"
              >
                <span>{lang === 'en' ? 'View All' : 'Lihat Semua'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onSelectArticle(rel.id)}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-soft hover:shadow-card transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100 relative">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-black">
                      {rel.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] text-gray-400 mb-1">{rel.date}</p>
                      <h4 className="font-bold text-sm text-[#131217] group-hover:text-fika-accent transition-colors line-clamp-2 mb-2">
                        {rel.title}
                      </h4>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-gray-800">
                      <span>{lang === 'en' ? 'Read' : 'Baca'}</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </article>
  );
}
