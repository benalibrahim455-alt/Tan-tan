import React, { useState } from 'react';
import { Flag, X } from 'lucide-react';
import { ServiceProvider } from '../../types';

interface ReportModalProps {
  provider: ServiceProvider | null;
  onClose: () => void;
  onSubmitReport: (provider: ServiceProvider, reason: string, details: string) => void;
}

const REPORT_REASONS = [
  'رقم الهاتف لا يرد أو غير صحيح',
  'المحل مغلق أو انتقل من طانطان',
  'البيانات أو الفئة غير مطابقة',
  'تحديث حالة التوفر (مشغول حالياً)',
  'سبب آخر',
];

export function ReportModal({ provider, onClose, onSubmitReport }: ReportModalProps) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [details, setDetails] = useState('');

  if (!provider) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitReport(provider, reason, details.trim());
    setDetails('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#141416] border border-slate-200 dark:border-[#2d2d31] rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-500 font-black text-sm">
            <Flag className="w-4 h-4" />
            <span>إبلاغ عن خطأ أو بيانات غير صحيحة</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#1e1e21] text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          الإبلاغ بخصوص: <strong className="text-slate-900 dark:text-white">{provider.name}</strong>
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              سبب البلاغ
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
            >
              {REPORT_REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              تفاصيل إضافية (اختياري)
            </label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="اكتب ملاحظاتك لمساعدة الإدارة في مراجعة الملف..."
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-black cursor-pointer"
            >
              إرسال البلاغ للإدارة
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 dark:bg-[#1e1e21] text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
