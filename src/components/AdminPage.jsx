import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  FileText,
  Image as ImageIcon,
  Users,
  Shield,
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Search,
  ExternalLink,
  RotateCcw,
  Download,
  Upload,
  LogOut,
  Lock,
  CheckCircle2,
  AlertTriangle,
  X,
  ArrowLeft,
  Save,
  Eye,
  EyeOff
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import ImagePickerField from './admin/ImagePickerField';

const ADMIN_SESSION_KEY = 'griyafika_admin_auth_v2';

const EMPTY_PRODUCT = {
  name: '',
  category: 'Bench',
  tag: 'Signature',
  image: '/images/Untitled-design-38.webp',
  shortDesc: '',
  description: '',
  specifications: {
    material: '100% Grade A Indonesian Teak Wood',
    finish: 'Natural Teak Oil / Sanded Smooth Fine Finish',
    dimensions: '',
    application: 'Outdoor & Indoor'
  }
};

const EMPTY_JOURNAL = {
  title: '',
  category: 'Outdoor Furniture',
  author: 'Griya Fika',
  date: '',
  image: '/images/Wood-Furniture-Image-scaled-e1756189062958.webp',
  excerpt: '',
  content: ''
};

const EMPTY_GALLERY = {
  title: '',
  category: 'Outdoor',
  src: '/images/Rectangle-10.webp'
};

const EMPTY_ACCOUNT = {
  name: '',
  username: '',
  password: '',
  role: 'admin'
};

function formatTodayDate() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  return `${day} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

export default function AdminPage({
  onBackToSite,
  onNavigatePage,
  onSelectProduct,
  onSelectArticle,
  lang
}) {
  const {
    products,
    journals,
    galleryImages,
    accounts,
    storageWarning,
    clearStorageWarning,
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
  } = useSiteData();

  // Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      sessionStorage.removeItem('griyafika_admin_auth_v1');
      const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.username ? parsed : null;
    } catch {
      return null;
    }
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // Keep session synced with live accounts list
  const activeUser = currentUser
    ? accounts.find((a) => a.id === currentUser.id || a.username === currentUser.username) || null
    : null;
  const isSuperAdmin = activeUser?.role === 'superadmin';

  // Navigation & UI State
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'products' | 'journals' | 'gallery' | 'accounts'
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!isSuperAdmin && activeTab === 'accounts') {
      setActiveTab('overview');
    }
  }, [isSuperAdmin, activeTab]);

  // Form Modal States
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productDraft, setProductDraft] = useState(EMPTY_PRODUCT);
  const [specRows, setSpecRows] = useState([]);

  const [journalFormOpen, setJournalFormOpen] = useState(false);
  const [editingJournalId, setEditingJournalId] = useState(null);
  const [journalDraft, setJournalDraft] = useState(EMPTY_JOURNAL);

  const [galleryFormOpen, setGalleryFormOpen] = useState(false);
  const [editingGalleryId, setEditingGalleryId] = useState(null);
  const [galleryDraft, setGalleryDraft] = useState(EMPTY_GALLERY);

  const [accountFormOpen, setAccountFormOpen] = useState(false);
  const [editingAccountId, setEditingAccountId] = useState(null);
  const [accountDraft, setAccountDraft] = useState(EMPTY_ACCOUNT);
  const [accountFormError, setAccountFormError] = useState('');

  const [confirmDelete, setConfirmDelete] = useState(null); // { type, id, label }
  const [confirmReset, setConfirmReset] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  // --- Auth Handlers ---
  const handleLogin = (e) => {
    e.preventDefault();
    const user = authenticateAccount(username, password);
    if (user) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(user));
      setCurrentUser(user);
      setAuthError('');
      setActiveTab('overview');
    } else {
      setAuthError('Username atau password salah.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setCurrentUser(null);
    setUsername('');
    setPassword('');
    setActiveTab('overview');
  };

  // --- Product Handlers ---
  const openAddProduct = () => {
    setEditingProductId(null);
    setProductDraft(EMPTY_PRODUCT);
    setSpecRows(Object.entries(EMPTY_PRODUCT.specifications).map(([key, value]) => ({ key, value })));
    setProductFormOpen(true);
  };

  const openEditProduct = (product) => {
    setEditingProductId(product.id);
    setProductDraft({
      name: product.name || '',
      category: product.category || 'Bench',
      tag: product.tag || 'Signature',
      image: product.image || '',
      shortDesc: product.shortDesc || '',
      description: product.description || ''
    });
    setSpecRows(
      Object.entries(product.specifications || {}).map(([key, value]) => ({ key, value }))
    );
    setProductFormOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const specsObj = {};
    specRows.forEach((row) => {
      const k = row.key.trim();
      const v = row.value.trim();
      if (k && v) specsObj[k] = v;
    });

    const payload = {
      ...productDraft,
      specifications: specsObj
    };

    if (editingProductId) {
      updateProduct(editingProductId, payload);
      showToast(`Produk "${payload.name}" berhasil diperbarui!`);
    } else {
      addProduct(payload);
      showToast(`Produk baru "${payload.name}" ditambahkan ke halaman utama!`);
    }
    setProductFormOpen(false);
  };

  // --- Journal Handlers ---
  const openAddJournal = () => {
    setEditingJournalId(null);
    setJournalDraft({
      ...EMPTY_JOURNAL,
      date: formatTodayDate()
    });
    setJournalFormOpen(true);
  };

  const openEditJournal = (article) => {
    setEditingJournalId(article.id);
    setJournalDraft({
      title: article.title || '',
      category: article.category || 'Outdoor Furniture',
      author: article.author || 'Griya Fika',
      date: article.date || formatTodayDate(),
      image: article.image || '',
      excerpt: article.excerpt || '',
      content: (article.content || '').trim()
    });
    setJournalFormOpen(true);
  };

  const handleSaveJournal = (e) => {
    e.preventDefault();
    if (editingJournalId) {
      updateJournal(editingJournalId, journalDraft);
      showToast(`Artikel "${journalDraft.title}" berhasil diperbarui!`);
    } else {
      addJournal(journalDraft);
      showToast(`Artikel baru "${journalDraft.title}" dipublikasikan!`);
    }
    setJournalFormOpen(false);
  };

  // --- Gallery Handlers ---
  const openAddGallery = () => {
    setEditingGalleryId(null);
    setGalleryDraft(EMPTY_GALLERY);
    setGalleryFormOpen(true);
  };

  const openEditGallery = (img) => {
    setEditingGalleryId(img.id);
    setGalleryDraft({
      title: img.title || '',
      category: img.category || 'Outdoor',
      src: img.src || ''
    });
    setGalleryFormOpen(true);
  };

  const handleSaveGallery = (e) => {
    e.preventDefault();
    if (editingGalleryId) {
      updateGalleryImage(editingGalleryId, galleryDraft);
      showToast(`Foto "${galleryDraft.title}" berhasil diperbarui!`);
    } else {
      addGalleryImage(galleryDraft);
      showToast(`Foto "${galleryDraft.title}" ditambahkan ke galeri!`);
    }
    setGalleryFormOpen(false);
  };

  // --- Account Handlers (Superadmin only) ---
  const openAddAccount = () => {
    setEditingAccountId(null);
    setAccountDraft(EMPTY_ACCOUNT);
    setAccountFormError('');
    setAccountFormOpen(true);
  };

  const openEditAccount = (acc) => {
    setEditingAccountId(acc.id);
    setAccountDraft({
      name: acc.name || '',
      username: acc.username || '',
      password: '',
      role: acc.role || 'admin'
    });
    setAccountFormError('');
    setAccountFormOpen(true);
  };

  const handleSaveAccount = (e) => {
    e.preventDefault();
    if (!editingAccountId && accountDraft.password.length < 6) {
      setAccountFormError('Password minimal 6 karakter.');
      return;
    }
    if (editingAccountId && accountDraft.password && accountDraft.password.length < 6) {
      setAccountFormError('Password baru minimal 6 karakter.');
      return;
    }

    const res = editingAccountId
      ? updateAccount(editingAccountId, accountDraft)
      : addAccount(accountDraft);

    if (!res.ok) {
      setAccountFormError(res.error);
      return;
    }

    setAccountFormOpen(false);
    showToast(
      editingAccountId
        ? `Akun "${accountDraft.username}" berhasil diperbarui!`
        : `Akun baru "${accountDraft.username}" berhasil dibuat!`
    );
  };

  // --- Confirm Delete ---
  const executeDelete = () => {
    if (!confirmDelete) return;
    if (confirmDelete.type === 'product') {
      deleteProduct(confirmDelete.id);
      showToast(`Produk "${confirmDelete.label}" dihapus.`);
    } else if (confirmDelete.type === 'journal') {
      deleteJournal(confirmDelete.id);
      showToast(`Artikel "${confirmDelete.label}" dihapus.`);
    } else if (confirmDelete.type === 'gallery') {
      deleteGalleryImage(confirmDelete.id);
      showToast(`Foto "${confirmDelete.label}" dihapus dari galeri.`);
    } else if (confirmDelete.type === 'account') {
      const res = deleteAccount(confirmDelete.id, activeUser?.id);
      if (res.ok) {
        showToast(`Akun "${confirmDelete.label}" berhasil dihapus.`);
      } else {
        showToast(res.error);
      }
    }
    setConfirmDelete(null);
  };

  const handleExportSitemap = () => {
    const today = new Date().toISOString().slice(0, 10);
    const baseUrls = [
      { loc: 'https://griyafika.com/', priority: '1.0', changefreq: 'weekly' },
      { loc: 'https://griyafika.com/company/', priority: '0.8', changefreq: 'monthly' },
      { loc: 'https://griyafika.com/products/', priority: '0.9', changefreq: 'weekly' },
      { loc: 'https://griyafika.com/journals/', priority: '0.8', changefreq: 'weekly' },
      { loc: 'https://griyafika.com/gallery/', priority: '0.8', changefreq: 'monthly' },
      { loc: 'https://griyafika.com/contact/', priority: '0.8', changefreq: 'monthly' }
    ];
    const prodUrls = products.map((p) => ({
      loc: `https://griyafika.com/produk/${p.id}/`,
      priority: '0.8',
      changefreq: 'monthly'
    }));
    const journalUrls = journals.map((j) => ({
      loc: `https://griyafika.com/journals/${j.slug || j.id}/`,
      priority: '0.7',
      changefreq: 'monthly'
    }));

    const allUrls = [...baseUrls, ...prodUrls, ...journalUrls];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
      .map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>\n`;

    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    a.click();
    URL.revokeObjectURL(url);
    showToast('File sitemap.xml terbaru berhasil diunduh!');
  };

  // --- Export / Import JSON ---
  const handleExportJson = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      products,
      journals,
      galleryImages
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `griyafika-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh!');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        importAllData(parsed);
        showToast('Data JSON berhasil diimpor!');
      } catch {
        showToast('File JSON tidak valid.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // --- Filtered Lists ---
  const filteredProducts = products.filter((p) => {
    const matchCat = categoryFilter === 'ALL' || p.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const filteredJournals = journals.filter((j) => {
    const matchCat = categoryFilter === 'ALL' || j.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchSearch =
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const filteredGallery = galleryImages.filter((g) => {
    const matchCat = categoryFilter === 'ALL' || g.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchSearch =
      g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearchQuery('');
    setCategoryFilter('ALL');
  };

  // ==================== LOGIN SCREEN ====================
  if (!activeUser) {
    return (
      <div className="min-h-screen bg-[#131217] flex items-center justify-center p-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: `url('/images/pattern.webp')`, backgroundRepeat: 'repeat' }}
        ></div>

        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10 relative z-10 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <img src="/images/Web-Logo-Fika-Long-1024x164.webp" alt="Griya Fika" className="h-8 w-auto" />
            <button
              onClick={onBackToSite}
              className="text-xs font-semibold text-gray-500 hover:text-black flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Website</span>
            </button>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-[#f5f8ed] border border-[#e2edd0] flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-[#5A802E]" />
          </div>

          <h1 className="text-2xl font-extrabold text-[#131217] mb-1">Admin Panel Griya Fika</h1>
          <p className="text-xs text-gray-500 mb-6">
            Masuk untuk mengelola konten dan pengaturan website Griya Fika.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showLoginPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full px-4 py-3 pr-11 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-1"
                  aria-label="Toggle password visibility"
                >
                  {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#131217] text-white font-bold text-xs uppercase tracking-widest hover:bg-fika-accent hover:text-fika-dark transition-all"
            >
              Masuk ke Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==================== ADMIN DASHBOARD ====================
  const sidebarItems = [
    { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
    { id: 'products', label: 'Daftar Produk', icon: Package, count: products.length },
    { id: 'journals', label: 'Daftar Artikel', icon: FileText, count: journals.length },
    { id: 'gallery', label: 'Daftar Galeri', icon: ImageIcon, count: galleryImages.length },
    ...(isSuperAdmin
      ? [{ id: 'accounts', label: 'Manajemen Akun', icon: Users, count: accounts.length }]
      : [])
  ];

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-[#131217] flex flex-col">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 bg-[#131217] text-white border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0">
              <img src="/images/cropped-Logo-White@4x-1-192x192.webp" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-wide flex items-center gap-2">
                <span>Griya Fika CMS</span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 ${
                    isSuperAdmin
                      ? 'bg-fika-accent/20 text-fika-accent border border-fika-accent/30'
                      : 'bg-white/15 text-gray-200'
                  }`}
                >
                  {isSuperAdmin && <Shield className="w-2.5 h-2.5" />}
                  <span>{isSuperAdmin ? 'Super Admin' : 'Admin Konten'}</span>
                </span>
              </h1>
              <p className="text-[11px] text-gray-400 hidden sm:block">
                Masuk sebagai <span className="text-gray-200 font-semibold">{activeUser.name}</span> (@{activeUser.username})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onBackToSite}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-fika-accent hover:text-fika-dark text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lihat Halaman Utama</span>
              <span className="sm:hidden">Website</span>
            </button>

            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-lg bg-red-500/15 hover:bg-red-500 text-red-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
              title="Keluar"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#131217] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-fika-accent/40 flex items-center gap-2.5 text-xs sm:text-sm font-medium animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-fika-accent shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Storage Warning */}
      {storageWarning && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-xs text-amber-800 flex items-center justify-between max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{storageWarning}</span>
          </div>
          <button onClick={clearStorageWarning} className="text-amber-700 hover:text-black font-bold ml-4">
            Tutup
          </button>
        </div>
      )}

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 flex flex-col lg:flex-row gap-8">
        
        {/* Left Navigation Sidebar */}
        <aside className="lg:w-64 shrink-0 space-y-6">
          <nav className="bg-white rounded-2xl p-2.5 border border-gray-200/80 shadow-xs flex lg:flex-col gap-1 overflow-x-auto">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => switchTab(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 lg:w-full ${
                    active
                      ? 'bg-[#131217] text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-black'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${active ? 'text-fika-accent' : 'text-gray-400'}`} />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span
                      className={`ml-2 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        active ? 'bg-white/15 text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Data Backup & Reset Box (Superadmin Only) */}
          {isSuperAdmin && (
            <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs space-y-3 hidden lg:block">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Manajemen Data Web</h3>
              <button
                onClick={handleExportSitemap}
                className="w-full py-2.5 px-3 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-700 flex items-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#5A802E]" />
                <span>Download sitemap.xml</span>
              </button>

              <button
                onClick={handleExportJson}
                className="w-full py-2.5 px-3 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-700 flex items-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-gray-500" />
                <span>Export Backup JSON</span>
              </button>

              <label className="w-full py-2.5 px-3 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-700 flex items-center gap-2 transition-colors cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-gray-500" />
                <span>Import Backup JSON</span>
                <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
              </label>

              <button
                onClick={() => setConfirmReset(true)}
                className="w-full py-2.5 px-3 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200/70 text-xs font-semibold text-red-700 flex items-center gap-2 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset ke Data Awal</span>
              </button>
            </div>
          )}
        </aside>

        {/* Right Main Panel */}
        <div className="flex-1 min-w-0">
          
          {/* ==================== TAB: OVERVIEW ==================== */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-2xl font-extrabold text-[#131217]">Ringkasan Konten Halaman Utama</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Setiap penambahan, pengeditan, atau perubahan urutan di sini langsung memperbarui halaman utama, halaman produk, jurnal, dan galeri.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#f5f8ed] flex items-center justify-center">
                      <Package className="w-5 h-5 text-[#5A802E]" />
                    </div>
                    <button
                      onClick={() => switchTab('products')}
                      className="text-xs font-bold text-[#5A802E] hover:underline"
                    >
                      Kelola →
                    </button>
                  </div>
                  <div>
                    <div className="text-3xl font-extrabold text-[#131217]">{products.length}</div>
                    <p className="text-xs text-gray-500 mt-1 font-medium">Total Produk Katalog</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#f5f8ed] flex items-center justify-center">
                      <FileText className="w-5 h-5 text-[#5A802E]" />
                    </div>
                    <button
                      onClick={() => switchTab('journals')}
                      className="text-xs font-bold text-[#5A802E] hover:underline"
                    >
                      Kelola →
                    </button>
                  </div>
                  <div>
                    <div className="text-3xl font-extrabold text-[#131217]">{journals.length}</div>
                    <p className="text-xs text-gray-500 mt-1 font-medium">Total Artikel Jurnal (3 teratas di Beranda)</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#f5f8ed] flex items-center justify-center">
                      <ImageIcon className="w-5 h-5 text-[#5A802E]" />
                    </div>
                    <button
                      onClick={() => switchTab('gallery')}
                      className="text-xs font-bold text-[#5A802E] hover:underline"
                    >
                      Kelola →
                    </button>
                  </div>
                  <div>
                    <div className="text-3xl font-extrabold text-[#131217]">{galleryImages.length}</div>
                    <p className="text-xs text-gray-500 mt-1 font-medium">Total Foto Galeri (8 teratas di Beranda)</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs">
                <h3 className="text-base font-bold text-[#131217] mb-4">Aksi Cepat</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => {
                      switchTab('products');
                      openAddProduct();
                    }}
                    className="p-4 rounded-xl border border-dashed border-gray-300 hover:border-fika-accent hover:bg-[#f5f8ed]/40 transition-all text-left flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#131217] text-white group-hover:bg-fika-accent group-hover:text-fika-dark flex items-center justify-center transition-colors">
                      <Plus className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#131217]">Tambah Produk</div>
                      <div className="text-xs text-gray-500">Furniture jati baru</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      switchTab('journals');
                      openAddJournal();
                    }}
                    className="p-4 rounded-xl border border-dashed border-gray-300 hover:border-fika-accent hover:bg-[#f5f8ed]/40 transition-all text-left flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#131217] text-white group-hover:bg-fika-accent group-hover:text-fika-dark flex items-center justify-center transition-colors">
                      <Plus className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#131217]">Tulis Artikel</div>
                      <div className="text-xs text-gray-500">Jurnal & tips perawatan</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      switchTab('gallery');
                      openAddGallery();
                    }}
                    className="p-4 rounded-xl border border-dashed border-gray-300 hover:border-fika-accent hover:bg-[#f5f8ed]/40 transition-all text-left flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#131217] text-white group-hover:bg-fika-accent group-hover:text-fika-dark flex items-center justify-center transition-colors">
                      <Plus className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#131217]">Tambah Foto Galeri</div>
                      <div className="text-xs text-gray-500">Portofolio instalasi</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Mobile Data Backup Actions (Superadmin Only) */}
              {isSuperAdmin && (
                <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs space-y-3 lg:hidden">
                  <h3 className="text-sm font-bold text-[#131217]">Manajemen Data Web</h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={handleExportSitemap}
                      className="py-2 px-3.5 rounded-xl bg-gray-100 text-xs font-semibold text-gray-800 flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-[#5A802E]" />
                      <span>Sitemap XML</span>
                    </button>
                    <button
                      onClick={handleExportJson}
                      className="py-2 px-3.5 rounded-xl bg-gray-100 text-xs font-semibold text-gray-800 flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export JSON</span>
                    </button>
                    <label className="py-2 px-3.5 rounded-xl bg-gray-100 text-xs font-semibold text-gray-800 flex items-center gap-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Import JSON</span>
                      <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
                    </label>
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="py-2 px-3.5 rounded-xl bg-red-50 text-xs font-semibold text-red-700 flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Data</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB: PRODUCTS MANAGER ==================== */}
          {activeTab === 'products' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#131217]">Kelola Daftar Produk</h2>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Produk yang ditambahkan akan tampil di Halaman Utama dan Katalog Produk.
                  </p>
                </div>
                <button
                  onClick={openAddProduct}
                  className="px-5 py-2.5 rounded-xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Produk</span>
                </button>
              </div>

              {/* Search & Filter */}
              <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama atau kategori produk..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {['ALL', ...new Set(products.map((p) => p.category))].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 ${
                        categoryFilter === cat
                          ? 'bg-[#131217] text-white'
                          : 'bg-gray-100 text-gray-600 hover:text-black'
                      }`}
                    >
                      {cat === 'ALL' ? 'Semua' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products List */}
              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-200/80">
                  <p className="text-sm text-gray-500">Belum ada produk yang cocok.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredProducts.map((product) => {
                    const actualIdx = products.findIndex((p) => p.id === product.id);
                    return (
                      <div
                        key={product.id}
                        className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-gray-300 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-16 h-16 rounded-xl object-cover bg-gray-100 shrink-0 border border-gray-100"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="px-2 py-0.5 rounded-md bg-[#f5f8ed] text-[#5A802E] text-[10px] font-bold uppercase tracking-wider">
                                {product.category}
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 text-[10px] font-semibold">
                                {product.tag}
                              </span>
                            </div>
                            <h3 className="font-bold text-sm sm:text-base text-[#131217] truncate">
                              {product.name}
                            </h3>
                            <p className="text-xs text-gray-500 truncate max-w-md">
                              {product.shortDesc}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                          <button
                            onClick={() => moveProduct(actualIdx, -1)}
                            disabled={actualIdx === 0}
                            className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                            title="Geser ke atas"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => moveProduct(actualIdx, 1)}
                            disabled={actualIdx === products.length - 1}
                            className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                            title="Geser ke bawah"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onSelectProduct(product.id)}
                            className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100"
                            title="Lihat di halaman publik"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => openEditProduct(product)}
                            className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                            title="Edit Produk"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setConfirmDelete({ type: 'product', id: product.id, label: product.name })}
                            className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                            title="Hapus Produk"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB: JOURNALS / ARTICLES MANAGER ==================== */}
          {activeTab === 'journals' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#131217]">Kelola Daftar Artikel</h2>
                  <p className="text-xs sm:text-sm text-gray-500">
                    3 artikel teratas otomatis tampil pada bagian Jurnal di Halaman Utama.
                  </p>
                </div>
                <button
                  onClick={openAddJournal}
                  className="px-5 py-2.5 rounded-xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tulis Artikel</span>
                </button>
              </div>

              {/* Search & Filter */}
              <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul atau kategori artikel..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {['ALL', ...new Set(journals.map((j) => j.category))].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 ${
                        categoryFilter === cat
                          ? 'bg-[#131217] text-white'
                          : 'bg-gray-100 text-gray-600 hover:text-black'
                      }`}
                    >
                      {cat === 'ALL' ? 'Semua' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Articles List */}
              {filteredJournals.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-200/80">
                  <p className="text-sm text-gray-500">Belum ada artikel yang cocok.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredJournals.map((article) => {
                    const actualIdx = journals.findIndex((j) => j.id === article.id);
                    const isFeaturedOnHome = actualIdx < 3;
                    return (
                      <div
                        key={article.id}
                        className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-gray-300 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <img
                            src={article.image}
                            alt={article.title}
                            className="w-20 h-14 rounded-xl object-cover bg-gray-100 shrink-0 border border-gray-100"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="px-2 py-0.5 rounded-md bg-[#f5f8ed] text-[#5A802E] text-[10px] font-bold uppercase tracking-wider">
                                {article.category}
                              </span>
                              <span className="text-[11px] text-gray-400">
                                {article.date} • {article.author}
                              </span>
                              {isFeaturedOnHome && (
                                <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200/60 text-[10px] font-bold">
                                  Tampil di Beranda
                                </span>
                              )}
                            </div>
                            <h3 className="font-bold text-sm sm:text-base text-[#131217] truncate">
                              {article.title}
                            </h3>
                            <p className="text-xs text-gray-500 truncate max-w-lg">
                              {article.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                          <button
                            onClick={() => moveJournal(actualIdx, -1)}
                            disabled={actualIdx === 0}
                            className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                            title="Geser ke atas"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => moveJournal(actualIdx, 1)}
                            disabled={actualIdx === journals.length - 1}
                            className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                            title="Geser ke bawah"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onSelectArticle(article.id)}
                            className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100"
                            title="Baca artikel"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => openEditJournal(article)}
                            className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                            title="Edit Artikel"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setConfirmDelete({ type: 'journal', id: article.id, label: article.title })}
                            className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                            title="Hapus Artikel"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB: GALLERY MANAGER ==================== */}
          {activeTab === 'gallery' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#131217]">Kelola Galeri Proyek</h2>
                  <p className="text-xs sm:text-sm text-gray-500">
                    8 foto teratas otomatis tampil di Halaman Utama, dan seluruh foto tampil di halaman Galeri.
                  </p>
                </div>
                <button
                  onClick={openAddGallery}
                  className="px-5 py-2.5 rounded-xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Foto</span>
                </button>
              </div>

              {/* Search & Filter */}
              <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul atau kategori foto..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {['ALL', ...new Set(galleryImages.map((g) => g.category))].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 ${
                        categoryFilter === cat
                          ? 'bg-[#131217] text-white'
                          : 'bg-gray-100 text-gray-600 hover:text-black'
                      }`}
                    >
                      {cat === 'ALL' ? 'Semua' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gallery Grid */}
              {filteredGallery.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-200/80">
                  <p className="text-sm text-gray-500">Belum ada foto galeri yang cocok.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredGallery.map((img) => {
                    const actualIdx = galleryImages.findIndex((g) => g.id === img.id);
                    const isFeatured = actualIdx < 8;
                    return (
                      <div
                        key={img.id}
                        className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs flex flex-col justify-between group"
                      >
                        <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                          <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[#131217] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                            {img.category}
                          </span>
                          {isFeatured && (
                            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#131217]/80 text-fika-accent text-[10px] font-bold">
                              Beranda #{actualIdx + 1}
                            </span>
                          )}
                        </div>

                        <div className="p-4 flex items-center justify-between gap-2">
                          <h4 className="font-bold text-sm text-[#131217] truncate">{img.title}</h4>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => moveGalleryImage(actualIdx, -1)}
                              disabled={actualIdx === 0}
                              className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                              title="Geser maju"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => moveGalleryImage(actualIdx, 1)}
                              disabled={actualIdx === galleryImages.length - 1}
                              className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                              title="Geser mundur"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => openEditGallery(img)}
                              className="p-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                              title="Edit Foto"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setConfirmDelete({ type: 'gallery', id: img.id, label: img.title })}
                              className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                              title="Hapus Foto"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB: ACCOUNTS MANAGER (SUPERADMIN ONLY) ==================== */}
          {isSuperAdmin && activeTab === 'accounts' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#131217]">Manajemen Akun Admin</h2>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Kelola akun akses dashboard. Hanya Super Admin yang dapat menambah, mengubah peran, atau menghapus akun.
                  </p>
                </div>
                <button
                  onClick={openAddAccount}
                  className="px-5 py-2.5 rounded-xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Akun</span>
                </button>
              </div>

              <div className="space-y-3">
                {accounts.map((acc) => {
                  const isCurrent = acc.id === activeUser.id;
                  const isSuper = acc.role === 'superadmin';
                  return (
                    <div
                      key={acc.id}
                      className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm ${
                            isSuper
                              ? 'bg-[#131217] text-fika-accent'
                              : 'bg-[#f5f8ed] text-[#5A802E] border border-[#e2edd0]'
                          }`}
                        >
                          {isSuper ? <Shield className="w-5 h-5" /> : <Users className="w-5 h-5" />}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                isSuper
                                  ? 'bg-[#131217] text-fika-accent'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {isSuper ? 'Super Admin' : 'Admin Konten'}
                            </span>
                            {isCurrent && (
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                                Akun Aktif Anda
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-sm sm:text-base text-[#131217] truncate">
                            {acc.name}
                          </h3>
                          <p className="text-xs text-gray-500">
                            Username: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-800">{acc.username}</code>
                            {acc.createdAt && <span className="ml-2">• Dibuat {acc.createdAt}</span>}
                          </p>
                          <p className="text-[11px] text-gray-400 mt-1">
                            {isSuper
                              ? 'Akses penuh: Kelola konten, Manajemen Data Web (Sitemap, JSON, Reset), & Manajemen Akun.'
                              : 'Akses terbatas: Hanya mengelola daftar produk, artikel, dan galeri.'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <button
                          onClick={() => openEditAccount(acc)}
                          className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-semibold flex items-center gap-1.5"
                          title="Edit Akun"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() =>
                            setConfirmDelete({
                              type: 'account',
                              id: acc.id,
                              label: `${acc.name} (@${acc.username})`
                            })
                          }
                          disabled={isCurrent}
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-30 disabled:cursor-not-allowed"
                          title={isCurrent ? 'Tidak dapat menghapus akun sendiri' : 'Hapus Akun'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ==================== MODAL: ADD / EDIT PRODUCT ==================== */}
      {productFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden my-8 animate-fade-in">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#131217]">
                {editingProductId ? 'Edit Produk' : 'Tambah Produk Baru'}
              </h3>
              <button
                onClick={() => setProductFormOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={productDraft.name}
                    onChange={(e) => setProductDraft({ ...productDraft, name: e.target.value })}
                    placeholder="Contoh: Teak Lounge Chair"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Kategori *
                    </label>
                    <input
                      type="text"
                      required
                      list="product-categories"
                      value={productDraft.category}
                      onChange={(e) => setProductDraft({ ...productDraft, category: e.target.value })}
                      placeholder="Bench / Table / Chair"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                    />
                    <datalist id="product-categories">
                      <option value="Bench" />
                      <option value="Table" />
                      <option value="Chair" />
                      <option value="Lounger" />
                      <option value="Storage" />
                    </datalist>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Badge / Tag *
                    </label>
                    <input
                      type="text"
                      required
                      value={productDraft.tag}
                      onChange={(e) => setProductDraft({ ...productDraft, tag: e.target.value })}
                      placeholder="Best Seller"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                    />
                  </div>
                </div>
              </div>

              <ImagePickerField
                label="Foto Produk"
                value={productDraft.image}
                onChange={(val) => setProductDraft({ ...productDraft, image: val })}
                lang={lang}
              />

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Deskripsi Singkat *
                </label>
                <input
                  type="text"
                  required
                  value={productDraft.shortDesc}
                  onChange={(e) => setProductDraft({ ...productDraft, shortDesc: e.target.value })}
                  placeholder="Ringkasan satu kalimat untuk tampilan kartu katalog..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Deskripsi Lengkap *
                </label>
                <textarea
                  required
                  rows="3"
                  value={productDraft.description}
                  onChange={(e) => setProductDraft({ ...productDraft, description: e.target.value })}
                  placeholder="Penjelasan detail mengenai material kayu jati, konstruksi, dan kegunaan..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent resize-none"
                ></textarea>
              </div>

              {/* Specifications Builder */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                    Spesifikasi Teknis
                  </label>
                  <button
                    type="button"
                    onClick={() => setSpecRows([...specRows, { key: '', value: '' }])}
                    className="text-xs font-bold text-[#5A802E] hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Baris</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {specRows.map((row, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={row.key}
                        onChange={(e) => {
                          const updated = [...specRows];
                          updated[idx].key = e.target.value;
                          setSpecRows(updated);
                        }}
                        placeholder="Atribut (mis. material)"
                        className="w-1/3 px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-fika-accent"
                      />
                      <input
                        type="text"
                        value={row.value}
                        onChange={(e) => {
                          const updated = [...specRows];
                          updated[idx].value = e.target.value;
                          setSpecRows(updated);
                        }}
                        placeholder="Nilai (mis. Grade A Solid Teak)"
                        className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-fika-accent"
                      />
                      <button
                        type="button"
                        onClick={() => setSpecRows(specRows.filter((_, i) => i !== idx))}
                        className="p-2 text-gray-400 hover:text-red-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProductFormOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Produk</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD / EDIT JOURNAL ==================== */}
      {journalFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden my-8 animate-fade-in">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#131217]">
                {editingJournalId ? 'Edit Artikel Jurnal' : 'Tulis Artikel Baru'}
              </h3>
              <button
                onClick={() => setJournalFormOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveJournal} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Judul Artikel *
                </label>
                <input
                  type="text"
                  required
                  value={journalDraft.title}
                  onChange={(e) => setJournalDraft({ ...journalDraft, title: e.target.value })}
                  placeholder="Contoh: Tips Memilih Furniture Kayu Jati untuk Teras"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Kategori *
                  </label>
                  <input
                    type="text"
                    required
                    list="journal-categories"
                    value={journalDraft.category}
                    onChange={(e) => setJournalDraft({ ...journalDraft, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                  />
                  <datalist id="journal-categories">
                    <option value="Outdoor Furniture" />
                    <option value="Wood Care" />
                    <option value="Heritage" />
                    <option value="Craftsmanship" />
                    <option value="Interior Design" />
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Penulis *
                  </label>
                  <input
                    type="text"
                    required
                    value={journalDraft.author}
                    onChange={(e) => setJournalDraft({ ...journalDraft, author: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Tanggal *
                  </label>
                  <input
                    type="text"
                    required
                    value={journalDraft.date}
                    onChange={(e) => setJournalDraft({ ...journalDraft, date: e.target.value })}
                    placeholder="12 Dec 2026"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                  />
                </div>
              </div>

              <ImagePickerField
                label="Gambar Sampul Artikel"
                value={journalDraft.image}
                onChange={(val) => setJournalDraft({ ...journalDraft, image: val })}
                lang={lang}
              />

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Ringkasan / Kutipan Pembuka *
                </label>
                <textarea
                  required
                  rows="2"
                  value={journalDraft.excerpt}
                  onChange={(e) => setJournalDraft({ ...journalDraft, excerpt: e.target.value })}
                  placeholder="Ringkasan singkat yang muncul pada kartu artikel..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent resize-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Isi Lengkap Artikel *
                </label>
                <textarea
                  required
                  rows="7"
                  value={journalDraft.content}
                  onChange={(e) => setJournalDraft({ ...journalDraft, content: e.target.value })}
                  placeholder="Tulis isi lengkap artikel di sini..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                ></textarea>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setJournalFormOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Artikel</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD / EDIT GALLERY ==================== */}
      {galleryFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden my-8 animate-fade-in">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#131217]">
                {editingGalleryId ? 'Edit Foto Galeri' : 'Tambah Foto Galeri'}
              </h3>
              <button
                onClick={() => setGalleryFormOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGallery} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Judul / Keterangan Foto *
                </label>
                <input
                  type="text"
                  required
                  value={galleryDraft.title}
                  onChange={(e) => setGalleryDraft({ ...galleryDraft, title: e.target.value })}
                  placeholder="Contoh: Poolside Teak Deck Villa Bali"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Kategori *
                </label>
                <input
                  type="text"
                  required
                  list="gallery-categories"
                  value={galleryDraft.category}
                  onChange={(e) => setGalleryDraft({ ...galleryDraft, category: e.target.value })}
                  placeholder="Dining / Outdoor / Patio / Workshop / Living / Garden"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                />
                <datalist id="gallery-categories">
                  <option value="Dining" />
                  <option value="Outdoor" />
                  <option value="Patio" />
                  <option value="Workshop" />
                  <option value="Living" />
                  <option value="Garden" />
                </datalist>
              </div>

              <ImagePickerField
                label="File Foto"
                value={galleryDraft.src}
                onChange={(val) => setGalleryDraft({ ...galleryDraft, src: val })}
                lang={lang}
              />

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setGalleryFormOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Foto</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD / EDIT ACCOUNT (SUPERADMIN ONLY) ==================== */}
      {isSuperAdmin && accountFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden my-8 animate-fade-in">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#131217]">
                {editingAccountId ? 'Edit Akun' : 'Tambah Akun Baru'}
              </h3>
              <button
                onClick={() => setAccountFormOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAccount} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Nama Tampilan *
                </label>
                <input
                  type="text"
                  required
                  value={accountDraft.name}
                  onChange={(e) => setAccountDraft({ ...accountDraft, name: e.target.value })}
                  placeholder="Contoh: Editor Konten Jepara"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Username *
                </label>
                <input
                  type="text"
                  required
                  value={accountDraft.username}
                  onChange={(e) => setAccountDraft({ ...accountDraft, username: e.target.value })}
                  placeholder="Contoh: editor1"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  {editingAccountId ? 'Password Baru (kosongkan jika tetap)' : 'Password *'}
                </label>
                <input
                  type="password"
                  required={!editingAccountId}
                  value={accountDraft.password}
                  onChange={(e) => setAccountDraft({ ...accountDraft, password: e.target.value })}
                  placeholder={editingAccountId ? '•••••••• (opsional)' : 'Minimal 6 karakter'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Tingkat Akses (Role) *
                </label>
                <select
                  value={accountDraft.role}
                  onChange={(e) => setAccountDraft({ ...accountDraft, role: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent bg-white"
                >
                  <option value="admin">Admin Konten (Produk, Artikel & Galeri saja)</option>
                  <option value="superadmin">Super Admin (Konten + Data Web + Akun)</option>
                </select>
              </div>

              {accountFormError && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {accountFormError}
                </p>
              )}

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setAccountFormOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Akun</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== CONFIRM DELETE MODAL ==================== */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl animate-fade-in">
            <div className="w-11 h-11 rounded-2xl bg-red-50 flex items-center justify-center mb-4">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-[#131217] mb-1">Hapus Item?</h3>
            <p className="text-sm text-gray-500 mb-6">
              Anda yakin ingin menghapus <strong>"{confirmDelete.label}"</strong>? Tindakan ini langsung memengaruhi tampilan website utama.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                onClick={executeDelete}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== CONFIRM RESET MODAL (SUPERADMIN ONLY) ==================== */}
      {isSuperAdmin && confirmReset && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl animate-fade-in">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 flex items-center justify-center mb-4">
              <RotateCcw className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="text-lg font-bold text-[#131217] mb-1">Reset ke Data Awal?</h3>
            <p className="text-sm text-gray-500 mb-6">
              Semua perubahan pada produk, artikel, dan galeri akan dikembalikan ke data bawaan Griya Fika.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  resetToDefaults();
                  setConfirmReset(false);
                  showToast('Semua data dikembalikan ke pengaturan awal!');
                }}
                className="px-4 py-2 rounded-xl bg-[#131217] text-white text-xs font-bold hover:bg-black"
              >
                Ya, Reset
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
