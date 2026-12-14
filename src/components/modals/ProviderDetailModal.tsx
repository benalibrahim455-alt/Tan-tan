import React, { useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { ServiceProvider } from '../../types';

interface ProviderDetailModalProps {
  provider: ServiceProvider | null;
  onClose: () => void;
  onAddReview: (providerId: string, author: string, rating: number, comment: string) => void;
  onBookService: (
    provider: ServiceProvider,
    clientName: string,
    clientPhone: string,
    location: string,
    description: string
  ) => void;
  onInteraction: () => void;
}

export function ProviderDetailModal({
  provider,
  onClose,
  onAddReview,
  onBookService,
  onInteraction,
}: ProviderDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'book' | 'reviews'>('book');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [location, setLocation] = useState('حي المسيرة، طانطان');
  const [description, setDescription] = useState('');

  const [revAuthor, setRevAuthor] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  if (!provider) return null;

  const waHref = `https://wa.me/${provider.whatsapp}?text=${encodeURIComponent(
    `مرحباً، رأيت خدمتك في موقع Tan-Tan Service وأريد الاستفسار عن: ${provider.name}`
  )}`;

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !description.trim()) return;
    onBookService(provider, clientName.trim(), clientPhone.trim(), location.trim(), description.trim());
    setClientName('');
    setClientPhone('');
    setDescription('');
    onClose();
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revComment.trim()) return;
    onAddReview(provider.id, revAuthor.trim(), revRating, revComment.trim());
    setRevAuthor('');
    setRevComment('');
    setRevRating(5);
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#141416] border border-slate-200 dark:border-[#2d2d31] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl my-auto text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full bg-slate-900">
          <img
            src={provider.image}
            alt={provider.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 left-4 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white cursor-pointer transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 right-5 left-5 text-white">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                {provider.categoryLabel}
              </span>
              {provider.heritage && (
                <span className="bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  صانع تراثي 🌟
                </span>
              )}
              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  provider.available ? 'bg-emerald-500/90 text-white' : 'bg-rose-500/90 text-white'
                }`}
              >
                {provider.available ? 'متوفر الآن' : 'مشغول'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl md:text-2xl font-black">{provider.name}</h2>
              {provider.verified && <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />}
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="flex items-center gap-1 font-bold text-slate-800 dark:text-white">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                {provider.rating.toFixed(1)} ({provider.reviewCount} تقييم)
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                {provider.location} • 📍 {provider.distanceKm} كلم
              </span>
            </div>
            {provider.coords && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${provider.coords}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onInteraction}
                className="flex items-center gap-1 px-3 py-1.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-500/20"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>فتح في خرائط جوجل</span>
              </a>
            )}
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-[#1a1a1c] p-4 rounded-2xl border border-slate-100 dark:border-[#2d2d31]/60">
            {provider.description}
          </p>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={`tel:${provider.phone}`}
              onClick={onInteraction}
              className="flex items-center justify-center gap-2 py-3 bg-slate-900 dark:bg-[#1e1e21] hover:bg-slate-800 text-white rounded-xl text-xs font-black transition-smooth"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>اتصال: {provider.phone}</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onInteraction}
              className="flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black transition-smooth"
            >
              <MessageCircle className="w-4 h-4" />
              <span>مراسلة واتساب مباشرة</span>
            </a>
          </div>

          <div className="flex gap-2 bg-slate-100 dark:bg-[#1a1a1c] p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab('book')}
              className={`flex-1 py-2 rounded-lg text-xs font-black cursor-pointer transition-all ${
                activeTab === 'book'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              حجز وطلب خدمة متتبع
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 py-2 rounded-lg text-xs font-black cursor-pointer transition-all ${
                activeTab === 'reviews'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              التقييمات والآراء ({provider.reviewsList?.length || 0})
            </button>
          </div>

          {activeTab === 'book' ? (
            <form onSubmit={handleBookSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="الاسم الكامل"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
                <input
                  required
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="رقم الهاتف (06XXXXXXXX)"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <input
                required
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="الحي أو العنوان بطانطان"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
              />
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="اشرح الخدمة المطلوبة وموعدك المناسب..."
                className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-black cursor-pointer transition-smooth"
              >
                <Send className="w-4 h-4" />
                <span>إرسال طلب الخدمة ومتابعته مباشرة</span>
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2.5 max-h-48 overflow-y-auto">
                {provider.reviewsList && provider.reviewsList.length > 0 ? (
                  provider.reviewsList.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-100 dark:border-[#2d2d31]/60 space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-900 dark:text-white">
                          {rev.author}
                        </span>
                        <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-500" />
                          <span>{rev.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{rev.comment}</p>
                      <span className="text-[10px] text-slate-400 block">{rev.date}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 text-center py-4">لا توجد تعليقات بعد</p>
                )}
              </div>

              <form
                onSubmit={handleReviewSubmit}
                className="pt-3 border-t border-slate-100 dark:border-[#2d2d31] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-slate-800 dark:text-white">
                    أضف تقييمك للحرفي:
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRevRating(star)}
                        className="cursor-pointer p-0.5"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            star <= revRating
                              ? 'fill-amber-500 text-amber-500'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  required
                  type="text"
                  value={revAuthor}
                  onChange={(e) => setRevAuthor(e.target.value)}
                  placeholder="اسمك الكريم"
                  className="w-full px-3 py-2 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                />
                <textarea
                  required
                  rows={2}
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="اكتب رأيك حول جودة الخدمة والالتزام..."
                  className="w-full px-3 py-2 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-black cursor-pointer"
                >
                  نشر التقييم
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
