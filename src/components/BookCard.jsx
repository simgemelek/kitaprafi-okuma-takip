import {
  Heart,
  GripVertical,
  MessageSquareQuote,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Plus,
} from 'lucide-react';
import BookCover from './BookCover';
import StarRating from './StarRating';
import { getCategoryStyle } from '../data/books';

export default function BookCard({
  book,
  onSelect,
  onStatusChange,
  onToggleFavorite,
  onQuickAddPages,
  onRatingChange,
  onDragStart,
}) {
  const categoryStyle = getCategoryStyle(book.category);
  const progress =
    book.totalPages > 0
      ? Math.min(100, Math.round((book.currentPage / book.totalPages) * 100))
      : 0;
  const quoteCount = book.quotes?.length || 0;

  return (
    <article
      draggable
      onDragStart={(e) => onDragStart(e, book.id)}
      onClick={() => onSelect(book)}
      className="group relative flex flex-col gap-3 rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-md dark:border-slate-800 dark:bg-[#181c28] dark:hover:border-indigo-500/40 cursor-pointer"
    >
      {/* Üst Satır: Kapak + Bilgiler */}
      <div className="flex gap-3">
        <BookCover
          title={book.title}
          author={book.author}
          coverTheme={book.coverTheme}
          coverUrl={book.coverUrl}
          size="md"
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-1.5">
              <span
                className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-semibold ${categoryStyle.badge}`}
              >
                {book.category}
              </span>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(book.id);
                  }}
                  className="rounded-lg p-1 text-stone-400 transition-colors hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/15 cursor-pointer"
                  title={book.favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                  aria-label="Favori değiştir"
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${
                      book.favorite ? 'fill-rose-500 text-rose-500' : ''
                    }`}
                  />
                </button>
                <span
                  className="hidden sm:inline-flex cursor-grab p-1 text-stone-300 opacity-0 transition-opacity group-hover:opacity-100 active:cursor-grabbing dark:text-slate-600"
                  title="Sürükleyerek başka sütuna taşı"
                >
                  <GripVertical className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>

            <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-stone-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 transition-colors">
              {book.title}
            </h3>
            <p className="mt-0.5 truncate text-xs text-stone-500 dark:text-slate-400">
              {book.author}
              {book.year ? ` · ${book.year}` : ''}
            </p>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2">
            <StarRating
              value={book.rating}
              interactive
              onChange={(newRating) => onRatingChange(book.id, newRating)}
            />
            {quoteCount > 0 && (
              <span
                className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-400 dark:text-slate-500"
                title={`${quoteCount} kayıtlı alıntı`}
              >
                <MessageSquareQuote className="h-3.5 w-3.5" />
                {quoteCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Sayfa İlerleme Çubuğu */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium text-stone-500 dark:text-slate-400">
            {book.currentPage} / {book.totalPages} sayfa
          </span>
          <div className="flex items-center gap-1.5">
            {book.status === 'reading' && book.currentPage < book.totalPages && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAddPages(book.id, 15);
                }}
                className="inline-flex items-center gap-0.5 rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600 transition-colors hover:bg-indigo-100 dark:bg-indigo-500/20 dark:text-indigo-300 dark:hover:bg-indigo-500/30 cursor-pointer"
                title="Hızlıca 15 sayfa ilerle"
              >
                <Plus className="h-2.5 w-2.5" />
                15 syf
              </button>
            )}
            <span className="font-semibold text-stone-700 dark:text-slate-300">
              %{progress}
            </span>
          </div>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              book.status === 'finished'
                ? 'bg-emerald-500'
                : book.status === 'reading'
                  ? 'bg-indigo-500'
                  : 'bg-amber-400'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Durum Değiştirme Butonları */}
      <div className="flex items-center justify-between gap-1.5 border-t border-stone-100 pt-2.5 dark:border-slate-800/80">
        {book.status === 'to-read' && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStatusChange(book.id, 'reading');
              }}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-[11px] font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25 cursor-pointer"
            >
              Okumaya Başla
              <ArrowRight className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStatusChange(book.id, 'finished');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2 py-1.5 text-[11px] font-medium text-stone-600 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300 cursor-pointer"
              title="Doğrudan bitti olarak işaretle"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
            </button>
          </>
        )}

        {book.status === 'reading' && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStatusChange(book.id, 'to-read');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2 py-1.5 text-[11px] font-medium text-stone-600 transition-colors hover:bg-stone-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              title="Okunacak listesine geri al"
            >
              <ArrowLeft className="h-3 w-3" />
              Sıraya Al
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStatusChange(book.id, 'finished');
              }}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25 cursor-pointer"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Bitirdim
            </button>
          </>
        )}

        {book.status === 'finished' && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStatusChange(book.id, 'reading');
              }}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 text-[11px] font-medium text-stone-600 transition-colors hover:bg-stone-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="h-3 w-3" />
              Tekrar Oku
            </button>
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Tamamlandı
            </span>
          </>
        )}
      </div>
    </article>
  );
}
