import {
  AlertCircle,
  Bell,
  BellOff,
  CheckCircle2,
  Clock,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { Language, RequestStatus, ServiceRequest } from '../types';

interface RequestTrackerProps {
  t: TranslationDict;
  lang: Language;
  requests: ServiceRequest[];
  notificationsEnabled: boolean;
  onToggleNotifications: () => void;
  onCreateDemoRequest: () => void;
  onAdvanceStatus: (id: string) => void;
  onDeleteRequest: (id: string) => void;
}

const STATUS_STEPS: { key: RequestStatus; label: string }[] = [
  { key: 'pending', label: 'قيد المراجعة' },
  { key: 'assigned', label: 'تم التعيين' },
  { key: 'in_progress', label: 'جاري التنفيذ' },
  { key: 'completed', label: 'مكتمل' },
];

export function RequestTracker({
  t,
  lang,
  requests,
  notificationsEnabled,
  onToggleNotifications,
  onCreateDemoRequest,
  onAdvanceStatus,
  onDeleteRequest,
}: RequestTrackerProps) {
  const isRtl = lang === 'ar';

  return (
    <section
      className="bg-white dark:bg-[#141416] rounded-3xl border border-slate-100 dark:border-[#2d2d31]/60 p-6 space-y-5 shadow-sm"
      style={{ direction: isRtl ? 'rtl' : 'ltr' }}
    >
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isRtl ? 'text-right' : 'text-left'
        }`}
      >
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" />
            <span>{t.trackerTitle}</span>
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{t.trackerSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
          <button
            type="button"
            onClick={onToggleNotifications}
            className={`btn-scale-down flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              notificationsEnabled
                ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200/50'
                : 'bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 border-blue-200/40 hover:bg-blue-100/50'
            }`}
            title={t.notifyBtn}
          >
            {notificationsEnabled ? (
              <Bell className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <BellOff className="w-3.5 h-3.5 animate-pulse" />
            )}
            <span>{notificationsEnabled ? t.notifyActiveBtn : t.notifyBtn}</span>
          </button>

          <button
            type="button"
            onClick={onCreateDemoRequest}
            className="btn-scale-down flex items-center gap-1.5 py-2 px-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-black transition-all cursor-pointer shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.createDemoBtn}</span>
          </button>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="py-8 text-center bg-slate-50/50 dark:bg-[#1a1a1c]/50 rounded-2xl border border-dashed border-slate-200 dark:border-[#2d2d31] space-y-3">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium max-w-sm mx-auto leading-relaxed px-4">
            {t.trackerEmpty}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requests.map((req) => {
            const currentIdx = STATUS_STEPS.findIndex((s) => s.key === req.status);
            return (
              <div
                key={req.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31]/70 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-black text-slate-900 dark:text-white">
                        {req.title}
                      </h3>
                      {req.isUrgent && (
                        <span className="text-[10px] font-black bg-rose-500/15 text-rose-500 px-2 py-0.5 rounded-full border border-rose-500/20">
                          عاجل 🚨
                        </span>
                      )}
                      {req.isDemo && (
                        <span className="text-[10px] font-bold bg-amber-500/15 text-amber-500 px-2 py-0.5 rounded-full">
                          طلب تجريبي
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {req.clientName} • {req.location} • {req.category}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteRequest(req.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg cursor-pointer transition-colors"
                    title="حذف الطلب"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {req.description}
                </p>

                <div className="grid grid-cols-4 gap-1.5 pt-1">
                  {STATUS_STEPS.map((step, idx) => {
                    const active = idx <= currentIdx;
                    return (
                      <div key={step.key} className="space-y-1">
                        <div
                          className={`h-1.5 rounded-full transition-all ${
                            active
                              ? req.status === 'completed'
                                ? 'bg-emerald-500'
                                : 'bg-amber-500'
                              : 'bg-slate-200 dark:bg-slate-800'
                          }`}
                        />
                        <span
                          className={`block text-[10px] font-bold text-center ${
                            active ? 'text-slate-900 dark:text-white' : 'text-slate-400'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 dark:border-[#2d2d31]/60">
                  <span className="text-[10px] text-slate-400">
                    {req.providerName ? `الحرفي المعين: ${req.providerName}` : 'بانتظار التعيين'}
                  </span>
                  {req.status !== 'completed' ? (
                    <button
                      type="button"
                      onClick={() => onAdvanceStatus(req.id)}
                      className="btn-scale-down text-[11px] font-extrabold bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1 rounded-lg cursor-pointer transition-smooth"
                    >
                      تحديث المرحلة ←
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-500">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      تم تأكيد الإنجاز
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
