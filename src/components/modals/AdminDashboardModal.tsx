import { useState } from 'react';
import {
  BarChart2,
  CheckCircle2,
  Flag,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  ReportedIssue,
  ServiceProvider,
  ServiceRequest,
  UserAccount,
} from '../../types';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  providers: ServiceProvider[];
  requests: ServiceRequest[];
  reports: ReportedIssue[];
  users: UserAccount[];
  onToggleProviderAvailable: (id: string) => void;
  onToggleProviderVerified: (id: string) => void;
  onToggleProviderHeritage: (id: string) => void;
  onRefreshProviderDate: (id: string) => void;
  onDeleteProvider: (id: string) => void;
  onAdvanceRequestStatus: (id: string) => void;
  onAssignRequestProvider: (requestId: string, providerId: string) => void;
  onDeleteRequest: (id: string) => void;
  onResolveReport: (id: string) => void;
}

export function AdminDashboardModal({
  isOpen,
  onClose,
  providers,
  requests,
  reports,
  users,
  onToggleProviderAvailable,
  onToggleProviderVerified,
  onToggleProviderHeritage,
  onRefreshProviderDate,
  onDeleteProvider,
  onAdvanceRequestStatus,
  onAssignRequestProvider,
  onDeleteRequest,
  onResolveReport,
}: AdminDashboardModalProps) {
  const [tab, setTab] = useState<'providers' | 'requests' | 'reports' | 'users'>('providers');

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#141416] border border-slate-200 dark:border-[#2d2d31] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl my-auto text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-slate-900 dark:bg-[#0f0f10] border-b border-slate-800 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <BarChart2 className="w-5 h-5 text-orange-500" />
            <div>
              <h2 className="text-base font-black">لوحة تحكم الإدارة — Tan-Tan Service</h2>
              <p className="text-[11px] text-slate-400">
                إدارة الحرفيين، متابعة الطلبات المباشرة، ومراجعة بلاغات المواطنين
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 max-h-[78vh] overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31]">
              <div className="text-xl font-black text-amber-500">{providers.length}</div>
              <div className="text-[11px] font-bold text-slate-500">إجمالي الحرفيين</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31]">
              <div className="text-xl font-black text-emerald-500">{requests.length}</div>
              <div className="text-[11px] font-bold text-slate-500">طلبات الخدمة</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31]">
              <div className="text-xl font-black text-rose-500">
                {reports.filter((r) => !r.resolved).length}
              </div>
              <div className="text-[11px] font-bold text-slate-500">بلاغات مفتوحة</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31]">
              <div className="text-xl font-black text-blue-500">{users.length}</div>
              <div className="text-[11px] font-bold text-slate-500">حسابات مسجلة</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 bg-slate-100 dark:bg-[#1a1a1c] p-1.5 rounded-2xl">
            <button
              type="button"
              onClick={() => setTab('providers')}
              className={`px-3.5 py-2 rounded-xl text-xs font-black cursor-pointer ${
                tab === 'providers'
                  ? 'bg-orange-600 text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              الحرفيون والمحلات ({providers.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('requests')}
              className={`px-3.5 py-2 rounded-xl text-xs font-black cursor-pointer ${
                tab === 'requests'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              طلبات الخدمة ({requests.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('reports')}
              className={`px-3.5 py-2 rounded-xl text-xs font-black cursor-pointer ${
                tab === 'reports'
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              البلاغات ({reports.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('users')}
              className={`px-3.5 py-2 rounded-xl text-xs font-black cursor-pointer ${
                tab === 'users'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              المستخدمون ({users.length})
            </button>
          </div>

          {tab === 'providers' && (
            <div className="space-y-2.5">
              {providers.map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1.5 flex-wrap">
                      <span>{p.name}</span>
                      <span className="text-[10px] font-bold text-slate-500">
                        ({p.categoryLabel})
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {p.phone} • {p.location} • تحديث: {p.updatedAt}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleProviderAvailable(p.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-[10px] font-black cursor-pointer ${
                        p.available
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-rose-500/15 text-rose-500'
                      }`}
                    >
                      {p.available ? 'متوفر الآن' : 'مشغول'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleProviderVerified(p.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-[10px] font-black cursor-pointer flex items-center gap-1 ${
                        p.verified
                          ? 'bg-blue-500/15 text-blue-500'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                      }`}
                      title="توثيق"
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>{p.verified ? 'موثق' : 'توثيق'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleProviderHeritage(p.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-[10px] font-black cursor-pointer flex items-center gap-1 ${
                        p.heritage
                          ? 'bg-amber-500/20 text-amber-500'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>تراثي</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRefreshProviderDate(p.id)}
                      className="p-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                      title="تحديث التاريخ لليوم وإزالة تنبيه 30+ يوم"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteProvider(p.id)}
                      className="p-1.5 rounded-xl bg-rose-500/10 text-rose-500 cursor-pointer"
                      title="حذف"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'requests' && (
            <div className="space-y-3">
              {requests.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">لا توجد طلبات مسجلة حالياً</p>
              ) : (
                requests.map((req) => (
                  <div
                    key={req.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-black text-slate-900 dark:text-white">
                          {req.title} {req.isUrgent ? '🚨' : ''}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {req.clientName} ({req.clientPhone}) • {req.location}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteRequest(req.id)}
                        className="p-1.5 text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{req.description}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/50 dark:border-[#2d2d31]">
                      <select
                        value={req.providerId || ''}
                        onChange={(e) => onAssignRequestProvider(req.id, e.target.value)}
                        className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-white dark:bg-[#141416] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                      >
                        <option value="">تعيين حرفي للطلب...</option>
                        {providers.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => onAdvanceRequestStatus(req.id)}
                        disabled={req.status === 'completed'}
                        className="px-3 py-1.5 rounded-xl text-[11px] font-black bg-amber-500 disabled:bg-emerald-500/20 disabled:text-emerald-500 text-slate-950 cursor-pointer"
                      >
                        {req.status === 'completed' ? 'مكتمل ✓' : `المرحلة الحالية: ${req.status} — ترقية`}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'reports' && (
            <div className="space-y-2.5">
              {reports.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">لا توجد بلاغات واردة</p>
              ) : (
                reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Flag className="w-3.5 h-3.5 text-rose-500" />
                        <span>{rep.providerName}</span>
                      </div>
                      <div className="text-[11px] text-rose-500 font-bold mt-0.5">{rep.reason}</div>
                      {rep.details && (
                        <p className="text-[11px] text-slate-500 mt-0.5">{rep.details}</p>
                      )}
                    </div>
                    {rep.resolved ? (
                      <span className="text-[11px] font-bold text-emerald-500 flex items-center gap-1 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        تمت المعالجة
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onResolveReport(rep.id)}
                        className="px-3 py-1.5 bg-emerald-600 text-white rounded-xl text-[11px] font-bold cursor-pointer shrink-0"
                      >
                        تحديد كمعالج
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'users' && (
            <div className="space-y-2.5">
              {users.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  لا توجد حسابات عمال أو زبناء مسجلة بعد
                </p>
              ) : (
                users.map((u) => (
                  <div
                    key={u.id}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <Users className="w-4 h-4 text-blue-500 shrink-0" />
                      <div>
                        <div className="text-xs font-black text-slate-900 dark:text-white">
                          {u.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {u.role === 'worker' ? `عامل: ${u.service}` : `زبون ${u.need ? `— يحتاج: ${u.need}` : ''}`} •{' '}
                          {u.phone}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-500">
                      {u.createdAt}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
