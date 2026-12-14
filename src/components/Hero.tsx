import { CirclePlus, MapPin, Mic, Search, Sparkles } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { Language } from '../types';

interface HeroProps {
  t: TranslationDict;
  lang: Language;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isListening: boolean;
  onVoiceSearch: () => void;
  onOpenAddService: () => void;
  providerCount: number;
}

export function Hero({
  t,
  lang,
  searchQuery,
  onSearchChange,
  isListening,
  onVoiceSearch,
  onOpenAddService,
  providerCount,
}: HeroProps) {
  const isRtl = lang === 'ar';

  return (
    <div className="relative bg-gradient-to-b from-amber-900 via-amber-950 to-slate-900 text-white overflow-hidden py-12 md:py-20 px-4">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="#F59E0B"
            d="M0,160 C240,280 480,200 720,240 C960,280 1200,160 1440,240 L1440,320 L0,320 Z"
          />
          <path
            fill="#D97706"
            d="M0,80 C360,180 720,100 1080,200 C1260,250 1380,280 1440,300 L1440,320 L0,320 Z"
          />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-medium mb-6 border border-amber-500/30 backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.heroBadge}</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-amber-50">
          {t.heroTitleStart}
          <span className="text-amber-400">{t.heroTitleHighlight}</span>
        </h1>

        <p className="text-slate-300 text-base md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
          {t.heroSubtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-8 relative">
          <div className="relative flex-1">
            <span
              className={`absolute inset-y-0 ${
                isRtl ? 'right-0 pr-4' : 'left-0 pl-4'
              } flex items-center text-slate-400 pointer-events-none`}
            >
              <Search className="w-5 h-5" />
            </span>
            <input
              placeholder={t.heroSearchPlaceholder}
              className={`w-full py-3.5 pr-12 pl-12 ${
                isRtl ? 'text-right' : 'text-left'
              } bg-white/95 text-slate-950 rounded-xl placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xl text-base transition-all`}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <div
              className={`flex items-center absolute ${
                isRtl ? 'left-3' : 'right-3'
              } top-1/2 -translate-y-1/2`}
            >
              <button
                type="button"
                onClick={onVoiceSearch}
                className={`p-1.5 rounded-lg transition-all duration-300 flex items-center justify-center cursor-pointer ${
                  isListening
                    ? 'text-rose-500 bg-rose-500/10 animate-pulse'
                    : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100'
                }`}
                title={t.voiceSearchTitle}
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAddService}
            className="flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-extrabold px-6 py-3.5 rounded-xl shadow-xl hover:shadow-orange-600/20 active:scale-[0.98] cursor-pointer transition-smooth"
          >
            <CirclePlus className="w-5 h-5 text-white" />
            <span>{t.heroAddCraftBtn}</span>
          </button>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 text-xs md:text-sm text-slate-400">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t.heroRegion}</span>
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div>
            <span>{t.heroRegisteredPrefix}</span>
            <strong className="text-amber-300 text-sm font-bold bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/20">
              {providerCount} {t.heroProvidersUnit}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
