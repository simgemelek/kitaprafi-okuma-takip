import { useState, useEffect, useMemo, useCallback } from 'react';
import { Sparkles, HardDrive } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { INITIAL_BOOKS, BOOK_STATUSES } from './data/books';
import Header from './components/Header';
import StatsDashboard from './components/StatsDashboard';
import Toolbar from './components/Toolbar';
import KanbanBoard from './components/KanbanBoard';
import BookListView from './components/BookListView';
import BookFormModal from './components/BookFormModal';
import BookDetailModal from './components/BookDetailModal';
import ToastContainer from './components/ToastContainer';

export default function App() {
  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);

  const [books, setBooks] = useLocalStorage('kitaprafi_books_v1', INITIAL_BOOKS);
  const [yearlyGoal, setYearlyGoal] = useLocalStorage('kitaprafi_goal_v1', 12);
  const [storedTheme, setStoredTheme] = useLocalStorage('kitaprafi_theme_v1', 'light');
  const [themeOverride, setThemeOverride] = useState(() => {
    const param = urlParams.get('theme');
    return param === 'dark' || param === 'light' ? param : null;
  });
  const theme = themeOverride ?? storedTheme;

  // Filtreleme ve görünüm durumları
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState(() =>
    urlParams.get('view') === 'list' ? 'list' : 'kanban'
  );
  const [showAnalytics, setShowAnalytics] = useState(
    () => urlParams.get('analytics') === '1'
  );

  // Modal durumları
  const [formModalState, setFormModalState] = useState({
    isOpen: false,
    book: null,
    defaultStatus: 'to-read',
  });
  const [selectedBookId, setSelectedBookId] = useState(
    () => urlParams.get('book') || null
  );
  const [toasts, setToasts] = useState([]);

  // Koyu / Açık tema sınıfını <html> etiketine uygula
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const selectedBook = useMemo(
    () => books.find((b) => b.id === selectedBookId) || null,
    [books, selectedBookId]
  );

  // Filtrelenmiş ve sıralanmış kitaplar
  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('tr-TR');

    const result = books.filter((book) => {
      if (selectedCategory !== 'Tümü' && book.category !== selectedCategory) {
        return false;
      }
      if (onlyFavorites && !book.favorite) {
        return false;
      }
      if (query) {
        const haystack = [book.title, book.author, book.category, book.notes]
          .filter(Boolean)
          .join(' ')
          .toLocaleLowerCase('tr-TR');
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return [...result].sort((a, b) => {
      if (sortBy === 'rating') {
        return (b.rating || 0) - (a.rating || 0);
      }
      if (sortBy === 'progress') {
        const pA = a.totalPages > 0 ? a.currentPage / a.totalPages : 0;
        const pB = b.totalPages > 0 ? b.currentPage / b.totalPages : 0;
        return pB - pA;
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title, 'tr-TR');
      }
      return new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt);
    });
  }, [books, searchQuery, selectedCategory, onlyFavorites, sortBy]);

  // Kitap ekleme veya düzenleme
  const handleSaveBook = (bookData) => {
    const now = new Date().toISOString();
    if (bookData.id) {
      setBooks((prev) =>
        prev.map((item) =>
          item.id === bookData.id
            ? { ...item, ...bookData, updatedAt: now }
            : item
        )
      );
      addToast(`"${bookData.title}" güncellendi.`);
    } else {
      const newBook = {
        ...bookData,
        id: `bk-${Date.now()}`,
        quotes: [],
        createdAt: now,
        updatedAt: now,
      };
      setBooks((prev) => [newBook, ...prev]);
      addToast(`"${newBook.title}" kitaplığa eklendi.`);
    }
    setFormModalState({ isOpen: false, book: null, defaultStatus: 'to-read' });
  };

  // Durum değiştirme (buton veya sürükle-bırak)
  const handleStatusChange = (bookId, nextStatus) => {
    const targetBook = books.find((b) => b.id === bookId);
    if (!targetBook || targetBook.status === nextStatus) return;

    const statusMeta = BOOK_STATUSES.find((s) => s.id === nextStatus);
    const now = new Date().toISOString();

    setBooks((prev) =>
      prev.map((book) => {
        if (book.id !== bookId) return book;
        let nextPage = book.currentPage;
        if (nextStatus === 'finished') {
          nextPage = book.totalPages;
        } else if (nextStatus === 'to-read') {
          nextPage = 0;
        } else if (nextStatus === 'reading' && nextPage >= book.totalPages) {
          nextPage = Math.max(1, Math.floor(book.totalPages / 2));
        }
        return {
          ...book,
          status: nextStatus,
          currentPage: nextPage,
          updatedAt: now,
        };
      })
    );

    addToast(
      `"${targetBook.title}" → ${statusMeta?.label || nextStatus} sütununa taşındı.`,
      'info'
    );
  };

  // Hızlı sayfa artırma (+15 syf)
  const handleQuickAddPages = (bookId, delta) => {
    const now = new Date().toISOString();
    let completedTitle = null;

    setBooks((prev) =>
      prev.map((book) => {
        if (book.id !== bookId) return book;
        const nextPage = Math.min(book.totalPages, (book.currentPage || 0) + delta);
        const reachedEnd = nextPage >= book.totalPages;
        if (reachedEnd && book.status !== 'finished') {
          completedTitle = book.title;
        }
        return {
          ...book,
          currentPage: nextPage,
          status: reachedEnd ? 'finished' : book.status,
          updatedAt: now,
        };
      })
    );

    if (completedTitle) {
      addToast(`Tebrikler! "${completedTitle}" tamamlandı ve Bitti sütununa taşındı.`);
    }
  };

  // Kaydırıcı ile sayfa güncelleme
  const handleUpdatePages = (bookId, nextPage) => {
    const now = new Date().toISOString();
    setBooks((prev) =>
      prev.map((book) => {
        if (book.id !== bookId) return book;
        const clamped = Math.max(0, Math.min(book.totalPages, nextPage));
        let nextStatus = book.status;
        if (clamped === book.totalPages) {
          nextStatus = 'finished';
        } else if (clamped === 0) {
          nextStatus = 'to-read';
        } else if (book.status !== 'reading') {
          nextStatus = 'reading';
        }
        return {
          ...book,
          currentPage: clamped,
          status: nextStatus,
          updatedAt: now,
        };
      })
    );
  };

  const handleToggleFavorite = (bookId) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId ? { ...book, favorite: !book.favorite } : book
      )
    );
  };

  const handleRatingChange = (bookId, rating) => {
    setBooks((prev) =>
      prev.map((book) => (book.id === bookId ? { ...book, rating } : book))
    );
  };

  const handleDeleteBook = (book) => {
    const confirmed = window.confirm(
      `"${book.title}" kitabını kitaplığından silmek istediğine emin misin?`
    );
    if (!confirmed) return;
    setBooks((prev) => prev.filter((item) => item.id !== book.id));
    if (selectedBookId === book.id) {
      setSelectedBookId(null);
    }
    addToast(`"${book.title}" kitaplıktan silindi.`, 'info');
  };

  const handleAddQuote = (bookId, quoteText) => {
    const now = new Date().toISOString();
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId
          ? {
              ...book,
              quotes: [...(book.quotes || []), quoteText],
              updatedAt: now,
            }
          : book
      )
    );
    addToast('Alıntı kaydedildi.');
  };

  const handleRemoveQuote = (bookId, quoteIndex) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId
          ? {
              ...book,
              quotes: (book.quotes || []).filter((_, idx) => idx !== quoteIndex),
            }
          : book
      )
    );
  };

  // JSON Dışa Aktar
  const handleExportJson = () => {
    const payload = {
      app: 'KitapRafı',
      exportedAt: new Date().toISOString(),
      yearlyGoal,
      books,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kitaprafi-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    addToast('Kitaplık verileri JSON olarak indirildi.');
  };

  // JSON İçe Aktar
  const handleImportJson = (file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const importedBooks = Array.isArray(parsed) ? parsed : parsed.books;
        if (!Array.isArray(importedBooks)) {
          throw new Error('Geçersiz dosya formatı');
        }
        const validBooks = importedBooks.filter(
          (item) => item && typeof item.title === 'string' && typeof item.author === 'string'
        );
        if (validBooks.length === 0) {
          throw new Error('Dosyada geçerli kitap kaydı bulunamadı');
        }
        setBooks(validBooks);
        if (parsed.yearlyGoal && Number(parsed.yearlyGoal) > 0) {
          setYearlyGoal(Number(parsed.yearlyGoal));
        }
        addToast(`${validBooks.length} kitap başarıyla içe aktarıldı.`);
      } catch {
        addToast('JSON dosyası okunamadı. Geçerli bir KitapRafı yedeği seçin.', 'error');
      }
    };
    reader.readAsText(file);
  };

  // Örnek Verileri Sıfırla
  const handleResetDemo = () => {
    const confirmed = window.confirm(
      'Mevcut kitaplığın örnek başlangıç kitaplarıyla değiştirilecek. Devam etmek istiyor musun?'
    );
    if (!confirmed) return;
    setBooks(INITIAL_BOOKS);
    setYearlyGoal(12);
    setSelectedBookId(null);
    addToast('Örnek kitaplık verileri geri yüklendi.', 'info');
  };

  const handleOpenAddModal = (defaultStatus = 'to-read') => {
    setFormModalState({ isOpen: true, book: null, defaultStatus });
  };

  const handleOpenEditModal = (book) => {
    setSelectedBookId(null);
    setFormModalState({ isOpen: true, book, defaultStatus: book.status });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Tümü');
    setOnlyFavorites(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        theme={theme}
        onToggleTheme={() => {
          const next = theme === 'dark' ? 'light' : 'dark';
          setThemeOverride(null);
          setStoredTheme(next);
        }}
        onOpenAddModal={handleOpenAddModal}
        showAnalytics={showAnalytics}
        onToggleAnalytics={() => setShowAnalytics((prev) => !prev)}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onResetDemo={handleResetDemo}
      />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
        {/* Üst Özet İstatistikler & Yıllık Hedef */}
        <StatsDashboard
          books={books}
          yearlyGoal={yearlyGoal}
          onUpdateGoal={(nextGoal) => {
            setYearlyGoal(nextGoal);
            addToast(`Yıllık okuma hedefi ${nextGoal} kitap olarak güncellendi.`);
          }}
          showAnalytics={showAnalytics}
        />

        {/* Arama, Filtre & Görünüm Çubuğu */}
        <Toolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onlyFavorites={onlyFavorites}
          onToggleFavorites={() => setOnlyFavorites((prev) => !prev)}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          filteredCount={filteredBooks.length}
          totalCount={books.length}
          onClearFilters={handleClearFilters}
        />

        {/* Ana Görünüm: Kanban Panosu veya Liste */}
        {viewMode === 'kanban' ? (
          <KanbanBoard
            books={filteredBooks}
            onSelectBook={(book) => setSelectedBookId(book.id)}
            onStatusChange={handleStatusChange}
            onToggleFavorite={handleToggleFavorite}
            onQuickAddPages={handleQuickAddPages}
            onRatingChange={handleRatingChange}
            onOpenAddModal={handleOpenAddModal}
          />
        ) : (
          <BookListView
            books={filteredBooks}
            onSelectBook={(book) => setSelectedBookId(book.id)}
            onEditBook={handleOpenEditModal}
            onDeleteBook={handleDeleteBook}
            onStatusChange={handleStatusChange}
            onToggleFavorite={handleToggleFavorite}
            onRatingChange={handleRatingChange}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-stone-200/80 bg-white/60 py-5 dark:border-slate-800/80 dark:bg-[#12151f]/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-stone-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
            <span>
              <strong>KitapRafı</strong> — React, Vite &amp; Tailwind CSS ile yapay zeka destekli geliştirildi.
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <HardDrive className="h-3.5 w-3.5 text-emerald-500" />
            <span>Veriler tarayıcının LocalStorage alanında güvenle saklanır.</span>
          </p>
        </div>
      </footer>

      {/* Kitap Ekle / Düzenle Modalı */}
      <BookFormModal
        isOpen={formModalState.isOpen}
        initialBook={formModalState.book}
        defaultStatus={formModalState.defaultStatus}
        onClose={() =>
          setFormModalState({ isOpen: false, book: null, defaultStatus: 'to-read' })
        }
        onSave={handleSaveBook}
      />

      {/* Kitap Detay & Alıntılar Modalı */}
      <BookDetailModal
        book={selectedBook}
        onClose={() => setSelectedBookId(null)}
        onEdit={handleOpenEditModal}
        onDelete={handleDeleteBook}
        onStatusChange={handleStatusChange}
        onUpdatePages={handleUpdatePages}
        onRatingChange={handleRatingChange}
        onToggleFavorite={handleToggleFavorite}
        onAddQuote={handleAddQuote}
        onRemoveQuote={handleRemoveQuote}
      />

      {/* Bildirimler */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
