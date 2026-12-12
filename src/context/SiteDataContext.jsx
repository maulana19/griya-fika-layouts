import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  products as defaultProducts,
  journals as defaultJournals,
  galleryImages as defaultGallery
} from '../data/siteData';

const STORAGE_KEYS = {
  products: 'griyafika_cms_products_v1',
  journals: 'griyafika_cms_journals_v1',
  gallery: 'griyafika_cms_gallery_v1',
  accounts: 'griyafika_cms_accounts_v1'
};

const defaultAdminAccounts = [
  {
    id: 'acc-superadmin',
    username: 'superadmin',
    password: 'griyafika#admin234',
    role: 'superadmin',
    name: 'Super Admin',
    createdAt: '2026-12-12'
  },
  {
    id: 'acc-admin',
    username: 'admin',
    password: 'griyafika2026',
    role: 'admin',
    name: 'Admin Konten',
    createdAt: '2026-12-12'
  }
];

const SiteDataContext = createContext(null);

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error('Failed saving to localStorage:', err);
    return false;
  }
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function SiteDataProvider({ children }) {
  const [products, setProducts] = useState(() => loadFromStorage(STORAGE_KEYS.products, defaultProducts));
  const [journals, setJournals] = useState(() => loadFromStorage(STORAGE_KEYS.journals, defaultJournals));
  const [galleryImages, setGalleryImages] = useState(() => loadFromStorage(STORAGE_KEYS.gallery, defaultGallery));
  const [accounts, setAccounts] = useState(() => {
    const loaded = loadFromStorage(STORAGE_KEYS.accounts, defaultAdminAccounts);
    return loaded.length > 0 ? loaded : defaultAdminAccounts;
  });
  const [storageWarning, setStorageWarning] = useState('');

  useEffect(() => {
    const ok = saveToStorage(STORAGE_KEYS.products, products);
    if (!ok) setStorageWarning('Penyimpanan browser penuh! Gunakan gambar berukuran lebih kecil atau URL gambar.');
  }, [products]);

  useEffect(() => {
    const ok = saveToStorage(STORAGE_KEYS.journals, journals);
    if (!ok) setStorageWarning('Penyimpanan browser penuh! Gunakan gambar berukuran lebih kecil atau URL gambar.');
  }, [journals]);

  useEffect(() => {
    const ok = saveToStorage(STORAGE_KEYS.gallery, galleryImages);
    if (!ok) setStorageWarning('Penyimpanan browser penuh! Gunakan gambar berukuran lebih kecil atau URL gambar.');
  }, [galleryImages]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.accounts, accounts);
  }, [accounts]);

  // --- Product CRUD ---
  const addProduct = (productData) => {
    const baseId = slugify(productData.name) || 'product';
    const uniqueId = products.some(p => p.id === baseId) ? `${baseId}-${Date.now()}` : baseId;
    const newProduct = {
      ...productData,
      id: uniqueId,
      categoryGroup: (productData.category || 'outdoor').toLowerCase()
    };
    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (id, updatedData) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updatedData, id } : p))
    );
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const moveProduct = (index, direction) => {
    setProducts(prev => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  // --- Journal / Article CRUD ---
  const addJournal = (articleData) => {
    const baseSlug = slugify(articleData.title) || 'article';
    const uniqueSlug = journals.some(j => j.id === baseSlug || j.slug === baseSlug)
      ? `${baseSlug}-${Date.now()}`
      : baseSlug;
    const newArticle = {
      ...articleData,
      id: uniqueSlug,
      slug: uniqueSlug
    };
    setJournals(prev => [newArticle, ...prev]);
    return newArticle;
  };

  const updateJournal = (id, updatedData) => {
    setJournals(prev =>
      prev.map(j => (j.id === id ? { ...j, ...updatedData, id, slug: j.slug || id } : j))
    );
  };

  const deleteJournal = (id) => {
    setJournals(prev => prev.filter(j => j.id !== id));
  };

  const moveJournal = (index, direction) => {
    setJournals(prev => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  // --- Gallery CRUD ---
  const addGalleryImage = (imgData) => {
    const newImg = {
      ...imgData,
      id: Date.now()
    };
    setGalleryImages(prev => [newImg, ...prev]);
    return newImg;
  };

  const updateGalleryImage = (id, updatedData) => {
    setGalleryImages(prev =>
      prev.map(img => (img.id === id ? { ...img, ...updatedData, id } : img))
    );
  };

  const deleteGalleryImage = (id) => {
    setGalleryImages(prev => prev.filter(img => img.id !== id));
  };

  const moveGalleryImage = (index, direction) => {
    setGalleryImages(prev => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  // --- Account Management (Superadmin) ---
  const authenticateAccount = (usernameInput, passwordInput) => {
    const cleanUser = String(usernameInput || '').trim().toLowerCase();
    const matched = accounts.find(
      (acc) => acc.username.toLowerCase() === cleanUser && acc.password === passwordInput
    );
    if (!matched) return null;
    return {
      id: matched.id,
      username: matched.username,
      role: matched.role,
      name: matched.name
    };
  };

  const addAccount = ({ username, password, role, name }) => {
    const cleanUsername = String(username || '').trim().toLowerCase();
    if (!cleanUsername || !password) {
      return { ok: false, error: 'Username dan password wajib diisi.' };
    }
    if (accounts.some((a) => a.username.toLowerCase() === cleanUsername)) {
      return { ok: false, error: 'Username sudah digunakan.' };
    }
    const newAccount = {
      id: `acc-${Date.now()}`,
      username: cleanUsername,
      password,
      role: role === 'superadmin' ? 'superadmin' : 'admin',
      name: (name || cleanUsername).trim(),
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setAccounts((prev) => [...prev, newAccount]);
    return { ok: true, account: newAccount };
  };

  const updateAccount = (id, { username, password, role, name }) => {
    const existing = accounts.find((a) => a.id === id);
    if (!existing) return { ok: false, error: 'Akun tidak ditemukan.' };

    const cleanUsername = String(username || existing.username).trim().toLowerCase();
    if (accounts.some((a) => a.id !== id && a.username.toLowerCase() === cleanUsername)) {
      return { ok: false, error: 'Username sudah digunakan akun lain.' };
    }

    const nextRole = role === 'superadmin' ? 'superadmin' : 'admin';
    const superAdminCount = accounts.filter((a) => a.role === 'superadmin').length;
    if (existing.role === 'superadmin' && nextRole !== 'superadmin' && superAdminCount <= 1) {
      return { ok: false, error: 'Harus ada minimal 1 akun Super Admin.' };
    }

    setAccounts((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              username: cleanUsername,
              password: password ? password : a.password,
              role: nextRole,
              name: (name || cleanUsername).trim()
            }
          : a
      )
    );
    return { ok: true };
  };

  const deleteAccount = (id, currentUserId) => {
    if (id === currentUserId) {
      return { ok: false, error: 'Tidak dapat menghapus akun yang sedang login.' };
    }
    const target = accounts.find((a) => a.id === id);
    if (!target) return { ok: false, error: 'Akun tidak ditemukan.' };
    const superAdminCount = accounts.filter((a) => a.role === 'superadmin').length;
    if (target.role === 'superadmin' && superAdminCount <= 1) {
      return { ok: false, error: 'Tidak dapat menghapus Super Admin terakhir.' };
    }
    setAccounts((prev) => prev.filter((a) => a.id !== id));
    return { ok: true };
  };

  // --- Reset & Backup ---
  const resetToDefaults = () => {
    setProducts(defaultProducts);
    setJournals(defaultJournals);
    setGalleryImages(defaultGallery);
    setStorageWarning('');
  };

  const importAllData = (payload) => {
    if (Array.isArray(payload.products)) setProducts(payload.products);
    if (Array.isArray(payload.journals)) setJournals(payload.journals);
    if (Array.isArray(payload.galleryImages)) setGalleryImages(payload.galleryImages);
    setStorageWarning('');
  };

  return (
    <SiteDataContext.Provider
      value={{
        products,
        journals,
        galleryImages,
        accounts,
        storageWarning,
        clearStorageWarning: () => setStorageWarning(''),
        addProduct,
        updateProduct,
        deleteProduct,
        moveProduct,
        addJournal,
        updateJournal,
        deleteJournal,
        moveJournal,
        addGalleryImage,
        updateGalleryImage,
        deleteGalleryImage,
        moveGalleryImage,
        authenticateAccount,
        addAccount,
        updateAccount,
        deleteAccount,
        resetToDefaults,
        importAllData
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used within a SiteDataProvider');
  }
  return ctx;
}
