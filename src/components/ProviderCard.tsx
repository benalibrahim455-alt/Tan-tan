import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Flag,
  Heart,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  QrCode,
  Share2,
  Siren,
  Sparkles,
  Star,
} from 'lucide-react';
import { CATEGORY_LABELS, TranslationDict } from '../data/translations';
import { Language, ServiceProvider } from '../types';
import { getCategoryIcon } from './CategoryBar';

interface ProviderCardProps {
  provider: ServiceProvider;
  t: TranslationDict;
  lang: Language;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onCopyPhone: (phone: string, name: string) => void;
  onOpenDetails: (provider: ServiceProvider) => void;
  onOpenQR: (provider: ServiceProvider) => void;
  onOpenReport: (provider: ServiceProvider) => void;
  onInteraction: () => void;
  onToast: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
}

export function ProviderCard({
  provider,
  t,
  lang,
  isFavorite,
  onToggleFavorite,
  onCopyPhone,
  onOpenDetails,
  onOpenQR,
  onOpenReport,
  onInteraction,
  onToast,
}: ProviderCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const isRtl = lang === 'ar';
  const waMessage = encodeURIComponent(
    `مرحباً، رأيت خدمتك في موقع Tan-Tan Service وأريد الاستفسار عن: ${provider.name}`
  );
  const waHref = `https://wa.me/${provider.whatsapp}?text=${waMessage}`;
  const mapHref = provider.coords
    ? `https://www.google.com/maps/search/?api=1&query=${provider.coords}`
    : null;

  const handleShare = async () => {
    onInteraction();
    const shareText = `${provider.name} - ${provider.categoryLabel}\n📍 ${provider.location}\n📞 ${provider.phone}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${provider.name} | Tan-Tan Service`,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to popover menu if cancelled or unsupported
      }
    }
    setShareOpen((prev) => !prev);
  };

  const handleCopyShareCard = async () => {
    const shareText = `${provider.name} (${CATEGORY_LABELS[provider.category]?.[lang] || provider.categoryLabel})\n📍 ${provider.location}\n📞 ${provider.phone}\n🌐 ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(shareText);
      onToast('success', 'تم نسخ بطاقة الحرفي للمشاركة بنجاح');
    } catch {
      onToast('info', shareText);
    }
    setShareOpen(false);
  };

  const handleWhatsAppShare = () => {
    const shareText = encodeURIComponent(
      `أنصحك بالتعامل مع: *${provider.name}* (${provider.categoryLabel})\n📍 ${provider.location}\n📞 ${provider.phone}`
    );
    window.open(`https://wa.me/?text=${shareText}`, '_blank', 'noopener,noreferrer');
    setShareOpen(false);
  };

  return (
    <div
      className={`glass-card rounded-2xl shadow-xs hover:shadow-xl transition-smooth hover:-translate-y-1.5 overflow-hidden flex flex-col h-full group relative ${
        isRtl ? 'text-right' : 'text-left'
      } ${provider.heritage ? 'heritage-card' : ''}`}
    >
      <div className="relative h-48 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 animate-pulse flex items-center justify-center">
            <span className="text-xs text-slate-400 dark:text-slate-500 font-bold">
              جاري تحميل الصورة...
            </span>
          </div>
        )}

        {imgError ? (
          <div className="w-full h-full bg-gradient-to-br from-amber-900/90 via-slate-900 to-slate-950 flex flex-col items-center justify-center gap-2 text-amber-400">
            {getCategoryIcon(provider.category, 'w-10 h-10')}
            <span className="text-xs font-bold text-slate-200 px-3 text-center">
              {provider.name}
            </span>
          </div>
        ) : (
          <img
            alt={provider.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              setImgLoaded(true);
            }}
            className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ${
              imgLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
            }`}
            src={provider.image}
          />
        )}

        <div className="absolute top-3 left-3 bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-md border border-slate-200/50 dark:border-[#222222] text-slate-800 dark:text-[#e0e0e0] text-[10px] font-black py-1 px-2.5 rounded-full flex items-center gap-1.5 shadow-xs">
          {provider.available ? (
            <>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="status-dot online" />
              </span>
              <span>{t.availableNow}</span>
            </>
          ) : (
            <>
              <span className="relative flex h-2 w-2">
                <span className="status-dot offline" />
              </span>
              <span>{t.busy}</span>
            </>
          )}
        </div>

        <div className="absolute top-3 right-3 bg-slate-900/80 dark:bg-[#1a1a1a]/95 backdrop-blur-md text-white text-xs font-bold py-1.5 px-3 rounded-full flex items-center gap-1.5">
          {getCategoryIcon(provider.category, 'w-4 h-4')}
          <span>{CATEGORY_LABELS[provider.category]?.[lang] || provider.categoryLabel}</span>
        </div>

        {provider.heritage && (
          <div className="absolute top-12 right-3 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-slate-950 text-[10px] font-black py-1 px-2.5 rounded-full flex items-center gap-1 shadow-md border border-[#D4AF37] animate-bounce-slow z-20">
            <Sparkles className="w-3 h-3 text-slate-950 animate-spin-slow" />
            <span>{t.heritageBadge}</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => onToggleFavorite(provider.id)}
          className="absolute bottom-3 left-3 p-2 rounded-full bg-white/95 dark:bg-[#1a1a1a]/95 border border-slate-200/50 dark:border-[#222222] text-slate-800 dark:text-[#e0e0e0] shadow-md transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer z-10 flex items-center justify-center"
          title="إضافة إلى المفضلة"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              isFavorite
                ? 'fill-rose-500 text-rose-500'
                : 'text-slate-400 dark:text-slate-500 hover:text-rose-500'
            }`}
          />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1 mb-2.5">
            <div className="flex items-center text-amber-500">
              <Star className="w-4 h-4 fill-amber-500" />
            </div>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {provider.rating.toFixed(1)}
            </span>
            <span className="text-xs text-slate-400">
              ({provider.reviewCount} {t.reviewsWord})
            </span>
          </div>

          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <h3 className="text-lg font-black text-slate-950 dark:text-white leading-snug group-hover:text-amber-600 transition-colors">
              {provider.name}
            </h3>
            {provider.verified && (
              <span title="حرفي موثق لدى المنصة">
                <CheckCircle2 className="w-5 h-5 text-blue-500 fill-blue-50 dark:fill-blue-950 shrink-0 cursor-help" />
              </span>
            )}
            <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 rounded-full text-[10px] font-bold">
              <span className={`status-dot ${provider.available ? 'online' : 'offline'}`} />
              <span className="text-slate-600 dark:text-slate-300">
                {provider.available ? t.availableNow : t.busy}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-1 text-xs text-slate-500 mb-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{provider.location}</span>
              </div>
              <span className="bg-amber-500/10 text-amber-800 dark:text-amber-300 font-extrabold text-[10px] px-1.5 py-0.5 rounded-md">
                📍 {provider.distanceKm} {t.kmUnit}
              </span>
            </div>

            {mapHref && (
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onInteraction}
                className="btn-scale-down flex items-center gap-1 px-2.5 py-1 bg-blue-50 hover:bg-blue-100/80 text-blue-700 font-bold rounded-lg text-[11px] border border-blue-100 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer shrink-0"
                title={t.mapBtn}
              >
                <Navigation className="w-3 h-3 text-blue-500 fill-blue-100" />
                <span>{t.mapBtn}</span>
              </a>
            )}
          </div>

          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-3 line-clamp-3">
            {provider.description}
          </p>

          {provider.staleWarning && (
            <div className="bg-amber-500/15 text-amber-800 dark:text-amber-400 text-[11px] font-bold py-1.5 px-2.5 rounded-xl flex items-center gap-1.5 mb-3 border border-amber-500/25">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{t.staleWarning}</span>
            </div>
          )}
        </div>

        <div>
          {provider.emergency && (
            <a
              href={`tel:${provider.phone}`}
              onClick={onInteraction}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 mb-2.5 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-xl shadow-md shadow-rose-600/10 active:scale-[0.98] transition-all cursor-pointer border border-rose-500 animate-pulse-slow"
            >
              <Siren className="w-3.5 h-3.5 text-white animate-pulse" />
              <span>{t.emergencyCardBtn}</span>
            </a>
          )}

          <div className="grid grid-cols-2 gap-2 mb-2">
            <a
              href={`tel:${provider.phone}`}
              onClick={onInteraction}
              className="btn-scale-down flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-100 dark:bg-[#1a1a1c] hover:bg-slate-200 dark:hover:bg-[#262629] text-slate-800 dark:text-[#e0e0e0] rounded-xl text-xs font-bold transition-smooth border border-slate-200/40 dark:border-[#2d2d31]/50"
              title={t.callNow}
            >
              <Phone className="w-3.5 h-3.5 text-slate-600 dark:text-[#cbd5e1]" />
              <span>{t.callNow}</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onInteraction}
              className="btn-scale-down flex items-center justify-center gap-1.5 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-smooth hover:shadow-md hover:shadow-emerald-600/15"
              title={t.whatsapp}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.whatsapp}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-2">
            <button
              type="button"
              onClick={() => onCopyPhone(provider.phone, provider.name)}
              className="btn-scale-down relative flex items-center justify-center gap-1.5 py-2.5 bg-slate-100 dark:bg-[#1a1a1c] hover:bg-slate-200 dark:hover:bg-[#262629] text-slate-800 dark:text-[#e0e0e0] rounded-xl text-xs font-bold transition-smooth cursor-pointer border border-transparent dark:border-[#2d2d31]/50"
              title={t.copyNumber}
            >
              <Copy className="w-3.5 h-3.5 text-slate-500 dark:text-[#888888]" />
              <span>{t.copyNumber}</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={handleShare}
                className="btn-scale-down w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-smooth border cursor-pointer bg-blue-50 dark:bg-[#1a1a1c] hover:bg-blue-100/60 dark:hover:bg-[#262629] text-blue-700 dark:text-[#e0e0e0] border-blue-100 dark:border-[#2d2d31]/50"
                title="مشاركة الحرفي ومستند الخدمة"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{t.share}</span>
              </button>

              {shareOpen && (
                <div className="absolute bottom-full mb-2 left-0 right-0 z-30 bg-white dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] rounded-xl shadow-xl p-1.5 space-y-1 text-xs font-bold">
                  <button
                    type="button"
                    onClick={handleWhatsAppShare}
                    className="w-full text-right px-2.5 py-1.5 rounded-lg hover:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 cursor-pointer flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>مشاركة عبر واتساب</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyShareCard}
                    className="w-full text-right px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#262629] text-slate-700 dark:text-slate-200 cursor-pointer flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ البطاقة</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 mb-3">
            <button
              type="button"
              onClick={() => onOpenDetails(provider)}
              className="btn-scale-down col-span-3 flex items-center justify-center gap-1.5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-xs rounded-xl transition-smooth cursor-pointer shadow-xs border border-transparent hover:shadow-md hover:shadow-orange-600/15"
            >
              <span>{t.fullDetails}</span>
              <ExternalLink className="w-3.5 h-3.5 text-white" />
            </button>

            <button
              type="button"
              onClick={() => onOpenQR(provider)}
              className="btn-scale-down col-span-1 flex items-center justify-center py-2.5 bg-slate-100 dark:bg-[#1a1a1c] hover:bg-slate-200 dark:hover:bg-[#262629] text-slate-700 dark:text-[#cbd5e1] rounded-xl transition-smooth cursor-pointer border border-transparent dark:border-[#2d2d31]/50"
              title={t.qrTitle}
            >
              <QrCode className="w-4 h-4 text-slate-600 dark:text-[#cbd5e1]" />
            </button>
          </div>

          <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100 dark:border-[#222222] text-[10px] text-slate-400 dark:text-slate-500">
            <span>
              {t.updatedPrefix} {provider.updatedAt}
            </span>
            <button
              type="button"
              onClick={() => onOpenReport(provider)}
              className="text-[10px] text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 font-bold flex items-center gap-1 cursor-pointer hover:underline"
              title="إبلاغ عن خطأ أو بيانات غير صحيحة"
            >
              <Flag className="w-3.5 h-3.5 text-rose-500/70 dark:text-rose-400" />
              <span>{t.reportError}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
