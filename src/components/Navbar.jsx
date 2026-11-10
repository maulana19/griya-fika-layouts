import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Globe, ArrowRight } from 'lucide-react';
import { companyInfo } from '../data/siteData';

export default function Navbar({ activePage, setActivePage, lang, setLang }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: lang === 'en' ? 'Home' : 'Beranda' },
    { id: 'company', label: lang === 'en' ? 'Company' : 'Tentang Kami' },
    { id: 'products', label: lang === 'en' ? 'Products' : 'Produk' },
    { id: 'journals', label: lang === 'en' ? 'Journals' : 'Artikel' },
    { id: 'gallery', label: lang === 'en' ? 'Gallery' : 'Galeri' },
    { id: 'contact', label: lang === 'en' ? 'Contact' : 'Kontak' },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass-nav shadow-sm py-3 border-b border-gray-100' : 'bg-white py-4 border-b border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group focus:outline-none text-left"
          >
            <img 
              src="/images/Web-Logo-Fika-Long-1024x164.webp" 
              alt="Griya Fika Logo" 
              className="h-9 sm:h-11 w-auto object-contain transition-transform group-hover:scale-105 duration-200"
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 text-sm font-semibold tracking-wider uppercase transition-all duration-200 rounded-md relative ${
                    isActive 
                      ? 'text-fika-dark font-bold after:content-[""] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-fika-accent' 
                      : 'text-gray-700 hover:text-black hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Language Switcher */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="flex items-center bg-gray-100 rounded-full p-0.5 text-xs font-semibold">
              <button 
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  lang === 'en' ? 'bg-white text-black shadow-xs' : 'text-gray-500 hover:text-black'
                }`}
              >
                EN
              </button>
              <button 
                onClick={() => setLang('id')}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  lang === 'id' ? 'bg-white text-black shadow-xs' : 'text-gray-500 hover:text-black'
                }`}
              >
                ID
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <div className="flex items-center bg-gray-100 rounded-full p-0.5 text-xs font-semibold mr-1">
              <button 
                onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
                className="px-2 py-0.5 rounded-full bg-white text-gray-800 shadow-xs flex items-center gap-1"
              >
                <Globe className="w-3 h-3 text-fika-accent" />
                <span>{lang.toUpperCase()}</span>
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-black hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white/98 backdrop-blur-md px-4 pt-4 pb-6 shadow-xl animate-fade-in">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-left text-sm font-semibold tracking-wide uppercase transition-colors ${
                    isActive
                      ? 'bg-fika-accent/15 text-fika-dark font-bold border-l-4 border-fika-accent'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col gap-3">
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#131217] text-white font-semibold text-xs tracking-wider uppercase hover:bg-fika-accent hover:text-fika-dark transition-all"
            >
              <MessageSquare className="w-4 h-4 text-fika-accent" />
              <span>WhatsApp: {companyInfo.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
