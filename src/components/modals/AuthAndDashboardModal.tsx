import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  LogOut,
  MessageCircle,
  Phone,
  Search,
  User,
  X,
} from 'lucide-react';
import { KHDMA_SERVICES_LIST } from '../../data/providers';
import { CategoryId, ServiceProvider, UserAccount } from '../../types';

interface AuthAndDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: UserAccount[];
  currentUser: UserAccount | null;
  providers: ServiceProvider[];
  onRegister: (user: UserAccount, publishToDirectory: boolean, category: Exclude<CategoryId, 'all'>) => string | null;
  onLogin: (phone: string, pass: string) => string | null;
  onLogout: () => void;
  onUpdateUser: (id: string, patch: Partial<UserAccount>) => void;
  onInteraction: () => void;
}

type ModalScreen = 'welcome' | 'register' | 'login' | 'worker' | 'client';

export function AuthAndDashboardModal({
  isOpen,
  onClose,
  users,
  currentUser,
  providers,
  onRegister,
  onLogin,
  onLogout,
  onUpdateUser,
  onInteraction,
}: AuthAndDashboardModalProps) {
  const [screen, setScreen] = useState<ModalScreen>(
    currentUser ? (currentUser.role === 'worker' ? 'worker' : 'client') : 'welcome'
  );
  const [selectedRole, setSelectedRole] = useState<'worker' | 'client'>('worker');

  // Register form state
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regWa, setRegWa] = useState('');
  const [regService, setRegService] = useState('');
  const [regServiceOther, setRegServiceOther] = useState('');
  const [regDesc, setRegDesc] = useState('');
  const [regNeed, setRegNeed] = useState('');
  const [regNeedOther, setRegNeedOther] = useState('');
  const [regNeedDesc, setRegNeedDesc] = useState('');
  const [regPass, setRegPass] = useState('');
  const [publishToDir, setPublishToDir] = useState(true);
  const [regError, setRegError] = useState('');

  // Login form state
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard tabs
  const [wTab, setWTab] = useState<'home' | 'explore' | 'profile'>('home');
  const [cTab, setCTab] = useState<'browse' | 'profile'>('browse');
  const [dashSearch, setDashSearch] = useState('');
  const [dashFilter, setDashFilter] = useState('الكل');

  // Edit profile state
  const [editingBio, setEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState('');

  // Keep screen synced if currentUser logs in/out externally
  React.useEffect(() => {
    if (isOpen) {
      if (currentUser) {
        setScreen(currentUser.role === 'worker' ? 'worker' : 'client');
      } else if (screen === 'worker' || screen === 'client') {
        setScreen('welcome');
      }
    }
  }, [isOpen, currentUser, screen]);

  const registeredWorkers = useMemo(() => users.filter((u) => u.role === 'worker'), [users]);
  const registeredClients = useMemo(() => users.filter((u) => u.role === 'client'), [users]);

  // Unified workers view (registered users + directory artisans) for Explore / Client search
  const combinedArtisans = useMemo(() => {
    const fromUsers = registeredWorkers.map((w) => ({
      id: w.id,
      name: w.name,
      service: w.service || 'حرفي',
      desc: w.desc || 'متوفر للعمل في طانطان',
      phone: w.phone.startsWith('+') ? w.phone : `+212${w.phone.replace(/^0/, '')}`,
      wa: w.wa,
    }));
    const fromDir = providers.map((p) => ({
      id: p.id,
      name: p.name,
      service: p.categoryLabel,
      desc: p.description,
      phone: p.phone,
      wa: p.whatsapp,
    }));
    return [...fromUsers, ...fromDir];
  }, [registeredWorkers, providers]);

  const serviceChips = useMemo(
    () => ['الكل', ...Array.from(new Set(combinedArtisans.map((a) => a.service)))],
    [combinedArtisans]
  );

  const filteredArtisans = useMemo(() => {
    return combinedArtisans.filter((a) => {
      const matchCat = dashFilter === 'الكل' || a.service === dashFilter;
      const q = dashSearch.trim().toLowerCase();
      const matchQ =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.service.toLowerCase().includes(q) ||
        a.desc.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [combinedArtisans, dashFilter, dashSearch]);

  if (!isOpen) return null;

  const mapServiceToCategory = (svc: string): Exclude<CategoryId, 'all'> => {
    if (svc.includes('كهرباء')) return 'electricity';
    if (svc.includes('سباكة')) return 'plumbing';
    if (svc.includes('صباغة')) return 'painting';
    if (svc.includes('ميكانيك')) return 'mechanics';
    if (svc.includes('نجار')) return 'carpentry';
    if (svc.includes('خياطة')) return 'tailoring';
    if (svc.includes('طباخ')) return 'cafes';
    return 'materials';
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!regName.trim() || !regPhone.trim() || !regWa.trim() || !regPass) {
      setRegError('⚠️ يرجى ملء جميع الحقول المطلوبة');
      return;
    }
    if (regPhone.replace(/[^0-9]/g, '').length < 9) {
      setRegError('⚠️ رقم الهاتف غير صحيح');
      return;
    }

    let finalService = regService;
    if (selectedRole === 'worker') {
      if (finalService === 'other') finalService = regServiceOther.trim();
      if (!finalService) {
        setRegError('⚠️ اختر أو اكتب نوع الخدمة');
        return;
      }
    }

    let finalNeed = regNeed;
    if (selectedRole === 'client' && finalNeed === 'other') {
      finalNeed = regNeedOther.trim();
    }

    const waClean = regWa.replace(/[^0-9]/g, '');
    const waFull = waClean.startsWith('212')
      ? waClean
      : waClean.startsWith('0')
        ? '212' + waClean.slice(1)
        : '212' + waClean;
    const phoneClean = regPhone.replace(/[^0-9]/g, '');

    const newUser: UserAccount = {
      id: String(Date.now()),
      name: regName.trim(),
      phone: phoneClean,
      wa: waFull,
      pass: regPass,
      role: selectedRole,
      service: selectedRole === 'worker' ? finalService : undefined,
      desc: selectedRole === 'worker' ? regDesc.trim() || 'متوفر للعمل في طانطان' : undefined,
      need: selectedRole === 'client' ? finalNeed : undefined,
      needDesc: selectedRole === 'client' ? regNeedDesc.trim() : undefined,
      available: true,
      createdAt: new Date().toLocaleDateString('ar-MA'),
    };

    const err = onRegister(
      newUser,
      selectedRole === 'worker' && publishToDir,
      mapServiceToCategory(finalService || '')
    );
    if (err) {
      setRegError(err);
      return;
    }

    setRegName('');
    setRegPhone('');
    setRegWa('');
    setRegPass('');
    setRegDesc('');
    setRegNeedDesc('');
    setScreen(selectedRole === 'worker' ? 'worker' : 'client');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const err = onLogin(loginPhone.trim(), loginPass);
    if (err) {
      setLoginError(err);
      return;
    }
    setLoginPhone('');
    setLoginPass('');
  };

  const waHref = (wa: string, text: string) =>
    `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#141416] border border-slate-200 dark:border-[#2d2d31] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl my-auto text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="bg-slate-900 dark:bg-[#0f0f10] border-b border-slate-800 px-5 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            {(screen === 'register' || screen === 'login') && (
              <button
                type="button"
                onClick={() => setScreen('welcome')}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
                title="رجوع"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center">
              TS
            </div>
            <div>
              <div className="text-sm font-black">
                طانطان <span className="text-amber-400">خدمة</span>
              </div>
              <div className="text-[10px] text-slate-400">فضاء العمال والزبناء بطانطان</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {screen === 'register' && (
              <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full">
                {selectedRole === 'worker' ? 'عامل' : 'زبون'}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 max-h-[78vh] overflow-y-auto space-y-5">
          {/* SCREEN 1: WELCOME */}
          {screen === 'welcome' && (
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full">
                📍 مدينة طانطان — جهة كلميم واد نون
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  كيف تريد استخدام المنصة؟
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  اختر دورك للبدء في فضاء العمال والزبناء
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedRole('worker')}
                  className={`p-5 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                    selectedRole === 'worker'
                      ? 'border-amber-500 bg-amber-500/10 shadow-md shadow-amber-500/10'
                      : 'border-slate-200 dark:border-[#2d2d31] bg-slate-50 dark:bg-[#1a1a1c]'
                  }`}
                >
                  <div className="text-3xl mb-2">👷</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white">عامل</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    اعرض خدمتك واكسب من مهارتك
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('client')}
                  className={`p-5 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                    selectedRole === 'client'
                      ? 'border-amber-500 bg-amber-500/10 shadow-md shadow-amber-500/10'
                      : 'border-slate-200 dark:border-[#2d2d31] bg-slate-50 dark:bg-[#1a1a1c]'
                  }`}
                >
                  <div className="text-3xl mb-2">🏠</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white">زبون</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    ابحث عن حرفي في طانطان
                  </div>
                </button>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setRegError('');
                    setScreen('register');
                  }}
                  className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-2xl text-xs font-black cursor-pointer shadow-lg shadow-orange-600/20"
                >
                  إنشاء حساب جديد
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginError('');
                    setScreen('login');
                  }}
                  className="w-full py-3 bg-slate-900 dark:bg-[#1e1e21] hover:bg-slate-800 text-white rounded-2xl text-xs font-bold cursor-pointer border border-slate-700"
                >
                  هل لديك حساب؟ تسجيل الدخول
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 2: REGISTER */}
          {screen === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  إنشاء حساب ({selectedRole === 'worker' ? 'عامل / حرفي' : 'زبون'})
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">أدخل بياناتك للتسجيل</p>
              </div>

              {regError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-bold">
                  {regError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="مثال: محمد الأمين"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="06XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    رقم الواتساب
                  </label>
                  <div className="flex gap-1.5">
                    <span className="px-2.5 py-2.5 rounded-xl bg-emerald-600 text-white text-[11px] font-black shrink-0">
                      🇲🇦 +212
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={regWa}
                      onChange={(e) => setRegWa(e.target.value)}
                      placeholder="6XXXXXXXX"
                      className="w-full px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {selectedRole === 'worker' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      نوع الخدمة
                    </label>
                    <select
                      value={regService}
                      onChange={(e) => setRegService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                    >
                      <option value="">اختر الخدمة...</option>
                      {KHDMA_SERVICES_LIST.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                      <option value="other">✏️ أخرى — اكتب خدمتك</option>
                    </select>
                    {regService === 'other' && (
                      <input
                        type="text"
                        value={regServiceOther}
                        onChange={(e) => setRegServiceOther(e.target.value)}
                        placeholder="اكتب نوع خدمتك هنا..."
                        className="w-full mt-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                      />
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      وصف الخدمة
                    </label>
                    <textarea
                      rows={2}
                      value={regDesc}
                      onChange={(e) => setRegDesc(e.target.value)}
                      placeholder="اشرح خدمتك باختصار... مثال: كهربائي بتجربة 10 سنوات"
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={publishToDir}
                      onChange={(e) => setPublishToDir(e.target.checked)}
                      className="accent-amber-500"
                    />
                    <span>إظهار بطاقتي أيضاً في دليل Tan-Tan Service الرئيسي</span>
                  </label>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      شنو خاصك؟ (اختياري)
                    </label>
                    <select
                      value={regNeed}
                      onChange={(e) => setRegNeed(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                    >
                      <option value="">اختر نوع الخدمة...</option>
                      {KHDMA_SERVICES_LIST.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                      <option value="other">✏️ أخرى — اكتب طلبك</option>
                    </select>
                    {regNeed === 'other' && (
                      <input
                        type="text"
                        value={regNeedOther}
                        onChange={(e) => setRegNeedOther(e.target.value)}
                        placeholder="اكتب شنو خاصك هنا..."
                        className="w-full mt-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                      />
                    )}
                  </div>
                  <textarea
                    rows={2}
                    value={regNeedDesc}
                    onChange={(e) => setRegNeedDesc(e.target.value)}
                    placeholder="وصف إضافي لطلبك (اختياري)..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                  />
                </>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  كلمة السر
                </label>
                <input
                  type="password"
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                  placeholder="كلمة السر"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-black cursor-pointer"
              >
                تسجيل الدخول وإنشاء الحساب
              </button>
              <button
                type="button"
                onClick={() => setScreen('login')}
                className="w-full py-2.5 bg-transparent border border-amber-500/40 text-amber-600 dark:text-amber-400 rounded-xl text-xs font-bold cursor-pointer"
              >
                لدي حساب — تسجيل الدخول
              </button>
            </form>
          )}

          {/* SCREEN 3: LOGIN */}
          {screen === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">تسجيل الدخول</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  أدخل رقم هاتفك وكلمة السر
                </p>
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-bold">
                  {loginError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  placeholder="06XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  كلمة السر
                </label>
                <input
                  type="password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="كلمة السر"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-black cursor-pointer"
              >
                دخول
              </button>
              <button
                type="button"
                onClick={() => setScreen('register')}
                className="w-full py-2.5 border border-amber-500/40 text-amber-600 dark:text-amber-400 rounded-xl text-xs font-bold cursor-pointer"
              >
                حساب جديد
              </button>
            </form>
          )}

          {/* SCREEN 4: WORKER DASHBOARD */}
          {screen === 'worker' && currentUser && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-slate-400">مرحباً بك 👋</div>
                  <div className="text-base font-black">
                    {currentUser.name}{' '}
                    <span className="text-amber-400 text-xs">{currentUser.service}</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black">
                  فضاء العامل
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-slate-100 dark:bg-[#1a1a1c] p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setWTab('home')}
                  className={`py-2 rounded-lg text-xs font-black cursor-pointer ${
                    wTab === 'home' ? 'bg-amber-500 text-slate-950' : 'text-slate-500'
                  }`}
                >
                  🏠 الرئيسية
                </button>
                <button
                  type="button"
                  onClick={() => setWTab('explore')}
                  className={`py-2 rounded-lg text-xs font-black cursor-pointer ${
                    wTab === 'explore' ? 'bg-amber-500 text-slate-950' : 'text-slate-500'
                  }`}
                >
                  🔍 استكشاف
                </button>
                <button
                  type="button"
                  onClick={() => setWTab('profile')}
                  className={`py-2 rounded-lg text-xs font-black cursor-pointer ${
                    wTab === 'profile' ? 'bg-amber-500 text-slate-950' : 'text-slate-500'
                  }`}
                >
                  👤 حسابي
                </button>
              </div>

              {wTab === 'home' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] text-center">
                      <div className="text-2xl font-black text-amber-500">
                        {registeredWorkers.length + providers.length}
                      </div>
                      <div className="text-[11px] text-slate-500 font-bold">حرفيون في المنصة</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] text-center">
                      <div className="text-2xl font-black text-emerald-500">
                        {registeredClients.length}
                      </div>
                      <div className="text-[11px] text-slate-500 font-bold">زبائن مسجلين</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-black text-slate-800 dark:text-white">
                      زبائن يحتاجون خدمة
                    </h3>
                    {registeredClients.length > 0 ? (
                      registeredClients.map((c) => (
                        <div
                          key={c.id}
                          className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] flex items-center justify-between gap-2"
                        >
                          <div>
                            <div className="text-xs font-black text-slate-900 dark:text-white">
                              {c.name}
                            </div>
                            <div className="text-[11px] text-amber-600 dark:text-amber-400 font-bold">
                              {c.need ? `يحتاج: ${c.need}` : 'زبون في طانطان'}
                            </div>
                            {c.needDesc && (
                              <p className="text-[11px] text-slate-500 mt-0.5">{c.needDesc}</p>
                            )}
                          </div>
                          <div className="flex gap-1.5 shrink-0">
                            <a
                              href={waHref(c.wa, `السلام عليكم ${c.name}، أنا حرفي من طانطان خدمة`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={onInteraction}
                              className="p-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={`tel:+212${c.phone.replace(/^0/, '')}`}
                              onClick={onInteraction}
                              className="p-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-400 text-center py-4 bg-slate-50 dark:bg-[#1a1a1c] rounded-2xl">
                        لا يوجد زبائن مسجلون باحتياجات مفتوحة بعد — شارك المنصة في طانطان!
                      </p>
                    )}
                  </div>
                </div>
              )}

              {wTab === 'explore' && (
                <div className="space-y-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={dashSearch}
                      onChange={(e) => setDashSearch(e.target.value)}
                      placeholder="ابحث باسم العامل أو الخدمة..."
                      className="w-full pr-9 pl-3 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {serviceChips.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setDashFilter(s)}
                        className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold cursor-pointer ${
                          dashFilter === s
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-100 dark:bg-[#1a1a1c] text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {filteredArtisans.map((a) => (
                      <div
                        key={a.id}
                        className="p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-black text-slate-900 dark:text-white truncate">
                            {a.name}
                          </div>
                          <div className="text-[11px] text-amber-500 font-bold">{a.service}</div>
                          <div className="text-[11px] text-slate-500 truncate">{a.desc}</div>
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          <a
                            href={waHref(a.wa, `السلام عليكم، رأيت إعلانك في طانطان خدمة`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={onInteraction}
                            className="p-2 bg-emerald-600 text-white rounded-xl"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={`tel:${a.phone}`}
                            onClick={onInteraction}
                            className="p-2 bg-amber-500 text-slate-950 rounded-xl"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {wTab === 'profile' && (
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-11 h-11 rounded-2xl bg-amber-500/15 text-2xl flex items-center justify-center">
                          👷
                        </div>
                        <div>
                          <div className="text-sm font-black text-slate-900 dark:text-white">
                            {currentUser.name}
                          </div>
                          <div className="text-xs text-amber-500 font-bold">
                            {currentUser.service}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateUser(currentUser.id, { available: !(currentUser.available ?? true) })
                        }
                        className={`px-3 py-1 rounded-full text-[11px] font-black cursor-pointer ${
                          currentUser.available ?? true
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-rose-500/15 text-rose-500'
                        }`}
                      >
                        {currentUser.available ?? true ? 'متوفر الآن' : 'مشغول'}
                      </button>
                    </div>

                    {editingBio ? (
                      <div className="space-y-2 pt-2">
                        <textarea
                          rows={2}
                          value={bioDraft}
                          onChange={(e) => setBioDraft(e.target.value)}
                          className="w-full p-2.5 rounded-xl text-xs bg-white dark:bg-[#141416] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateUser(currentUser.id, { desc: bioDraft });
                              setEditingBio(false);
                            }}
                            className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold cursor-pointer"
                          >
                            حفظ الوصف
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingBio(false)}
                            className="px-3 py-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg text-xs font-bold cursor-pointer"
                          >
                            إلغاء
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2 pt-1">
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {currentUser.desc}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setBioDraft(currentUser.desc || '');
                            setEditingBio(true);
                          }}
                          className="text-[11px] text-amber-500 font-bold shrink-0 cursor-pointer hover:underline"
                        >
                          تعديل
                        </button>
                      </div>
                    )}

                    <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-200/50 dark:border-[#2d2d31] space-y-1">
                      <div>📞 الهاتف: {currentUser.phone}</div>
                      <div>💬 الواتساب: +{currentUser.wa}</div>
                      <div>📅 تاريخ التسجيل: {currentUser.createdAt}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onLogout();
                      setScreen('welcome');
                    }}
                    className="w-full py-2.5 border border-rose-500/40 text-rose-500 rounded-xl text-xs font-black cursor-pointer flex items-center justify-center gap-1.5 hover:bg-rose-500/10"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>تسجيل الخروج</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* SCREEN 5: CLIENT DASHBOARD */}
          {screen === 'client' && currentUser && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-slate-400">مرحباً بك 👋</div>
                  <div className="text-base font-black">{currentUser.name}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black">
                  فضاء الزبون
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-[#1a1a1c] p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setCTab('browse')}
                  className={`py-2 rounded-lg text-xs font-black cursor-pointer ${
                    cTab === 'browse' ? 'bg-amber-500 text-slate-950' : 'text-slate-500'
                  }`}
                >
                  🔍 ابحث عن حرفي
                </button>
                <button
                  type="button"
                  onClick={() => setCTab('profile')}
                  className={`py-2 rounded-lg text-xs font-black cursor-pointer ${
                    cTab === 'profile' ? 'bg-amber-500 text-slate-950' : 'text-slate-500'
                  }`}
                >
                  👤 حسابي
                </button>
              </div>

              {cTab === 'browse' ? (
                <div className="space-y-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={dashSearch}
                      onChange={(e) => setDashSearch(e.target.value)}
                      placeholder="ابحث باسم الحرفي أو الخدمة في طانطان..."
                      className="w-full pr-9 pl-3 py-2.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200 dark:border-[#2d2d31] text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {serviceChips.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setDashFilter(s)}
                        className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold cursor-pointer ${
                          dashFilter === s
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-100 dark:bg-[#1a1a1c] text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {filteredArtisans.map((a) => (
                      <div
                        key={a.id}
                        className="p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-black text-slate-900 dark:text-white truncate flex items-center gap-1">
                            <span>{a.name}</span>
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          </div>
                          <div className="text-[11px] text-amber-500 font-bold">{a.service}</div>
                          <div className="text-[11px] text-slate-500 truncate">{a.desc}</div>
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          <a
                            href={waHref(a.wa, `السلام عليكم، رأيت إعلانك في طانطان خدمة، هل أنت متوفر؟`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={onInteraction}
                            className="px-2.5 py-2 bg-emerald-600 text-white rounded-xl text-[11px] font-bold flex items-center gap-1"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>واتساب</span>
                          </a>
                          <a
                            href={`tel:${a.phone}`}
                            onClick={onInteraction}
                            className="px-2.5 py-2 bg-amber-500 text-slate-950 rounded-xl text-[11px] font-bold flex items-center gap-1"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>اتصال</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1a1a1c] border border-slate-200/60 dark:border-[#2d2d31] space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 flex items-center justify-center">
                        <User className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-slate-900 dark:text-white">
                          {currentUser.name}
                        </div>
                        <div className="text-xs text-emerald-500 font-bold">زبون</div>
                      </div>
                    </div>
                    {currentUser.need && (
                      <div className="text-xs text-slate-700 dark:text-slate-300 bg-amber-500/10 p-2.5 rounded-xl">
                        <strong>الخدمة المطلوبة:</strong> {currentUser.need}
                        {currentUser.needDesc ? ` — ${currentUser.needDesc}` : ''}
                      </div>
                    )}
                    <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-200/50 dark:border-[#2d2d31] space-y-1">
                      <div>📞 الهاتف: {currentUser.phone}</div>
                      <div>📅 تاريخ التسجيل: {currentUser.createdAt}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onLogout();
                      setScreen('welcome');
                    }}
                    className="w-full py-2.5 border border-rose-500/40 text-rose-500 rounded-xl text-xs font-black cursor-pointer flex items-center justify-center gap-1.5 hover:bg-rose-500/10"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>تسجيل الخروج</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
