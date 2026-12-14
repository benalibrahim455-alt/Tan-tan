import {
  BarChart2,
  Download,
  Globe,
  LogIn,
  Mic,
  Moon,
  Search,
  Siren,
  Sun,
  UserCheck,
} from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { Language, UserAccount } from '../types';

interface HeaderProps {
  t: TranslationDict;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isListening: boolean;
  onVoiceSearch: () => void;
  isOnline: boolean;
  isInstallable: boolean;
  onInstallApp: () => void;
  currentUser: UserAccount | null;
  onOpenEmergency: () => void;
  onOpenAdmin: () => void;
  onOpenAuth: () => void;
  onOpenAddService: () => void;
  onOpenDashboard: () => void;
}

export function Header({
  t,
  lang,
  onChangeLang,
  isDark,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  isListening,
  onVoiceSearch,
  isOnline,
  isInstallable,
  onInstallApp,
  currentUser,
  onOpenEmergency,
  onOpenAdmin,
  onOpenAuth,
  onOpenAddService,
  onOpenDashboard,
}: HeaderProps) {
  const isRtl = lang === 'ar';

  return (
    <header className="relative z-50 border-b px-4 py-3 shadow-md transition-smooth glass-header">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 dark:bg-[#1a1a1c] border-2 border-amber-500/80 rounded-xl flex items-center justify-center text-amber-500 font-heading font-black text-sm shadow-md shadow-amber-500/15 shrink-0 hover:scale-105 transition-smooth">
              TS
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-base font-black tracking-tight text-slate-950 dark:text-white leading-none">
                  Tan-Tan <span className="text-amber-500 font-black">Service</span>
                </h1>
                <div
                  className={`w-2 h-2 rounded-full shadow-xs shrink-0 animate-pulse ${
                    isOnline ? 'bg-emerald-500 shadow-emerald-500/50' : 'bg-amber-500 shadow-amber-500/50'
                  }`}
                  title={isOnline ? t.onlineTooltip : t.offlineTooltip}
                />
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold tracking-wider leading-none mt-1.5 block">
                {t.headerSubtitle}
              </span>
            </div>
          </div>
        </div>

        <div className="relative w-full md:max-w-md">
          <input
            placeholder={t.searchPlaceholderHeader}
            className="w-full bg-slate-100/50 dark:bg-[#1e1e1f] border border-slate-200/50 dark:border-[#2d2d31]/50 rounded-xl px-10 py-2.5 text-xs font-bold focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-smooth placeholder:text-slate-400 text-slate-900 dark:text-white"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{ direction: isRtl ? 'rtl' : 'ltr' }}
          />
          <Search
            className={`absolute ${
              isRtl ? 'left-3' : 'right-3'
            } top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none`}
          />
          <div
            className={`flex items-center absolute ${
              isRtl ? 'right-3' : 'left-3'
            } top-1/2 -translate-y-1/2`}
          >
            <button
              type="button"
              onClick={onVoiceSearch}
              className={`p-1.5 rounded-lg transition-all duration-300 flex items-center justify-center cursor-pointer ${
                isListening
                  ? 'text-rose-500 bg-rose-500/10 animate-pulse'
                  : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={t.voiceSearchTitle}
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-end">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onOpenEmergency}
              className="p-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl transition-smooth cursor-pointer shadow-md shadow-rose-600/15 active:scale-95 flex items-center gap-1.5 animate-pulse-slow"
              title={t.emergencyBtn}
            >
              <Siren className="w-3.5 h-3.5 text-white animate-pulse" />
              <span className="text-[10px] font-black">{t.emergencyBtn}</span>
            </button>

            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#1e1e21] px-2.5 py-2 rounded-xl border border-slate-200/40 dark:border-[#2d2d31]/50 shadow-xs">
              <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-[#888888]" />
              <select
                value={lang}
                onChange={(e) => onChangeLang(e.target.value as Language)}
                className="bg-transparent text-slate-700 dark:text-[#cbd5e1] text-xs font-bold focus:outline-none cursor-pointer border-none outline-none"
                aria-label="Language"
              >
                <option value="ar" className="text-slate-900 bg-white dark:text-slate-100 dark:bg-[#1a1a1a]">
                  العربية (Arabic)
                </option>
                <option value="fr" className="text-slate-900 bg-white dark:text-slate-100 dark:bg-[#1a1a1a]">
                  Français (French)
                </option>
                <option value="en" className="text-slate-900 bg-white dark:text-slate-100 dark:bg-[#1a1a1a]">
                  English (English)
                </option>
                <option value="es" className="text-slate-900 bg-white dark:text-slate-100 dark:bg-[#1a1a1a]">
                  Español (Spanish)
                </option>
              </select>
            </div>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="p-2.5 bg-slate-100 dark:bg-[#1e1e21] hover:bg-orange-500/10 dark:hover:bg-[#2a2a2e]/80 border border-slate-200/40 dark:border-[#2d2d31]/50 hover:border-orange-500/30 text-slate-700 dark:text-slate-200 hover:text-orange-600 rounded-xl transition-smooth cursor-pointer shadow-xs active:scale-95 flex items-center gap-1.5"
              title={t.adminBtn}
            >
              <BarChart2 className="w-3.5 h-3.5 text-orange-500" />
              <span className="text-[10px] font-bold hidden sm:inline">{t.adminBtn}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2.5 bg-slate-100 dark:bg-[#1e1e21] hover:bg-slate-200 dark:hover:bg-[#2a2a2e] border border-slate-200/40 dark:border-[#2d2d31]/50 text-slate-700 dark:text-slate-200 rounded-xl transition-smooth cursor-pointer shadow-xs active:scale-95"
              title={isDark ? t.themeLightTitle : t.themeDarkTitle}
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-slate-700" />
              )}
            </button>

            {isInstallable && (
              <button
                type="button"
                onClick={onInstallApp}
                className="p-2.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-600 dark:text-amber-400 rounded-xl transition-smooth cursor-pointer shadow-xs active:scale-95 flex items-center gap-1.5"
                title={t.installApp}
              >
                <Download className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold hidden lg:inline">{t.installApp}</span>
              </button>
            )}

            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#1a1a1a] p-1 rounded-xl border border-slate-200/40 dark:border-[#2d2d2d]">
              {currentUser ? (
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="flex items-center gap-1.5 bg-slate-900 dark:bg-[#1e1e21] hover:bg-slate-800 dark:hover:bg-[#2a2a2e] text-white font-bold text-[10px] px-3.5 py-2 rounded-xl transition-smooth cursor-pointer border border-amber-500/40"
                >
                  <UserCheck className="w-3 h-3 text-emerald-400" />
                  <span>
                    {currentUser.name.split(' ')[0]} ({currentUser.role === 'worker' ? 'عامل' : 'زبون'})
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="flex items-center gap-1.5 bg-slate-900 dark:bg-[#1e1e21] hover:bg-slate-800 dark:hover:bg-[#2a2a2e] text-white font-bold text-[10px] px-3.5 py-2 rounded-xl transition-smooth cursor-pointer border border-transparent dark:border-[#2a2a2d]/80"
                >
                  <LogIn className="w-3 h-3 text-amber-500" />
                  <span>{t.authBtn}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenAddService}
                className="bg-orange-600 hover:bg-orange-500 text-white font-black text-[10px] px-4 py-2 rounded-xl transition-smooth cursor-pointer shadow-md shadow-orange-600/10 hover:shadow-lg hover:shadow-orange-600/20"
              >
                {t.addServiceBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
