import React, { useState } from 'react';
import { MessageCircle, Phone, Siren, X } from 'lucide-react';
import { ServiceProvider } from '../../types';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  emergencyProviders: ServiceProvider[];
  onCreateUrgentRequest: (
    category: string,
    clientName: string,
    clientPhone: string,
    location: string,
    description: string
  ) => void;
  onInteraction: () => void;
}

export function EmergencyModal({
  isOpen,
  onClose,
  emergencyProviders,
  onCreateUrgentRequest,
  onInteraction,
}: EmergencyModalProps) {
  const [category, setCategory] = useState('كهرباء');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [location, setLocation] = useState('حي السلام، طانطان');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !description.trim()) return;
    onCreateUrgentRequest(
      category,
      clientName.trim(),
      clientPhone.trim(),
      location.trim(),
      description.trim()
    );
    setClientName('');
    setClientPhone('');
    setDescription('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#141416] border-2 border-rose-500/60 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl text-right my-auto"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-black text-base">
            <Siren className="w-5 h-5 animate-pulse" />
            <span>خدمة طوارئ عاجلة بطانطان 🚨</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#1e1e21] text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-black text-slate-700 dark:text-slate-300">
            حرفيو الطوارئ المتوفرون للتدخل الفوري:
          </h3>
          <div className="space-y-2 max-h-44 overflow-y-auto">
            {emergencyProviders.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-rose-500/5 border border-rose-500/20"
              >
                <div>
                  <div className="text-xs font-black text-slate-900 dark:text-white">{p.name}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {p.categoryLabel} • {p.location}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={`tel:${p.phone}`}
                    onClick={onInteraction}
                    className="p-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>اتصال</span>
                  </a>
                  <a
                    href={`https://wa.me/${p.whatsapp}?text=${encodeURIComponent(
                      `طوارئ عاجلة في طانطان - نحتاج تدخل فوري من ${p.name}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onInteraction}
                    className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-3 pt-3 border-t border-slate-100 dark:border-[#2d2d31]"
        >
          <h3 className="text-xs font-black text-slate-800 dark:text-white">
            أو أرسل نداء طوارئ مباشر لمتتبّع المنصة:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
            >
              <option value="كهرباء">كهرباء (تماس/انقطاع)</option>
              <option value="ترصيص وسباكة">ترصيص وسباكة (تسرب خطير)</option>
              <option value="ميكانيك وصيانة">ميكانيك (عطب سيارة بالطريق)</option>
              <option value="نجارة وألومنيوم">إصلاح قفل أو باب طارئ</option>
            </select>
            <input
              required
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="الحي / الموقع بطانطان"
              className="px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              required
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="اسمك"
              className="px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
            />
            <input
              required
              type="tel"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="رقم الهاتف للتواصل الفوري"
              className="px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
            />
          </div>
          <textarea
            required
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="صف الحالة الطارئة بإيجاز..."
            className="w-full px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
          />
          <button
            type="submit"
            className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-black cursor-pointer shadow-md shadow-rose-600/20"
          >
            إرسال نداء الطوارئ الآن 🚨
          </button>
        </form>
      </div>
    </div>
  );
}
