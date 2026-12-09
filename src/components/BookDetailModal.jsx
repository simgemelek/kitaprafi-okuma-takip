import { useState, useEffect } from 'react';
import {
  X,
  Heart,
  Pencil,
  Trash2,
  Quote,
  Plus,
  BookOpen,
} from 'lucide-react';
import BookCover from './BookCover';
import StarRating from './StarRating';
import { BOOK_STATUSES, getCategoryStyle } from '../data/books';

export default function BookDetailModal({
  book,
  onClose,
  onEdit,
  onDelete,
  onStatusChange,
  onUpdatePages,
  onRatingChange,
  onToggleFavorite,
  onAddQuote,
  onRemoveQuote,
}) {
  const [newQuote, setNewQuote] = useState('');

  useEffect(() => {
    if (!book) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [book, onClose]);

  if (!book) return null;

  const categoryStyle = getCategoryStyle(book.category);
  const progress =
    book.totalPages > 0
      ? Math.min(100, Math.round((book.currentPage / book.totalPages) * 100))
      : 0;

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const trimmed = newQuote.trim();
    if (!trimmed) return;
    onAddQuote(book.id, trimmed);
    setNewQuote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-detail-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#151822] animate-slide-up"
      >
        {/* Üst Çubuk */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-100 bg-white/95 px-6 py-3.5 backdrop-blur-md dark:border-slate-800 dark:bg-[#151822]/95">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-indigo-500" />
            <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
              Kitap Detayı &amp; Alıntılar
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleFavorite(book.id)}
              className="rounded-xl p-2 text-stone-400 transition-colors hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/15 cursor-pointer"
              title="Favori değiştir"
            >
              <Heart
                className={`h-4 w-4 ${
                  book.favorite ? 'fill-rose-500 text-rose-500' : ''
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => onEdit(book)}
              className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" />
              Düzenle
            </button>
            <button
              type="button"
              onClick={() => onDelete(book)}
              className="rounded-xl p-2 text-stone-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 cursor-pointer"
              title="Kitabı sil"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl p-2 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Kapat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* İçerik */}
        <div className="space-y-6 p-6">
          {/* Kapak + Meta */}
          <div className="flex flex-col gap-5 sm:flex-row">
            <div className="flex justify-center sm:justify-start">
              <BookCover
                title={book.title}
                author={book.author}
                coverTheme={book.coverTheme}
                coverUrl={book.coverUrl}
                size="lg"
              />
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-semibold ${categoryStyle.badge}`}
                >
                  {book.category}
                </span>
                {book.year && (
                  <span className="rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600 dark:bg-slate-800 dark:text-slate-300">
                    {book.year}
                  </span>
                )}
              </div>

              <div>
                <h2
                  id="book-detail-title"
                  className="font-display text-2xl font-bold leading-tight text-stone-900 dark:text-white"
                >
                  {book.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-stone-500 dark:text-slate-400">
                  {book.author}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <StarRating
                  value={book.rating}
                  size="lg"
                  interactive
                  onChange={(val) => onRatingChange(book.id, val)}
                />
                <span className="text-xs text-stone-400">
                  {book.rating > 0 ? `${book.rating} / 5 yıldız` : 'Puanlanmadı'}
                </span>
              </div>

              {/* Durum Değiştirme Hapları */}
              <div className="pt-1">
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                  Okuma Durumu
                </p>
                <div className="flex flex-wrap gap-2">
                  {BOOK_STATUSES.map((status) => {
                    const active = book.status === status.id;
                    return (
                      <button
                        key={status.id}
                        type="button"
                        onClick={() => onStatusChange(book.id, status.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-indigo-500 bg-indigo-600 text-white shadow-xs'
                            : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            active ? 'bg-white' : status.dotColor
                          }`}
                        />
                        {status.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* İnteraktif Sayfa İlerleme Kontrolü */}
          <div className="rounded-2xl border border-stone-200/80 bg-stone-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-stone-700 dark:text-slate-200">
                Okuma İlerlemesi
              </span>
              <span className="text-indigo-600 dark:text-indigo-400">
                {book.currentPage} / {book.totalPages} sayfa (%{progress})
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={book.totalPages}
              value={book.currentPage}
              onChange={(e) =>
                onUpdatePages(book.id, parseInt(e.target.value, 10))
              }
              aria-label="Okunan sayfa kaydırıcısı"
              className="mt-3 h-2 w-full cursor-pointer accent-indigo-600"
            />
            <div className="mt-2 flex items-center justify-between text-[11px] text-stone-400">
              <span>0. sayfa</span>
              <span>Kaydırıcı ile sayfa ilerlemesini anlık güncelleyebilirsin</span>
              <span>{book.totalPages}. sayfa</span>
            </div>
          </div>

          {/* Kişisel Notlar */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
              Kişisel Notlar
            </h3>
            <p className="mt-2 rounded-2xl border border-stone-100 bg-stone-50/70 p-4 text-sm leading-relaxed text-stone-700 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300">
              {book.notes ||
                'Bu kitap için henüz kişisel not eklenmemiş. Düzenle butonuna tıklayarak not ekleyebilirsin.'}
            </p>
          </div>

          {/* Alıntılar */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                <Quote className="h-3.5 w-3.5 text-indigo-500" />
                Sevilen Alıntılar ({book.quotes?.length || 0})
              </h3>
            </div>

            <div className="mt-2.5 space-y-2.5">
              {book.quotes && book.quotes.length > 0 ? (
                book.quotes.map((quote, index) => (
                  <blockquote
                    key={index}
                    className="group relative rounded-2xl border-l-4 border-indigo-500 bg-indigo-50/50 py-3 pl-4 pr-10 text-sm italic text-stone-700 dark:bg-indigo-500/10 dark:text-slate-200"
                  >
                    “{quote}”
                    <button
                      type="button"
                      onClick={() => onRemoveQuote(book.id, index)}
                      className="absolute right-2.5 top-2.5 rounded-lg p-1 text-stone-400 opacity-0 transition-opacity hover:bg-white hover:text-rose-500 group-hover:opacity-100 dark:hover:bg-slate-800 cursor-pointer"
                      title="Alıntıyı sil"
                      aria-label="Alıntıyı sil"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </blockquote>
                ))
              ) : (
                <p className="text-xs text-stone-400 dark:text-slate-500">
                  Henüz kayıtlı alıntı yok. Aşağıdan sevdiğin bir cümleyi ekleyebilirsin.
                </p>
              )}

              <form onSubmit={handleQuoteSubmit} className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={newQuote}
                  onChange={(e) => setNewQuote(e.target.value)}
                  placeholder="Kitaptan unutamadığın bir alıntı ekle..."
                  className="flex-1 rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 text-xs text-stone-800 placeholder:text-stone-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Ekle
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
