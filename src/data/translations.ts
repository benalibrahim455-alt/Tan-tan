import { CategoryId, Language } from '../types';

export interface TranslationDict {
  headerSubtitle: string;
  onlineTooltip: string;
  offlineTooltip: string;
  searchPlaceholderHeader: string;
  voiceSearchTitle: string;
  emergencyBtn: string;
  adminBtn: string;
  themeLightTitle: string;
  themeDarkTitle: string;
  authBtn: string;
  addServiceBtn: string;
  heroBadge: string;
  heroTitleStart: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroSearchPlaceholder: string;
  heroAddCraftBtn: string;
  heroRegion: string;
  heroRegisteredPrefix: string;
  heroProvidersUnit: string;
  stat1Label: string;
  stat1Badge: string;
  stat1Sub: string;
  stat2Label: string;
  stat2Badge: string;
  stat2Sub: string;
  stat3Label: string;
  stat3Badge: string;
  stat3Sub: string;
  dailyTipTitle: string;
  anotherTip: string;
  trackerTitle: string;
  trackerSubtitle: string;
  notifyBtn: string;
  notifyActiveBtn: string;
  createDemoBtn: string;
  trackerEmpty: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  sortTitle: string;
  sortSubtitle: string;
  sortByLabel: string;
  sortDefault: string;
  sortRating: string;
  sortDistance: string;
  sortFavorites: string;
  foundPrefix: string;
  availableNow: string;
  busy: string;
  heritageBadge: string;
  reviewsWord: string;
  kmUnit: string;
  mapBtn: string;
  staleWarning: string;
  emergencyCardBtn: string;
  callNow: string;
  whatsapp: string;
  copyNumber: string;
  share: string;
  fullDetails: string;
  qrTitle: string;
  updatedPrefix: string;
  reportError: string;
  footerTagline: string;
  footerLove: string;
  footerRights: string;
  noResultsTitle: string;
  noResultsSub: string;
  resetFilters: string;
  installApp: string;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  ar: {
    headerSubtitle: 'بوابة طانطان الرقمية للخدمات',
    onlineTooltip: 'متصل بالإنترنت',
    offlineTooltip: 'وضع عدم الاتصال (PWA)',
    searchPlaceholderHeader: 'ابحث عن حرفي، خدمة، أو كلمة مفتاحية...',
    voiceSearchTitle: 'ابحث بصوتك',
    emergencyBtn: 'خدمة طارئة',
    adminBtn: 'لوحة الإدارة',
    themeLightTitle: 'تفعيل الوضع المضيء',
    themeDarkTitle: 'تفعيل الوضع الداكن',
    authBtn: 'حساب جديد / تسجيل الدخول',
    addServiceBtn: 'أضف خدمة مجاناً',
    heroBadge: 'الدليل المهني الأول والمنصة الخدمية لمدينة طانطان',
    heroTitleStart: 'بوابة ',
    heroTitleHighlight: 'طانطان للخدمات',
    heroSubtitle:
      'نصلك بأفضل الحرفيين، الصناع التقليديين، وأصحاب المحلات التجارية بمدينة طانطان ونواحيها. تصفح الخدمات، ابحث حسب الحرفة وتواصل مباشرة عبر الواتساب مجاناً وبكل سهولة.',
    heroSearchPlaceholder: 'ابحث عن حرفي، صباغ، كهربائي، خياط...',
    heroAddCraftBtn: 'أضف حرفتك مجاناً',
    heroRegion: 'المنطقة: طانطان، طانطان الشاطئ (الوطية) والنواحي',
    heroRegisteredPrefix: 'مسجل لدينا حالياً: ',
    heroProvidersUnit: 'حرفي ومحل',
    stat1Label: 'الحرفيين والمحلات المسجلة',
    stat1Badge: 'جديد +100%',
    stat1Sub: 'جميع مجالات الصيانة والخدمات بطانطان',
    stat2Label: 'إجمالي التفاعلات والطلبات',
    stat2Badge: 'نشط مباشر',
    stat2Sub: 'مكالمات ورسائل واتساب وخرائط',
    stat3Label: 'متوسط الزوار اليومي',
    stat3Badge: 'مباشر الآن',
    stat3Sub: 'معدل الزيارات اليومي لمدينة طانطان',
    dailyTipTitle: 'فكرة اليوم',
    anotherTip: 'نصيحة أخرى',
    trackerTitle: 'متابعة حالة طلبات الخدمة المباشرة',
    trackerSubtitle: 'تتبع حالة طلبات الصيانة وتسهيل التواصل بين المواطنين والإدارة لتأكيد الإنجاز.',
    notifyBtn: 'تنبيهي بالتحديثات',
    notifyActiveBtn: 'التنبيهات مفعلة',
    createDemoBtn: 'إنشاء طلب تجريبي',
    trackerEmpty:
      'لا توجد طلبات نشطة حالياً. أرسل طلباً جديداً باستخدام زر "طلب خدمة مجاناً" بالأعلى، أو اضغط على "إنشاء طلب تجريبي" لرؤية آلية التتبع الإدارية!',
    categoriesTitle: 'تصفح حسب الحرفة والخدمة',
    categoriesSubtitle: 'اختر الفئة المناسبة لاحتياجك',
    sortTitle: 'دليل الحرفيين والخدمات في طانطان',
    sortSubtitle: 'تواصل مباشر بدون وسطاء مع أفضل المهنيين والمحلات',
    sortByLabel: 'ترتيب حسب:',
    sortDefault: 'الافتراضي',
    sortRating: '⭐ الأعلى تقييماً',
    sortDistance: '📍 الأقرب مسافة',
    sortFavorites: 'المفضلة',
    foundPrefix: 'تم العثور على: ',
    availableNow: 'متوفر الآن',
    busy: 'مشغول',
    heritageBadge: 'صانع تراثي 🌟',
    reviewsWord: 'تقييم',
    kmUnit: 'كلم',
    mapBtn: 'الخريطة',
    staleWarning: 'لم يقم بالتحديث منذ 30+ يوم (قد يكون غير متوفر)',
    emergencyCardBtn: 'خدمة طارئة (اتصال فوري) 🚨',
    callNow: 'اتصل الآن',
    whatsapp: 'واتساب',
    copyNumber: 'نسخ الرقم',
    share: 'مشاركة',
    fullDetails: 'التفاصيل الكاملة',
    qrTitle: 'عرض رمز QR الخاص بالحرفي',
    updatedPrefix: 'تحديث:',
    reportError: 'إبلاغ عن خطأ',
    footerTagline: 'بوابة طانطان الرقمية للخدمات',
    footerLove: 'صُنع بحب لأجل مدينة طانطان العريقة',
    footerRights: 'جميع الحقوق محفوظة © 2026',
    noResultsTitle: 'لم يتم العثور على نتائج مطابقة',
    noResultsSub: 'جرب تغيير كلمات البحث أو اختيار فئة أخرى',
    resetFilters: 'إعادة ضبط الفلترة',
    installApp: 'تثبيت التطبيق',
  },
  fr: {
    headerSubtitle: 'Portail numérique des services de Tan-Tan',
    onlineTooltip: 'En ligne',
    offlineTooltip: 'Mode hors ligne (PWA)',
    searchPlaceholderHeader: 'Rechercher un artisan, service ou mot-clé...',
    voiceSearchTitle: 'Recherche vocale',
    emergencyBtn: 'Service urgent',
    adminBtn: 'Administration',
    themeLightTitle: 'Activer le mode clair',
    themeDarkTitle: 'Activer le mode sombre',
    authBtn: 'Inscription / Connexion',
    addServiceBtn: 'Ajouter gratuitement',
    heroBadge: 'Le premier annuaire professionnel et portail de services à Tan-Tan',
    heroTitleStart: 'Portail ',
    heroTitleHighlight: 'Tan-Tan Services',
    heroSubtitle:
      'Nous vous mettons en relation avec les meilleurs artisans, maîtres traditionnels et commerces de Tan-Tan et ses environs. Contactez-les directement via WhatsApp gratuitement.',
    heroSearchPlaceholder: 'Rechercher un artisan, peintre, électricien, tailleur...',
    heroAddCraftBtn: 'Ajouter votre métier gratuitement',
    heroRegion: 'Région : Tan-Tan, Tan-Tan Plage (El Ouatia) et environs',
    heroRegisteredPrefix: 'Inscrits actuellement : ',
    heroProvidersUnit: 'artisans & commerces',
    stat1Label: 'Artisans & établissements inscrits',
    stat1Badge: 'Nouveau +100%',
    stat1Sub: 'Tous les domaines de maintenance et services à Tan-Tan',
    stat2Label: 'Interactions & demandes directes',
    stat2Badge: 'Actif en direct',
    stat2Sub: 'Appels, messages WhatsApp et itinéraires',
    stat3Label: 'Visiteurs quotidiens',
    stat3Badge: 'En direct',
    stat3Sub: 'Fréquentation quotidienne pour la ville de Tan-Tan',
    dailyTipTitle: 'Conseil du jour',
    anotherTip: 'Autre conseil',
    trackerTitle: 'Suivi en direct des demandes de service',
    trackerSubtitle: 'Suivez l’état des demandes de maintenance entre citoyens et administration.',
    notifyBtn: 'Activer les alertes',
    notifyActiveBtn: 'Alertes activées',
    createDemoBtn: 'Créer une demande test',
    trackerEmpty:
      'Aucune demande active pour le moment. Envoyez une nouvelle demande ou cliquez sur "Créer une demande test" pour voir le suivi en direct.',
    categoriesTitle: 'Parcourir par métier et service',
    categoriesSubtitle: 'Sélectionnez la catégorie adaptée à votre besoin',
    sortTitle: 'Annuaire des artisans et services à Tan-Tan',
    sortSubtitle: 'Contact direct sans intermédiaires',
    sortByLabel: 'Trier par :',
    sortDefault: 'Par défaut',
    sortRating: '⭐ Mieux notés',
    sortDistance: '📍 Plus proches',
    sortFavorites: 'Favoris',
    foundPrefix: 'Trouvés : ',
    availableNow: 'Disponible',
    busy: 'Occupé',
    heritageBadge: 'Artisan du patrimoine 🌟',
    reviewsWord: 'avis',
    kmUnit: 'km',
    mapBtn: 'Carte',
    staleWarning: 'Pas mis à jour depuis 30+ jours (peut être indisponible)',
    emergencyCardBtn: 'Urgence (Appel immédiat) 🚨',
    callNow: 'Appeler',
    whatsapp: 'WhatsApp',
    copyNumber: 'Copier numéro',
    share: 'Partager',
    fullDetails: 'Détails complets',
    qrTitle: 'Afficher le code QR',
    updatedPrefix: 'Mise à jour :',
    reportError: 'Signaler une erreur',
    footerTagline: 'Portail numérique des services de Tan-Tan',
    footerLove: 'Fait avec passion pour la ville de Tan-Tan',
    footerRights: 'Tous droits réservés © 2026',
    noResultsTitle: 'Aucun résultat trouvé',
    noResultsSub: 'Essayez d’autres mots-clés ou une autre catégorie',
    resetFilters: 'Réinitialiser les filtres',
    installApp: 'Installer l’app',
  },
  en: {
    headerSubtitle: 'Tan-Tan Digital Services Portal',
    onlineTooltip: 'Online',
    offlineTooltip: 'Offline mode (PWA)',
    searchPlaceholderHeader: 'Search for an artisan, service, or keyword...',
    voiceSearchTitle: 'Voice search',
    emergencyBtn: 'Emergency',
    adminBtn: 'Admin Panel',
    themeLightTitle: 'Switch to light mode',
    themeDarkTitle: 'Switch to dark mode',
    authBtn: 'Sign Up / Login',
    addServiceBtn: 'Add Service Free',
    heroBadge: 'The #1 professional directory and services platform for Tan-Tan',
    heroTitleStart: '',
    heroTitleHighlight: 'Tan-Tan Services Portal',
    heroSubtitle:
      'Connecting you with the finest artisans, traditional craftsmen, and local businesses across Tan-Tan. Browse services and contact directly via WhatsApp for free.',
    heroSearchPlaceholder: 'Search artisan, painter, electrician, tailor...',
    heroAddCraftBtn: 'Add Your Craft Free',
    heroRegion: 'Area: Tan-Tan, Tan-Tan Plage (El Ouatia) & Surroundings',
    heroRegisteredPrefix: 'Currently registered: ',
    heroProvidersUnit: 'artisans & shops',
    stat1Label: 'Registered Artisans & Shops',
    stat1Badge: 'New +100%',
    stat1Sub: 'All maintenance & service sectors in Tan-Tan',
    stat2Label: 'Direct Interactions & Requests',
    stat2Badge: 'Live Active',
    stat2Sub: 'Calls, WhatsApp messages & map routes',
    stat3Label: 'Daily Portal Visitors',
    stat3Badge: 'Live Now',
    stat3Sub: 'Daily visit average for Tan-Tan city',
    dailyTipTitle: 'Tip of the Day',
    anotherTip: 'Another Tip',
    trackerTitle: 'Live Service Request Tracker',
    trackerSubtitle: 'Track maintenance requests and coordinate between citizens and management.',
    notifyBtn: 'Notify Me',
    notifyActiveBtn: 'Alerts Active',
    createDemoBtn: 'Create Demo Request',
    trackerEmpty:
      'No active requests right now. Submit a request or click "Create Demo Request" to preview the live tracking workflow.',
    categoriesTitle: 'Browse by Craft & Service',
    categoriesSubtitle: 'Choose the right category for your needs',
    sortTitle: 'Tan-Tan Artisans & Services Directory',
    sortSubtitle: 'Direct contact with verified professionals & local shops',
    sortByLabel: 'Sort by:',
    sortDefault: 'Default',
    sortRating: '⭐ Top Rated',
    sortDistance: '📍 Nearest',
    sortFavorites: 'Favorites',
    foundPrefix: 'Found: ',
    availableNow: 'Available Now',
    busy: 'Busy',
    heritageBadge: 'Heritage Artisan 🌟',
    reviewsWord: 'reviews',
    kmUnit: 'km',
    mapBtn: 'Map',
    staleWarning: 'Not updated in 30+ days (may be unavailable)',
    emergencyCardBtn: 'Emergency (Instant Call) 🚨',
    callNow: 'Call Now',
    whatsapp: 'WhatsApp',
    copyNumber: 'Copy Number',
    share: 'Share',
    fullDetails: 'Full Details',
    qrTitle: 'Show Artisan QR Code',
    updatedPrefix: 'Updated:',
    reportError: 'Report Error',
    footerTagline: 'Tan-Tan Digital Services Portal',
    footerLove: 'Made with love for the historic city of Tan-Tan',
    footerRights: 'All rights reserved © 2026',
    noResultsTitle: 'No matching results found',
    noResultsSub: 'Try adjusting your search keywords or selecting another category',
    resetFilters: 'Reset Filters',
    installApp: 'Install App',
  },
  es: {
    headerSubtitle: 'Portal Digital de Servicios de Tan-Tan',
    onlineTooltip: 'En línea',
    offlineTooltip: 'Modo sin conexión (PWA)',
    searchPlaceholderHeader: 'Buscar artesano, servicio o palabra clave...',
    voiceSearchTitle: 'Búsqueda por voz',
    emergencyBtn: 'Emergencia',
    adminBtn: 'Panel Admin',
    themeLightTitle: 'Activar modo claro',
    themeDarkTitle: 'Activar modo oscuro',
    authBtn: 'Registro / Entrar',
    addServiceBtn: 'Añadir Servicio Gratis',
    heroBadge: 'El primer directorio profesional y plataforma de servicios en Tan-Tan',
    heroTitleStart: 'Portal ',
    heroTitleHighlight: 'Servicios Tan-Tan',
    heroSubtitle:
      'Te conectamos con los mejores artesanos, maestros tradicionales y comercios de Tan-Tan y alrededores. Contacta gratis por WhatsApp.',
    heroSearchPlaceholder: 'Buscar artesano, pintor, electricista, sastre...',
    heroAddCraftBtn: 'Añade tu Oficio Gratis',
    heroRegion: 'Zona: Tan-Tan, Playa de Tan-Tan (El Ouatia) y alrededores',
    heroRegisteredPrefix: 'Registrados actualmente: ',
    heroProvidersUnit: 'artesanos y locales',
    stat1Label: 'Artesanos y comercios registrados',
    stat1Badge: 'Nuevo +100%',
    stat1Sub: 'Todos los sectores de mantenimiento y servicios en Tan-Tan',
    stat2Label: 'Interacciones y solicitudes directas',
    stat2Badge: 'Activo en vivo',
    stat2Sub: 'Llamadas, mensajes de WhatsApp y mapas',
    stat3Label: 'Visitas diarias al portal',
    stat3Badge: 'En vivo',
    stat3Sub: 'Promedio diario de visitas en Tan-Tan',
    dailyTipTitle: 'Consejo del día',
    anotherTip: 'Otro consejo',
    trackerTitle: 'Seguimiento en vivo de solicitudes',
    trackerSubtitle: 'Sigue el estado de las solicitudes entre ciudadanos y administración.',
    notifyBtn: 'Activar avisos',
    notifyActiveBtn: 'Avisos activos',
    createDemoBtn: 'Crear solicitud demo',
    trackerEmpty:
      'No hay solicitudes activas. Crea una solicitud o pulsa "Crear solicitud demo" para ver el seguimiento en vivo.',
    categoriesTitle: 'Explorar por oficio y servicio',
    categoriesSubtitle: 'Elige la categoría que necesitas',
    sortTitle: 'Directorio de Artesanos y Servicios en Tan-Tan',
    sortSubtitle: 'Contacto directo sin intermediarios',
    sortByLabel: 'Ordenar por:',
    sortDefault: 'Predeterminado',
    sortRating: '⭐ Mejor valorados',
    sortDistance: '📍 Más cercanos',
    sortFavorites: 'Favoritos',
    foundPrefix: 'Encontrados: ',
    availableNow: 'Disponible',
    busy: 'Ocupado',
    heritageBadge: 'Artesano tradicional 🌟',
    reviewsWord: 'reseñas',
    kmUnit: 'km',
    mapBtn: 'Mapa',
    staleWarning: 'Sin actualizar hace 30+ días (puede no estar disponible)',
    emergencyCardBtn: 'Emergencia (Llamada inmediata) 🚨',
    callNow: 'Llamar ahora',
    whatsapp: 'WhatsApp',
    copyNumber: 'Copiar número',
    share: 'Compartir',
    fullDetails: 'Detalles completos',
    qrTitle: 'Ver código QR',
    updatedPrefix: 'Actualizado:',
    reportError: 'Reportar error',
    footerTagline: 'Portal Digital de Servicios de Tan-Tan',
    footerLove: 'Hecho con cariño para la ciudad de Tan-Tan',
    footerRights: 'Todos los derechos reservados © 2026',
    noResultsTitle: 'No se encontraron resultados',
    noResultsSub: 'Prueba con otras palabras o selecciona otra categoría',
    resetFilters: 'Restablecer filtros',
    installApp: 'Instalar App',
  },
};

export const CATEGORY_LABELS: Record<CategoryId, Record<Language, string>> = {
  all: {
    ar: 'كل الحرف والخدمات',
    fr: 'Tous les métiers',
    en: 'All Crafts & Services',
    es: 'Todos los servicios',
  },
  mechanics: {
    ar: 'ميكانيك وصيانة',
    fr: 'Mécanique & Maintenance',
    en: 'Mechanics & Repair',
    es: 'Mecánica y Mantenimiento',
  },
  carpentry: {
    ar: 'نجارة وألومنيوم',
    fr: 'Menuiserie & Aluminium',
    en: 'Carpentry & Aluminum',
    es: 'Carpintería y Aluminio',
  },
  electricity: {
    ar: 'كهرباء',
    fr: 'Électricité',
    en: 'Electricity',
    es: 'Electricidad',
  },
  plumbing: {
    ar: 'ترصيص وسباكة',
    fr: 'Plomberie',
    en: 'Plumbing',
    es: 'Fontanería',
  },
  tailoring: {
    ar: 'خياطة وطرز',
    fr: 'Couture & Artisanat',
    en: 'Tailoring & Heritage',
    es: 'Sastrería y Artesanía',
  },
  painting: {
    ar: 'صباغة وديكور',
    fr: 'Peinture & Décor',
    en: 'Painting & Decor',
    es: 'Pintura y Decoración',
  },
  materials: {
    ar: 'مواد ومحلات ومبيعات',
    fr: 'Matériaux & Magasins',
    en: 'Materials & Stores',
    es: 'Materiales y Tiendas',
  },
  hotels: {
    ar: 'فنادق وإقامات',
    fr: 'Hôtels & Résidences',
    en: 'Hotels & Stays',
    es: 'Hoteles y Estancias',
  },
  cafes: {
    ar: 'مقاهي ومطاعم',
    fr: 'Cafés & Restaurants',
    en: 'Cafés & Restaurants',
    es: 'Cafés y Restaurantes',
  },
};
