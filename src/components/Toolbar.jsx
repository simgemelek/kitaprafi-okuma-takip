import {
  Search,
  Heart,
  LayoutGrid,
  List,
  X,
  ArrowUpDown,
  Filter,
} from 'lucide-react';
import { CATEGORIES } from '../data/books';

export default function Toolbar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onlyFavorites,
  onToggleFavorites,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  filteredCount,
  totalCount,
  onClearFilters,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'Tümü' || onlyFavorites;

  return (
    <section
      aria-label="Arama ve filtreleme araçları"
      className="flex flex-col gap-3 rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-[#151822]"
    >
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Arama */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Kitap adı, yazar veya notlarda ara..."
            className="w-full rounded-xl border border-stone-200 bg-stone-50/80 py-2 pl-9 pr-8 text-sm text-stone-800 placeholder:text-stone-400 transition-colors focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Aramayı temizle"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filtreler ve Görünüm */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Kategori Seçimi */}
          <div className="relative flex items-center">
            <Filter className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-stone-400" />
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              aria-label="Kategoriye göre filtrele"
              className="rounded-xl border border-stone-200 bg-stone-50/80 py-2 pl-8 pr-7 text-xs font-medium text-stone-700 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 cursor-pointer"
            >
              <option value="Tümü">Tüm Kategoriler</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.name} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Favoriler Filtresi */}
          <button
            type="button"
            onClick={onToggleFavorites}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
              onlyFavorites
                ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300'
                : 'border-stone-200 bg-stone-50/80 text-stone-700 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-rose-500 text-rose-500' : ''}`}
            />
            Favoriler
          </button>

          {/* Sıralama */}
          <div className="relative flex items-center">
            <ArrowUpDown className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-stone-400" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sıralama ölçütü"
              className="rounded-xl border border-stone-200 bg-stone-50/80 py-2 pl-8 pr-7 text-xs font-medium text-stone-700 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 cursor-pointer"
            >
              <option value="newest">En Yeni Güncellenen</option>
              <option value="rating">En Yüksek Puan</option>
              <option value="progress">İlerleme Yüzdesi</option>
              <option value="title">Alfabetik (A-Z)</option>
            </select>
          </div>

          {/* Kanban / Liste Görünümü */}
          <div
            className="inline-flex rounded-xl border border-stone-200 bg-stone-100/80 p-0.5 dark:border-slate-700 dark:bg-slate-900"
            role="group"
            aria-label="Görünüm modu"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('kanban')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'kanban'
                  ? 'bg-white text-indigo-600 shadow-xs dark:bg-slate-800 dark:text-indigo-400'
                  : 'text-stone-600 hover:text-stone-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Kanban
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white text-indigo-600 shadow-xs dark:bg-slate-800 dark:text-indigo-400'
                  : 'text-stone-600 hover:text-stone-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Liste
            </button>
          </div>
        </div>
      </div>

      {/* Aktif Filtre Bilgi Çubuğu */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-2.5 text-xs dark:border-slate-800">
          <p className="text-stone-500 dark:text-slate-400">
            Toplam <strong className="text-stone-800 dark:text-slate-200">{totalCount}</strong>{' '}
            kitap içinden{' '}
            <strong className="text-indigo-600 dark:text-indigo-400">{filteredCount}</strong>{' '}
            sonuç gösteriliyor.
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            Filtreleri temizle
          </button>
        </div>
      )}
    </section>
  );
}
