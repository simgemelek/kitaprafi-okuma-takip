import { Heart, Pencil, Trash2, Eye } from 'lucide-react';
import BookCover from './BookCover';
import StarRating from './StarRating';
import { BOOK_STATUSES, getCategoryStyle } from '../data/books';

export default function BookListView({
  books,
  onSelectBook,
  onEditBook,
  onDeleteBook,
  onStatusChange,
  onToggleFavorite,
  onRatingChange,
}) {
  if (books.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-[#151822]">
        <p className="text-sm font-semibold text-stone-700 dark:text-slate-200">
          Gösterilecek kitap bulunamadı.
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
          Arama veya kategori filtrelerini temizleyebilir ya da yeni bir kitap ekleyebilirsin.
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="Kitap listesi görünümü"
      className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xs dark:border-slate-800 dark:bg-[#151822]"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50/80 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
              <th className="px-4 py-3">Kitap</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Durum</th>
              <th className="px-4 py-3">İlerleme</th>
              <th className="px-4 py-3">Puan</th>
              <th className="px-4 py-3 text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 dark:divide-slate-800/80">
            {books.map((book) => {
              const categoryStyle = getCategoryStyle(book.category);
              const progress =
                book.totalPages > 0
                  ? Math.min(100, Math.round((book.currentPage / book.totalPages) * 100))
                  : 0;

              return (
                <tr
                  key={book.id}
                  onClick={() => onSelectBook(book)}
                  className="transition-colors hover:bg-stone-50/90 dark:hover:bg-slate-800/40 cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <BookCover
                        title={book.title}
                        author={book.author}
                        coverTheme={book.coverTheme}
                        coverUrl={book.coverUrl}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-stone-900 dark:text-white truncate max-w-[220px]">
                          {book.title}
                        </p>
                        <p className="text-xs text-stone-500 dark:text-slate-400 truncate max-w-[220px]">
                          {book.author}
                          {book.year ? ` · ${book.year}` : ''}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold ${categoryStyle.badge}`}
                    >
                      {book.category}
                    </span>
                  </td>

                  <td
                    className="px-4 py-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <select
                      value={book.status}
                      onChange={(e) => onStatusChange(book.id, e.target.value)}
                      aria-label={`${book.title} durumu`}
                      className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 focus:border-indigo-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
                    >
                      {BOOK_STATUSES.map((status) => (
                        <option key={status.id} value={status.id}>
                          {status.label}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-3">
                    <div className="w-36 space-y-1">
                      <div className="flex justify-between text-[11px] text-stone-500 dark:text-slate-400">
                        <span>
                          {book.currentPage}/{book.totalPages}
                        </span>
                        <span className="font-semibold text-stone-700 dark:text-slate-300">
                          %{progress}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full ${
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
                  </td>

                  <td
                    className="px-4 py-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <StarRating
                      value={book.rating}
                      interactive
                      onChange={(val) => onRatingChange(book.id, val)}
                    />
                  </td>

                  <td
                    className="px-4 py-3 text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(book.id)}
                        className="rounded-lg p-1.5 text-stone-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/15 cursor-pointer"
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
                        onClick={() => onSelectBook(book)}
                        className="rounded-lg p-1.5 text-stone-400 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-400 cursor-pointer"
                        title="Detayları gör"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditBook(book)}
                        className="rounded-lg p-1.5 text-stone-400 hover:bg-amber-50 hover:text-amber-600 dark:hover:bg-amber-500/15 dark:hover:text-amber-400 cursor-pointer"
                        title="Düzenle"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteBook(book)}
                        className="rounded-lg p-1.5 text-stone-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 cursor-pointer"
                        title="Sil"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
