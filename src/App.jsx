import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import FourPillars from './components/FourPillars';
import CollectionShowcase from './components/CollectionShowcase';
import ProductsSection from './components/ProductsSection';
import Testimonials from './components/Testimonials';
import JournalSection from './components/JournalSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import CompanyPage from './components/CompanyPage';
import JournalDetailPage from './components/JournalDetailPage';
import ProductDetailPage from './components/ProductDetailPage';
import AdminPage from './components/AdminPage';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import SeoManager from './components/SeoManager';
import { SiteDataProvider } from './context/SiteDataContext';
import { useAOS } from './hooks/useAOS';

function resolveRouteFromLocation() {
  const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const rawHash = window.location.hash.replace('#', '');

  // Support clean indexable pathnames first
  if (pathname === '/admin') {
    return { page: 'admin' };
  }
  if (pathname === '/company') {
    return { page: 'company' };
  }
  if (pathname === '/products') {
    return { page: 'products' };
  }
  if (pathname.startsWith('/produk/') || pathname.startsWith('/product/')) {
    const prodId = pathname.replace(/^\/(produk|product)\//, '');
    return { page: 'product-detail', productId: prodId };
  }
  if (pathname === '/journals') {
    return { page: 'journals' };
  }
  if (pathname.startsWith('/journals/') || pathname.startsWith('/journal/')) {
    const articleId = pathname.replace(/^\/(journals|journal)\//, '');
    return { page: 'journal-detail', articleId };
  }
  if (pathname === '/gallery') {
    return { page: 'gallery' };
  }
  if (pathname === '/contact') {
    return { page: 'contact' };
  }

  // Fallback to hash routes (#products, #admin, #journal/..., #product/...)
  if (rawHash.startsWith('journal/')) {
    return { page: 'journal-detail', articleId: rawHash.replace('journal/', '') };
  }
  if (rawHash.startsWith('product/')) {
    return { page: 'product-detail', productId: rawHash.replace('product/', '') };
  }
  const hash = rawHash.toLowerCase();
  if (['home', 'company', 'products', 'journals', 'gallery', 'contact', 'admin'].includes(hash)) {
    return { page: hash };
  }

  return { page: 'home' };
}

function AppContent() {
  const initialRoute = resolveRouteFromLocation();
  const [activePage, setActivePage] = useState(initialRoute.page);
  const [productFilter, setProductFilter] = useState('ALL');
  const [selectedProductId, setSelectedProductId] = useState(initialRoute.productId || 'messina-bench');
  const [selectedArticleId, setSelectedArticleId] = useState(initialRoute.articleId || 'from-griya-fika-to-you');
  const [lang, setLang] = useState('en');

  // Activate animate on scroll observer
  useAOS([activePage, selectedArticleId, selectedProductId]);

  // Sync with browser popstate & hashchange
  useEffect(() => {
    const handleRouteSync = () => {
      const resolved = resolveRouteFromLocation();
      if (resolved.productId) setSelectedProductId(resolved.productId);
      if (resolved.articleId) setSelectedArticleId(resolved.articleId);
      setActivePage(resolved.page);
    };

    window.addEventListener('hashchange', handleRouteSync);
    window.addEventListener('popstate', handleRouteSync);
    return () => {
      window.removeEventListener('hashchange', handleRouteSync);
      window.removeEventListener('popstate', handleRouteSync);
    };
  }, []);

  // Push clean SEO-friendly URLs via History API
  const pushCleanUrl = (path) => {
    try {
      window.history.pushState({}, '', path);
    } catch {
      window.location.hash = path === '/' ? '' : path.replace(/^\/|\/$/g, '');
    }
  };

  const handlePageChange = (page) => {
    setActivePage(page);
    const routeMap = {
      home: '/',
      company: '/company/',
      products: '/products/',
      journals: '/journals/',
      gallery: '/gallery/',
      contact: '/contact/',
      admin: '/admin/'
    };
    pushCleanUrl(routeMap[page] || '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate directly to article detail page
  const handleSelectArticle = (articleId) => {
    setSelectedArticleId(articleId);
    setActivePage('journal-detail');
    pushCleanUrl(`/journals/${articleId}/`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate directly to product detail page
  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId);
    setActivePage('product-detail');
    pushCleanUrl(`/produk/${productId}/`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render dedicated Admin Page without public Navbar/Footer
  if (activePage === 'admin') {
    return (
      <>
        <SeoManager
          activePage={activePage}
          selectedProductId={selectedProductId}
          selectedArticleId={selectedArticleId}
          lang={lang}
        />
        <AdminPage
          onBackToSite={() => handlePageChange('home')}
          onNavigatePage={handlePageChange}
          onSelectProduct={handleSelectProduct}
          onSelectArticle={handleSelectArticle}
          lang={lang}
        />
      </>
    );
  }

  // Compute active navigation highlight
  const getNavActivePage = () => {
    if (activePage === 'journal-detail') return 'journals';
    if (activePage === 'product-detail') return 'products';
    return activePage;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf9] text-[#131217]">
      <SeoManager
        activePage={activePage}
        selectedProductId={selectedProductId}
        selectedArticleId={selectedArticleId}
        lang={lang}
      />
      {/* Top sticky navigation */}
      <Navbar 
        activePage={getNavActivePage()} 
        setActivePage={handlePageChange} 
        lang={lang} 
        setLang={setLang} 
      />

      {/* Main Page Routing */}
      <main className="flex-1">
        {activePage === 'home' && (
          <div className="animate-fade-in">
            <Hero setActivePage={handlePageChange} lang={lang} />
            <FourPillars lang={lang} />
            <CollectionShowcase 
              setActivePage={handlePageChange} 
              setProductFilter={setProductFilter} 
              lang={lang} 
            />
            <ProductsSection 
              selectedFilter={productFilter} 
              onSelectFilter={setProductFilter} 
              lang={lang} 
              isStandalonePage={false} 
              onSelectProduct={handleSelectProduct}
            />
            <GallerySection 
              lang={lang} 
              isStandalonePage={false} 
              onViewAll={() => handlePageChange('gallery')}
            />
            <Testimonials lang={lang} />
            <ContactSection lang={lang} isStandalonePage={false} />
            <JournalSection 
              lang={lang} 
              isStandalonePage={false} 
              onSelectArticle={handleSelectArticle}
              onViewAll={() => handlePageChange('journals')}
            />
          </div>
        )}

        {activePage === 'company' && (
          <div className="animate-fade-in">
            <CompanyPage setActivePage={handlePageChange} lang={lang} />
            <Testimonials lang={lang} />
          </div>
        )}

        {activePage === 'products' && (
          <div className="animate-fade-in">
            {/* Products Page Banner */}
            <div 
              className="py-16 sm:py-24 bg-cover bg-center text-white text-center relative"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.5)), url('/images/cards1.webp')`
              }}
            >
              <div className="max-w-7xl mx-auto px-4 relative z-10">
                <span className="text-xs font-bold uppercase tracking-widest text-fika-accent mb-2 block">
                  GRIYA FIKA / PRODUCTS
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                  {lang === 'en' ? 'Teak Furniture Catalog' : 'Katalog Mebel Jati'}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-gray-200 max-w-xl mx-auto">
                  {lang === 'en' 
                    ? 'Explore our signature teak wood collections crafted for refined residential and hospitality projects.'
                    : 'Koleksi mebel kayu jati unggulan untuk hunian, vila, dan perhotelan.'}
                </p>
              </div>
            </div>

            <ProductsSection 
              selectedFilter={productFilter} 
              onSelectFilter={setProductFilter} 
              lang={lang} 
              isStandalonePage={true} 
              onSelectProduct={handleSelectProduct}
            />
          </div>
        )}

        {/* Dedicated Product Detail Page */}
        {activePage === 'product-detail' && (
          <div className="animate-fade-in">
            <ProductDetailPage 
              productId={selectedProductId}
              onBack={() => handlePageChange('products')}
              onSelectProduct={handleSelectProduct}
              lang={lang}
            />
          </div>
        )}

        {activePage === 'journals' && (
          <div className="animate-fade-in">
            {/* Journals Page Banner */}
            <div 
              className="py-16 sm:py-24 bg-cover bg-center text-white text-center relative"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.5)), url('/images/Wood-Furniture-Image-scaled-e1756189062958.webp')`
              }}
            >
              <div className="max-w-7xl mx-auto px-4 relative z-10">
                <span className="text-xs font-bold uppercase tracking-widest text-fika-accent mb-2 block">
                  GRIYA FIKA / JOURNALS
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                  {lang === 'en' ? 'Woodworking Journal & Care' : 'Jurnal Kayu & Panduan Perawatan'}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-gray-200 max-w-xl mx-auto">
                  {lang === 'en' 
                    ? 'Guides, insights, and stories on maintaining and styling authentic teak furniture.'
                    : 'Wawasan, panduan perawatan, dan inspirasi ruang dengan sentuhan kayu jati.'}
                </p>
              </div>
            </div>

            <JournalSection 
              lang={lang} 
              isStandalonePage={true} 
              onSelectArticle={handleSelectArticle}
            />
          </div>
        )}

        {/* Dedicated Article Detail Page */}
        {activePage === 'journal-detail' && (
          <div className="animate-fade-in">
            <JournalDetailPage 
              articleId={selectedArticleId}
              onBack={() => handlePageChange('journals')}
              onSelectArticle={handleSelectArticle}
              lang={lang}
            />
          </div>
        )}

        {activePage === 'gallery' && (
          <div className="animate-fade-in">
            {/* Gallery Page Banner */}
            <div 
              className="py-16 sm:py-24 bg-cover bg-center text-white text-center relative"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.5)), url('/images/cards3.webp')`
              }}
            >
              <div className="max-w-7xl mx-auto px-4 relative z-10">
                <span className="text-xs font-bold uppercase tracking-widest text-fika-accent mb-2 block">
                  GRIYA FIKA / GALLERY
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                  {lang === 'en' ? 'Installation & Project Gallery' : 'Galeri Proyek & Instalasi'}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-gray-200 max-w-xl mx-auto">
                  {lang === 'en' 
                    ? 'Photographs of our teak furniture installed in private villas, resorts, and gardens.'
                    : 'Koleksi dokumentasi furnitur kayu jati di berbagai lokasi proyek.'}
                </p>
              </div>
            </div>

            <GallerySection lang={lang} isStandalonePage={true} />
          </div>
        )}

        {activePage === 'contact' && (
          <div className="animate-fade-in">
            {/* Contact Page Banner */}
            <div 
              className="py-16 sm:py-24 bg-cover bg-center text-white text-center relative"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.5)), url('/images/cards2.webp')`
              }}
            >
              <div className="max-w-7xl mx-auto px-4 relative z-10">
                <span className="text-xs font-bold uppercase tracking-widest text-fika-accent mb-2 block">
                  GRIYA FIKA / CONTACT
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                  {lang === 'en' ? 'Contact Our Jepara Workshop' : 'Hubungi Bengkel Jepara Kami'}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-gray-200 max-w-xl mx-auto">
                  {lang === 'en' 
                    ? 'Let us bring your bespoke teak woodworking concepts into reality.'
                    : 'Wujudkan ide dan desain mebel kayu jati kustom impian Anda bersama kami.'}
                </p>
              </div>
            </div>

            <ContactSection lang={lang} isStandalonePage={true} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer setActivePage={handlePageChange} lang={lang} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp lang={lang} />
    </div>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <AppContent />
    </SiteDataProvider>
  );
}
