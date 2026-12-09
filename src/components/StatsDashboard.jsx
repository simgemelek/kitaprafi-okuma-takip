import { useState } from 'react';
import {
  Library,
  BookOpenCheck,
  Star,
  Target,
  Pencil,
  Check,
  X,
} from 'lucide-react';
import { BOOK_STATUSES, getCategoryStyle } from '../data/books';

export default function StatsDashboard({
  books,
  yearlyGoal,
  onUpdateGoal,
  showAnalytics,
}) {
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalDraft, setGoalDraft] = useState(String(yearlyGoal));

  const totalBooks = books.length;
  const toReadCount = books.filter((b) => b.status === 'to-read').length;
  const readingCount = books.filter((b) => b.status === 'reading').length;
  const finishedCount = books.filter((b) => b.status === 'finished').length;

  const totalPagesRead = books.reduce(
    (sum, book) => sum + (Number(book.currentPage) || 0),
    0
  );
  const totalPagesAll = books.reduce(
    (sum, book) => sum + (Number(book.totalPages) || 0),
    0
  );
  const overallProgress =
    totalPagesAll > 0 ? Math.round((totalPagesRead / totalPagesAll) * 100) : 0;

  const ratedBooks = books.filter((b) => b.rating > 0);
  const avgRating =
    ratedBooks.length > 0
      ? (
          ratedBooks.reduce((sum, b) => sum + b.rating, 0) / ratedBooks.length
        ).toFixed(1)
      : '—';

  const goalPercent = Math.min(
    100,
    yearlyGoal > 0 ? Math.round((finishedCount / yearlyGoal) * 100) : 0
  );

  // Kategori dağılımı
  const categoryMap = books.reduce((acc, book) => {
    acc[book.category] = (acc[book.category] || 0) + 1;
    return acc;
  }, {});
  const categoryEntries = Object.entries(categoryMap).sort((a, b) => b[1] - a[1]);

  const handleSaveGoal = (e) => {
    e.preventDefault();
    const parsed = Math.max(1, Math.min(500, parseInt(goalDraft, 10) || 12));
    onUpdateGoal(parsed);
    setGoalDraft(String(parsed));
    setEditingGoal(false);
  };

  return (
    <section aria-label="Okuma istatistikleri" className="space-y-4">
      {/* 4 Özet Kartı */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Toplam Kitap */}
        <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#151822]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Kitaplıktaki Kitaplar
              </p>
              <p className="mt-1 text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
                {totalBooks}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
              <Library className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
              {toReadCount} sırada
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-1.5 py-0.5 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              {readingCount} aktif
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              {finishedCount} bitti
            </span>
          </div>
        </div>

        {/* Okunan Sayfa */}
        <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#151822]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Toplam Okunan Sayfa
              </p>
              <p className="mt-1 text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
                {totalPagesRead.toLocaleString('tr-TR')}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
              <BookOpenCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-stone-500 dark:text-slate-400">
            <span>Toplam {totalPagesAll.toLocaleString('tr-TR')} sayfa içinde</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              %{overallProgress}
            </span>
          </div>
        </div>

        {/* Ortalama Puan */}
        <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#151822]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Ortalama Puan
              </p>
              <div className="mt-1 flex items-baseline gap-1.5">
                <p className="text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
                  {avgRating}
                </p>
                <span className="text-xs font-medium text-stone-400">/ 5.0</span>
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-500 dark:bg-amber-500/15 dark:text-amber-400">
              <Star className="h-5 w-5 fill-current" />
            </div>
          </div>
          <p className="mt-3 text-[11px] text-stone-500 dark:text-slate-400">
            {ratedBooks.length > 0
              ? `${ratedBooks.length} puanlanmış kitap üzerinden hesaplandı`
              : 'Henüz puanlanmış kitap yok'}
          </p>
        </div>

        {/* Yıllık Okuma Hedefi */}
        <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#151822]">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                  Yıllık Okuma Hedefi
                </p>
                {!editingGoal && (
                  <button
                    type="button"
                    onClick={() => {
                      setGoalDraft(String(yearlyGoal));
                      setEditingGoal(true);
                    }}
                    className="rounded p-0.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
                    title="Yıllık hedefi düzenle"
                    aria-label="Yıllık hedefi düzenle"
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                )}
              </div>

              {editingGoal ? (
                <form
                  onSubmit={handleSaveGoal}
                  className="mt-1 flex items-center gap-1.5"
                >
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={goalDraft}
                    onChange={(e) => setGoalDraft(e.target.value)}
                    className="w-16 rounded-lg border border-indigo-300 bg-white px-2 py-0.5 text-sm font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-indigo-500/50 dark:bg-slate-900 dark:text-white"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 p-1 text-white hover:bg-indigo-700 cursor-pointer"
                    aria-label="Hedefi kaydet"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingGoal(false)}
                    className="rounded-lg bg-stone-100 p-1 text-stone-600 hover:bg-stone-200 dark:bg-slate-800 dark:text-slate-300 cursor-pointer"
                    aria-label="İptal"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </form>
              ) : (
                <div className="mt-1 flex items-baseline gap-1.5">
                  <p className="text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
                    {finishedCount}
                    <span className="text-base font-medium text-stone-400 dark:text-slate-500">
                      {' '}
                      / {yearlyGoal}
                    </span>
                  </p>
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    %{goalPercent}
                  </span>
                </div>
              )}
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
              <Target className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-3">
            <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                style={{ width: `${goalPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Genişletilebilir Detaylı Kategori & Durum Analizi */}
      {showAnalytics && (
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#151822] md:grid-cols-2 animate-slide-up">
          <div>
            <h2 className="text-sm font-semibold text-stone-900 dark:text-white">
              Kategori Dağılımı
            </h2>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
              Kitaplığındaki türlerin yüzdesel yoğunluğu
            </p>
            <div className="mt-4 space-y-3">
              {categoryEntries.length === 0 ? (
                <p className="text-xs text-stone-400">Henüz kitap bulunmuyor.</p>
              ) : (
                categoryEntries.map(([category, count]) => {
                  const pct = Math.round((count / totalBooks) * 100);
                  const style = getCategoryStyle(category);
                  return (
                    <div key={category} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-stone-700 dark:text-slate-200">
                          {category}
                        </span>
                        <span className="text-stone-500 dark:text-slate-400">
                          {count} kitap (%{pct})
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full ${style.bar} transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-stone-900 dark:text-white">
              Okuma Durumu Özeti
            </h2>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
              Kanban sütunlarına göre kitap ve sayfa dağılımı
            </p>
            <div className="mt-4 space-y-3">
              {BOOK_STATUSES.map((status) => {
                const statusBooks = books.filter((b) => b.status === status.id);
                const pages = statusBooks.reduce(
                  (acc, b) => acc + (Number(b.totalPages) || 0),
                  0
                );
                const pct =
                  totalBooks > 0
                    ? Math.round((statusBooks.length / totalBooks) * 100)
                    : 0;
                return (
                  <div
                    key={status.id}
                    className={`rounded-xl border p-3 ${status.accentBg} ${status.accentBorder}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${status.dotColor}`}
                        />
                        <span className="text-xs font-semibold text-stone-800 dark:text-slate-100">
                          {status.label}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-stone-800 dark:text-slate-100">
                        {statusBooks.length} kitap · %{pct}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-stone-600 dark:text-slate-400">
                      Toplam {pages.toLocaleString('tr-TR')} sayfa — {status.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
