import { useState, useEffect } from 'react';
import { X, Save, Plus, Image as ImageIcon } from 'lucide-react';
import { BOOK_STATUSES, CATEGORIES, COVER_THEMES } from '../data/books';
import BookCover from './BookCover';
import StarRating from './StarRating';

export default function BookFormModal({
  isOpen,
  initialBook = null,
  defaultStatus = 'to-read',
  onClose,
  onSave,
}) {
  const isEditing = Boolean(initialBook);

  const [form, setForm] = useState({
    title: '',
    author: '',
    category: 'Roman',
    status: defaultStatus,
    totalPages: 250,
    currentPage: 0,
    rating: 0,
    year: '',
    coverTheme: 'indigo',
    coverUrl: '',
    notes: '',
    favorite: false,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    if (initialBook) {
      setForm({
        title: initialBook.title || '',
        author: initialBook.author || '',
        category: initialBook.category || 'Roman',
        status: initialBook.status || 'to-read',
        totalPages: initialBook.totalPages || 200,
        currentPage: initialBook.currentPage || 0,
        rating: initialBook.rating || 0,
        year: initialBook.year ? String(initialBook.year) : '',
        coverTheme: initialBook.coverTheme || 'indigo',
        coverUrl: initialBook.coverUrl || '',
        notes: initialBook.notes || '',
        favorite: Boolean(initialBook.favorite),
      });
    } else {
      setForm({
        title: '',
        author: '',
        category: 'Roman',
        status: defaultStatus,
        totalPages: 250,
        currentPage: defaultStatus === 'finished' ? 250 : 0,
        rating: 0,
        year: '',
        coverTheme: COVER_THEMES[Math.floor(Math.random() * COVER_THEMES.length)].id,
        coverUrl: '',
        notes: '',
        favorite: false,
      });
    }
    setErrors({});
  }, [isOpen, initialBook, defaultStatus]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleStatusChange = (newStatus) => {
    setForm((prev) => {
      let nextCurrentPage = Number(prev.currentPage) || 0;
      const total = Number(prev.totalPages) || 1;
      if (newStatus === 'finished') {
        nextCurrentPage = total;
      } else if (newStatus === 'to-read') {
        nextCurrentPage = 0;
      } else if (newStatus === 'reading' && nextCurrentPage >= total) {
        nextCurrentPage = Math.max(1, Math.floor(total / 2));
      }
      return { ...prev, status: newStatus, currentPage: nextCurrentPage };
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) {
      nextErrors.title = 'Kitap adı zorunludur.';
    }
    if (!form.author.trim()) {
      nextErrors.author = 'Yazar adı zorunludur.';
    }
    const total = Number(form.totalPages);
    const current = Number(form.currentPage);
    if (!total || total < 1) {
      nextErrors.totalPages = 'Geçerli bir sayfa sayısı girin.';
    }
    if (current < 0 || current > total) {
      nextErrors.currentPage = `Okunan sayfa 0 ile ${total} arasında olmalıdır.`;
    }
    if (form.coverUrl.trim()) {
      try {
        const parsed = new URL(form.coverUrl.trim());
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          nextErrors.coverUrl = 'Geçerli bir http veya https adresi girin.';
        }
      } catch {
        nextErrors.coverUrl = 'Geçerli bir görsel URL adresi girin.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const totalPages = Math.max(1, parseInt(form.totalPages, 10) || 1);
    let currentPage = Math.max(0, Math.min(totalPages, parseInt(form.currentPage, 10) || 0));
    let status = form.status;

    if (status === 'finished') {
      currentPage = totalPages;
    } else if (currentPage === totalPages) {
      status = 'finished';
    }

    onSave({
      ...(initialBook || {}),
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category,
      status,
      totalPages,
      currentPage,
      rating: form.rating,
      year: form.year ? parseInt(form.year, 10) || null : null,
      coverTheme: form.coverTheme,
      coverUrl: form.coverUrl.trim(),
      notes: form.notes.trim(),
      favorite: form.favorite,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-form-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#151822] animate-slide-up"
      >
        {/* Başlık */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-100 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#151822]/95">
          <div>
            <h2
              id="book-form-title"
              className="font-display text-lg font-bold text-stone-900 dark:text-white"
            >
              {isEditing ? 'Kitabı Düzenle' : 'Yeni Kitap Ekle'}
            </h2>
            <p className="text-xs text-stone-500 dark:text-slate-400">
              Kitap bilgilerini doldurun; tüm veriler otomatik olarak tarayıcınızda saklanır.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
            aria-label="Kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Canlı Kapak Önizleme + Temel Bilgiler */}
          <div className="flex flex-col gap-5 sm:flex-row">
            <div className="flex flex-col items-center gap-2.5 sm:w-32 shrink-0">
              <BookCover
                title={form.title || 'Kitap Adı'}
                author={form.author || 'Yazar'}
                coverTheme={form.coverTheme}
                coverUrl={form.coverUrl}
                size="lg"
              />
              <span className="text-[11px] font-medium text-stone-400 dark:text-slate-500">
                Kapak Önizleme
              </span>
            </div>

            <div className="flex-1 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700 dark:text-slate-200">
                  Kitap Adı *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Örn: Tutunamayanlar"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 text-sm text-stone-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  autoFocus
                />
                {errors.title && (
                  <p className="mt-1 text-xs text-rose-500">{errors.title}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-stone-700 dark:text-slate-200">
                    Yazar Adı *
                  </label>
                  <input
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    placeholder="Örn: Oğuz Atay"
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 text-sm text-stone-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  {errors.author && (
                    <p className="mt-1 text-xs text-rose-500">{errors.author}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700 dark:text-slate-200">
                    Yayın Yılı
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="2100"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    placeholder="1972"
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-2 text-sm text-stone-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700 dark:text-slate-200">
                    Kategori
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-2 text-sm text-stone-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white cursor-pointer"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.name} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700 dark:text-slate-200">
                    Okuma Durumu
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-2 text-sm text-stone-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white cursor-pointer"
                  >
                    {BOOK_STATUSES.map((status) => (
                      <option key={status.id} value={status.id}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Sayfa ve Puan */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-stone-700 dark:text-slate-200">
                Toplam Sayfa *
              </label>
              <input
                type="number"
                min="1"
                max="10000"
                value={form.totalPages}
                onChange={(e) =>
                  setForm({ ...form, totalPages: e.target.value })
                }
                className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 text-sm text-stone-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              {errors.totalPages && (
                <p className="mt-1 text-xs text-rose-500">{errors.totalPages}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-stone-700 dark:text-slate-200">
                Okunan Sayfa
              </label>
              <input
                type="number"
                min="0"
                max={form.totalPages || 10000}
                value={form.currentPage}
                onChange={(e) =>
                  setForm({ ...form, currentPage: e.target.value })
                }
                className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 text-sm text-stone-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              {errors.currentPage && (
                <p className="mt-1 text-xs text-rose-500">{errors.currentPage}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-stone-700 dark:text-slate-200">
                Puanınız
              </label>
              <div className="flex h-[38px] items-center rounded-xl border border-stone-200 bg-stone-50/70 px-3 dark:border-slate-700 dark:bg-slate-900">
                <StarRating
                  value={form.rating}
                  size="lg"
                  interactive
                  onChange={(val) => setForm({ ...form, rating: val })}
                />
              </div>
            </div>
          </div>

          {/* Kapak Teması & Özel Görsel URL */}
          <div className="space-y-3 rounded-2xl border border-stone-100 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
            <div>
              <label className="mb-2 block text-xs font-semibold text-stone-700 dark:text-slate-200">
                Kapak Renk Teması
              </label>
              <div className="flex flex-wrap gap-2">
                {COVER_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setForm({ ...form, coverTheme: theme.id })}
                    className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      form.coverTheme === theme.id
                        ? 'border-indigo-500 bg-white text-indigo-700 ring-2 ring-indigo-500/20 dark:bg-slate-800 dark:text-indigo-300'
                        : 'border-stone-200 bg-white/80 text-stone-600 hover:border-stone-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300'
                    }`}
                  >
                    <span
                      className={`h-3.5 w-3.5 rounded-full bg-gradient-to-br ${theme.gradient}`}
                    />
                    {theme.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-slate-200">
                <ImageIcon className="h-3.5 w-3.5 text-stone-400" />
                Kapak Görseli URL (İsteğe Bağlı)
              </label>
              <input
                type="url"
                value={form.coverUrl}
                onChange={(e) => setForm({ ...form, coverUrl: e.target.value })}
                placeholder="https://... (Boş bırakılırsa şık renk teması kullanılır)"
                className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              {errors.coverUrl && (
                <p className="mt-1 text-xs text-rose-500">{errors.coverUrl}</p>
              )}
            </div>
          </div>

          {/* Kişisel Notlar */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-stone-700 dark:text-slate-200">
              Kişisel Notlar / Değerlendirme
            </label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Bu kitapla ilgili düşüncelerini, önemli noktaları veya neden okumak istediğini not al..."
              className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          {/* Alt Butonlar */}
          <div className="flex items-center justify-end gap-2.5 border-t border-stone-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-600/25 transition-colors hover:bg-indigo-700 cursor-pointer"
            >
              {isEditing ? (
                <>
                  <Save className="h-4 w-4" />
                  Değişiklikleri Kaydet
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Kitaplığa Ekle
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
