import { useEffect } from 'react';
import { useSiteData } from '../context/SiteDataContext';

const BASE_URL = 'https://griyafika.com';

function upsertMeta(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setDynamicJsonLd(schemaObj) {
  const scriptId = 'griyafika-dynamic-jsonld';
  let script = document.getElementById(scriptId);
  if (!schemaObj) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObj);
}

export default function SeoManager({ activePage, selectedProductId, selectedArticleId, lang }) {
  const { products, journals } = useSiteData();

  useEffect(() => {
    document.documentElement.lang = lang === 'id' ? 'id' : 'en';

    let title = 'Griya Fika — Handcrafted Grade-A Jepara Teak Outdoor Furniture Manufacturer';
    let description =
      'SVLK-certified Grade-A Jepara teak outdoor furniture manufacturer since 1999. Bespoke teak garden benches, extendable dining tables, and villa & resort contract furniture.';
    let canonical = `${BASE_URL}/`;
    let ogImage = `${BASE_URL}/images/banner.webp`;
    let ogType = 'website';
    let robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    let dynamicSchema = null;

    if (activePage === 'admin') {
      title = 'Admin Panel — Griya Fika CMS';
      description = 'Internal content management dashboard for Griya Fika Furniture.';
      canonical = `${BASE_URL}/admin/`;
      robots = 'noindex, nofollow';
    } else if (activePage === 'company') {
      title =
        lang === 'en'
          ? 'About Griya Fika — Jepara Teak Furniture Exporter Since 1999'
          : 'Tentang Griya Fika — Produsen Mebel Kayu Jati Jepara Sejak 1999';
      description =
        lang === 'en'
          ? 'Established in 1999 in Jepara, Central Java. Griya Fika manufactures SVLK-certified Grade-A solid teak furniture for wholesale, retail, and global hospitality projects.'
          : 'Berdiri sejak 1999 di Jepara, Jawa Tengah. Griya Fika memproduksi mebel kayu jati solid Grade A bersertifikat SVLK untuk pasar lokal dan ekspor.';
      canonical = `${BASE_URL}/company/`;
      ogImage = `${BASE_URL}/images/Wood-Furniture-Image-scaled-e1756189062958.webp`;
    } else if (activePage === 'products') {
      title =
        lang === 'en'
          ? 'Jepara Teak Furniture Catalog — Garden Benches, Dining Tables & Chairs | Griya Fika'
          : 'Katalog Mebel Jati Jepara — Bangku Taman, Meja Makan & Kursi Teras | Griya Fika';
      description =
        lang === 'en'
          ? 'Explore weather-resistant Grade-A Jepara teak outdoor benches, extendable dining tables, solid teak slab tables, and ergonomic garden chairs.'
          : 'Jelajahi koleksi bangku taman jati, meja makan jati solid extendable, dan kursi outdoor tahan cuaca buatan pengrajin Jepara.';
      canonical = `${BASE_URL}/products/`;
      ogImage = `${BASE_URL}/images/cards1.webp`;
    } else if (activePage === 'product-detail') {
      const prod = products.find((p) => p.id === selectedProductId) || products[0];
      if (prod) {
        title = `${prod.name} — Grade-A Jepara Teak ${prod.category} | Griya Fika`;
        description = `${prod.shortDesc} ${prod.description?.slice(0, 110) || ''}`.trim();
        canonical = `${BASE_URL}/produk/${prod.id}/`;
        ogImage = prod.image.startsWith('http') || prod.image.startsWith('data:') ? prod.image : `${BASE_URL}${prod.image}`;
        ogType = 'product';
        dynamicSchema = {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: prod.name,
          description: prod.description || prod.shortDesc,
          image: ogImage,
          category: prod.category,
          brand: {
            '@type': 'Brand',
            name: 'Griya Fika'
          },
          material: prod.specifications?.material || '100% Grade A Indonesian Teak Wood',
          url: canonical
        };
      }
    } else if (activePage === 'journals') {
      title =
        lang === 'en'
          ? 'Teak Wood Care & Woodworking Journal | Griya Fika'
          : 'Jurnal Kayu Jati & Panduan Perawatan Mebel | Griya Fika';
      description =
        lang === 'en'
          ? 'Expert guides on teak outdoor furniture care, natural silver patina vs teak oil, kiln-dried Jepara craftsmanship, and biophilic villa design.'
          : 'Panduan lengkap merawat kayu jati outdoor, perbedaan jati tua dan muda, serta inspirasi desain tropis.';
      canonical = `${BASE_URL}/journals/`;
      ogImage = `${BASE_URL}/images/pexels-heyho-6908354-scaled-e1756189104513.webp`;
    } else if (activePage === 'journal-detail') {
      const article = journals.find((j) => j.id === selectedArticleId || j.slug === selectedArticleId) || journals[0];
      if (article) {
        title = `${article.title} | Griya Fika Journal`;
        description = article.excerpt;
        canonical = `${BASE_URL}/journals/${article.slug || article.id}/`;
        ogImage =
          article.image.startsWith('http') || article.image.startsWith('data:')
            ? article.image
            : `${BASE_URL}${article.image}`;
        ogType = 'article';
        dynamicSchema = {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          image: ogImage,
          author: {
            '@type': 'Organization',
            name: article.author || 'Griya Fika'
          },
          publisher: {
            '@type': 'Organization',
            name: 'Griya Fika Furniture',
            logo: {
              '@type': 'ImageObject',
              url: `${BASE_URL}/images/Web-Logo-Fika-Long-1024x164.webp`
            }
          },
          mainEntityOfPage: canonical
        };
      }
    } else if (activePage === 'gallery') {
      title =
        lang === 'en'
          ? 'Teak Furniture Project Gallery — Villas, Resorts & Patios | Griya Fika'
          : 'Galeri Proyek Mebel Jati — Vila, Resor & Taman | Griya Fika';
      description =
        lang === 'en'
          ? 'View real installations of Griya Fika handcrafted teak furniture across private villas, luxury resorts, garden patios, and poolside decks.'
          : 'Dokumentasi instalasi furnitur kayu jati Griya Fika di vila pribadi, resor mewah, teras, dan area kolam renang.';
      canonical = `${BASE_URL}/gallery/`;
      ogImage = `${BASE_URL}/images/cards3.webp`;
    } else if (activePage === 'contact') {
      title =
        lang === 'en'
          ? 'Contact Griya Fika Jepara Workshop — Custom Orders & Wholesale'
          : 'Hubungi Bengkel Griya Fika Jepara — Pesanan Kustom & Grosir';
      description =
        lang === 'en'
          ? 'Contact Griya Fika Furniture in Jepara for custom teak sizing, villa & hotel project quotes, or wholesale export inquiries via WhatsApp or email.'
          : 'Hubungi bengkel Griya Fika di Jepara untuk konsultasi ukuran kustom, pengadaan proyek resor, atau pemesanan grosir.';
      canonical = `${BASE_URL}/contact/`;
      ogImage = `${BASE_URL}/images/cards2.webp`;
    }

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    if (!ogImage.startsWith('data:')) {
      upsertMeta('property', 'og:image', ogImage);
      upsertMeta('name', 'twitter:image', ogImage);
    }
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertCanonical(canonical);
    setDynamicJsonLd(dynamicSchema);
  }, [activePage, selectedProductId, selectedArticleId, lang, products, journals]);

  return null;
}
