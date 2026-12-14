import {
  Coffee,
  Droplet,
  Grid3x3,
  Hammer,
  Hotel,
  Scissors,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { CATEGORY_ORDER } from '../data/providers';
import { CATEGORY_LABELS, TranslationDict } from '../data/translations';
import { CategoryId, Language } from '../types';

interface CategoryBarProps {
  t: TranslationDict;
  lang: Language;
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
}

export function getCategoryIcon(cat: CategoryId, className = 'w-4 h-4') {
  switch (cat) {
    case 'all':
      return <Grid3x3 className={className} />;
    case 'mechanics':
      return <Wrench className={className} />;
    case 'carpentry':
      return <Hammer className={className} />;
    case 'electricity':
      return <Zap className={className} />;
    case 'plumbing':
      return <Droplet className={className} />;
    case 'tailoring':
      return <Scissors className={className} />;
    case 'painting':
      return <Wrench className={className} />;
    case 'materials':
      return <Wrench className={className} />;
    case 'hotels':
      return <Hotel className={className} />;
    case 'cafes':
      return <Coffee className={className} />;
    default:
      return <Wrench className={className} />;
  }
}

export function CategoryBar({ t, lang, selectedCategory, onSelectCategory }: CategoryBarProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between flex-row">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
          <span>{t.categoriesTitle}</span>
          <Sparkles className="w-4 h-4 text-amber-500" />
        </h2>
        <span className="text-xs text-slate-400 font-medium">{t.categoriesSubtitle}</span>
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-none scroll-smooth">
        {CATEGORY_ORDER.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`flex items-center gap-2 shrink-0 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-900 dark:bg-[#1e2433] text-white shadow-lg shadow-slate-900/15 scale-[1.02] border border-amber-500/30'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 hover:border-slate-200 shadow-sm'
              }`}
            >
              <span className={isActive ? 'text-amber-400' : 'text-slate-500'}>
                {getCategoryIcon(cat, 'w-4 h-4')}
              </span>
              <span>{CATEGORY_LABELS[cat][lang]}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
