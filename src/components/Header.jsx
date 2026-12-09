import { useRef, useState } from 'react';
import {
  BookMarked,
  Plus,
  Sun,
  Moon,
  BarChart3,
  Download,
  Upload,
  RotateCcw,
  MoreVertical,
  X,
} from 'lucide-react';

export default function Header({
  theme,
  onToggleTheme,
  onOpenAddModal,
  showAnalytics,
  onToggleAnalytics,
  onExportJson,
  onImportJson,
  onResetDemo,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
      e.target.value = '';
    }
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#f6f5f1]/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0e1017]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Marka */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25">
            <BookMarked className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-xl font-bold tracking-tight text-stone-900 dark:text-white truncate">
                KitapRafı
              </h1>
              <span className="hidden sm:inline-flex items-center rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                Kanban
              </span>
            </div>
            <p className="hidden sm:block text-xs text-stone-500 dark:text-slate-400 truncate">
              Kişisel okuma takip panosu &amp; hedef yönetimi
            </p>
          </div>
        </div>

        {/* Sağ Aksiyonlar */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleAnalytics}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
              showAnalytics
                ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-300'
                : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
            title="Kategori ve okuma analizlerini göster"
          >
            <BarChart3 className="h-4 w-4" />
            <span className="hidden md:inline">İstatistikler</span>
          </button>

          {/* Veri Yönetimi Menüsü */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 transition-colors hover:bg-stone-50 hover:text-stone-900 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              title="Veri yedekleme ve sıfırlama"
              aria-label="Veri yönetimi menüsü"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <MoreVertical className="h-4 w-4" />}
            </button>

            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900 animate-slide-up">
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                    LocalStorage Veri Yönetimi
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onExportJson();
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Download className="h-4 w-4 text-indigo-500" />
                    JSON Olarak Dışa Aktar
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Upload className="h-4 w-4 text-emerald-500" />
                    JSON Yedeğinden Yükle
                  </button>
                  <div className="my-1 border-t border-stone-100 dark:border-slate-800" />
                  <button
                    type="button"
                    onClick={() => {
                      onResetDemo();
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Örnek Kitaplara Sıfırla
                  </button>
                </div>
              </>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* Tema Değiştirici */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 transition-colors hover:bg-stone-50 hover:text-stone-900 dark:border-slate-700 dark:bg-slate-800/80 dark:text-amber-300 dark:hover:bg-slate-800 cursor-pointer"
            title={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
            aria-label="Tema değiştir"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Yeni Kitap Ekle */}
          <button
            type="button"
            onClick={() => onOpenAddModal('to-read')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-indigo-600/25 transition-all hover:bg-indigo-700 active:scale-[0.98] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Kitap Ekle</span>
          </button>
        </div>
      </div>
    </header>
  );
}
