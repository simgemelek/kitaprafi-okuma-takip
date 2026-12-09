import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { getCoverGradient } from '../data/books';

const SIZE_CLASSES = {
  sm: 'w-11 h-16 rounded-md text-[10px]',
  md: 'w-[70px] h-[102px] rounded-lg text-xs',
  lg: 'w-28 h-40 rounded-xl text-sm',
};

export default function BookCover({
  title,
  author,
  coverTheme = 'indigo',
  coverUrl = '',
  size = 'md',
}) {
  const [imgError, setImgError] = useState(false);
  const gradient = getCoverGradient(coverTheme);
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  if (coverUrl && !imgError) {
    return (
      <div
        className={`${sizeClass} relative shrink-0 overflow-hidden book-spine-effect bg-stone-200 dark:bg-slate-800`}
      >
        <img
          src={coverUrl}
          alt={`${title} kapağı`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/25 to-transparent" />
      </div>
    );
  }

  const initials = title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || '')
    .join('');

  return (
    <div
      className={`${sizeClass} relative shrink-0 overflow-hidden bg-gradient-to-br ${gradient} text-white book-spine-effect flex flex-col justify-between p-2 select-none`}
      aria-label={`${title} kitap kapağı`}
    >
      {/* Sol cilt çizgisi */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-black/20 border-r border-white/15" />

      {/* Dekoratif ışık yansıması */}
      <div className="pointer-events-none absolute -right-4 -top-4 h-12 w-12 rounded-full bg-white/10 blur-md" />

      {size === 'sm' ? (
        <div className="relative z-10 flex h-full w-full items-center justify-center pl-1 font-display font-bold tracking-tight text-white/95">
          {initials || <BookOpen className="h-4 w-4" />}
        </div>
      ) : (
        <>
          <div className="relative z-10 pl-1.5 pr-0.5">
            <span className="inline-block h-0.5 w-4 rounded-full bg-white/50 mb-1" />
            <p
              lang="tr"
              className={`font-display font-bold break-words hyphens-auto text-white/95 ${
                size === 'lg'
                  ? 'line-clamp-4 text-[13px] leading-snug'
                  : 'line-clamp-4 text-[9.5px] leading-[1.22]'
              }`}
            >
              {title}
            </p>
          </div>
          <p
            className={`relative z-10 pl-1.5 truncate text-white/75 ${
              size === 'lg' ? 'text-[10.5px]' : 'text-[8.5px]'
            }`}
          >
            {author}
          </p>
        </>
      )}
    </div>
  );
}
