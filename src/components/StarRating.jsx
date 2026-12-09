import { Star } from 'lucide-react';

export default function StarRating({
  value = 0,
  onChange,
  size = 'sm',
  interactive = false,
}) {
  const iconSize = size === 'lg' ? 'h-5 w-5' : 'h-3.5 w-3.5';

  return (
    <div
      className="inline-flex items-center gap-0.5"
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={`5 üzerinden ${value} puan`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= value;
        if (!interactive) {
          return (
            <Star
              key={star}
              className={`${iconSize} ${
                filled
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-stone-300 dark:text-slate-600'
              }`}
            />
          );
        }

        return (
          <button
            key={star}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange?.(star === value ? 0 : star);
            }}
            className="rounded p-0.5 transition-transform hover:scale-115 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            title={`${star} yıldız ver`}
            aria-label={`${star} yıldız`}
          >
            <Star
              className={`${iconSize} transition-colors ${
                filled
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-stone-300 hover:text-amber-300 dark:text-slate-600 dark:hover:text-amber-300'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
