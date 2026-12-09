import { useState } from 'react';
import { Plus, BookOpen } from 'lucide-react';
import { BOOK_STATUSES } from '../data/books';
import BookCard from './BookCard';

export default function KanbanBoard({
  books,
  onSelectBook,
  onStatusChange,
  onToggleFavorite,
  onQuickAddPages,
  onRatingChange,
  onOpenAddModal,
}) {
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const handleDragStart = (e, bookId) => {
    e.dataTransfer.setData('text/plain', bookId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, statusId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverColumn !== statusId) {
      setDragOverColumn(statusId);
    }
  };

  const handleDragLeave = (e, statusId) => {
    if (!e.currentTarget.contains(e.relatedTarget) && dragOverColumn === statusId) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = (e, targetStatusId) => {
    e.preventDefault();
    setDragOverColumn(null);
    const bookId = e.dataTransfer.getData('text/plain');
    if (bookId) {
      onStatusChange(bookId, targetStatusId);
    }
  };

  return (
    <section
      aria-label="Kitap okuma Kanban panosu"
      className="grid grid-cols-1 gap-5 lg:grid-cols-3"
    >
      {BOOK_STATUSES.map((column) => {
        const columnBooks = books.filter((book) => book.status === column.id);
        const isDragOver = dragOverColumn === column.id;

        return (
          <div
            key={column.id}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={(e) => handleDragLeave(e, column.id)}
            onDrop={(e) => handleDrop(e, column.id)}
            className={`flex min-h-[420px] flex-col rounded-2xl border p-3.5 transition-all duration-200 ${
              isDragOver
                ? `${column.accentBg} border-indigo-400 ring-2 ${column.ringColor}`
                : 'border-stone-200/90 bg-stone-100/60 dark:border-slate-800/90 dark:bg-[#12151f]'
            }`}
          >
            {/* Sütun Başlığı */}
            <div className="mb-3 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2.5">
                <span className={`h-2.5 w-2.5 rounded-full ${column.dotColor}`} />
                <h2 className="text-sm font-bold tracking-tight text-stone-900 dark:text-white">
                  {column.label}
                </h2>
                <span
                  className={`inline-flex min-w-6 items-center justify-center rounded-full px-2 py-0.5 text-xs font-bold ${column.badgeBg}`}
                >
                  {columnBooks.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenAddModal(column.id)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-white hover:text-indigo-600 hover:shadow-xs dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400 cursor-pointer"
                title={`"${column.label}" sütununa yeni kitap ekle`}
                aria-label={`${column.label} sütununa kitap ekle`}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Kartlar */}
            <div className="flex flex-1 flex-col gap-3">
              {columnBooks.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-stone-300/90 px-4 py-10 text-center dark:border-slate-700/80">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-stone-400 shadow-xs dark:bg-slate-800 dark:text-slate-500">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-stone-600 dark:text-slate-300">
                    Bu sütunda kitap yok
                  </p>
                  <p className="mt-1 text-[11px] text-stone-400 dark:text-slate-500">
                    Buraya bir kart sürükleyebilir veya yeni kitap ekleyebilirsin.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenAddModal(column.id)}
                    className="mt-3 inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-indigo-600 shadow-xs ring-1 ring-stone-200 transition-colors hover:bg-indigo-50 dark:bg-slate-800 dark:text-indigo-400 dark:ring-slate-700 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Kitap Ekle
                  </button>
                </div>
              ) : (
                columnBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onSelect={onSelectBook}
                    onStatusChange={onStatusChange}
                    onToggleFavorite={onToggleFavorite}
                    onQuickAddPages={onQuickAddPages}
                    onRatingChange={onRatingChange}
                    onDragStart={handleDragStart}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
