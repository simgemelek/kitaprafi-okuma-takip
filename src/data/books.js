export const BOOK_STATUSES = [
  {
    id: 'to-read',
    label: 'Okunacak',
    shortLabel: 'Okunacak',
    description: 'Sırada bekleyen ve keşfetmek istediğin kitaplar',
    accentBg: 'bg-amber-50 dark:bg-amber-500/10',
    accentBorder: 'border-amber-200/80 dark:border-amber-500/25',
    badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
    dotColor: 'bg-amber-500',
    ringColor: 'ring-amber-400/50',
  },
  {
    id: 'reading',
    label: 'Okunuyor',
    shortLabel: 'Okunuyor',
    description: 'Şu anda aktif olarak okuduğun kitaplar',
    accentBg: 'bg-indigo-50 dark:bg-indigo-500/10',
    accentBorder: 'border-indigo-200/80 dark:border-indigo-500/25',
    badgeBg: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300',
    dotColor: 'bg-indigo-500',
    ringColor: 'ring-indigo-400/50',
  },
  {
    id: 'finished',
    label: 'Bitti',
    shortLabel: 'Bitti',
    description: 'Tamamlanan kitaplar, puanlar ve alıntılar',
    accentBg: 'bg-emerald-50 dark:bg-emerald-500/10',
    accentBorder: 'border-emerald-200/80 dark:border-emerald-500/25',
    badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
    dotColor: 'bg-emerald-500',
    ringColor: 'ring-emerald-400/50',
  },
];

export const CATEGORIES = [
  {
    name: 'Roman',
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
    bar: 'bg-rose-500',
  },
  {
    name: 'Bilim Kurgu',
    badge: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300',
    bar: 'bg-violet-500',
  },
  {
    name: 'Kişisel Gelişim',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    bar: 'bg-emerald-500',
  },
  {
    name: 'Teknoloji',
    badge: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
    bar: 'bg-sky-500',
  },
  {
    name: 'Felsefe',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
    bar: 'bg-amber-500',
  },
  {
    name: 'Tarih',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300',
    bar: 'bg-orange-500',
  },
  {
    name: 'Polisiye',
    badge: 'bg-slate-200 text-slate-700 dark:bg-slate-500/25 dark:text-slate-300',
    bar: 'bg-slate-500',
  },
  {
    name: 'Biyografi',
    badge: 'bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300',
    bar: 'bg-teal-500',
  },
];

export const COVER_THEMES = [
  { id: 'indigo', label: 'Gece Mavisi', gradient: 'from-indigo-600 via-indigo-700 to-slate-900' },
  { id: 'crimson', label: 'Bordo Klasik', gradient: 'from-rose-600 via-red-700 to-rose-950' },
  { id: 'emerald', label: 'Zümrüt Orman', gradient: 'from-emerald-600 via-teal-700 to-emerald-950' },
  { id: 'amber', label: 'Kehribar', gradient: 'from-amber-500 via-orange-600 to-amber-900' },
  { id: 'violet', label: 'Lavanta', gradient: 'from-violet-600 via-purple-700 to-indigo-950' },
  { id: 'ocean', label: 'Okyanus', gradient: 'from-sky-500 via-blue-700 to-slate-900' },
  { id: 'terracotta', label: 'Terrakota', gradient: 'from-orange-500 via-rose-700 to-stone-900' },
  { id: 'graphite', label: 'Grafit', gradient: 'from-stone-600 via-zinc-700 to-neutral-950' },
];

export function getCategoryStyle(categoryName) {
  return (
    CATEGORIES.find((cat) => cat.name === categoryName) || {
      name: categoryName,
      badge: 'bg-stone-100 text-stone-700 dark:bg-stone-700 dark:text-stone-200',
      bar: 'bg-stone-500',
    }
  );
}

export function getCoverGradient(themeId) {
  return (
    COVER_THEMES.find((theme) => theme.id === themeId)?.gradient ||
    COVER_THEMES[0].gradient
  );
}

export const INITIAL_BOOKS = [
  {
    id: 'bk-1',
    title: 'Kürk Mantolu Madonna',
    author: 'Sabahattin Ali',
    category: 'Roman',
    status: 'finished',
    totalPages: 160,
    currentPage: 160,
    rating: 5,
    favorite: true,
    coverTheme: 'crimson',
    coverUrl: '',
    year: 1943,
    notes:
      'İnsan ruhunun derinliklerini, yalnızlığı ve içsel çatışmaları benzersiz bir incelikle anlatan unutulmaz bir başyapıt.',
    quotes: [
      'Dünyanın en basit, en zavallı, hatta en ahmak adamı bile, insanı hayretten hayrete düşürecek ne müthiş ve karışık bir ruha maliktir.',
    ],
    createdAt: '2026-09-12T10:00:00.000Z',
    updatedAt: '2026-10-02T18:30:00.000Z',
  },
  {
    id: 'bk-2',
    title: 'Atomik Alışkanlıklar',
    author: 'James Clear',
    category: 'Kişisel Gelişim',
    status: 'finished',
    totalPages: 352,
    currentPage: 352,
    rating: 5,
    favorite: true,
    coverTheme: 'amber',
    coverUrl: '',
    year: 2018,
    notes:
      'Her gün %1 daha iyi olmanın bileşik etkisi. Hedeflerden çok sistemlere odaklanmak sürdürülebilir gelişim sağlıyor.',
    quotes: [
      'Hedeflerinizin seviyesine yükselmezsiniz, sistemlerinizin seviyesine düşersiniz.',
    ],
    createdAt: '2026-10-05T09:15:00.000Z',
    updatedAt: '2026-10-28T20:10:00.000Z',
  },
  {
    id: 'bk-3',
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'Bilim Kurgu',
    status: 'reading',
    totalPages: 712,
    currentPage: 445,
    rating: 5,
    favorite: true,
    coverTheme: 'terracotta',
    coverUrl: '',
    year: 1965,
    notes:
      'Arrakis gezegeninin ekolojisi, siyaseti ve Paul Atreides karakterinin dönüşümü büyüleyici bir dünya kurgusu sunuyor.',
    quotes: ['Korku aklın katilidir.'],
    createdAt: '2026-11-01T14:20:00.000Z',
    updatedAt: '2026-12-06T21:45:00.000Z',
  },
  {
    id: 'bk-4',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Teknoloji',
    status: 'reading',
    totalPages: 464,
    currentPage: 210,
    rating: 4,
    favorite: false,
    coverTheme: 'ocean',
    coverUrl: '',
    year: 2008,
    notes:
      'Anlamlı isimlendirme, küçük ve tek sorumluluklu fonksiyonlar yazma prensipleri React projelerinde de doğrudan uygulanabilir.',
    quotes: ['Temiz kod, her zaman ona değer veren biri tarafından yazılmış gibi görünür.'],
    createdAt: '2026-11-14T11:30:00.000Z',
    updatedAt: '2026-12-07T16:00:00.000Z',
  },
  {
    id: 'bk-5',
    title: 'Saatleri Ayarlama Enstitüsü',
    author: 'Ahmet Hamdi Tanpınar',
    category: 'Roman',
    status: 'to-read',
    totalPages: 382,
    currentPage: 0,
    rating: 0,
    favorite: false,
    coverTheme: 'indigo',
    coverUrl: '',
    year: 1961,
    notes:
      'Doğu ile Batı arasında kalmış modernleşme sürecine ironik ve derinlikli bir bakış. Kış okuma listesinin ilk sırasında.',
    quotes: [],
    createdAt: '2026-11-22T08:40:00.000Z',
    updatedAt: '2026-11-22T08:40:00.000Z',
  },
  {
    id: 'bk-6',
    title: 'Kendime Düşünceler',
    author: 'Marcus Aurelius',
    category: 'Felsefe',
    status: 'to-read',
    totalPages: 208,
    currentPage: 0,
    rating: 0,
    favorite: true,
    coverTheme: 'graphite',
    coverUrl: '',
    year: 180,
    notes: 'Stoacı felsefenin temel metinlerinden biri. Her sabah birkaç sayfa okuyup not almayı planlıyorum.',
    quotes: [],
    createdAt: '2026-11-29T19:10:00.000Z',
    updatedAt: '2026-11-29T19:10:00.000Z',
  },
  {
    id: 'bk-7',
    title: 'Sapiens: İnsan Türünün Kısa Bir Tarihi',
    author: 'Yuval Noah Harari',
    category: 'Tarih',
    status: 'finished',
    totalPages: 412,
    currentPage: 412,
    rating: 4,
    favorite: false,
    coverTheme: 'emerald',
    coverUrl: '',
    year: 2011,
    notes:
      'Bilişsel, Tarım ve Bilimsel Devrim ekseninde insanlık tarihini akıcı bir dille ele alıyor.',
    quotes: ['Tarih, birkaç kişinin değil, ortak mitlere inanan milyonların hikayesidir.'],
    createdAt: '2026-08-18T13:00:00.000Z',
    updatedAt: '2026-09-10T17:20:00.000Z',
  },
];
