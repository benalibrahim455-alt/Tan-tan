import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, SearchX } from 'lucide-react';
import { CategoryBar } from './components/CategoryBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProviderCard } from './components/ProviderCard';
import { RequestTracker } from './components/RequestTracker';
import { SortBar } from './components/SortBar';
import { StatsAndTips } from './components/StatsAndTips';
import { ToastContainer } from './components/ToastContainer';
import { AddServiceModal } from './components/modals/AddServiceModal';
import { AdminDashboardModal } from './components/modals/AdminDashboardModal';
import { AuthAndDashboardModal } from './components/modals/AuthAndDashboardModal';
import { EmergencyModal } from './components/modals/EmergencyModal';
import { ProviderDetailModal } from './components/modals/ProviderDetailModal';
import { QRModal } from './components/modals/QRModal';
import { ReportModal } from './components/modals/ReportModal';
import { DAILY_TIPS, INITIAL_PROVIDERS } from './data/providers';
import { TRANSLATIONS } from './data/translations';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { usePWAInstall } from './hooks/usePWAInstall';
import {
  CategoryId,
  Language,
  ReportedIssue,
  RequestStatus,
  ServiceProvider,
  ServiceRequest,
  SortOption,
  ToastMessage,
  UserAccount,
} from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => readStorage<Language>('tt_svc_lang', 'ar'));
  const [isDark, setIsDark] = useState<boolean>(() => readStorage<boolean>('tt_svc_dark', true));

  const [providers, setProviders] = useState<ServiceProvider[]>(() =>
    readStorage<ServiceProvider[]>('tt_svc_providers', INITIAL_PROVIDERS)
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>('tt_svc_favorites', [])
  );
  const [requests, setRequests] = useState<ServiceRequest[]>(() =>
    readStorage<ServiceRequest[]>('tt_svc_requests', [])
  );
  const [reports, setReports] = useState<ReportedIssue[]>(() =>
    readStorage<ReportedIssue[]>('tt_svc_reports', [])
  );
  const [users, setUsers] = useState<UserAccount[]>(() =>
    readStorage<UserAccount[]>('tt_users', [])
  );
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    readStorage<UserAccount | null>('tt_session', null)
  );

  const [interactionsCount, setInteractionsCount] = useState<number>(() =>
    readStorage<number>('tt_svc_interactions', 2480)
  );
  const [dailyVisitsCount] = useState<number>(() => {
    const visited = sessionStorage.getItem('tt_svc_visited');
    const saved = readStorage<number>('tt_svc_visits', 435);
    if (!visited) {
      sessionStorage.setItem('tt_svc_visited', '1');
      const next = saved + 1;
      localStorage.setItem('tt_svc_visits', JSON.stringify(next));
      return next;
    }
    return saved;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [tipIndex, setTipIndex] = useState(0);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(
    typeof Notification !== 'undefined' && Notification.permission === 'granted'
  );
  const [isListening, setIsListening] = useState(false);

  // Modals
  const [detailProvider, setDetailProvider] = useState<ServiceProvider | null>(null);
  const [qrProvider, setQrProvider] = useState<ServiceProvider | null>(null);
  const [reportProvider, setReportProvider] = useState<ServiceProvider | null>(null);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [addServiceOpen, setAddServiceOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const isOnline = useOnlineStatus();
  const { isInstallable, promptInstall } = usePWAInstall();

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  // Sync HTML attributes & localStorage
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    localStorage.setItem('tt_svc_lang', JSON.stringify(lang));
  }, [lang, isRtl]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.body.classList.toggle('dark-theme', isDark);
    localStorage.setItem('tt_svc_dark', JSON.stringify(isDark));
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('tt_svc_providers', JSON.stringify(providers));
  }, [providers]);

  useEffect(() => {
    localStorage.setItem('tt_svc_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('tt_svc_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('tt_svc_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('tt_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) localStorage.setItem('tt_session', JSON.stringify(currentUser));
    else localStorage.removeItem('tt_session');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('tt_svc_interactions', JSON.stringify(interactionsCount));
  }, [interactionsCount]);

  const showToast = (type: ToastMessage['type'], message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  };

  const bumpInteraction = () => setInteractionsCount((prev) => prev + 1);

  // Voice Search
  const handleVoiceSearch = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      showToast('warning', 'البحث الصوتي غير مدعوم في هذا المتصفح، يمكنك الكتابة في خانة البحث.');
      return;
    }

    try {
      const recognition = new SpeechRec() as {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onstart: () => void;
        onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      recognition.lang =
        lang === 'ar' ? 'ar-MA' : lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        showToast('info', 'تحدث الآن... جاري الاستماع لصوتك');
      };
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          setSearchQuery(transcript);
          showToast('success', `تم البحث عن: ${transcript}`);
        }
      };
      recognition.onerror = () => {
        setIsListening(false);
        showToast('error', 'تعذر التقاط الصوت، تأكد من إذن الميكروفون.');
      };
      recognition.onend = () => {
        setIsListening(false);
      };
      recognition.start();
    } catch {
      setIsListening(false);
      showToast('error', 'تعذر تشغيل البحث الصوتي.');
    }
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((f) => f !== id) : [...prev, id];
      showToast(
        exists ? 'info' : 'success',
        exists ? 'تمت الإزالة من المفضلة' : 'تمت الإضافة إلى قائمة المفضلة ❤️'
      );
      return next;
    });
  };

  const handleCopyPhone = async (phone: string, name: string) => {
    bumpInteraction();
    try {
      await navigator.clipboard.writeText(phone);
      showToast('success', `تم نسخ رقم ${name}: ${phone}`);
    } catch {
      showToast('info', `رقم الهاتف: ${phone}`);
    }
  };

  const handleToggleNotifications = async () => {
    if (typeof Notification === 'undefined') {
      setNotificationsEnabled((prev) => !prev);
      showToast('info', 'تم تفعيل تنبيهات التحديثات داخل التطبيق.');
      return;
    }
    if (Notification.permission === 'granted') {
      setNotificationsEnabled((prev) => !prev);
      showToast('info', notificationsEnabled ? 'تم إيقاف التنبيهات مؤقتاً' : 'التنبيهات مفعلة بنجاح 🔔');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      setNotificationsEnabled(true);
      showToast('success', 'تم تفعيل تنبيهات المتصفح لمتابعة الطلبات 🔔');
    } else {
      setNotificationsEnabled(true);
      showToast('info', 'سيتم عرض تنبيهات تحديث الطلبات مباشرة داخل الموقع.');
    }
  };

  const handleCreateDemoRequest = () => {
    const demoReq: ServiceRequest = {
      id: `req-${Date.now()}`,
      title: 'إصلاح عطل كهربائي بالمنزل',
      category: 'كهرباء',
      clientName: 'مواطن من حي المسيرة',
      clientPhone: '0661001122',
      location: 'حي المسيرة، طانطان',
      description: 'انقطاع مفاجئ للتيار الكهربائي في المطبخ وفحص لوحة المفاتيح.',
      providerId: 'prov-3',
      providerName: 'سعيد الكهربائي (سعيد إلكترو)',
      isDemo: true,
      status: 'pending',
      createdAt: new Date().toLocaleTimeString('ar-MA', { hour: '2-digit', minute: '2-digit' }),
      updatedAt: new Date().toISOString(),
    };
    setRequests((prev) => [demoReq, ...prev]);
    bumpInteraction();
    showToast('success', 'تم إنشاء طلب تجريبي بنجاح — يمكنك تتبعه وتحديث مراحله بالأسفل!');
  };

  const handleAdvanceRequestStatus = (id: string) => {
    const order: RequestStatus[] = ['pending', 'assigned', 'in_progress', 'completed'];
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const idx = order.indexOf(r.status);
        const nextStatus = order[Math.min(idx + 1, order.length - 1)];
        return { ...r, status: nextStatus, updatedAt: new Date().toISOString() };
      })
    );
    showToast('success', 'تم تحديث حالة الطلب بنجاح');
  };

  const handleAddProvider = (newProvider: ServiceProvider) => {
    setProviders((prev) => [newProvider, ...prev]);
    bumpInteraction();
    showToast('success', `تمت إضافة "${newProvider.name}" إلى دليل طانطان بنجاح 🎉`);
  };

  const handleBookService = (
    provider: ServiceProvider,
    clientName: string,
    clientPhone: string,
    location: string,
    description: string
  ) => {
    const req: ServiceRequest = {
      id: `req-${Date.now()}`,
      title: `طلب خدمة: ${provider.name}`,
      category: provider.categoryLabel,
      clientName,
      clientPhone,
      location,
      description,
      providerId: provider.id,
      providerName: provider.name,
      status: 'assigned',
      createdAt: new Date().toLocaleTimeString('ar-MA', { hour: '2-digit', minute: '2-digit' }),
      updatedAt: new Date().toISOString(),
    };
    setRequests((prev) => [req, ...prev]);
    bumpInteraction();
    showToast('success', 'تم إرسال طلبك ويمكنك متابعة حالته في المتتبع المباشر!');
  };

  const handleCreateUrgentRequest = (
    category: string,
    clientName: string,
    clientPhone: string,
    location: string,
    description: string
  ) => {
    const urgentMatch = providers.find(
      (p) => p.emergency && p.available && p.categoryLabel.includes(category.split(' ')[0])
    );
    const req: ServiceRequest = {
      id: `req-${Date.now()}`,
      title: `نداء طوارئ: ${category}`,
      category,
      clientName,
      clientPhone,
      location,
      description,
      providerId: urgentMatch?.id,
      providerName: urgentMatch?.name || 'أقرب حرفي طوارئ متاح',
      isUrgent: true,
      status: urgentMatch ? 'assigned' : 'pending',
      createdAt: new Date().toLocaleTimeString('ar-MA', { hour: '2-digit', minute: '2-digit' }),
      updatedAt: new Date().toISOString(),
    };
    setRequests((prev) => [req, ...prev]);
    bumpInteraction();
    showToast('warning', 'تم تسجيل نداء الطوارئ وتوجيهه في المتتبع المباشر 🚨');
  };

  const handleAddReview = (
    providerId: string,
    author: string,
    rating: number,
    comment: string
  ) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== providerId) return p;
        const newReview = {
          id: `rev-${Date.now()}`,
          author,
          rating,
          comment,
          date: new Date().toISOString().slice(0, 10),
        };
        const updatedList = [newReview, ...(p.reviewsList || [])];
        const totalScore = p.rating * p.reviewCount + rating;
        const nextCount = p.reviewCount + 1;
        const nextAvg = Number((totalScore / nextCount).toFixed(1));
        const updated = {
          ...p,
          rating: nextAvg,
          reviewCount: nextCount,
          reviewsList: updatedList,
        };
        if (detailProvider?.id === providerId) setDetailProvider(updated);
        return updated;
      })
    );
    showToast('success', 'شكراً لك! تم إضافة تقييمك بنجاح ⭐');
  };

  const handleSubmitReport = (provider: ServiceProvider, reason: string, details: string) => {
    const issue: ReportedIssue = {
      id: `rep-${Date.now()}`,
      providerId: provider.id,
      providerName: provider.name,
      reason,
      details,
      createdAt: new Date().toISOString().slice(0, 10),
      resolved: false,
    };
    setReports((prev) => [issue, ...prev]);
    showToast('success', 'تم إرسال البلاغ للإدارة، شكراً لمساهمتك في تحديث الدليل.');
  };

  const handleRegisterUser = (
    newUser: UserAccount,
    publishToDirectory: boolean,
    category: Exclude<CategoryId, 'all'>
  ): string | null => {
    if (users.some((u) => u.phone === newUser.phone)) {
      return '⚠️ رقم الهاتف مسجل مسبقاً';
    }
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);

    if (publishToDirectory && newUser.role === 'worker') {
      const today = new Date().toISOString().slice(0, 10);
      const dirEntry: ServiceProvider = {
        id: `prov-user-${newUser.id}`,
        name: newUser.name,
        category,
        categoryLabel: newUser.service || 'خدمات عامة',
        image:
          'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
        available: true,
        verified: false,
        emergency: false,
        staleWarning: false,
        rating: 5.0,
        reviewCount: 1,
        reviewsList: [],
        location: 'طانطان',
        distanceKm: 1.0,
        coords: '28.4385,-11.1031',
        description: newUser.desc || 'متوفر للعمل في طانطان',
        phone: `+212${newUser.phone.replace(/^0/, '')}`,
        whatsapp: newUser.wa,
        updatedAt: today,
      };
      setProviders((prev) => [dirEntry, ...prev]);
    }

    showToast('success', `مرحباً بك ${newUser.name}! تم إنشاء حسابك بنجاح 🎉`);
    return null;
  };

  const handleLoginUser = (phone: string, pass: string): string | null => {
    const clean = phone.replace(/[^0-9]/g, '');
    const found = users.find((u) => u.phone === clean && u.pass === pass);
    if (!found) {
      return '⚠️ رقم الهاتف أو كلمة السر غير صحيحة';
    }
    setCurrentUser(found);
    showToast('success', `مرحباً بعودتك ${found.name}!`);
    return null;
  };

  const handleUpdateUser = (id: string, patch: Partial<UserAccount>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...patch } : u)));
    setCurrentUser((prev) => (prev && prev.id === id ? { ...prev, ...patch } : prev));
    showToast('success', 'تم تحديث ملفك الشخصي بنجاح');
  };

  const filteredProviders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = providers.filter((p) => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchFav = sortBy !== 'favorites' || favorites.includes(p.id);
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCat && matchFav && matchQuery;
    });

    if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else if (sortBy === 'distance') {
      list = [...list].sort((a, b) => a.distanceKm - b.distanceKm);
    }
    return list;
  }, [providers, selectedCategory, sortBy, favorites, searchQuery]);

  const emergencyProviders = useMemo(
    () => providers.filter((p) => p.emergency || p.category === 'electricity' || p.category === 'plumbing'),
    [providers]
  );

  return (
    <div
      className={`min-h-screen ${
        isDark ? 'dark bg-[#0f0f10] text-[#e0e0e0]' : 'bg-slate-50 text-slate-900'
      } flex flex-col font-sans transition-colors duration-300`}
      dir={isRtl ? 'rtl' : 'ltr'}
      style={{ direction: isRtl ? 'rtl' : 'ltr' }}
    >
      <Header
        t={t}
        lang={lang}
        onChangeLang={setLang}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isListening={isListening}
        onVoiceSearch={handleVoiceSearch}
        isOnline={isOnline}
        isInstallable={isInstallable}
        onInstallApp={async () => {
          const accepted = await promptInstall();
          if (accepted) showToast('success', 'تم تثبيت تطبيق Tan-Tan Service على جهازك!');
        }}
        currentUser={currentUser}
        onOpenEmergency={() => setEmergencyOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenAddService={() => setAddServiceOpen(true)}
        onOpenDashboard={() => setAuthOpen(true)}
      />

      <Hero
        t={t}
        lang={lang}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isListening={isListening}
        onVoiceSearch={handleVoiceSearch}
        onOpenAddService={() => setAddServiceOpen(true)}
        providerCount={providers.length}
      />

      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 space-y-10 w-full animate-in fade-in duration-300">
        <StatsAndTips
          t={t}
          lang={lang}
          providerCount={providers.length}
          interactionsCount={interactionsCount}
          dailyVisitsCount={dailyVisitsCount}
          currentTip={DAILY_TIPS[tipIndex]}
          onNextTip={() => setTipIndex((prev) => (prev + 1) % DAILY_TIPS.length)}
        />

        <RequestTracker
          t={t}
          lang={lang}
          requests={requests}
          notificationsEnabled={notificationsEnabled}
          onToggleNotifications={handleToggleNotifications}
          onCreateDemoRequest={handleCreateDemoRequest}
          onAdvanceStatus={handleAdvanceRequestStatus}
          onDeleteRequest={(id) => {
            setRequests((prev) => prev.filter((r) => r.id !== id));
            showToast('info', 'تم حذف الطلب');
          }}
        />

        <CategoryBar
          t={t}
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <section className="space-y-6">
          <SortBar
            t={t}
            lang={lang}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalFound={filteredProviders.length}
            favoritesCount={favorites.length}
          />

          {filteredProviders.length === 0 ? (
            <div className="glass-card rounded-3xl p-10 text-center max-w-xl mx-auto space-y-3">
              <SearchX className="w-10 h-10 text-amber-500 mx-auto" />
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {t.noResultsTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.noResultsSub}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSortBy('default');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-black cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.resetFilters}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {filteredProviders.map((provider) => (
                <ProviderCard
                  key={provider.id}
                  provider={provider}
                  t={t}
                  lang={lang}
                  isFavorite={favorites.includes(provider.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onCopyPhone={handleCopyPhone}
                  onOpenDetails={setDetailProvider}
                  onOpenQR={setQrProvider}
                  onOpenReport={setReportProvider}
                  onInteraction={bumpInteraction}
                  onToast={showToast}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer t={t} />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((item) => item.id !== id))}
      />

      <ProviderDetailModal
        provider={detailProvider}
        onClose={() => setDetailProvider(null)}
        onAddReview={handleAddReview}
        onBookService={handleBookService}
        onInteraction={bumpInteraction}
      />

      <QRModal
        provider={qrProvider}
        onClose={() => setQrProvider(null)}
        onCopyPhone={handleCopyPhone}
      />

      <ReportModal
        provider={reportProvider}
        onClose={() => setReportProvider(null)}
        onSubmitReport={handleSubmitReport}
      />

      <EmergencyModal
        isOpen={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        emergencyProviders={emergencyProviders}
        onCreateUrgentRequest={handleCreateUrgentRequest}
        onInteraction={bumpInteraction}
      />

      <AddServiceModal
        isOpen={addServiceOpen}
        onClose={() => setAddServiceOpen(false)}
        onAddProvider={handleAddProvider}
      />

      <AuthAndDashboardModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        users={users}
        currentUser={currentUser}
        providers={providers}
        onRegister={handleRegisterUser}
        onLogin={handleLoginUser}
        onLogout={() => {
          setCurrentUser(null);
          showToast('info', 'تم تسجيل الخروج بنجاح');
        }}
        onUpdateUser={handleUpdateUser}
        onInteraction={bumpInteraction}
      />

      <AdminDashboardModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        providers={providers}
        requests={requests}
        reports={reports}
        users={users}
        onToggleProviderAvailable={(id) => {
          setProviders((prev) =>
            prev.map((p) => (p.id === id ? { ...p, available: !p.available } : p))
          );
          showToast('info', 'تم تحديث حالة التوفر');
        }}
        onToggleProviderVerified={(id) => {
          setProviders((prev) =>
            prev.map((p) => (p.id === id ? { ...p, verified: !p.verified } : p))
          );
          showToast('success', 'تم تحديث حالة التوثيق');
        }}
        onToggleProviderHeritage={(id) => {
          setProviders((prev) =>
            prev.map((p) => (p.id === id ? { ...p, heritage: !p.heritage } : p))
          );
          showToast('info', 'تم تحديث شارة الصانع التراثي');
        }}
        onRefreshProviderDate={(id) => {
          const today = new Date().toISOString().slice(0, 10);
          setProviders((prev) =>
            prev.map((p) =>
              p.id === id ? { ...p, updatedAt: today, staleWarning: false } : p
            )
          );
          showToast('success', 'تم تحديث تاريخ النشاط لليوم');
        }}
        onDeleteProvider={(id) => {
          setProviders((prev) => prev.filter((p) => p.id !== id));
          showToast('info', 'تم حذف البطاقة من الدليل');
        }}
        onAdvanceRequestStatus={handleAdvanceRequestStatus}
        onAssignRequestProvider={(requestId, providerId) => {
          const prov = providers.find((p) => p.id === providerId);
          setRequests((prev) =>
            prev.map((r) =>
              r.id === requestId
                ? {
                    ...r,
                    providerId: prov?.id,
                    providerName: prov?.name,
                    status: r.status === 'pending' ? 'assigned' : r.status,
                  }
                : r
            )
          );
          showToast('success', 'تم تعيين الحرفي للطلب');
        }}
        onDeleteRequest={(id) => {
          setRequests((prev) => prev.filter((r) => r.id !== id));
          showToast('info', 'تم حذف الطلب');
        }}
        onResolveReport={(id) => {
          setReports((prev) =>
            prev.map((r) => (r.id === id ? { ...r, resolved: true } : r))
          );
          showToast('success', 'تم تحديد البلاغ كمعالج');
        }}
      />
    </div>
  );
}
