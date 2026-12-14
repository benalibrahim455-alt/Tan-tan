import React, { useState } from 'react';
import { CirclePlus, X } from 'lucide-react';
import { CATEGORY_ORDER } from '../../data/providers';
import { CATEGORY_LABELS } from '../../data/translations';
import { CategoryId, ServiceProvider } from '../../types';

interface AddServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProvider: (provider: ServiceProvider) => void;
}

const DEFAULT_CATEGORY_IMAGES: Record<Exclude<CategoryId, 'all'>, string> = {
  mechanics: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=800',
  carpentry: 'https://images.unsplash.com/photo-1426927308491-6380b6a9936f?auto=format&fit=crop&q=80&w=800',
  electricity: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
  plumbing: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800',
  tailoring: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800',
  painting: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=800',
  materials: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
  hotels: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
  cafes: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800',
};

export function AddServiceModal({ isOpen, onClose, onAddProvider }: AddServiceModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>('electricity');
  const [location, setLocation] = useState('حي المسيرة، طانطان');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [emergency, setEmergency] = useState(false);
  const [heritage, setHeritage] = useState(false);

  if (!isOpen) return null;

  const normalizePhone = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, '');
    if (digits.startsWith('212')) return '+' + digits;
    if (digits.startsWith('0')) return '+212' + digits.slice(1);
    return '+212' + digits;
  };

  const normalizeWa = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, '');
    if (digits.startsWith('212')) return digits;
    if (digits.startsWith('0')) return '212' + digits.slice(1);
    return '212' + digits;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !description.trim()) return;

    const today = new Date().toISOString().slice(0, 10);
    const newProvider: ServiceProvider = {
      id: `prov-${Date.now()}`,
      name: name.trim(),
      category,
      categoryLabel: CATEGORY_LABELS[category].ar,
      image: imageUrl.trim() || DEFAULT_CATEGORY_IMAGES[category],
      available: true,
      heritage,
      verified: false,
      emergency,
      staleWarning: false,
      rating: 5.0,
      reviewCount: 1,
      reviewsList: [],
      location: location.trim() || 'طانطان',
      distanceKm: Number((0.4 + Math.random() * 2.5).toFixed(1)),
      coords: '28.4385,-11.1031',
      description: description.trim(),
      phone: normalizePhone(phone),
      whatsapp: normalizeWa(whatsapp || phone),
      updatedAt: today,
    };

    onAddProvider(newProvider);
    setName('');
    setPhone('');
    setWhatsapp('');
    setDescription('');
    setImageUrl('');
    setEmergency(false);
    setHeritage(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#141416] border border-slate-200 dark:border-[#2d2d31] rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-right my-auto"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-orange-600 dark:text-amber-400 font-black text-base">
            <CirclePlus className="w-5 h-5" />
            <span>أضف حرفتك أو محلك مجاناً بطانطان</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#1e1e21] text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              اسم الحرفي أو المحل
            </label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: المعلم حسن للكهرباء"
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                التخصص / الفئة
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Exclude<CategoryId, 'all'>)}
                className="w-full px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
              >
                {CATEGORY_ORDER.filter((c) => c !== 'all').map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_LABELS[c].ar}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                الحي / الموقع
              </label>
              <input
                required
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="حي الصحراء، طانطان"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                رقم الهاتف
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="06XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                رقم الواتساب (اختياري)
              </label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="06XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              وصف الخدمات والخبرة
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="اشرح خدماتك التي تقدمها لسكان طانطان والوطية..."
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              رابط صورة توضيحية (اختياري)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-4 pt-1">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={emergency}
                onChange={(e) => setEmergency(e.target.checked)}
                className="accent-rose-600"
              />
              <span>متوفر للنداءات الطارئة 🚨</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={heritage}
                onChange={(e) => setHeritage(e.target.checked)}
                className="accent-amber-500"
              />
              <span>حرفة تراثية صحراوية 🌟</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-black cursor-pointer shadow-lg shadow-orange-600/20"
          >
            نشر الخدمة في دليل طانطان مجاناً
          </button>
        </form>
      </div>
    </div>
  );
}
