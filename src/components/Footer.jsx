import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Youtube, Facebook, Send, CheckCircle2, ArrowUp } from 'lucide-react';
import { companyInfo } from '../data/siteData';

export default function Footer({ setActivePage, lang }) {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmailInput('');
      }, 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#131217] text-white pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Contact Highlight Banners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-gray-800">
          
          {/* Email Card */}
          <div className="bg-[#1c1b22] p-6 rounded-xl flex items-center gap-4 hover:border-gray-700 border border-gray-800/80 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-fika-accent/10 border border-fika-accent/30 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-fika-accent" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400 font-medium">
                {lang === 'en' ? 'Drop here an email' : 'Kirim Email ke Kami'}
              </p>
              <a 
                href={`mailto:${companyInfo.email}`} 
                className="text-sm font-semibold text-white hover:text-fika-accent transition-colors"
              >
                {companyInfo.email}
              </a>
            </div>
          </div>

          {/* Call Us Card */}
          <div className="bg-[#1c1b22] p-6 rounded-xl flex items-center gap-4 hover:border-gray-700 border border-gray-800/80 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-fika-accent/10 border border-fika-accent/30 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-fika-accent" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400 font-medium">
                {lang === 'en' ? 'Call Us / WhatsApp' : 'Hubungi / WhatsApp'}
              </p>
              <a 
                href={companyInfo.whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm font-semibold text-white hover:text-fika-accent transition-colors"
              >
                {companyInfo.phone}
              </a>
            </div>
          </div>

          {/* Location Card */}
          <div className="bg-[#1c1b22] p-6 rounded-xl flex items-center gap-4 hover:border-gray-700 border border-gray-800/80 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-fika-accent/10 border border-fika-accent/30 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-fika-accent" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400 font-medium">
                {lang === 'en' ? 'Workshop & Showroom' : 'Workshop & Showroom'}
              </p>
              <a 
                href={companyInfo.googleMapsUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm font-semibold text-white hover:text-fika-accent transition-colors"
              >
                {companyInfo.location}
              </a>
            </div>
          </div>

        </div>

        {/* Newsletter Subscription Row */}
        <div className="py-12 border-b border-gray-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
              {lang === 'en' ? 'Subscribe Newsletter for Update' : 'Berlangganan Newsletter Kami'}
            </h3>
            <p className="text-sm text-gray-400">
              {lang === 'en' 
                ? 'Sign up to Griya Fika weekly newsletter to get the latest updates on new teak collections and woodworking journals.' 
                : 'Daftarkan email Anda untuk mendapatkan kabar koleksi kayu jati terbaru dan tips perawatan mebel.'}
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex-1 max-w-md w-full">
            <div className="flex rounded-lg overflow-hidden border border-gray-700 bg-[#1c1b22] focus-within:border-fika-accent transition-colors">
              <input 
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={lang === 'en' ? 'Enter your email address...' : 'Masukkan alamat email Anda...'}
                className="w-full px-4 py-3 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-fika-accent text-fika-dark font-semibold text-sm hover:bg-[#a1d65d] transition-colors flex items-center gap-2 shrink-0"
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-fika-dark" />
                    <span>{lang === 'en' ? 'Joined!' : 'Terdaftar!'}</span>
                  </>
                ) : (
                  <>
                    <span>{lang === 'en' ? 'Submit' : 'Kirim'}</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
            {subscribed && (
              <p className="text-xs text-fika-accent mt-2 animate-fade-in">
                {lang === 'en' ? 'Thank you! You have been successfully subscribed.' : 'Terima kasih telah berlangganan!'}
              </p>
            )}
          </form>
        </div>

        {/* Navigation & Company Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12 border-b border-gray-800">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-1.5 shadow-sm">
                <img src="/images/cropped-Logo-White@4x-1-192x192.webp" alt="Griya Fika Emblem" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-bold tracking-wider uppercase text-white font-serif">Griya Fika</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              {companyInfo.about.lead}
            </p>
            <div className="pt-2 text-xs text-gray-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-fika-accent inline-block"></span>
              <span>SVLK Certified • Legal Indonesian Teak Wood</span>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {lang === 'en' ? 'Products' : 'Kategori Produk'}
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-white transition-colors">
                  Dining Table
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-white transition-colors">
                  Chair & Armchair
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-white transition-colors">
                  Outdoor Furniture
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-white transition-colors">
                  Teak Bench
                </button>
              </li>
            </ul>
          </div>

          {/* About Us Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {lang === 'en' ? 'About Us' : 'Tentang Kami'}
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <button onClick={() => handleNav('company')} className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Company Overview' : 'Profil Perusahaan'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Contact Us' : 'Hubungi Kami'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('gallery')} className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Project Gallery' : 'Galeri Proyek'}
                </button>
              </li>
            </ul>
          </div>

          {/* Information Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {lang === 'en' ? 'Information' : 'Informasi'}
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <button onClick={() => handleNav('journals')} className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Our Journal' : 'Jurnal & Artikel'}
                </button>
              </li>
              <li>
                <a href={companyInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Custom Orders & Wholesale' : 'Pesanan Kustom & Ekspor'}
                </a>
              </li>
              <li>
                <a href={companyInfo.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Workshop Visit' : 'Kunjungan Bengkel'}
                </a>
              </li>
              <li>
                <button onClick={() => handleNav('admin')} className="hover:text-fika-accent transition-colors">
                  {lang === 'en' ? 'Admin Panel' : 'Halaman Admin'}
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            <p>Copyright © 2025 Griya Fika Furniture. All rights reserved.</p>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-gray-400 uppercase tracking-wider text-[11px] font-semibold">
              {lang === 'en' ? 'Follow us:' : 'Ikuti Kami:'}
            </span>
            <a 
              href={companyInfo.socials.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-[#1c1b22] hover:bg-fika-accent hover:text-fika-dark text-gray-300 flex items-center justify-center transition-all"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href={companyInfo.socials.youtube} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full bg-[#1c1b22] hover:bg-fika-accent hover:text-fika-dark text-gray-300 flex items-center justify-center transition-all"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a 
              href={companyInfo.socials.facebook} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full bg-[#1c1b22] hover:bg-fika-accent hover:text-fika-dark text-gray-300 flex items-center justify-center transition-all"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-8 h-8 rounded-full bg-[#1c1b22] hover:bg-white hover:text-black text-gray-300 flex items-center justify-center transition-all ml-2"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
