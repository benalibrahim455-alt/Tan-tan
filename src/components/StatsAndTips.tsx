import { Lightbulb, RefreshCw, Send, Sparkle, User } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { Language } from '../types';

interface StatsAndTipsProps {
  t: TranslationDict;
  lang: Language;
  providerCount: number;
  interactionsCount: number;
  dailyVisitsCount: number;
  currentTip: string;
  onNextTip: () => void;
}

export function StatsAndTips({
  t,
  lang,
  providerCount,
  interactionsCount,
  dailyVisitsCount,
  currentTip,
  onNextTip,
}: StatsAndTipsProps) {
  const isRtl = lang === 'ar';

  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl border border-slate-100 dark:border-[#2d2d31]/50 p-6 flex items-center justify-between shadow-xs relative overflow-hidden group hover:border-orange-500/30 transition-smooth">
          <div className="space-y-1">
            <span className={`text-xs text-slate-400 dark:text-slate-500 font-bold block ${isRtl ? 'text-right' : 'text-left'}`}>
              {t.stat1Label}
            </span>
            <div className={`flex items-baseline gap-1.5 justify-start ${isRtl ? 'direction-rtl' : ''}`}>
              <span className="text-3xl font-black text-slate-900 dark:text-white transition-all duration-500">
                {providerCount}
              </span>
              <span className="text-xs font-extrabold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                {t.stat1Badge}
              </span>
            </div>
            <span className={`text-[10px] text-slate-400 dark:text-slate-500 block ${isRtl ? 'text-right' : 'text-left'}`}>
              {t.stat1Sub}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold shrink-0">
            <User className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card rounded-2xl border border-slate-100 dark:border-[#2d2d31]/50 p-6 flex items-center justify-between shadow-xs relative overflow-hidden group hover:border-orange-500/30 transition-smooth">
          <div className="space-y-1">
            <span className={`text-xs text-slate-400 dark:text-slate-500 font-bold block ${isRtl ? 'text-right' : 'text-left'}`}>
              {t.stat2Label}
            </span>
            <div className={`flex items-baseline gap-1.5 justify-start ${isRtl ? 'direction-rtl' : ''}`}>
              <span className="text-3xl font-black text-slate-900 dark:text-white transition-all duration-500">
                {interactionsCount}
              </span>
              <span className="text-xs font-extrabold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                {t.stat2Badge}
              </span>
            </div>
            <span className={`text-[10px] text-slate-400 dark:text-slate-500 block font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
              {t.stat2Sub}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold shrink-0">
            <Send className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card rounded-2xl border border-slate-100 dark:border-[#2d2d31]/50 p-6 flex items-center justify-between shadow-xs relative overflow-hidden group hover:border-orange-500/30 transition-smooth">
          <div className="space-y-1">
            <span className={`text-xs text-slate-400 dark:text-slate-500 font-bold block ${isRtl ? 'text-right' : 'text-left'}`}>
              {t.stat3Label}
            </span>
            <div className={`flex items-baseline gap-1.5 justify-start ${isRtl ? 'direction-rtl' : ''}`}>
              <span className="text-3xl font-black text-slate-900 dark:text-white transition-all duration-500">
                {dailyVisitsCount}
              </span>
              <span className="text-xs font-extrabold text-amber-600 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                {t.stat3Badge}
              </span>
            </div>
            <span className={`text-[10px] text-slate-400 dark:text-slate-500 block ${isRtl ? 'text-right' : 'text-left'}`}>
              {t.stat3Sub}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold shrink-0">
            <Sparkle className="w-6 h-6 animate-spin-slow" />
          </div>
        </div>
      </section>

      <div
        className={`bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 dark:border-amber-500/10 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs animate-in fade-in duration-300 text-slate-800 dark:text-slate-200 ${
          isRtl ? 'text-right' : 'text-left'
        }`}
        style={{ direction: isRtl ? 'rtl' : 'ltr' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 shrink-0 bg-amber-500 text-slate-950 rounded-xl flex items-center justify-center shadow-sm shadow-amber-500/10">
            <Lightbulb className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 block mb-0.5">
              {t.dailyTipTitle}
            </span>
            <p className="text-xs md:text-sm font-semibold leading-relaxed">{currentTip}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onNextTip}
          className="btn-scale-down p-2 hover:bg-amber-500/10 dark:hover:bg-amber-500/15 text-amber-600 dark:text-amber-400 rounded-xl transition-all cursor-pointer border border-transparent hover:border-amber-500/20 flex items-center gap-1 shrink-0 text-xs font-bold"
          title={t.anotherTip}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t.anotherTip}</span>
        </button>
      </div>
    </>
  );
}
