import { Heart } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { Language, SortOption } from '../types';

interface SortBarProps {
  t: TranslationDict;
  lang: Language;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalFound: number;
  favoritesCount: number;
}

export function SortBar({
  t,
  lang,
  sortBy,
  onSortChange,
  totalFound,
  favoritesCount,
}: SortBarProps) {
  const isRtl = lang === 'ar';

  return (
    <div
      className={`flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs ${
        isRtl ? 'text-right' : 'text-left'
      }`}
    >
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{t.sortTitle}</h2>
        <p className="text-xs text-slate-400 mt-0.5">{t.sortSubtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-400">{t.sortByLabel}</span>

        <button
          type="button"
          onClick={() => onSortChange('default')}
          className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            sortBy === 'default'
              ? 'bg-amber-500 text-slate-950 shadow-sm font-extrabold'
              : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          {t.sortDefault}
        </button>

        <button
          type="button"
          onClick={() => onSortChange('rating')}
          className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            sortBy === 'rating'
              ? 'bg-amber-500 text-slate-950 shadow-sm font-extrabold'
              : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          {t.sortRating}
        </button>

        <button
          type="button"
          onClick={() => onSortChange('distance')}
          className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            sortBy === 'distance'
              ? 'bg-amber-500 text-slate-950 shadow-sm font-extrabold'
              : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          {t.sortDistance}
        </button>

        <button
          type="button"
          onClick={() => onSortChange('favorites')}
          className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
            sortBy === 'favorites'
              ? 'bg-amber-500 text-slate-950 shadow-sm font-extrabold'
              : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${sortBy === 'favorites' ? 'fill-slate-950' : ''}`} />
          <span>{t.sortFavorites}</span>
          {favoritesCount > 0 && (
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-500 text-white">
              {favoritesCount}
            </span>
          )}
        </button>

        <div className="text-xs font-bold text-slate-500 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800/85">
          <span>{t.foundPrefix}</span>
          <strong className="text-amber-600 text-sm font-extrabold">{totalFound}</strong>
        </div>
      </div>
    </div>
  );
}
