export type Language = 'ar' | 'en' | 'fr' | 'es';

export interface LanguageMeta {
  code: Language;
  label: string;
  nativeName: string;
  dir: 'rtl' | 'ltr';
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'ar', label: 'AR', nativeName: 'العربية', dir: 'rtl' },
  { code: 'en', label: 'EN', nativeName: 'English', dir: 'ltr' },
  { code: 'fr', label: 'FR', nativeName: 'Français', dir: 'ltr' },
  { code: 'es', label: 'ES', nativeName: 'Español', dir: 'ltr' },
];

export interface TranslationDict {
  common: {
    brandSubtitle: string;
    loading: string;
    credits: string;
    cancel: string;
    save: string;
    confirm: string;
    close: string;
    copied: string;
    copyImei: string;
    available: string;
    noData: string;
    adminRole: string;
    userRole: string;
    status: {
      pending: string;
      processing: string;
      completed: string;
      failed: string;
    };
  };
  nav: {
    mainMenu: string;
    serviceCategories: string;
    ordersWallet: string;
    adminSection: string;
    dashboard: string;
    orderNewService: string;
    imeiService: string;
    serverServices: string;
    remoteService: string;
    fileServices: string;
    orderHistory: string;
    depositCredits: string;
    myProfile: string;
    adminPanel: string;
    logout: string;
    services: string;
    orders: string;
    admin: string;
    verifyEmailAlert: string;
    login: string;
    register: string;
    menu: string;
    allServices: string;
    availableBalance: string;
    adminAccount: string;
    clientAccount: string;
    languageLabel: string;
    themeLabel: string;
    themeDefault: string;
    themeLight: string;
    switchToLight: string;
    switchToDefault: string;
  };
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    subtitle: string;
    ctaStart: string;
    ctaBrowse: string;
    ctaLogin: string;
    heroImgAlt: string;
    slider: {
      prevAria: string;
      nextAria: string;
      imeiUnlock: {
        tabLabel: string;
        kicker: string;
        title: string;
        desc: string;
        highlights: string[];
        brandsLabel: string;
        cta: string;
      };
      frpBypass: {
        tabLabel: string;
        kicker: string;
        title: string;
        desc: string;
        highlights: string[];
        brandsLabel: string;
        cta: string;
      };
      toolRental: {
        tabLabel: string;
        kicker: string;
        title: string;
        desc: string;
        cta: string;
        tools: Array<{
          name: string;
          duration: string;
          desc: string;
        }>;
      };
    };
    about: {
      kicker: string;
      title: string;
      p1: string;
      p2: string;
      ctaServices: string;
      ctaSupport: string;
      pillars: Array<{
        title: string;
        desc: string;
      }>;
    };
    categories: {
      remoteTitle: string;
      remoteDesc: string;
      imeiTitle: string;
      imeiDesc: string;
      serverTitle: string;
      serverDesc: string;
      fileTitle: string;
      fileDesc: string;
    };
    howTitle: string;
    howSubtitle: string;
    howImgAlt: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    downloadTool: string;
    fullPrivacy: string;
    rateBadge: string;
    specialties: {
      sectionTitle: string;
      sectionSubtitle: string;
      devKicker: string;
      devTitle: string;
      devDesc: string;
      devImgAlt: string;
      devFeatures: string[];
      devStatements: Array<{ title: string; text: string }>;
      devCta: string;
      socialKicker: string;
      socialTitle: string;
      socialDesc: string;
      socialImgAlt: string;
      socialPlatforms: string[];
      socialStatements: Array<{ title: string; text: string }>;
      socialCta: string;
      secondaryCta: string;
    };
  };
  auth: {
    registerTitle: string;
    registerSubtitle: string;
    firstName: string;
    lastName: string;
    email: string;
    countryCode: string;
    phone: string;
    phonePlaceholder: string;
    password: string;
    registerBtn: string;
    alreadyAccount: string;
    loginLink: string;
    loginTitle: string;
    loginSubtitle: string;
    loginBtn: string;
    orVia: string;
    googleBtn: string;
    noAccount: string;
    registerLink: string;
    forgotPasswordLink: string;
    forgotTitle: string;
    forgotSubtitle: string;
    sendResetBtn: string;
    sendingResetBtn: string;
    resetEmailSent: string;
    backToLogin: string;
    invalidEmailError: string;
    verifyEmailTitle: string;
    verifyEmailSubtitle: string;
    verifyEmailSentTo: string;
    checkVerificationBtn: string;
    checkingVerificationBtn: string;
    resendVerificationBtn: string;
    resendingVerificationBtn: string;
    verificationNotDoneError: string;
    verificationResentSuccess: string;
    useAnotherEmailBtn: string;
    publicAdminLoginBlocked: string;
  };
  dashboard: {
    title: string;
    welcome: string;
    depositBtn: string;
    newOrderBtn: string;
    addCreditsShort: string;
    availableBalance: string;
    totalOrders: string;
    inProgress: string;
    completedOrders: string;
    rejectedOrders: string;
    remoteCardTitle: string;
    remoteCardDesc: string;
    downloadTool: string;
    remoteServicesBtn: string;
    recentOrders: string;
    viewAll: string;
    noOrdersYet: string;
    colService: string;
    colImei: string;
    colDate: string;
    colStatus: string;
    colCost: string;
  };
  services: {
    title: string;
    subtitleWithCount: (count: number) => string;
    subtitleEmpty: string;
    searchPlaceholder: string;
    catAll: string;
    catImeiAll: string;
    catRemote: string;
    saveToDbBtn: string;
    saving: string;
    noCatalogYet: string;
    catalogHelp: string;
    goToAdminSync: string;
    emptyCategoryTitle: (cat: string) => string;
    emptyCategoryDesc: (count: number) => string;
    showAllServices: (count: number) => string;
    addServiceInCat: (cat: string) => string;
    defaultDesc: string;
    customSectionTag: string;
    servicesAvailableCount: (count: number) => string;
  };
  orders: {
    title: string;
    emptyTitle: string;
    browseBtn: string;
    resultLabel: string;
    statusLabel: string;
  };
  profile: {
    membership: string;
    balance: string;
    extraDepositTitle: string;
    depositNowTitle: string;
    depositNowDesc: string;
  };
  deposit: {
    title: string;
    rate: string;
    cryptoTab: string;
    localTab: string;
    amountLabel: string;
    receiveHint: (amount: number) => string;
    quickAmountsLabel: string;
    submitBtn: string;
    submittingBtn: string;
    submittedSuccess: string;
    postSubmitHint: string;
    recentDepositsTitle: string;
    instructionsTitle: string;
    requiredNetwork: string;
    walletAddress: string;
    cryptoNote: string;
    currentMethod: string;
    localMethodName: string;
    localNote: string;
    whatsappBtn: string;
    telegramBtn: string;
    jeebAccountLabel: string;
    supportContactLabel: string;
    stepsTitle: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    statusPending: string;
    statusApproved: string;
    statusRejected: string;
  };
  orderModal: {
    loginToContinue: string;
    confirmOrderBtn: string;
    title: string;
    imeiLabel: string;
    imeiPlaceholder: string;
    imeiRequired: string;
    fieldRequired: (label: string) => string;
    invalidEmailField: (label: string) => string;
    atLeastOneFieldRequired: string;
    requiredBadge: string;
    optionalBadge: string;
    customFieldsNote: string;
    serviceCost: string;
    yourBalance: string;
    finalBalance: string;
    submitBtn: string;
  };
  admin: {
    breadcrumb: string;
    title: string;
    topUpUserBtn: string;
    kpiUsers: string;
    kpiTotalCredits: string;
    kpiOrders: string;
    kpiOrdersSummary: (active: number, completed: number) => string;
    kpiPendingDeposits: string;
    kpiTotalDeposits: string;
    kpiRevenue: string;
    kpiSavedServices: string;
    tabOverview: string;
    tabUsers: (count: number) => string;
    tabOrders: (count: number) => string;
    tabDeposits: (pending: number) => string;
    tabServices: (count: number) => string;
    recentOrdersTitle: string;
    viewAllOrders: (count: number) => string;
    noOrders: string;
    updateBtn: string;
    registeredUsersTitle: string;
    manageAllUsers: (count: number) => string;
    noUsers: string;
    topUpBtn: string;
    pendingDepositsTitle: (count: number) => string;
    fullDepositsLog: string;
    noPendingDeposits: string;
    approveAndCredit: string;
    reject: string;
    userSearchPlaceholder: string;
    filterAll: (count: number) => string;
    filterUsers: (count: number) => string;
    filterAdmins: (count: number) => string;
    noMatchingUsers: string;
    resetSearch: string;
    colUser: string;
    colPhone: string;
    colRole: string;
    colOrdersCount: string;
    colCurrentBalance: string;
    colActions: string;
    orderCountSuffix: string;
    deductBtn: string;
    makeUser: string;
    makeAdmin: string;
    orderSearchPlaceholder: string;
    noMatchingOrders: string;
    showAllOrders: string;
    colServiceOrder: string;
    colClient: string;
    colCost: string;
    colDate: string;
    colStatus: string;
    colResult: string;
    colManage: string;
    updateStatusBtn: string;
    noDeposits: string;
    amountLabel: string;
    acceptBtn: string;
    approvedDone: string;
    rejectedDone: string;
    savedCount: (count: number) => string;
    profitMarginLabel: string;
    applyingMarginBtn: string;
    colOriginalPrice: string;
    colProfitValue: string;
    colSellingPrice: string;
    manualSourceLabel: string;
    marginFormulaHint: string;
    addManualTitle: string;
    serviceNamePlaceholder: string;
    pricePlaceholder: string;
    deliveryPlaceholder: string;
    descPlaceholder: string;
    addingBtn: string;
    addServiceBtn: string;
    topUpModalTitle: string;
    targetUserLabel: string;
    noUsersOption: string;
    addCreditMode: string;
    deductCreditMode: string;
    amountCrLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    expectedBalance: string;
    executing: string;
    confirmOp: string;
    editOrderTitle: (id: string) => string;
    changeStatusLabel: string;
    resultNoteLabel: string;
    resultNotePlaceholder: string;
    refundCheckbox: (cost: string) => string;
    savingChanges: string;
    saveChangesBtn: string;
    categoriesTitle: string;
    categoriesDesc: string;
    catNamePlaceholder: string;
    catDescPlaceholder: string;
    catColorLabel: string;
    addCategoryBtn: string;
    addingCategoryBtn: string;
    noCustomCategories: string;
    addServiceUnderCat: string;
    servicesInCatCount: (count: number) => string;
    activeLabel: string;
    inactiveLabel: string;
    deleteBtn: string;
    confirmDeleteBtn: string;
    builtInCatGroup: string;
    customCatGroup: string;
    groupNamePlaceholder: string;
    selectCategoryLabel: string;
    editServiceTitle: string;
    updateServiceBtn: string;
    cancelEditBtn: string;
    savedServicesListTitle: string;
    filterSourceAll: string;
    filterSourceManual: string;
    filterSourceDhru: string;
    searchServicesPlaceholder: string;
    noServicesMatch: string;
    editBtn: string;
    catExistsError: string;
    catAddedMsg: (name: string) => string;
    catDeletedMsg: (name: string) => string;
    serviceUpdatedMsg: (name: string) => string;
    dhruTitle: string;
    dhruDesc: string;
    dhruConnectedBadge: string;
    dhruNotConfiguredBadge: string;
    dhruConnectionStringLabel: string;
    dhruConnectionStringPlaceholder: string;
    dhruUrlLabel: string;
    dhruUsernameLabel: string;
    dhruApiKeyLabel: string;
    dhruSaveConnectBtn: string;
    dhruSavingConnectBtn: string;
    dhruDisconnectBtn: string;
    dhruAccountBalanceLabel: string;
    dhruFetchOriginalBtn: string;
    dhruFetchingOriginalBtn: string;
    dhruLiveOriginalCount: (count: number) => string;
    dhruApplyMarginSavedBtn: (pct: number) => string;
    dhruSyncNowBtn: string;
    dhruSyncingBtn: string;
    dhruShowCatalogBtn: string;
    dhruHideCatalogBtn: string;
    dhruColOriginalPrice: string;
    dhruSearchPlaceholder: string;
    portalBadge: string;
    portalTitle: string;
    portalSubtitle: string;
    navSectionTitle: string;
    openAdminPortal: string;
    backToStorefront: string;
    adminGateTitle: string;
    adminGateSubtitle: string;
    adminGateOnlyNote: string;
    accessDeniedTitle: string;
    accessDeniedDesc: string;
    switchAccountBtn: string;
    adminSessionLabel: string;
    copyPrivateUrlBtn: string;
    privateUrlCopied: string;
    customApiSectionTitle: string;
    customApiSectionDesc: string;
    customApiGroupNameLabel: string;
    customApiGroupNamePlaceholder: string;
    customApiGroupNameHint: string;
    customApiCatDescLabel: string;
    customApiCatDescPlaceholder: string;
    customApiProtocolLabel: string;
    customApiProtocolDhru: string;
    customApiProtocolJson: string;
    customApiUrlLabel: string;
    customApiUsernameLabel: string;
    customApiKeyLabel: string;
    customApiQuickConnLabel: string;
    customApiQuickConnPlaceholder: string;
    customApiAuthModeLabel: string;
    customApiAuthHeaderLabel: string;
    customApiOrderUrlLabel: string;
    customApiSaveSyncBtn: string;
    customApiSavingSyncBtn: string;
    customApiConnectedTitle: string;
    customApiNoSources: string;
    customApiPreviewBtn: string;
    customApiResyncBtn: string;
    customApiApplyMarginBtn: string;
    customApiDeleteBtn: string;
    filterSourceCustomApi: string;
    customApiWorkbenchTitle: string;
    customApiWorkbenchSubtitle: string;
    customApiAllGroups: string;
    customApiGroupsSummary: (groups: number, total: number) => string;
    customApiSelectedBadge: (selected: number) => string;
    customApiTargetCatLabel: string;
    customApiTargetCatPlaceholder: string;
    customApiSelectAllVisible: string;
    customApiDeselectVisible: string;
    customApiClearAllSelection: string;
    customApiFilterSelected: string;
    customApiFilterUnselected: string;
    customApiFilterPublished: string;
    customApiPublishedBadge: string;
    customApiDraftBadge: string;
    customApiProviderGroupCol: string;
    customApiTargetSectionCol: string;
    customApiPublishSelectedBtn: (count: number) => string;
    customApiPublishingBtn: string;
    customApiCloseWorkbenchBtn: string;
    bulkDeleteFilteredBtn: (count: number) => string;
    bulkDeleteConfirmBtn: (count: number) => string;
    orphanedSourcesTitle: string;
    orphanedSourcesDesc: string;
    purgeProviderBtn: (count: number) => string;
    customFieldsTitle: string;
    customFieldsDesc: string;
    customFieldsPresetImei: string;
    customFieldsPresetToolRental: string;
    customFieldsPresetSocialRecovery: string;
    customFieldsPresetRemoteUsb: string;
    customFieldsAddFieldBtn: string;
    customFieldsApplyAllGroupsBtn: string;
    customFieldsAppliedAllMsg: string;
    customFieldsPreviewTitle: string;
    customFieldsColHeader: string;
    customFieldsCountBadge: (count: number) => string;
    customFieldsEmptyHint: string;
    customFieldsFieldLabelPlaceholder: string;
    customFieldsFieldPlaceholderHint: string;
    customFieldsFieldTypeLabel: string;
    customFieldsTypeText: string;
    customFieldsTypeEmail: string;
    customFieldsTypeTel: string;
    customFieldsTypeNumber: string;
    customFieldsTypeTextarea: string;
    customFieldsRequiredToggle: string;
    customFieldsOptionalToggle: string;
    customFieldsPickGroupHint: string;
    colOrderInputs: string;
    tabAddedApis: string;
    addedApisTitle: string;
    addedApisSubtitle: string;
    addNewApiBtn: string;
    addNewApiModalTitle: string;
    addNewApiModalSubtitle: string;
    apiCompanyNameLabel: string;
    apiCompanyNamePlaceholder: string;
    apiSourceNameLabel: string;
    saveApiBtn: string;
    savingApiBtn: string;
    addedApisListTitle: string;
    addedApisListCount: (count: number) => string;
    addedApisEmptyTitle: string;
    addedApisEmptyDesc: string;
    selectApiPromptTitle: string;
    selectApiPromptDesc: string;
    apiCompanyLabel: string;
    apiServicesTableTitle: string;
    apiRefreshServicesBtn: string;
    apiOpenInWorkbenchBtn: string;
    apiGroupFilterAll: string;
    apiColId: string;
    apiColService: string;
    apiColGroup: string;
    apiColDelivery: string;
    apiColBasePrice: string;
    apiColSellPrice: string;
    apiColPublishState: string;
    apiStatusPublished: string;
    apiStatusNotPublished: string;
    apiSearchServicesPlaceholder: string;
    apiServicesLoading: string;
    apiPrimaryDhruBadge: string;
    apiShowMoreServices: (remaining: number) => string;
    apiSaveSuccessMsg: (company: string, count: number) => string;
    apiTemplateColHeader: string;
    apiSelectedGroupsTemplatesTitle: string;
    apiSelectedGroupsTemplatesDesc: string;
    apiTemplateCustomOption: string;
    apiCustomizeFieldsBtn: string;
    apiNoGroupSelectedForPublish: string;
    apiUnpublishDeleteBtn: string;
    apiUnpublishSelectedBtn: (count: number) => string;
    apiUnpublishingBtn: string;
  };
  footer: {
    aboutText: string;
    quickLinksTitle: string;
    linkHome: string;
    linkAbout: string;
    linkServices: string;
    linkRegister: string;
    linkDashboard: string;
    supportTitle: string;
    supportDesc: string;
    supportPhoneLabel: string;
    whatsappSupport: string;
    telegramSupport: string;
    copyright: string;
  };
  appMode: {
    openAppBtn: string;
    openAppShort: string;
    installAppBtn: string;
    installAppShort: string;
    installedBadge: string;
    backToWeb: string;
    offlineBanner: string;
    tabHome: string;
    tabServices: string;
    tabOrders: string;
    tabWallet: string;
    tabAccount: string;
    heroGreeting: string;
    guestHeadline: string;
    guestSubtitle: string;
    signInNow: string;
    createAccountNow: string;
    walletPassTitle: string;
    quickLaunchersTitle: string;
    launcherImei: string;
    launcherImeiSub: string;
    launcherFrp: string;
    launcherFrpSub: string;
    launcherRentals: string;
    launcherRentalsSub: string;
    launcherRemote: string;
    launcherRemoteSub: string;
    featuredTitle: string;
    featuredSeeAll: string;
    supportStripTitle: string;
    supportStripSub: string;
    activeOrdersCount: (count: number) => string;
    allOrdersFilter: string;
    orderSubmittedToast: string;
    orderInsufficientBalance: string;
    goToWalletToTopUp: string;
    orderSheetTitle: string;
    installGuideTitle: string;
    installGuideSubtitle: string;
    installGuideAndroidStep1: string;
    installGuideAndroidStep2: string;
    installGuideAndroidStep3: string;
    installGuideIosStep1: string;
    installGuideIosStep2: string;
    installGuideDesktopHint: string;
    copyAppLink: string;
    appPreferencesTitle: string;
    noFeaturedYet: string;
    refreshBtn: string;
  };
}

export const translations: Record<Language, TranslationDict> = {
  ar: {
    common: {
      brandSubtitle: 'بوابة خدمات السيرفر و USB عن بعد',
      loading: 'جاري التحميل...',
      credits: 'CR',
      cancel: 'إلغاء',
      save: 'حفظ',
      confirm: 'تأكيد',
      close: 'إغلاق',
      copied: 'تم النسخ',
      copyImei: 'نسخ IMEI',
      available: 'متوفرة',
      noData: '---',
      adminRole: 'مدير النظام',
      userRole: 'حساب عميل',
      status: {
        pending: 'قيد الانتظار',
        processing: 'تحت المعالجة',
        completed: 'مكتمل',
        failed: 'فشل / مرفوض',
      },
    },
    nav: {
      mainMenu: 'القائمة الرئيسية',
      serviceCategories: 'أقسام الخدمات',
      ordersWallet: 'الطلبات والمحفظة',
      adminSection: 'الإدارة',
      dashboard: 'لوحة العميل',
      orderNewService: 'طلب خدمة جديدة',
      imeiService: 'IMEI Service',
      serverServices: 'Server Services',
      remoteService: 'Remote Service',
      fileServices: 'File Services',
      orderHistory: 'سجل الطلبات',
      depositCredits: 'شحن الرصيد',
      myProfile: 'حسابي الشخصي',
      adminPanel: 'لوحة الإدارة',
      logout: 'تسجيل الخروج',
      services: 'الخدمات',
      orders: 'الطلبات',
      admin: 'الإدارة',
      verifyEmailAlert: 'يرجى تفعيل البريد',
      login: 'دخول',
      register: 'حساب جديد',
      menu: 'القائمة',
      allServices: 'كل الخدمات',
      availableBalance: 'الرصيد المتاح',
      adminAccount: 'مدير النظام',
      clientAccount: 'حساب عميل',
      languageLabel: 'اللغة',
      themeLabel: 'المظهر',
      themeDefault: 'الافتراضي',
      themeLight: 'ألوان أفتح',
      switchToLight: 'تبديل إلى الألوان الأفتح',
      switchToDefault: 'العودة للثيم الافتراضي',
    },
    hero: {
      eyebrow: 'حلول برمجية شاملة: إصلاح الهواتف عن بُعد، تطوير المواقع والتطبيقات، واسترجاع الحسابات',
      titleBefore: 'حلول تقنية متكاملة ',
      titleHighlight: 'عن بُعد',
      titleAfter: ' لهاتفك ومشاريعك',
      subtitle:
        'نوفر خدمات الإصلاح البرمجي عن بُعد عبر USB Redirector وتخطي FRP وفك الشفرات، إلى جانب تطوير مواقع الويب وتطبيقات أندرويد وآيفون iOS، واسترجاع حسابات التواصل الاجتماعي المحظورة والمقيدة.',
      ctaStart: 'ابدأ الآن',
      ctaBrowse: 'تصفح الخدمات',
      ctaLogin: 'تسجيل الدخول',
      heroImgAlt: 'توصيل الهاتف بالحاسوب عبر كابل USB لتنفيذ الإصلاح عن بُعد',
      slider: {
        prevAria: 'الشريحة السابقة',
        nextAria: 'الشريحة التالية',
        imeiUnlock: {
          tabLabel: 'فك الشفرات IMEI',
          kicker: '01. خدمة فك الشفرات الرسمية',
          title: 'فك شفرات الشبكات عن طريق رقم IMEI',
          desc: 'افتح قفل الشبكة الرسمي لجميع هواتف iPhone وSamsung وXiaomi وMotorola عبر السيرفر بالرقم التسلسلي IMEI دون برامج إضافية أو فقدان للضمان.',
          highlights: [
            'فك تشفير رسمي ودائم للشبكة عبر السيرفر',
            'دعم أغلب شركات الاتصالات العالمية والمقفلة',
            'تتبع فوري لحالة الطلب وظهور النتيجة في حسابك',
          ],
          brandsLabel: 'Apple · Samsung · Xiaomi · Motorola · Global Carriers',
          cta: 'تصفح خدمات فك الشفرات IMEI',
        },
        frpBypass: {
          tabLabel: 'تخطي حسابات قوقل IMEI',
          kicker: '02. تخطي حماية Google الرسمية',
          title: 'تخطي حسابات قوقل (FRP) عن طريق IMEI',
          desc: 'إزالة قفل حساب قوقل FRP بشكل آمن ومباشر باستخدام رقم الـ IMEI أو الرقم التسلسلي لأجهزة Samsung وHonor وHuawei وغيرها بسرعة وموثوقية عالية.',
          highlights: [
            'إزالة آمنة عبر الـ IMEI أو السيريال بدون تعديل النظام',
            'توافق واسع مع أحدث إصدارات وتحديثات أندرويد',
            'لا يتطلب تفليش الجهاز أو المخاطرة ببيانات النظام',
          ],
          brandsLabel: 'Samsung · Honor · Huawei · Xiaomi · Infinix',
          cta: 'عرض خدمات تخطي قوقل',
        },
        toolRental: {
          tabLabel: 'تأجير الأدوات الاحترافية',
          kicker: '03. خدمات تأجير أدوات الصيانة',
          title: 'تأجير أشهر أدوات صيانة وبرمجة الهواتف',
          desc: 'استأجر تفعيلات وحسابات الأدوات الاحترافية بالساعات أو الأيام بتكلفة اقتصادية وتسليم سريع لإنجاز أعمال الصيانة دون اشتراكات سنوية مكلفة.',
          cta: 'تصفح خدمات تأجير الأدوات',
          tools: [
            {
              name: 'UnlockTool',
              duration: 'تأجير 6 / 12 / 24 ساعة',
              desc: 'الأداة الأشهر لتخطي FRP وفك البوتلودر وإزالة Mi Account لمعظم المعالجات.',
            },
            {
              name: 'Chimera Tool',
              duration: 'تفعيل فوري ومرن',
              desc: 'حلول متقدمة لإصلاح الشبكة وقراءة الأكواد وصيانة أجهزة Samsung وXiaomi.',
            },
            {
              name: 'Cheetah Tool Pro',
              duration: 'تأجير مباشر',
              desc: 'تفليش وإصلاح البرمجيات وفك الحماية لأجهزة MTK وQualcomm وSPD.',
            },
          ],
        },
      },
      about: {
        kicker: 'من نحن',
        title: 'منصتك الموثوقة لخدمات الـ GSM وتأجير الأدوات والحلول الرقمية',
        p1: 'نحن فريق تقني متخصص في خدمات صيانة وبرمجة الهواتف الذكية والحلول البرمجية، نوفر للفنيين ومراكز الصيانة والأفراد منصة موحدة وسريعة لإنجاز خدمات فك الشفرات عبر IMEI، وتخطي حسابات قوقل، وتأجير أدوات الصيانة، والإصلاح الآمن عن بُعد.',
        p2: 'نعتمد على ربط مباشر مع أقوى السيرفرات العالمية ونظام محفظة كريدت شفاف ($1 = 1 كريدت)، مع توثيق كامل لكل طلب ومتابعة مستمرة من فريق الدعم الفني لضمان أفضل تجربة وموثوقية.',
        ctaServices: 'تصفح كافة الخدمات',
        ctaSupport: 'تواصل مع فريق الدعم',
        pillars: [
          {
            title: 'تنفيذ مؤتمت وسريع',
            desc: 'معالجة مباشرة عبر السيرفرات المعتمدة مع تحديث لحظي لحالة كل طلب داخل حسابك.',
          },
          {
            title: 'تكلفة واضحة وشفافة',
            desc: 'نظام رصيد موحّد ($1 = 1 كريدت) مع استرداد تلقائي للرصيد في حال تعذر تنفيذ الطلب.',
          },
          {
            title: 'دعم فني متواجد دائماً',
            desc: 'تواصل مباشر مع فريق الدعم عبر واتساب وتيليجرام للمساعدة الفنية وشحن الرصيد.',
          },
        ],
      },
      categories: {
        remoteTitle: 'Remote USB',
        remoteDesc: 'إصلاح مباشر وتخطي FRP عبر مشاركة منفذ USB',
        imeiTitle: 'IMEI & Unlock',
        imeiDesc: 'فك شفرات الشبكات وفحص الأجهزة بالرقم التسلسلي',
        serverTitle: 'Server Services',
        serverDesc: 'تفعيلات السيرفرات وأدوات الصيانة الاحترافية',
        fileTitle: 'File Services',
        fileDesc: 'ملفات البرمجة والحلول المعتمدة فورياً',
      },
      howTitle: 'كيف يعمل الإصلاح عن بُعد عبر USB Redirector؟',
      howSubtitle: 'نربط منفذ هاتفك فقط بسيرفر الفني المختص عبر اتصال مشفر بالكامل دون الوصول لملفات حاسوبك الشخصية.',
      howImgAlt: 'جسر الربط الآمن عبر USB Redirector بين جهاز العميل والفني',
      step1Title: 'تحميل برنامج USB Redirector Customer Module',
      step1Desc: 'قم بتشغيل الأداة الرسمية الخفيفة على حاسوبك بنظام ويندوز بدون إعدادات معقدة.',
      step2Title: 'إدخال عنوان الربط ومشاركة كابل USB',
      step2Desc: 'صل هاتفك بالكابل وأدخل عنوان السيرفر الذي يصلك بعد تأكيد الطلب لمشاركة المنفذ عن بُعد.',
      step3Title: 'إتمام الإصلاح ومتابعة النتيجة لحظياً',
      step3Desc: 'ينفذ فريقنا العملية المطلوبة خلال دقائق وتظهر النتيجة مباشرة في سجل طلباتك.',
      downloadTool: 'تحميل USB Redirector الرسمي',
      fullPrivacy: 'حماية كاملة لبياناتك',
      rateBadge: '$1 = 1 كريدت',
      specialties: {
        sectionTitle: 'تخصصاتنا التقنية والرقمية الإضافية',
        sectionSubtitle: 'إلى جانب خدمات الـ GSM والسيرفرات، نقدم خدمات هندسة البرمجيات واستعادة الحسابات الرقمية لرواد الأعمال والشركات والأفراد.',
        devKicker: '01. هندسة المواقع وتطبيقات الهواتف',
        devTitle: 'تطوير مواقع الويب وتطبيقات Android و iOS',
        devDesc: 'نصمم ونطور مواقع ويب سريعة، متاجر إلكترونية، ولوحات تحكم مخصصة، بالإضافة إلى تطبيقات جوال أصلية ومتعددة المنصات لأجهزة أندرويد وآيفون بجودة إنتاجية عالية وربط كامل ببوابات الدفع والـ API.',
        devImgAlt: 'مكتب هندسة برمجيات يعرض موقع ويب وتطبيقات أندرويد وآيفون',
        devFeatures: ['مواقع ويب ومنصات SaaS مخصصة', 'تطبيقات Android و iPhone (iOS)', 'متاجر إلكترونية ولوحات إدارة', 'ربط قواعد البيانات وبوابات الدفع'],
        devStatements: [
          {
            title: 'بنية برمجية حديثة وسرعة فائقة',
            text: 'نطور منصات الويب وتطبيقات الجوال بأحدث التقنيات لضمان استقرار عالٍ وسرعة استجابة ممتازة على جميع الأجهزة.',
          },
          {
            title: 'تصميم واجهات مخصص ولوحات إدارة كاملة',
            text: 'واجهات احترافية سهلة الاستخدام للعملاء مع لوحات تحكم دقيقة لإدارة المحتوى والطلبات والتقارير.',
          },
          {
            title: 'تكامل الدفع والربط البرمجي الآمن',
            text: 'ربط متكامل مع بوابات الدفع الإلكتروني وخدمات الـ API وقواعد البيانات السحابية بأعلى معايير الأمان.',
          },
        ],
        devCta: 'استعراض خدمات البرمجة والتطوير',
        socialKicker: '02. استعادة الحسابات وحماية الهوية الرقمية',
        socialTitle: 'استرجاع حسابات مواقع وتطبيقات التواصل الاجتماعي المحظورة والمقيدة',
        socialDesc: 'متخصصون في معالجة حالات الحظر النهائي أو المؤقت، تقييد النشر والإعلانات، وتعطيل الحسابات عبر المنصات الكبرى من خلال مراجعة السياسات وتقديم الطعون الرسمية وتأمين الحساب بعد الاسترجاع.',
        socialImgAlt: 'واجهة أمان واستعادة حسابات التواصل الاجتماعي عبر الهاتف والحاسوب',
        socialPlatforms: ['Instagram & Facebook', 'TikTok & Snapchat', 'WhatsApp المحظور', 'YouTube & X (Twitter)'],
        socialStatements: [
          {
            title: 'دراسة دقيقة لسبب الحظر وتقديم طعون رسمية',
            text: 'نراجع حالة الحساب والانتهاكات المنسوبة إليه ونعد طلبات الاستئناف المعتمدة لدى كل منصة لرفع الحظر أو التقييد.',
          },
          {
            title: 'سرية تامة وحفظ كامل لخصوصية البيانات',
            text: 'تُعالج جميع بيانات الحسابات والأرقام المرتبطة بأعلى درجات السرية المهنية ودون أي مشاركة خارجية.',
          },
          {
            title: 'تأمين شامل للحساب بعد استعادته',
            text: 'إعداد المصادقة الثنائية ومراجعة الأذونات والربط بعد الاسترجاع لحماية الحساب من الإغلاق أو الاختراق مستقبلاً.',
          },
        ],
        socialCta: 'طلب خدمة استرجاع الحسابات',
        secondaryCta: 'إنشاء حساب وطلب الخدمة',
      },
    },
    auth: {
      registerTitle: 'إنشاء حساب جديد',
      registerSubtitle: 'انضم الآن وابدأ بطلب خدمات الإصلاح عن بُعد',
      firstName: 'الاسم الأول',
      lastName: 'الاسم الأخير',
      email: 'البريد الإلكتروني',
      countryCode: 'مفتاح الدولة',
      phone: 'رقم الهاتف',
      phonePlaceholder: '773266532',
      password: 'كلمة المرور',
      registerBtn: 'إنشاء الحساب الآن',
      alreadyAccount: 'لديك حساب بالفعل؟',
      loginLink: 'تسجيل الدخول',
      loginTitle: 'تسجيل الدخول',
      loginSubtitle: 'مرحباً بك في منصة GSM Elite',
      loginBtn: 'دخول',
      orVia: 'أو عبر',
      googleBtn: 'المتابعة بحساب Google',
      noAccount: 'ليس لديك حساب؟',
      registerLink: 'إنشاء حساب',
      forgotPasswordLink: 'نسيت كلمة السر؟',
      forgotTitle: 'إعادة تعيين كلمة السر',
      forgotSubtitle: 'أدخل بريدك الإلكتروني المسجل وسنرسل لك رابطاً لاستعادة كلمة السر الخاصة بحسابك.',
      sendResetBtn: 'إرسال رابط إعادة التعيين',
      sendingResetBtn: 'جاري إرسال الرابط...',
      resetEmailSent: 'تم إرسال رابط إعادة تعيين كلمة السر إلى بريدك الإلكتروني بنجاح. يرجى فحص صندوق الوارد أو مجلد الرسائل غير المرغوب فيها (Spam).',
      backToLogin: 'العودة إلى تسجيل الدخول',
      invalidEmailError: 'يرجى إدخال بريد إلكتروني صحيح.',
      verifyEmailTitle: 'تأكيد البريد الإلكتروني لإكمال التسجيل',
      verifyEmailSubtitle: 'تم إرسال رسالة تحتوي على رابط تفعيل إلى بريدك الإلكتروني. يرجى فتح الرسالة والضغط على رابط التأكيد لإكمال إنشاء حسابك.',
      verifyEmailSentTo: 'تم الإرسال إلى:',
      checkVerificationBtn: 'لقد أكدت بريدي — إكمال التسجيل',
      checkingVerificationBtn: 'جاري التحقق...',
      resendVerificationBtn: 'إعادة إرسال رسالة التحقق',
      resendingVerificationBtn: 'جاري إعادة الإرسال...',
      verificationNotDoneError: 'لم يتم تأكيد البريد الإلكتروني بعد. يرجى فتح رسالة التفعيل في بريدك (أو مجلد الرسائل غير المرغوب فيها) والضغط على الرابط ثم المحاولة مرة أخرى.',
      verificationResentSuccess: 'تم إرسال رسالة تحقق جديدة إلى بريدك الإلكتروني بنجاح.',
      useAnotherEmailBtn: 'التسجيل ببريد آخر / تسجيل الخروج',
      publicAdminLoginBlocked: 'تسجيل دخول الإدارة غير متاح من الواجهة العامة للموقع. يرجى استخدام رابط بوابة الإدارة الخاص.',
    },
    dashboard: {
      title: 'لوحة التحكم',
      welcome: 'أهلاً بك،',
      depositBtn: 'شحن رصيد',
      newOrderBtn: 'طلب خدمة جديدة',
      addCreditsShort: '+ إضافة رصيد',
      availableBalance: 'الرصيد المتاح في حسابك',
      totalOrders: 'إجمالي الطلبات',
      inProgress: 'قيد المعالجة',
      completedOrders: 'طلبات مكتملة',
      rejectedOrders: 'طلبات مرفوضة',
      remoteCardTitle: 'الإصلاح عن بُعد (USB Redirector)',
      remoteCardDesc: 'لتنفيذ خدمات Remote USB، تأكد من تشغيل برنامج مشاركة منفذ USB على حاسوبك قبل بدء العملية.',
      downloadTool: 'تحميل الأداة',
      remoteServicesBtn: 'خدمات Remote',
      recentOrders: 'آخر العمليات',
      viewAll: 'عرض السجل الكامل',
      noOrdersYet: 'لم تقم بإرسال أي طلبات بعد. تصفح الخدمات لبدء أول عملية.',
      colService: 'الخدمة',
      colImei: 'المعرف (IMEI/SN)',
      colDate: 'التاريخ',
      colStatus: 'الحالة',
      colCost: 'التكلفة',
    },
    services: {
      title: 'كتالوج الخدمات',
      subtitleWithCount: (count) => `متاح ${count} خدمة — اختر الحزمة المناسبة لجهازك`,
      subtitleEmpty: 'اختر الحزمة البرمجية المناسبة لجهازك',
      searchPlaceholder: 'بحث عن: Samsung, FRP, iCloud...',
      catAll: 'الكل',
      catImeiAll: 'IMEI Services',
      catRemote: 'Remote USB',
      saveToDbBtn: 'حفظ ومزامنة في قاعدة البيانات',
      saving: 'جاري الحفظ...',
      noCatalogYet: 'لم تتم إضافة خدمات إلى الكتالوج بعد',
      catalogHelp: 'لإضافة وعرض الخدمات للمستخدمين، قم بربط مصدر خدمات خارجي (DHRU / API مخصص) أو إضافة الخدمات من لوحة الإدارة.',
      goToAdminSync: 'الذهاب إلى لوحة الإدارة',
      emptyCategoryTitle: (cat) => `لا توجد خدمات مضافة في تصنيف (${cat}) حالياً`,
      emptyCategoryDesc: (count) => `يتوفر إجمالي ${count} خدمة في التصنيفات الأخرى من الكتالوج.`,
      showAllServices: (count) => `عرض جميع الخدمات (${count})`,
      addServiceInCat: (cat) => `إضافة خدمة في ${cat}`,
      defaultDesc: 'خدمة معتمدة لتنفيذ العمليات البرمجية وفك الشفرات بسرعة وأمان.',
      customSectionTag: 'قسم خدمات مخصص',
      servicesAvailableCount: (count) => `${count} خدمة`,
    },
    orders: {
      title: 'سجل العمليات الكامل',
      emptyTitle: 'لا توجد طلبات مسجلة في حسابك حتى الآن',
      browseBtn: 'استعراض الخدمات',
      resultLabel: 'النتيجة / الكود',
      statusLabel: 'الحالة',
    },
    profile: {
      membership: 'العضوية',
      balance: 'الرصيد',
      extraDepositTitle: 'شحن رصيد إضافي',
      depositNowTitle: 'شحن الرصيد الآن',
      depositNowDesc: 'باينانس (شبكة BNB) أو محفظة جيب (اليمن)',
    },
    deposit: {
      title: 'إيداع رصيد جديد',
      rate: 'سعر الصرف الحالي: 1 دولار = 1 كريدت',
      cryptoTab: 'باينانس (شبكة BNB)',
      localTab: 'محفظة جيب (اليمن)',
      amountLabel: 'المبلغ المطلوب شحنه (بالدولار)',
      receiveHint: (amount) => `ستحصل على ${amount} كريدت فور اعتماد الطلب وتأكيد الدفع.`,
      quickAmountsLabel: 'مبالغ سريعة:',
      submitBtn: 'رفع طلب الإيداع الآن',
      submittingBtn: 'جاري رفع الطلب...',
      submittedSuccess: 'تم رفع طلب الإيداع بنجاح! الخطوة التالية: قم بالتحويل باستخدام إحدى طرق الدفع الظاهرة، ثم أرسل إثبات الدفع لفريق الدعم على واتساب أو تيليجرام ليتم شحن رصيدك مباشرة.',
      postSubmitHint: 'لا يُطلب إثبات الدفع هنا — بعد رفع الطلب، حوّل المبلغ ثم راسل الدعم بإثبات الدفع عبر واتساب أو تيليجرام.',
      recentDepositsTitle: 'طلبات الإيداع الأخيرة لحسابك',
      instructionsTitle: 'طرق الدفع المتاحة:',
      requiredNetwork: 'الشبكة المطلوبة (باينانس):',
      walletAddress: 'عنوان المحفظة (Binance BNB):',
      cryptoNote: '* يرجى التحويل عبر باينانس على شبكة BNB إلى العنوان أعلاه ثم مراسلة فريق الدعم بإثبات الدفع.',
      currentMethod: 'طريقة الدفع (اليمن):',
      localMethodName: 'محفظة جيب في اليمن',
      localNote: 'أرسل المبلغ عبر محفظة جيب إلى الرقم أعلاه ثم راسل فريق الدعم بإثبات الدفع لإضافة الرصيد مباشرة.',
      whatsappBtn: 'إرسال الإثبات عبر واتس آب',
      telegramBtn: 'إرسال الإثبات عبر تيليجرام',
      jeebAccountLabel: 'رقم التحويل في محفظة جيب:',
      supportContactLabel: 'فريق الدعم (واتس آب / تيليجرام):',
      stepsTitle: 'تعليمات الإيداع للمستخدمين',
      step1: 'قم برفع طلب إيداع لحسابك إلينا بالمبلغ الذي تريده.',
      step2: 'قم بإيداع المبلغ باستخدام إحدى الطرق المتاحة للدفع مثلاً عبر باينانس شبكة BNB أو محفظة جيب.',
      step3: 'بعد رفع الطلب والإيداع، قم بإرسال إثبات الدفع ومراسلة فريق الدعم على واتس آب أو تيليجرام على الرقم +967773266532.',
      step4: 'بمجرد استلام إثبات الدفع ومراجعته سيتم إضافة الرصيد إلى حسابك مباشرة.',
      statusPending: 'قيد المراجعة',
      statusApproved: 'تم الشحن',
      statusRejected: 'مرفوض',
    },
    orderModal: {
      loginToContinue: 'سجل دخول للاستمرار',
      confirmOrderBtn: 'تأكيد الطلب',
      title: 'تأكيد العملية',
      imeiLabel: 'IMEI / SN',
      imeiPlaceholder: 'أدخل الـ IMEI أو الرقم التسلسلي للجهاز...',
      imeiRequired: 'يرجى إدخال IMEI أو الرقم التسلسلي للمتابعة.',
      fieldRequired: (label) => `يرجى إدخال "${label}" للمتابعة.`,
      invalidEmailField: (label) => `يرجى إدخال بريد إلكتروني صحيح في حقل "${label}".`,
      atLeastOneFieldRequired: 'يرجى تعبئة الحقول المطلوبة لإتمام الطلب.',
      requiredBadge: 'إلزامي',
      optionalBadge: 'اختياري',
      customFieldsNote: 'أدخل البيانات المطلوبة بدقة لتنفيذ هذه الخدمة دون تأخير.',
      serviceCost: 'تكلفة الخدمة',
      yourBalance: 'رصيدك',
      finalBalance: 'الرصيد النهائي',
      submitBtn: 'إتمام الطلب',
    },
    admin: {
      breadcrumb: 'الإدارة / لوحة التحكم المركزية',
      title: 'إدارة المستخدمين والطلبات والأرصدة',
      topUpUserBtn: 'شحن رصيد لمستخدم',
      kpiUsers: 'المستخدمون المسجلون',
      kpiTotalCredits: 'إجمالي الأرصدة:',
      kpiOrders: 'طلبات المستخدمين',
      kpiOrdersSummary: (active, completed) => `نشط: ${active} • مكتمل: ${completed}`,
      kpiPendingDeposits: 'طلبات الإيداع المعلقة',
      kpiTotalDeposits: 'إجمالي طلبات الإيداع:',
      kpiRevenue: 'إيراد الطلبات / الخدمات',
      kpiSavedServices: 'الخدمات المحفوظة:',
      tabOverview: 'نظرة عامة',
      tabUsers: (count) => `المستخدمون المسجلون (${count})`,
      tabOrders: (count) => `طلبات المستخدمين (${count})`,
      tabDeposits: (pending) => `طلبات الإيداع (${pending} معلق)`,
      tabServices: (count) => `الخدمات والـ APIs (${count})`,
      recentOrdersTitle: 'أحدث طلبات المستخدمين',
      viewAllOrders: (count) => `عرض جميع الطلبات (${count})`,
      noOrders: 'لا توجد طلبات مسجلة حتى الآن.',
      updateBtn: 'تحديث',
      registeredUsersTitle: 'المستخدمون المسجلون',
      manageAllUsers: (count) => `إدارة كافة المستخدمين (${count})`,
      noUsers: 'لا يوجد مستخدمون مسجلون حالياً.',
      topUpBtn: 'شحن رصيد',
      pendingDepositsTitle: (count) => `طلبات الإيداع قيد الانتظار (${count})`,
      fullDepositsLog: 'سجل الإيداعات الكامل',
      noPendingDeposits: 'لا توجد طلبات شحن معلقة حالياً.',
      approveAndCredit: 'اعتماد وشحن',
      reject: 'رفض',
      userSearchPlaceholder: 'ابحث بالاسم، البريد الإلكتروني، رقم الهاتف أو UID...',
      filterAll: (count) => `الكل (${count})`,
      filterUsers: (count) => `مستخدمون (${count})`,
      filterAdmins: (count) => `المدراء (${count})`,
      noMatchingUsers: 'لا يوجد مستخدمون مطابقون لنتيجة البحث',
      resetSearch: 'إعادة ضبط البحث',
      colUser: 'المستخدم',
      colPhone: 'الهاتف',
      colRole: 'الصلاحية',
      colOrdersCount: 'الطلبات',
      colCurrentBalance: 'الرصيد الحالي',
      colActions: 'إجراءات الرصيد والحساب',
      orderCountSuffix: 'طلب',
      deductBtn: 'خصم',
      makeUser: 'تحويل لمستخدم',
      makeAdmin: 'ترقية لمدير',
      orderSearchPlaceholder: 'ابحث بـ IMEI، اسم الخدمة، بريد المستخدم أو رقم الطلب...',
      noMatchingOrders: 'لا توجد طلبات مطابقة',
      showAllOrders: 'عرض كل الطلبات',
      colServiceOrder: 'الخدمة والطلب',
      colClient: 'المستخدم',
      colCost: 'التكلفة',
      colDate: 'التاريخ',
      colStatus: 'الحالة',
      colResult: 'الرد / الكود',
      colManage: 'إدارة',
      updateStatusBtn: 'تحديث الحالة',
      noDeposits: 'لا توجد طلبات إيداع حالياً.',
      amountLabel: 'المبلغ',
      acceptBtn: 'قبول',
      approvedDone: 'مقبول وتم الشحن',
      rejectedDone: 'مرفوض',
      savedCount: (count) => `${count} خدمة محفوظة`,
      profitMarginLabel: 'نسبة الربح الإضافية (%)',
      applyingMarginBtn: 'جاري تحديث الأسعار...',
      colOriginalPrice: 'السعر الأصلي',
      colProfitValue: 'الربح',
      colSellingPrice: 'سعر البيع',
      manualSourceLabel: 'محلية (فريق الدعم)',
      marginFormulaHint: 'سعر البيع = السعر الأصلي × (1 + نسبة الربح ÷ 100)',
      addManualTitle: 'إضافة خدمة جديدة يدوياً',
      serviceNamePlaceholder: 'اسم الخدمة (مثلاً: Samsung FRP Remote USB)',
      pricePlaceholder: 'السعر (CR)',
      deliveryPlaceholder: 'وقت التنفيذ (مثلاً: 15-30 Mins)',
      descPlaceholder: 'وصف مختصر للخدمة...',
      addingBtn: 'جاري الإضافة...',
      addServiceBtn: 'إضافة الخدمة',
      topUpModalTitle: 'شحن / تعديل رصيد مستخدم',
      targetUserLabel: 'المستخدم المستهدف',
      noUsersOption: 'لا يوجد مستخدمون',
      addCreditMode: 'إضافة رصيد (+)',
      deductCreditMode: 'خصم رصيد (-)',
      amountCrLabel: 'المبلغ (CR)',
      noteLabel: 'ملاحظة / سبب العملية',
      notePlaceholder: 'مثلاً: تحويل بنكي مباشر، تعويض، رصيد ترويجي...',
      expectedBalance: 'الرصيد المتوقع بعد العملية:',
      executing: 'جاري التنفيذ...',
      confirmOp: 'تأكيد العملية',
      editOrderTitle: (id) => `إدارة الطلب #${id}`,
      changeStatusLabel: 'تغيير حالة الطلب',
      resultNoteLabel: 'النتيجة / كود الفتح / ملاحظة الإدارة',
      resultNotePlaceholder: 'أدخل كود فك التشفير، رابط التقرير، أو سبب الرفض...',
      refundCheckbox: (cost) => `استرداد قيمة الطلب (${cost} CR) إلى رصيد المستخدم تلقائياً`,
      savingChanges: 'جاري الحفظ...',
      saveChangesBtn: 'حفظ التحديث',
      categoriesTitle: 'إدارة أقسام الخدمات',
      categoriesDesc: 'أضف أقسام خدمات جديدة لتظهر للعملاء في الموقع والقائمة الجانبية.',
      catNamePlaceholder: 'اسم القسم الجديد (مثلاً: تفعيل البوكسات، Xiaomi Auth...)',
      catDescPlaceholder: 'وصف مختصر للقسم يظهر للعملاء (اختياري)...',
      catColorLabel: 'لون القسم',
      addCategoryBtn: 'إضافة القسم الجديد',
      addingCategoryBtn: 'جاري الإضافة...',
      noCustomCategories: 'لم تتم إضافة أقسام مخصصة بعد. أنشئ قسماً جديداً أعلاه ثم أضف خدماته.',
      addServiceUnderCat: 'إضافة خدمة هنا',
      servicesInCatCount: (count) => `${count} خدمة`,
      activeLabel: 'ظاهر للعملاء',
      inactiveLabel: 'مخفي',
      deleteBtn: 'حذف',
      confirmDeleteBtn: 'تأكيد الحذف؟',
      builtInCatGroup: 'أقسام النظام الافتراضية',
      customCatGroup: 'الأقسام المخصصة الجديدة',
      groupNamePlaceholder: 'المجموعة / البراند الفرعي (اختياري، مثل: Samsung أو Apple)',
      selectCategoryLabel: 'القسم التابع له الخدمة',
      editServiceTitle: 'تعديل تفاصيل الخدمة',
      updateServiceBtn: 'حفظ تعديل الخدمة',
      cancelEditBtn: 'إلغاء التعديل',
      savedServicesListTitle: 'إدارة الخدمات المضافة والمحفوظة',
      filterSourceAll: 'الكل',
      filterSourceManual: 'المضافة يدوياً',
      filterSourceDhru: 'RegionUnlocker / DHRU',
      searchServicesPlaceholder: 'ابحث باسم الخدمة أو القسم أو المجموعة...',
      noServicesMatch: 'لا توجد خدمات مطابقة لعوامل التصفية الحالية.',
      editBtn: 'تعديل',
      catExistsError: 'هذا القسم موجود بالفعل.',
      catAddedMsg: (name) => `تم إنشاء قسم "${name}" بنجاح وأصبح متاحاً الآن لإضافة الخدمات وظهورها للعملاء.`,
      catDeletedMsg: (name) => `تم حذف قسم "${name}".`,
      serviceUpdatedMsg: (name) => `تم تحديث بيانات خدمة "${name}" بنجاح.`,
      dhruTitle: 'ربط سيرفر خارجي (RegionUnlocker / DHRU Fusion)',
      dhruDesc: 'اتصل بسيرفر خارجي عبر DHRU API لجلب الخدمات بأسعارها الأصلية وتحديد نسبة الربح ومزامنتها للمتجر.',
      dhruConnectedBadge: 'متصل بالسيرفر',
      dhruNotConfiguredBadge: 'غير متصل بعد',
      dhruConnectionStringLabel: 'لصق سطر الاتصال السريع (الرابط,البريد,مفتاح_API)',
      dhruConnectionStringPlaceholder: 'https://regionunlocker.com/public,email@example.com,XXXX-XXXX-XXXX-XXXX',
      dhruUrlLabel: 'رابط السيرفر (Server URL)',
      dhruUsernameLabel: 'اسم المستخدم / البريد (Username)',
      dhruApiKeyLabel: 'مفتاح الوصول (API Access Key)',
      dhruSaveConnectBtn: 'حفظ واختبار الاتصال',
      dhruSavingConnectBtn: 'جاري الاتصال بالسيرفر...',
      dhruDisconnectBtn: 'إلغاء الربط',
      dhruAccountBalanceLabel: 'رصيدك في السيرفر:',
      dhruFetchOriginalBtn: 'جلب الأسعار الأصلية من السيرفر',
      dhruFetchingOriginalBtn: 'جاري جلب خدمات السيرفر...',
      dhruLiveOriginalCount: (count) => `${count} خدمة متاحة بسعرها الأصلي`,
      dhruApplyMarginSavedBtn: (pct) => `تطبيق نسبة الربح (+${pct}%) على المحفوظة`,
      dhruSyncNowBtn: 'مزامنة وحفظ خدمات السيرفر بنسبة الربح',
      dhruSyncingBtn: 'جاري المزامنة من السيرفر...',
      dhruShowCatalogBtn: 'عرض خدمات السيرفر بسعرها الأصلي',
      dhruHideCatalogBtn: 'إخفاء قائمة السيرفر الأصلية',
      dhruColOriginalPrice: 'السعر الأصلي (السيرفر)',
      dhruSearchPlaceholder: 'ابحث في خدمات السيرفر بالاسم أو ID أو المجموعة...',
      portalBadge: 'بوابة الإدارة المستقلة الخاصة',
      portalTitle: 'مركز التحكم الإداري',
      portalSubtitle: 'إدارة المستخدمين والأرصدة وطلبات العملاء ومصادر API فقط — معزولة عن واجهة المتجر',
      navSectionTitle: 'العمليات الإدارية',
      openAdminPortal: 'بوابة الإدارة الخاصة',
      backToStorefront: 'معاينة واجهة المستخدمين',
      adminGateTitle: 'دخول بوابة الإدارة الخاصة',
      adminGateSubtitle: 'هذه الواجهة مخصصة للعمليات الإدارية فقط ويتم الوصول إليها عبر رابطها الخاص دون عرض واجهة العملاء.',
      adminGateOnlyNote: 'سجّل الدخول بحساب مدير النظام للوصول إلى شحن الأرصدة، إدارة الطلبات، وإضافة الخدمات والـ API.',
      accessDeniedTitle: 'تم رفض الوصول — حساب عميل',
      accessDeniedDesc: 'حسابك الحالي لا يملك صلاحيات الإدارة للدخول إلى بوابة الإدارة الخاصة.',
      switchAccountBtn: 'تبديل الحساب',
      adminSessionLabel: 'جلسة إدارية نشطة',
      copyPrivateUrlBtn: 'نسخ الرابط الخاص',
      privateUrlCopied: 'تم نسخ الرابط',
      customApiSectionTitle: 'إضافة مصدر API مخصص وتصفية خدماته قبل النشر',
      customApiSectionDesc: 'أضف بيانات المصدر أولاً لعرض جميع خدماته ومجموعاته في لوحة التحكم فقط، ثم قم بتصفية المجموعات واختيار الخدمات المطلوبة ووضع كل مجموعة تحت بند مخصص للعملاء.',
      customApiGroupNameLabel: 'اسم المصدر أو البند الافتراضي (اختياري)',
      customApiGroupNamePlaceholder: 'مثال: فك شفره آيفون (أو اتركه لتحديد بند خاص لكل مجموعة لاحقاً)',
      customApiGroupNameHint: 'بعد جلب الخدمات، يمكنك تصفية كل مجموعة وتعيين البند الخاص بها بشكل مستقل قبل نشرها للمستخدمين.',
      customApiCatDescLabel: 'وصف مختصر للقسم يظهر للعملاء (اختياري)',
      customApiCatDescPlaceholder: 'خدمات السيرفر المختارة...',
      customApiProtocolLabel: 'نوع / بروتوكول الـ API',
      customApiProtocolDhru: 'DHRU Fusion API (الرابط + المستخدم + المفتاح)',
      customApiProtocolJson: 'REST JSON API مخصص (رابط + مصادقة)',
      customApiUrlLabel: 'رابط الـ API (Endpoint URL)',
      customApiUsernameLabel: 'اسم المستخدم (Username)',
      customApiKeyLabel: 'مفتاح الـ API (API Key / Token)',
      customApiQuickConnLabel: 'لصق سطر اتصال DHRU السريع (اختياري)',
      customApiQuickConnPlaceholder: 'https://provider.com/public,user@mail.com,XXXX-XXXX-XXXX-XXXX',
      customApiAuthModeLabel: 'طريقة تمرير المفتاح (Auth)',
      customApiAuthHeaderLabel: 'اسم الهيدر أو المتغير',
      customApiOrderUrlLabel: 'رابط تنفيذ الطلب POST Order URL (اختياري)',
      customApiSaveSyncBtn: 'الاتصال بالمصدر وعرض الخدمات للاختيار أولاً',
      customApiSavingSyncBtn: 'جاري الاتصال وجلب قائمة الخدمات للمراجعة...',
      customApiConnectedTitle: 'مصادر الـ API المخصصة المربوطة حالياً',
      customApiNoSources: 'لم تتم إضافة مصادر API مخصصة بعد. استخدم النموذج أعلاه للاتصال بمصدر وعرض خدماته لاختيار ما يظهر للمستخدمين.',
      customApiPreviewBtn: 'تصفية واختيار الخدمات',
      customApiResyncBtn: 'تحديث أسعار المنشور',
      customApiApplyMarginBtn: 'تحديث الربح للمحفوظة',
      customApiDeleteBtn: 'حذف المصدر وخدماته',
      filterSourceCustomApi: 'مصادر API المخصصة',
      customApiWorkbenchTitle: 'تنقية المجموعات واختيار الخدمات للنشر',
      customApiWorkbenchSubtitle: 'اختر مجموعة من المصدر، عيّن البند الذي ستظهر تحته للمستخدمين، وحدد فقط الخدمات التي تريد نشرها.',
      customApiAllGroups: 'كل المجموعات',
      customApiGroupsSummary: (groups, total) => `${groups} مجموعة · ${total} خدمة في المصدر`,
      customApiSelectedBadge: (selected) => `${selected} خدمة محددة للنشر`,
      customApiTargetCatLabel: 'البند الذي تظهر تحته هذه المجموعة للمستخدمين:',
      customApiTargetCatPlaceholder: 'اختر بنداً جاهزاً أو اكتب اسم بند جديد (مثل: فك شفره آيفون)...',
      customApiSelectAllVisible: 'تحديد جميع الظاهرين هنا',
      customApiDeselectVisible: 'إلغاء تحديد الظاهرين',
      customApiClearAllSelection: 'إلغاء تحديد الكل',
      customApiFilterSelected: 'المختارة فقط',
      customApiFilterUnselected: 'غير المختارة',
      customApiFilterPublished: 'المنشورة حالياً',
      customApiPublishedBadge: 'منشور',
      customApiDraftBadge: 'معاينة فقط',
      customApiProviderGroupCol: 'مجموعة المصدر',
      customApiTargetSectionCol: 'البند للعملاء',
      customApiPublishSelectedBtn: (count) => `نشر الخدمات المختارة فقط للمستخدمين (${count})`,
      customApiPublishingBtn: 'جاري نشر وتحديث الخدمات المختارة...',
      customApiCloseWorkbenchBtn: 'إغلاق المعاينة',
      bulkDeleteFilteredBtn: (count) => `حذف المعروض (${count})`,
      bulkDeleteConfirmBtn: (count) => `تأكيد حذف ${count} خدمة نهائياً؟`,
      orphanedSourcesTitle: 'خدمات محفوظة لمصادر API غير متصلة / محذوفة مسبقاً',
      orphanedSourcesDesc: 'هذه الخدمات محفوظة في قاعدة البيانات وتظهر للمستخدمين رغم عدم ارتباطها بمصدر متصل حالياً. يمكنك حذف خدمات أي مصدر بالكامل بضغطة واحدة.',
      purgeProviderBtn: (count) => `حذف جميع خدمات هذا المصدر (${count})`,
      customFieldsTitle: 'تخصيص حقول الطلب التي تظهر للمستخدمين',
      customFieldsDesc: 'حدد الحقول والبيانات المطلوب من المستخدم إدخالها عند طلب خدمات هذه المجموعة (مثل IMEI أو البريد لتأجير الأدوات أو الهاتف لاسترداد الحسابات).',
      customFieldsPresetImei: 'قالب IMEI / SN',
      customFieldsPresetToolRental: 'قالب تأجير الأدوات',
      customFieldsPresetSocialRecovery: 'قالب استرداد الحسابات',
      customFieldsPresetRemoteUsb: 'قالب إصلاح عن بُعد',
      customFieldsAddFieldBtn: '+ إضافة حقل جديد',
      customFieldsApplyAllGroupsBtn: 'تطبيق هذه الحقول على كل المجموعات',
      customFieldsAppliedAllMsg: 'تم تطبيق قالب الحقول على جميع مجموعات هذا المصدر.',
      customFieldsPreviewTitle: 'معاينة كما ستظهر للعميل عند الطلب:',
      customFieldsColHeader: 'حقول الطلب',
      customFieldsCountBadge: (count) => `${count} حقول`,
      customFieldsEmptyHint: 'بدون حقول مخصصة سيظهر حقل IMEI / SN الافتراضي. أضف حقلاً أو اختر قالباً جاهزاً.',
      customFieldsFieldLabelPlaceholder: 'اسم الحقل للعميل (مثلاً: البريد الإلكتروني أو رقم الواتساب)',
      customFieldsFieldPlaceholderHint: 'نص توضيحي داخل الخانة (اختياري)...',
      customFieldsFieldTypeLabel: 'نوع الإدخال',
      customFieldsTypeText: 'نص عام',
      customFieldsTypeEmail: 'بريد إلكتروني',
      customFieldsTypeTel: 'رقم هاتف / واتساب',
      customFieldsTypeNumber: 'رقم / IMEI',
      customFieldsTypeTextarea: 'ملاحظات طويلة',
      customFieldsRequiredToggle: 'حقل إلزامي',
      customFieldsOptionalToggle: 'اختياري',
      customFieldsPickGroupHint: 'اختر مجموعة محددة من الشريط أعلاه لتخصيص البند وحقول الطلب الخاصة بها (مثلاً: تأجير أدوات، IMEI، استرداد حسابات).',
      colOrderInputs: 'بيانات الطلب',
      tabAddedApis: 'Added APIs',
      addedApisTitle: 'Added APIs',
      addedApisSubtitle: 'استعرض جميع الـ APIs المضافة مسبقاً واسم الشركة المزودة لكل API، واختر أي API لعرض خدماته في جدول منظم أو أضف API جديداً.',
      addNewApiBtn: 'Add new api',
      addNewApiModalTitle: 'إضافة API جديد (Add new api)',
      addNewApiModalSubtitle: 'أدخل اسم الشركة المزودة وبيانات الاتصال بالـ API ليتم حفظه وإتاحته فوراً ضمن قائمة الـ APIs المضافة.',
      apiCompanyNameLabel: 'اسم الشركة المزودة للـ API',
      apiCompanyNamePlaceholder: 'مثال: RegionUnlocker أو GSM Server أو UnlockBase',
      apiSourceNameLabel: 'اسم الـ API أو المجموعة الافتراضية (اختياري)',
      saveApiBtn: 'حفظ بيانات الـ API',
      savingApiBtn: 'جاري التحقق وحفظ الـ API...',
      addedApisListTitle: 'قائمة الـ APIs المضافة',
      addedApisListCount: (count) => `${count} API`,
      addedApisEmptyTitle: 'لا توجد APIs مضافة حتى الآن',
      addedApisEmptyDesc: 'اضغط على زر Add new api لإضافة أول API وحفظ بياناته واستعراض جميع خدماته.',
      selectApiPromptTitle: 'اختر API من القائمة',
      selectApiPromptDesc: 'انقر على أي API من القائمة لعرض جميع خدماته وأسعاره ومجموعاته في جدول منظم.',
      apiCompanyLabel: 'الشركة المزودة:',
      apiServicesTableTitle: 'جدول خدمات الـ API',
      apiRefreshServicesBtn: 'تحديث الخدمات',
      apiOpenInWorkbenchBtn: 'نشر وتخصيص الحقول',
      apiGroupFilterAll: 'كل المجموعات',
      apiColId: 'معرّف الخدمة (ID)',
      apiColService: 'الخدمة والتفاصيل',
      apiColGroup: 'المجموعة',
      apiColDelivery: 'وقت التنفيذ',
      apiColBasePrice: 'السعر الأصلي',
      apiColSellPrice: 'سعر البيع',
      apiColPublishState: 'حالة المتجر',
      apiStatusPublished: 'منشور بالمتجر',
      apiStatusNotPublished: 'في الـ API فقط',
      apiSearchServicesPlaceholder: 'ابحث في خدمات هذا الـ API بالاسم أو المعرّف أو المجموعة...',
      apiServicesLoading: 'جاري جلب خدمات الـ API...',
      apiPrimaryDhruBadge: 'API رئيسي',
      apiShowMoreServices: (remaining) => `عرض المزيد (${remaining} خدمة متبقية)`,
      apiSaveSuccessMsg: (company, count) => `تم حفظ بيانات API شركة "${company}" بنجاح (${count} خدمة متاحة). اختره من القائمة لعرض جميع خدماته.`,
      apiTemplateColHeader: 'القالب المناسب',
      apiSelectedGroupsTemplatesTitle: 'تخصيص البند والقالب لكل مجموعة مختارة',
      apiSelectedGroupsTemplatesDesc: 'حدد القالب المناسب لكل مجموعة من الخدمات المختارة (IMEI، تأجير أدوات، استرداد حسابات التواصل، إصلاح عن بُعد، أو تخصيص الحقول يدوياً) قبل النشر للمستخدمين.',
      apiTemplateCustomOption: 'قالب مخصص (تعديل الحقول)...',
      apiCustomizeFieldsBtn: 'تخصيص الحقول',
      apiNoGroupSelectedForPublish: 'اختر خدمة أو أكثر من الجدول أدناه لتظهر مجموعاتها هنا وتتمكن من تحديد القالب المناسب لكل مجموعة قبل النشر للمستخدمين.',
      apiUnpublishDeleteBtn: 'حذف من المتجر',
      apiUnpublishSelectedBtn: (count) => `حذف المنشور المحدد (${count})`,
      apiUnpublishingBtn: 'جاري الحذف من المتجر...',
    },
    footer: {
      aboutText: 'منصة متخصصة في فك الشفرات عبر IMEI، تخطي حسابات قوقل FRP، تأجير أدوات الصيانة، الإصلاح عن بُعد، واسترجاع الحسابات وتطوير المواقع والتطبيقات.',
      quickLinksTitle: 'روابط سريعة',
      linkHome: 'الرئيسية',
      linkAbout: 'من نحن',
      linkServices: 'كتالوج الخدمات',
      linkRegister: 'إنشاء حساب',
      linkDashboard: 'لوحة التحكم',
      supportTitle: 'الدعم الفني والتواصل',
      supportDesc: 'فريق الدعم الفني جاهز لمساعدتك عبر واتساب وتيليجرام للاستفسارات ومتابعة الطلبات وشحن الرصيد:',
      supportPhoneLabel: 'رقم الدعم الرسمي',
      whatsappSupport: 'تواصل واتساب',
      telegramSupport: 'تواصل تيليجرام',
      copyright: '© 2026 GSM ELITE HUB • بوابة خدمات السيرفر و USB عن بعد',
    },
    appMode: {
      openAppBtn: 'تطبيق الأندرويد',
      openAppShort: 'التطبيق',
      installAppBtn: 'تثبيت تطبيق الأندرويد',
      installAppShort: 'تثبيت',
      installedBadge: 'التطبيق مثبت',
      backToWeb: 'العودة للموقع',
      offlineBanner: 'أنت غير متصل بالإنترنت حالياً — يتم عرض البيانات المحفوظة فقط.',
      tabHome: 'الرئيسية',
      tabServices: 'الخدمات',
      tabOrders: 'طلباتي',
      tabWallet: 'المحفظة',
      tabAccount: 'حسابي',
      heroGreeting: 'مرحباً،',
      guestHeadline: 'تطبيق GSM Elite للأندرويد',
      guestSubtitle: 'اطلب خدمات IMEI، تخطي FRP، تأجير الأدوات، وتابع رصيدك وطلباتك بواجهة تطبيق متكاملة.',
      signInNow: 'تسجيل الدخول',
      createAccountNow: 'حساب جديد',
      walletPassTitle: 'بطاقة المحفظة الرقمية',
      quickLaunchersTitle: 'الوصول السريع للخدمات',
      launcherImei: 'فك الشفرات IMEI',
      launcherImeiSub: 'Apple · Samsung · Xiaomi',
      launcherFrp: 'تخطي قوقل FRP',
      launcherFrpSub: 'إزالة فورية وآمنة',
      launcherRentals: 'تأجير الأدوات',
      launcherRentalsSub: 'UnlockTool · Chimera',
      launcherRemote: 'الإصلاح عن بُعد',
      launcherRemoteSub: 'USB Redirector',
      featuredTitle: 'خدمات مختارة لك',
      featuredSeeAll: 'عرض الكل',
      supportStripTitle: 'الدعم الفني المباشر',
      supportStripSub: 'واتساب وتيليجرام للاستفسار والشحن',
      activeOrdersCount: (count) => `${count} طلب نشط`,
      allOrdersFilter: 'الكل',
      orderSubmittedToast: 'تم إرسال طلبك بنجاح! يمكنك متابعة التنفيذ من تبويب طلباتي.',
      orderInsufficientBalance: 'رصيدك الحالي غير كافٍ لإتمام هذه الخدمة.',
      goToWalletToTopUp: 'الانتقال إلى المحفظة للشحن',
      orderSheetTitle: 'تأكيد طلب الخدمة',
      installGuideTitle: 'تثبيت تطبيق GSM Elite على أندرويد',
      installGuideSubtitle: 'ثبّت التطبيق على شاشة هاتفك الرئيسية لتجربة تطبيق مستقلة وسريعة بنفس حسابك.',
      installGuideAndroidStep1: 'افتح هذه الصفحة في متصفح Chrome على هاتفك الأندرويد.',
      installGuideAndroidStep2: 'اضغط على قائمة المتصفح (⋮) في الزاوية العلوية.',
      installGuideAndroidStep3: 'اختر «تثبيت التطبيق» (Install app) أو «الإضافة إلى الشاشة الرئيسية».',
      installGuideIosStep1: 'اضغط على زر المشاركة (Share) أسفل متصفح Safari.',
      installGuideIosStep2: 'اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).',
      installGuideDesktopHint: 'على أجهزة الكمبيوتر، اضغط على أيقونة التثبيت في شريط العنوان أو افتح الرابط من هاتفك الأندرويد.',
      copyAppLink: 'نسخ رابط التطبيق',
      appPreferencesTitle: 'إعدادات التطبيق',
      noFeaturedYet: 'ستظهر الخدمات المنشورة هنا تلقائياً فور توفرها.',
      refreshBtn: 'تحديث',
    },
  },

  en: {
    common: {
      brandSubtitle: 'Remote USB & Server GSM Services Hub',
      loading: 'Loading...',
      credits: 'CR',
      cancel: 'Cancel',
      save: 'Save',
      confirm: 'Confirm',
      close: 'Close',
      copied: 'Copied',
      copyImei: 'Copy IMEI',
      available: 'Available',
      noData: '---',
      adminRole: 'Administrator',
      userRole: 'Client Account',
      status: {
        pending: 'Pending',
        processing: 'Processing',
        completed: 'Completed',
        failed: 'Failed / Rejected',
      },
    },
    nav: {
      mainMenu: 'Main Menu',
      serviceCategories: 'Service Categories',
      ordersWallet: 'Orders & Wallet',
      adminSection: 'Administration',
      dashboard: 'Dashboard',
      orderNewService: 'Order New Service',
      imeiService: 'IMEI Service',
      serverServices: 'Server Services',
      remoteService: 'Remote Service',
      fileServices: 'File Services',
      orderHistory: 'Order History',
      depositCredits: 'Add Credits',
      myProfile: 'My Profile',
      adminPanel: 'Admin Panel',
      logout: 'Sign Out',
      services: 'Services',
      orders: 'Orders',
      admin: 'Admin',
      verifyEmailAlert: 'Verify Email',
      login: 'Sign In',
      register: 'Sign Up',
      menu: 'Menu',
      allServices: 'All Services',
      availableBalance: 'Available Balance',
      adminAccount: 'Administrator',
      clientAccount: 'Client Account',
      languageLabel: 'Language',
      themeLabel: 'Theme',
      themeDefault: 'Default',
      themeLight: 'Light',
      switchToLight: 'Switch to lighter theme',
      switchToDefault: 'Switch to default theme',
    },
    hero: {
      eyebrow: 'All-in-One Digital Studio: Remote GSM Repair, Web & Mobile Apps, and Account Recovery',
      titleBefore: 'Complete Tech Solutions ',
      titleHighlight: 'Remotely',
      titleAfter: ' For Your Device & Business',
      subtitle:
        'From remote USB Redirector smartphone servicing and server unlocks to custom Web, Android & iOS app development and recovery of banned or restricted social media accounts.',
      ctaStart: 'Get Started',
      ctaBrowse: 'Browse Services',
      ctaLogin: 'Sign In',
      heroImgAlt: 'Connecting smartphone to PC via USB cable for remote software repair',
      slider: {
        prevAria: 'Previous slide',
        nextAria: 'Next slide',
        imeiUnlock: {
          tabLabel: 'IMEI Unlock',
          kicker: '01. Official Carrier Unlock',
          title: 'Official Network & Carrier Unlock via IMEI',
          desc: 'Unlock iPhone, Samsung, Xiaomi, and Motorola devices permanently through official server IMEI processing—no extra software or warranty loss.',
          highlights: [
            'Permanent factory carrier unlock via server IMEI',
            'Broad coverage for major global mobile operators',
            'Real-time order tracking directly in your dashboard',
          ],
          brandsLabel: 'Apple · Samsung · Xiaomi · Motorola · Global Carriers',
          cta: 'Browse IMEI Unlock Services',
        },
        frpBypass: {
          tabLabel: 'Google FRP IMEI',
          kicker: '02. Official Google FRP Removal',
          title: 'Google Account (FRP) Bypass via IMEI / SN',
          desc: 'Remove Google FRP locks safely and directly using your device IMEI or Serial Number for Samsung, Honor, Huawei, and more in record time.',
          highlights: [
            'Direct IMEI or Serial removal without risky firmware flashing',
            'Supports the latest Android security patches and builds',
            'Preserves device system integrity with clean execution',
          ],
          brandsLabel: 'Samsung · Honor · Huawei · Xiaomi · Infinix',
          cta: 'Explore Google FRP Services',
        },
        toolRental: {
          tabLabel: 'Tool Rentals',
          kicker: '03. Professional GSM Tool Rentals',
          title: 'Rent Top Mobile Repair & Flashing Tools',
          desc: 'Rent verified tool activations by the hour or day with fast delivery and transparent pricing—avoid expensive annual tool licenses.',
          cta: 'Browse Tool Rental Services',
          tools: [
            {
              name: 'UnlockTool',
              duration: '6 / 12 / 24h Rental',
              desc: 'Industry-leading tool for FRP removal, bootloader unlock, and Mi Account bypass across major chipsets.',
            },
            {
              name: 'Chimera Tool',
              duration: 'Instant Activation',
              desc: 'Advanced repair, code reading, and network servicing for Samsung, Xiaomi, and Huawei devices.',
            },
            {
              name: 'Cheetah Tool Pro',
              duration: 'Flexible Rental',
              desc: 'Fast firmware flashing, security unlock, and diagnostics for MTK, Qualcomm, and SPD devices.',
            },
          ],
        },
      },
      about: {
        kicker: 'About Us',
        title: 'Your Trusted Hub for GSM Services, Tool Rentals & Digital Engineering',
        p1: 'We are a specialized team in smartphone software servicing and digital engineering, providing technicians, repair shops, and individuals with a fast unified portal for IMEI unlocks, Google FRP removal, tool rentals, and encrypted remote USB repair.',
        p2: 'Backed by direct server integrations and a transparent credit wallet ($1 = 1 Credit), every order is tracked end-to-end with responsive support from our technical team.',
        ctaServices: 'Browse All Services',
        ctaSupport: 'Contact Support',
        pillars: [
          {
            title: 'Direct Automated Execution',
            desc: 'Connected directly to verified provider servers for rapid processing and live order status updates.',
          },
          {
            title: 'Transparent Credit Wallet',
            desc: 'Simple $1 = 1 Credit pricing with automatic balance refunds if an order cannot be completed.',
          },
          {
            title: 'Responsive Technical Support',
            desc: 'Direct assistance via WhatsApp and Telegram for order follow-up, guidance, and credit top-ups.',
          },
        ],
      },
      categories: {
        remoteTitle: 'Remote USB',
        remoteDesc: 'Live repair & FRP bypass via secure USB port sharing',
        imeiTitle: 'IMEI & Unlock',
        imeiDesc: 'Network carrier unlocks and serial number device checks',
        serverTitle: 'Server Services',
        serverDesc: 'Server activations and professional servicing credits',
        fileTitle: 'File Services',
        fileDesc: 'Verified firmware files and instant software solutions',
      },
      howTitle: 'How Does Remote Repair via USB Redirector Work?',
      howSubtitle: 'We bridge only your phone USB port to our technician server over an encrypted tunnel without accessing your personal PC files.',
      howImgAlt: 'Secure USB Redirector bridge between client computer and technician server',
      step1Title: 'Download USB Redirector Customer Module',
      step1Desc: 'Run the lightweight official Windows utility on your computer with zero complex configuration.',
      step2Title: 'Enter Server Address & Share USB Cable',
      step2Desc: 'Plug in your phone and enter the server address received after placing your order to share the port.',
      step3Title: 'Instant Repair & Live Status Tracking',
      step3Desc: 'Our team completes the operation within minutes and the result appears directly in your order history.',
      downloadTool: 'Download Official USB Redirector',
      fullPrivacy: 'Full Data Privacy',
      rateBadge: '$1 = 1 Credit',
      specialties: {
        sectionTitle: 'Specialized Software Engineering & Account Recovery',
        sectionSubtitle: 'Beyond GSM unlocking and server tools, we build production web & mobile products and recover restricted social profiles.',
        devKicker: '01. Web & Mobile App Engineering',
        devTitle: 'Custom Website Development & Android / iOS Mobile Apps',
        devDesc: 'We design and build fast websites, e-commerce stores, and admin dashboards alongside native and cross-platform Android and iPhone (iOS) applications with API and payment integrations.',
        devImgAlt: 'Software engineering studio displaying web dashboard alongside Android and iPhone apps',
        devFeatures: ['Custom Websites & SaaS Platforms', 'Native & Cross-Platform Android / iOS', 'E-Commerce & Admin Portals', 'API & Payment Integrations'],
        devStatements: [
          {
            title: 'Modern Architecture & Production Speed',
            text: 'We engineer web platforms and mobile apps with clean codebases built for reliability and responsiveness across every screen.',
          },
          {
            title: 'Custom Interfaces & Full Admin Control',
            text: 'Polished multilingual user experiences paired with tailored dashboards for managing orders, clients, and reporting.',
          },
          {
            title: 'Payment Gateways & Secure API Integration',
            text: 'Seamless connectivity with cloud databases, third-party APIs, and payment providers under strict security practices.',
          },
        ],
        devCta: 'Explore Web & App Services',
        socialKicker: '02. Social Media Account Recovery',
        socialTitle: 'Recovery of Banned, Suspended & Restricted Social Accounts',
        socialDesc: 'Dedicated specialists handling disabled, banned, or restricted accounts across major social networks and messaging apps—including formal appeals, policy reviews, and post-recovery security hardening.',
        socialImgAlt: 'Account recovery and security verification interface on smartphone and laptop',
        socialPlatforms: ['Instagram & Facebook', 'TikTok & Snapchat', 'Banned WhatsApp Accounts', 'YouTube & X (Twitter)'],
        socialStatements: [
          {
            title: 'Thorough Case Review & Formal Appeals',
            text: 'We audit the restriction reason carefully and submit structured policy-compliant appeals tailored to each platform.',
          },
          {
            title: 'Strict Confidentiality & Account Privacy',
            text: 'All linked phone numbers, emails, and account details are handled privately with zero external sharing.',
          },
          {
            title: 'Post-Recovery Security Hardening',
            text: 'Once restored, we help secure two-factor authentication, permissions, and recovery contacts to prevent repeat bans.',
          },
        ],
        socialCta: 'Explore Account Recovery Services',
        secondaryCta: 'Create Account to Order',
      },
    },
    auth: {
      registerTitle: 'Create New Account',
      registerSubtitle: 'Join now and start ordering remote GSM & unlock services',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address',
      countryCode: 'Country Code',
      phone: 'Phone Number',
      phonePlaceholder: '773266532',
      password: 'Password',
      registerBtn: 'Create Account',
      alreadyAccount: 'Already have an account?',
      loginLink: 'Sign In',
      loginTitle: 'Sign In',
      loginSubtitle: 'Welcome back to GSM Elite Hub',
      loginBtn: 'Sign In',
      orVia: 'Or continue with',
      googleBtn: 'Continue with Google',
      noAccount: "Don't have an account?",
      registerLink: 'Create Account',
      forgotPasswordLink: 'Forgot password?',
      forgotTitle: 'Reset Password',
      forgotSubtitle: 'Enter your registered email address and we will send you a link to reset your password.',
      sendResetBtn: 'Send Reset Link',
      sendingResetBtn: 'Sending reset link...',
      resetEmailSent: 'A password reset link has been sent to your email. Please check your inbox or spam folder.',
      backToLogin: 'Back to Sign In',
      invalidEmailError: 'Please enter a valid email address.',
      verifyEmailTitle: 'Verify Your Email to Complete Registration',
      verifyEmailSubtitle: 'We sent a verification link to your email address. Please open your inbox and click the link to activate your account.',
      verifyEmailSentTo: 'Sent to:',
      checkVerificationBtn: 'I Verified My Email — Complete Registration',
      checkingVerificationBtn: 'Checking...',
      resendVerificationBtn: 'Resend Verification Email',
      resendingVerificationBtn: 'Resending...',
      verificationNotDoneError: 'Email is not verified yet. Please click the verification link in your inbox or spam folder first, then try again.',
      verificationResentSuccess: 'A new verification email has been sent successfully.',
      useAnotherEmailBtn: 'Use a different email / Sign out',
      publicAdminLoginBlocked: 'Administrator login is disabled on the public storefront. Please use your private admin portal link.',
    },
    dashboard: {
      title: 'Dashboard',
      welcome: 'Welcome back,',
      depositBtn: 'Add Credits',
      newOrderBtn: 'Order New Service',
      addCreditsShort: '+ Top Up',
      availableBalance: 'Available Account Balance',
      totalOrders: 'Total Orders',
      inProgress: 'In Progress',
      completedOrders: 'Completed',
      rejectedOrders: 'Failed',
      remoteCardTitle: 'Remote Repair (USB Redirector)',
      remoteCardDesc: 'Before ordering Remote USB services, ensure the USB Redirector tool is running on your PC.',
      downloadTool: 'Download Tool',
      remoteServicesBtn: 'Remote Services',
      recentOrders: 'Recent Orders',
      viewAll: 'View Full History',
      noOrdersYet: 'No orders placed yet. Browse services to submit your first order.',
      colService: 'Service',
      colImei: 'IMEI / SN',
      colDate: 'Date',
      colStatus: 'Status',
      colCost: 'Cost',
    },
    services: {
      title: 'Service Catalog',
      subtitleWithCount: (count) => `${count} services available — choose the right package for your device`,
      subtitleEmpty: 'Choose the right software package for your device',
      searchPlaceholder: 'Search: Samsung, FRP, iCloud...',
      catAll: 'All',
      catImeiAll: 'IMEI Services',
      catRemote: 'Remote USB',
      saveToDbBtn: 'Save & Sync to Database',
      saving: 'Saving...',
      noCatalogYet: 'No services have been published to the catalog yet',
      catalogHelp: 'Connect an external service server (DHRU / Custom API) or add services manually from the Admin Panel.',
      goToAdminSync: 'Go to Admin Panel',
      emptyCategoryTitle: (cat) => `No services currently listed in (${cat})`,
      emptyCategoryDesc: (count) => `${count} total services are available across other catalog categories.`,
      showAllServices: (count) => `Show All Services (${count})`,
      addServiceInCat: (cat) => `Add Service in ${cat}`,
      defaultDesc: 'Certified GSM service for fast, secure unlocking and software operations.',
      customSectionTag: 'Custom Category',
      servicesAvailableCount: (count) => `${count} services`,
    },
    orders: {
      title: 'Full Order History',
      emptyTitle: 'You have not placed any orders yet',
      browseBtn: 'Browse Services',
      resultLabel: 'Result / Code',
      statusLabel: 'Status',
    },
    profile: {
      membership: 'Membership',
      balance: 'Balance',
      extraDepositTitle: 'Add More Credits',
      depositNowTitle: 'Top Up Credits Now',
      depositNowDesc: 'Binance (BNB) or Jeeb Wallet (Yemen)',
    },
    deposit: {
      title: 'New Credit Deposit',
      rate: 'Current exchange rate: $1 USD = 1 Credit',
      cryptoTab: 'Binance (BNB Network)',
      localTab: 'Jeeb Wallet (Yemen)',
      amountLabel: 'Amount (USD)',
      receiveHint: (amount) => `You will receive ${amount} CR once payment proof is verified.`,
      quickAmountsLabel: 'Quick amounts:',
      submitBtn: 'Submit Deposit Request',
      submittingBtn: 'Submitting request...',
      submittedSuccess: 'Deposit request submitted! Next: transfer the amount using the payment details, then send your payment proof via WhatsApp or Telegram for instant crediting.',
      postSubmitHint: 'No payment proof is needed now — submit the request first, pay, then send proof to Support on WhatsApp or Telegram.',
      recentDepositsTitle: 'Your Recent Deposit Requests',
      instructionsTitle: 'Available Payment Methods:',
      requiredNetwork: 'Required Network (Binance):',
      walletAddress: 'Wallet Address (Binance BNB):',
      cryptoNote: '* Send via Binance on the BNB network to the address above, then send your payment proof to support.',
      currentMethod: 'Local Payment Method (Yemen):',
      localMethodName: 'Jeeb Wallet — Yemen',
      localNote: 'Transfer via Jeeb Wallet to the number above, then message support with your proof to credit your account immediately.',
      whatsappBtn: 'Send Proof via WhatsApp',
      telegramBtn: 'Send Proof via Telegram',
      jeebAccountLabel: 'Jeeb Wallet Number:',
      supportContactLabel: 'Support Team (WhatsApp / Telegram):',
      stepsTitle: 'Deposit Instructions',
      step1: 'Submit a deposit request to your account with your desired amount.',
      step2: 'Deposit the amount using one of the available payment methods (Binance BNB network or Jeeb Wallet).',
      step3: 'After transferring, send your payment proof to our support team on WhatsApp or Telegram at +967773266532.',
      step4: 'Once your payment proof is verified, the credits will be added directly to your account.',
      statusPending: 'Pending',
      statusApproved: 'Credited',
      statusRejected: 'Rejected',
    },
    orderModal: {
      loginToContinue: 'Sign in to continue',
      confirmOrderBtn: 'Order Now',
      title: 'Confirm Order',
      imeiLabel: 'IMEI / SN',
      imeiPlaceholder: 'Enter device IMEI or Serial Number...',
      imeiRequired: 'Please enter an IMEI or Serial Number to continue.',
      fieldRequired: (label) => `Please enter "${label}" to continue.`,
      invalidEmailField: (label) => `Please enter a valid email address in "${label}".`,
      atLeastOneFieldRequired: 'Please fill in the required order information.',
      requiredBadge: 'Required',
      optionalBadge: 'Optional',
      customFieldsNote: 'Provide accurate details below to process this service smoothly.',
      serviceCost: 'Service Cost',
      yourBalance: 'Your Balance',
      finalBalance: 'Final Balance',
      submitBtn: 'Place Order',
    },
    admin: {
      breadcrumb: 'Admin / Central Control Panel',
      title: 'Users, Orders & Credits Management',
      topUpUserBtn: 'Top Up User Balance',
      kpiUsers: 'Registered Users',
      kpiTotalCredits: 'Total Credits:',
      kpiOrders: 'User Orders',
      kpiOrdersSummary: (active, completed) => `Active: ${active} • Completed: ${completed}`,
      kpiPendingDeposits: 'Pending Deposits',
      kpiTotalDeposits: 'Total Deposit Requests:',
      kpiRevenue: 'Orders Revenue / Catalog',
      kpiSavedServices: 'Saved Services:',
      tabOverview: 'Overview',
      tabUsers: (count) => `Users (${count})`,
      tabOrders: (count) => `Orders (${count})`,
      tabDeposits: (pending) => `Deposits (${pending} pending)`,
      tabServices: (count) => `Services & APIs (${count})`,
      recentOrdersTitle: 'Latest User Orders',
      viewAllOrders: (count) => `View All Orders (${count})`,
      noOrders: 'No orders recorded yet.',
      updateBtn: 'Update',
      registeredUsersTitle: 'Registered Users',
      manageAllUsers: (count) => `Manage All Users (${count})`,
      noUsers: 'No registered users yet.',
      topUpBtn: 'Top Up',
      pendingDepositsTitle: (count) => `Pending Deposit Requests (${count})`,
      fullDepositsLog: 'Full Deposit Log',
      noPendingDeposits: 'No pending deposit requests right now.',
      approveAndCredit: 'Approve & Credit',
      reject: 'Reject',
      userSearchPlaceholder: 'Search by name, email, phone, or UID...',
      filterAll: (count) => `All (${count})`,
      filterUsers: (count) => `Users (${count})`,
      filterAdmins: (count) => `Admins (${count})`,
      noMatchingUsers: 'No users match your search criteria',
      resetSearch: 'Reset Search',
      colUser: 'User',
      colPhone: 'Phone',
      colRole: 'Role',
      colOrdersCount: 'Orders',
      colCurrentBalance: 'Balance',
      colActions: 'Balance & Account Actions',
      orderCountSuffix: 'orders',
      deductBtn: 'Deduct',
      makeUser: 'Demote to User',
      makeAdmin: 'Promote to Admin',
      orderSearchPlaceholder: 'Search by IMEI, service name, email, or order ID...',
      noMatchingOrders: 'No matching orders found',
      showAllOrders: 'Show All Orders',
      colServiceOrder: 'Service & Order',
      colClient: 'Client',
      colCost: 'Cost',
      colDate: 'Date',
      colStatus: 'Status',
      colResult: 'Reply / Code',
      colManage: 'Manage',
      updateStatusBtn: 'Update Status',
      noDeposits: 'No deposit requests found.',
      amountLabel: 'Amount',
      acceptBtn: 'Approve',
      approvedDone: 'Approved & Credited',
      rejectedDone: 'Rejected',
      savedCount: (count) => `${count} saved services`,
      profitMarginLabel: 'Profit Percentage (%)',
      applyingMarginBtn: 'Updating prices...',
      colOriginalPrice: 'Original Cost',
      colProfitValue: 'Profit',
      colSellingPrice: 'Selling Price',
      manualSourceLabel: 'Manual',
      marginFormulaHint: 'Selling Price = Original Cost × (1 + Profit % ÷ 100)',
      addManualTitle: 'Add Custom Service Manually',
      serviceNamePlaceholder: 'Service name (e.g. Samsung FRP Remote USB)',
      pricePlaceholder: 'Price (CR)',
      deliveryPlaceholder: 'Delivery time (e.g. 15-30 Mins)',
      descPlaceholder: 'Brief service description...',
      addingBtn: 'Adding...',
      addServiceBtn: 'Add Service',
      topUpModalTitle: 'Top Up / Adjust User Balance',
      targetUserLabel: 'Target User',
      noUsersOption: 'No users found',
      addCreditMode: 'Add Credit (+)',
      deductCreditMode: 'Deduct Credit (-)',
      amountCrLabel: 'Amount (CR)',
      noteLabel: 'Note / Reason',
      notePlaceholder: 'e.g. Direct bank transfer, refund, promo credit...',
      expectedBalance: 'Projected balance after update:',
      executing: 'Processing...',
      confirmOp: 'Confirm Operation',
      editOrderTitle: (id) => `Manage Order #${id}`,
      changeStatusLabel: 'Change Order Status',
      resultNoteLabel: 'Result / Unlock Code / Admin Note',
      resultNotePlaceholder: 'Enter unlock code, report link, or rejection reason...',
      refundCheckbox: (cost) => `Automatically refund order cost (${cost} CR) to user balance`,
      savingChanges: 'Saving...',
      saveChangesBtn: 'Save Update',
      categoriesTitle: 'Manage Service Categories',
      categoriesDesc: 'Create new service sections that appear to users across the catalog and navigation.',
      catNamePlaceholder: 'New category name (e.g. Box Activations, Xiaomi Auth...)',
      catDescPlaceholder: 'Short category description shown to visitors (optional)...',
      catColorLabel: 'Category Accent Color',
      addCategoryBtn: 'Add New Category',
      addingCategoryBtn: 'Adding...',
      noCustomCategories: 'No custom categories created yet. Add one above and assign services to it.',
      addServiceUnderCat: 'Add Service Here',
      servicesInCatCount: (count) => `${count} services`,
      activeLabel: 'Visible',
      inactiveLabel: 'Hidden',
      deleteBtn: 'Delete',
      confirmDeleteBtn: 'Confirm Delete?',
      builtInCatGroup: 'Built-in Categories',
      customCatGroup: 'Custom Categories',
      groupNamePlaceholder: 'Sub-group / Brand (optional, e.g. Samsung or Apple)',
      selectCategoryLabel: 'Service Category',
      editServiceTitle: 'Edit Service Details',
      updateServiceBtn: 'Save Service Changes',
      cancelEditBtn: 'Cancel Edit',
      savedServicesListTitle: 'Manage Catalog Services',
      filterSourceAll: 'All',
      filterSourceManual: 'Manual / Custom',
      filterSourceDhru: 'RegionUnlocker / DHRU',
      searchServicesPlaceholder: 'Search by service name, category, or group...',
      noServicesMatch: 'No services match the current filter.',
      editBtn: 'Edit',
      catExistsError: 'This category name already exists.',
      catAddedMsg: (name) => `Category "${name}" created! You can now add services under it and users will see it live.`,
      catDeletedMsg: (name) => `Category "${name}" deleted.`,
      serviceUpdatedMsg: (name) => `Service "${name}" updated successfully.`,
      dhruTitle: 'External Server Connection (RegionUnlocker / DHRU API)',
      dhruDesc: 'Connect to an external DHRU Fusion GSM server to view services at original supplier pricing, apply your profit margin, and sync to your catalog.',
      dhruConnectedBadge: 'Connected',
      dhruNotConfiguredBadge: 'Not Connected',
      dhruConnectionStringLabel: 'Quick Connection String (URL,Username,API_Key)',
      dhruConnectionStringPlaceholder: 'https://regionunlocker.com/public,email@example.com,XXXX-XXXX-XXXX-XXXX',
      dhruUrlLabel: 'Server URL',
      dhruUsernameLabel: 'Username / Email',
      dhruApiKeyLabel: 'API Access Key',
      dhruSaveConnectBtn: 'Save & Test Connection',
      dhruSavingConnectBtn: 'Connecting...',
      dhruDisconnectBtn: 'Disconnect',
      dhruAccountBalanceLabel: 'Server Account Balance:',
      dhruFetchOriginalBtn: 'Fetch Original Prices from Server',
      dhruFetchingOriginalBtn: 'Fetching server catalog...',
      dhruLiveOriginalCount: (count) => `${count} live server services at original cost`,
      dhruApplyMarginSavedBtn: (pct) => `Apply +${pct}% Margin to Saved`,
      dhruSyncNowBtn: 'Sync & Save Server Services with Margin',
      dhruSyncingBtn: 'Syncing from Server...',
      dhruShowCatalogBtn: 'View Server Services at Original Price',
      dhruHideCatalogBtn: 'Hide Server Original List',
      dhruColOriginalPrice: 'Server Cost',
      dhruSearchPlaceholder: 'Search server catalog by name, ID, or group...',
      portalBadge: 'PRIVATE ISOLATED ADMIN PORTAL',
      portalTitle: 'Admin Control Center',
      portalSubtitle: 'Dedicated strictly to administrative operations (credits, orders, services & APIs) — separated from the customer storefront.',
      navSectionTitle: 'Administrative Controls',
      openAdminPortal: 'Private Admin Portal',
      backToStorefront: 'Preview Storefront',
      adminGateTitle: 'Private Admin Portal Sign-In',
      adminGateSubtitle: 'This dedicated private route is exclusively for administrative operations and does not display the customer storefront.',
      adminGateOnlyNote: 'Sign in with an administrator account to top up user credits, manage orders, and connect service APIs.',
      accessDeniedTitle: 'Restricted Admin Route',
      accessDeniedDesc: 'Your current account does not have administrator privileges for this private portal.',
      switchAccountBtn: 'Switch Account',
      adminSessionLabel: 'Admin Session Active',
      copyPrivateUrlBtn: 'Copy Private URL',
      privateUrlCopied: 'URL Copied',
      customApiSectionTitle: 'Add Custom API Source & Filter Services Before Publishing',
      customApiSectionDesc: 'Connect a provider API to inspect its groups and services inside the admin workbench first, select only the services you want users to see, and map each group under its own customer section.',
      customApiGroupNameLabel: 'Source Label / Default Section (Optional)',
      customApiGroupNamePlaceholder: 'e.g. iPhone Unlock (or leave blank to assign per group below)',
      customApiGroupNameHint: 'After fetching, you can filter each provider group, select specific services, and assign a target customer section per group.',
      customApiCatDescLabel: 'Short Category Description (Optional)',
      customApiCatDescPlaceholder: 'Curated remote & server unlock services...',
      customApiProtocolLabel: 'API Protocol Type',
      customApiProtocolDhru: 'DHRU Fusion API (URL + Username + Key)',
      customApiProtocolJson: 'Custom REST JSON API (URL + Auth)',
      customApiUrlLabel: 'API Endpoint URL',
      customApiUsernameLabel: 'Username',
      customApiKeyLabel: 'API Key / Access Token',
      customApiQuickConnLabel: 'Quick DHRU Connection String (Optional)',
      customApiQuickConnPlaceholder: 'https://provider.com/public,user@mail.com,XXXX-XXXX-XXXX-XXXX',
      customApiAuthModeLabel: 'Auth Method',
      customApiAuthHeaderLabel: 'Header / Query Key Name',
      customApiOrderUrlLabel: 'Order Placement URL (Optional)',
      customApiSaveSyncBtn: 'Connect & Fetch Services for Selection',
      customApiSavingSyncBtn: 'Connecting & Fetching Services...',
      customApiConnectedTitle: 'Connected Custom API Sources',
      customApiNoSources: 'No custom API sources added yet. Connect a source above to browse and pick which services go live.',
      customApiPreviewBtn: 'Filter & Select Services',
      customApiResyncBtn: 'Refresh Published Prices',
      customApiApplyMarginBtn: 'Update Margin on Saved',
      customApiDeleteBtn: 'Delete Source & Services',
      filterSourceCustomApi: 'Custom APIs',
      customApiWorkbenchTitle: 'Filter Provider Groups & Select Services to Publish',
      customApiWorkbenchSubtitle: 'Pick a provider group, choose the customer section it should appear under, and check only the services you want published.',
      customApiAllGroups: 'All Groups',
      customApiGroupsSummary: (groups, total) => `${groups} groups · ${total} source services`,
      customApiSelectedBadge: (selected) => `${selected} selected to publish`,
      customApiTargetCatLabel: 'Customer Section for This Group:',
      customApiTargetCatPlaceholder: 'Pick an existing section or type a new section name...',
      customApiSelectAllVisible: 'Select All Visible',
      customApiDeselectVisible: 'Deselect Visible',
      customApiClearAllSelection: 'Clear Selection',
      customApiFilterSelected: 'Selected',
      customApiFilterUnselected: 'Unselected',
      customApiFilterPublished: 'Published',
      customApiPublishedBadge: 'Published',
      customApiDraftBadge: 'Preview Only',
      customApiProviderGroupCol: 'Provider Group',
      customApiTargetSectionCol: 'Customer Section',
      customApiPublishSelectedBtn: (count) => `Publish Selected Services Only (${count})`,
      customApiPublishingBtn: 'Publishing Selected Services...',
      customApiCloseWorkbenchBtn: 'Close Workbench',
      bulkDeleteFilteredBtn: (count) => `Delete Filtered (${count})`,
      bulkDeleteConfirmBtn: (count) => `Confirm delete ${count} services?`,
      orphanedSourcesTitle: 'Saved Services From Previously Removed / Disconnected API Sources',
      orphanedSourcesDesc: 'These saved services are still stored in the database and visible to users even though their API source is no longer connected. Purge any source below in one click.',
      purgeProviderBtn: (count) => `Delete All From Source (${count})`,
      customFieldsTitle: 'Customize Customer Order Input Fields',
      customFieldsDesc: 'Define what inputs customers must fill in when ordering services in this group (e.g. IMEI number, email/Telegram for tool rentals, or phone/email for account recovery).',
      customFieldsPresetImei: 'IMEI / SN Preset',
      customFieldsPresetToolRental: 'Tool Rental Preset',
      customFieldsPresetSocialRecovery: 'Social Recovery Preset',
      customFieldsPresetRemoteUsb: 'Remote USB Preset',
      customFieldsAddFieldBtn: '+ Add Field',
      customFieldsApplyAllGroupsBtn: 'Apply Fields to All Groups',
      customFieldsAppliedAllMsg: 'Order fields template applied to all groups in this source.',
      customFieldsPreviewTitle: 'Customer Checkout Preview:',
      customFieldsColHeader: 'Order Fields',
      customFieldsCountBadge: (count) => `${count} fields`,
      customFieldsEmptyHint: 'Default IMEI / SN field applies unless you add custom fields or pick a preset.',
      customFieldsFieldLabelPlaceholder: 'Field label shown to user (e.g. Email or WhatsApp)',
      customFieldsFieldPlaceholderHint: 'Input placeholder hint (optional)...',
      customFieldsFieldTypeLabel: 'Input Type',
      customFieldsTypeText: 'Text',
      customFieldsTypeEmail: 'Email',
      customFieldsTypeTel: 'Phone / WhatsApp',
      customFieldsTypeNumber: 'Number / IMEI',
      customFieldsTypeTextarea: 'Long Notes',
      customFieldsRequiredToggle: 'Required',
      customFieldsOptionalToggle: 'Optional',
      customFieldsPickGroupHint: 'Select a specific group above to configure its target category and custom order input fields.',
      colOrderInputs: 'Order Details',
      tabAddedApis: 'Added APIs',
      addedApisTitle: 'Added APIs',
      addedApisSubtitle: 'View previously added APIs and their provider companies, inspect all services in an organized table, or add a new API.',
      addNewApiBtn: 'Add new api',
      addNewApiModalTitle: 'Add New API',
      addNewApiModalSubtitle: 'Enter the provider company name and API connection details to save it to the Added APIs list.',
      apiCompanyNameLabel: 'Provider Company Name',
      apiCompanyNamePlaceholder: 'e.g. RegionUnlocker, GSM Server, UnlockBase',
      apiSourceNameLabel: 'API Label / Default Group (Optional)',
      saveApiBtn: 'Save API Details',
      savingApiBtn: 'Verifying & Saving API...',
      addedApisListTitle: 'Added APIs List',
      addedApisListCount: (count) => `${count} APIs`,
      addedApisEmptyTitle: 'No APIs added yet',
      addedApisEmptyDesc: 'Click Add new api to save your first API and inspect all of its services.',
      selectApiPromptTitle: 'Select an API from the list',
      selectApiPromptDesc: 'Choose any API on the left to view all of its services, groups, and prices in an organized table.',
      apiCompanyLabel: 'Provider Company:',
      apiServicesTableTitle: 'API Services Catalog',
      apiRefreshServicesBtn: 'Refresh Services',
      apiOpenInWorkbenchBtn: 'Publish & Configure Fields',
      apiGroupFilterAll: 'All Groups',
      apiColId: 'API ID',
      apiColService: 'Service & Details',
      apiColGroup: 'Group',
      apiColDelivery: 'Delivery Time',
      apiColBasePrice: 'Original Price',
      apiColSellPrice: 'Selling Price',
      apiColPublishState: 'Store Status',
      apiStatusPublished: 'Published',
      apiStatusNotPublished: 'API Only',
      apiSearchServicesPlaceholder: 'Search services by name, ID, or group...',
      apiServicesLoading: 'Fetching services from API...',
      apiPrimaryDhruBadge: 'Primary API',
      apiShowMoreServices: (remaining) => `Show More (${remaining} remaining)`,
      apiSaveSuccessMsg: (company, count) => `Saved API for "${company}" (${count} services available). Select it from the list to view all services.`,
      apiTemplateColHeader: 'Template',
      apiSelectedGroupsTemplatesTitle: 'Category & Template per Selected Group',
      apiSelectedGroupsTemplatesDesc: 'Pick the appropriate input-field template for each selected group (IMEI, Tool Rental, Social Recovery, Remote USB, or custom fields) before publishing.',
      apiTemplateCustomOption: 'Custom template (edit fields)...',
      apiCustomizeFieldsBtn: 'Customize Fields',
      apiNoGroupSelectedForPublish: 'Select one or more services in the table below to assign a category and input template for each selected group.',
      apiUnpublishDeleteBtn: 'Remove from store',
      apiUnpublishSelectedBtn: (count) => `Delete published (${count})`,
      apiUnpublishingBtn: 'Removing from store...',
    },
    footer: {
      aboutText: 'Specialized platform for IMEI carrier unlocking, Google FRP bypass, GSM tool rentals, remote USB repair, social recovery, and web/mobile development.',
      quickLinksTitle: 'Quick Links',
      linkHome: 'Home',
      linkAbout: 'About Us',
      linkServices: 'Service Catalog',
      linkRegister: 'Create Account',
      linkDashboard: 'Dashboard',
      supportTitle: 'Support & Direct Contact',
      supportDesc: 'Reach our technical support team on WhatsApp or Telegram for inquiries, order assistance, and credit deposits:',
      supportPhoneLabel: 'Official Support Number',
      whatsappSupport: 'WhatsApp Support',
      telegramSupport: 'Telegram Support',
      copyright: '© 2026 GSM ELITE HUB • Remote USB & Server GSM Services Portal',
    },
    appMode: {
      openAppBtn: 'Android App',
      openAppShort: 'App',
      installAppBtn: 'Install Android App',
      installAppShort: 'Install',
      installedBadge: 'App Installed',
      backToWeb: 'Website View',
      offlineBanner: 'You are currently offline — showing cached data only.',
      tabHome: 'Home',
      tabServices: 'Services',
      tabOrders: 'Orders',
      tabWallet: 'Wallet',
      tabAccount: 'Account',
      heroGreeting: 'Hello,',
      guestHeadline: 'GSM Elite Android App',
      guestSubtitle: 'Order IMEI unlocks, FRP bypass, tool rentals, and manage your balance in a fast mobile experience.',
      signInNow: 'Sign In',
      createAccountNow: 'Create Account',
      walletPassTitle: 'Digital Wallet Pass',
      quickLaunchersTitle: 'Quick Launchers',
      launcherImei: 'IMEI Unlock',
      launcherImeiSub: 'Apple · Samsung · Xiaomi',
      launcherFrp: 'Google FRP',
      launcherFrpSub: 'Direct & Verified',
      launcherRentals: 'Tool Rentals',
      launcherRentalsSub: 'UnlockTool · Chimera',
      launcherRemote: 'Remote USB',
      launcherRemoteSub: 'USB Redirector',
      featuredTitle: 'Featured Services',
      featuredSeeAll: 'See All',
      supportStripTitle: 'Direct Technical Support',
      supportStripSub: 'WhatsApp & Telegram assistance',
      activeOrdersCount: (count) => `${count} active`,
      allOrdersFilter: 'All',
      orderSubmittedToast: 'Order submitted! Track live progress in the Orders tab.',
      orderInsufficientBalance: 'Your available balance is insufficient for this service.',
      goToWalletToTopUp: 'Top Up in Wallet',
      orderSheetTitle: 'Confirm Service Order',
      installGuideTitle: 'Install GSM Elite on Android',
      installGuideSubtitle: 'Install GSM Elite directly to your Android home screen for a full standalone mobile app experience.',
      installGuideAndroidStep1: 'Open this page in Chrome on your Android phone.',
      installGuideAndroidStep2: 'Tap the browser menu icon (⋮) in the top corner.',
      installGuideAndroidStep3: 'Tap "Install app" or "Add to Home screen".',
      installGuideIosStep1: 'Tap the Share button at the bottom of Safari.',
      installGuideIosStep2: 'Select "Add to Home Screen".',
      installGuideDesktopHint: 'On desktop Chrome/Edge, click the install icon in the address bar or open this link on Android.',
      copyAppLink: 'Copy App Link',
      appPreferencesTitle: 'App Preferences',
      noFeaturedYet: 'Published services will appear here automatically.',
      refreshBtn: 'Refresh',
    },
  },

  fr: {
    common: {
      brandSubtitle: 'Portail de services GSM serveur et USB à distance',
      loading: 'Chargement...',
      credits: 'CR',
      cancel: 'Annuler',
      save: 'Enregistrer',
      confirm: 'Confirmer',
      close: 'Fermer',
      copied: 'Copié',
      copyImei: 'Copier IMEI',
      available: 'Disponible',
      noData: '---',
      adminRole: 'Administrateur',
      userRole: 'Compte client',
      status: {
        pending: 'En attente',
        processing: 'En cours',
        completed: 'Terminé',
        failed: 'Échoué / Refusé',
      },
    },
    nav: {
      mainMenu: 'Menu principal',
      serviceCategories: 'Catégories de services',
      ordersWallet: 'Commandes & Portefeuille',
      adminSection: 'Administration',
      dashboard: 'Tableau de bord',
      orderNewService: 'Nouvelle commande',
      imeiService: 'Service IMEI',
      serverServices: 'Services Serveur',
      remoteService: 'Service à distance',
      fileServices: 'Services Fichiers',
      orderHistory: 'Historique',
      depositCredits: 'Recharger',
      myProfile: 'Mon profil',
      adminPanel: 'Panneau Admin',
      logout: 'Déconnexion',
      services: 'Services',
      orders: 'Commandes',
      admin: 'Admin',
      verifyEmailAlert: 'Vérifiez votre e-mail',
      login: 'Connexion',
      register: 'Inscription',
      menu: 'Menu',
      allServices: 'Tous les services',
      availableBalance: 'Solde disponible',
      adminAccount: 'Administrateur',
      clientAccount: 'Compte client',
      languageLabel: 'Langue',
      themeLabel: 'Thème',
      themeDefault: 'Défaut',
      themeLight: 'Clair',
      switchToLight: 'Passer au thème clair',
      switchToDefault: 'Revenir au thème par défaut',
    },
    hero: {
      eyebrow: 'Studio numérique complet : réparation GSM, développement Web/Mobile et récupération de comptes',
      titleBefore: 'Solutions techniques complètes ',
      titleHighlight: 'à distance',
      titleAfter: ' pour vos appareils et projets',
      subtitle:
        'Réparation logicielle à distance via USB Redirector et services serveur, développement de sites web et d’applications Android & iOS, et récupération des comptes sociaux bannis ou restreints.',
      ctaStart: 'Commencer maintenant',
      ctaBrowse: 'Parcourir les services',
      ctaLogin: 'Se connecter',
      heroImgAlt: 'Connexion du smartphone au PC via câble USB pour réparation à distance',
      slider: {
        prevAria: 'Diapositive précédente',
        nextAria: 'Diapositive suivante',
        imeiUnlock: {
          tabLabel: 'Déblocage IMEI',
          kicker: '01. Déblocage Réseau Officiel',
          title: 'Déblocage des réseaux par numéro IMEI',
          desc: 'Débloquez officiellement vos iPhone, Samsung, Xiaomi et Motorola via serveur par numéro IMEI sans logiciel supplémentaire ni perte de garantie.',
          highlights: [
            'Déblocage usine permanent par serveur IMEI',
            'Compatibilité avec la majorité des opérateurs mondiaux',
            'Suivi en direct du statut dans votre espace client',
          ],
          brandsLabel: 'Apple · Samsung · Xiaomi · Motorola · Opérateurs mondiaux',
          cta: 'Voir les services IMEI',
        },
        frpBypass: {
          tabLabel: 'Contournement Google IMEI',
          kicker: '02. Suppression FRP Google Officielle',
          title: 'Contournement de compte Google (FRP) via IMEI',
          desc: 'Supprimez le verrouillage Google FRP en toute sécurité grâce au numéro IMEI ou au numéro de série pour Samsung, Honor, Huawei et autres.',
          highlights: [
            'Suppression directe par IMEI/SN sans flash risqué',
            'Compatible avec les derniers correctifs Android',
            'Aucune modification système ni perte de stabilité',
          ],
          brandsLabel: 'Samsung · Honor · Huawei · Xiaomi · Infinix',
          cta: 'Voir les services Google FRP',
        },
        toolRental: {
          tabLabel: 'Location d’outils',
          kicker: '03. Location d’outils de maintenance',
          title: 'Location des meilleurs outils de réparation mobile',
          desc: 'Louez des activations et comptes d’outils professionnels à l’heure ou à la journée sans payer de licences annuelles coûteuses.',
          cta: 'Voir les locations d’outils',
          tools: [
            {
              name: 'UnlockTool',
              duration: 'Location 6 / 12 / 24h',
              desc: 'L’outil référence pour supprimer FRP, déverrouiller le bootloader et contourner Mi Account.',
            },
            {
              name: 'Chimera Tool',
              duration: 'Activation rapide',
              desc: 'Réparation avancée, lecture de codes et services réseau pour Samsung, Xiaomi et Huawei.',
            },
            {
              name: 'Cheetah Tool Pro',
              duration: 'Location flexible',
              desc: 'Flash firmware, déblocage sécurité et maintenance pour processeurs MTK, Qualcomm et SPD.',
            },
          ],
        },
      },
      about: {
        kicker: 'À propos',
        title: 'Votre plateforme fiable pour les services GSM, locations d’outils et projets digitaux',
        p1: 'Notre équipe réunit des spécialistes en maintenance logicielle mobile et en ingénierie digitale afin d’offrir aux techniciens, ateliers et particuliers un portail rapide pour le déblocage IMEI, le FRP Google, la location d’outils et le support USB à distance.',
        p2: 'Grâce à nos connexions directes aux serveurs et à un portefeuille transparent (1 $ = 1 Crédit), chaque commande est suivie en temps réel avec un support technique réactif.',
        ctaServices: 'Parcourir tous les services',
        ctaSupport: 'Contacter le support',
        pillars: [
          {
            title: 'Exécution directe et automatisée',
            desc: 'Liaison serveur directe pour un traitement rapide et des mises à jour instantanées.',
          },
          {
            title: 'Tarification claire en crédits',
            desc: 'Barème transparent (1 $ = 1 Crédit) avec remboursement automatique en cas d’échec.',
          },
          {
            title: 'Support disponible 24/7',
            desc: 'Assistance directe sur WhatsApp et Telegram pour vos commandes et recharges.',
          },
        ],
      },
      categories: {
        remoteTitle: 'Remote USB',
        remoteDesc: 'Réparation directe et contournement FRP via partage USB',
        imeiTitle: 'IMEI & Déblocage',
        imeiDesc: 'Déblocage opérateur et vérification par numéro de série',
        serverTitle: 'Services Serveur',
        serverDesc: 'Activations serveur et crédits d’outils professionnels',
        fileTitle: 'Services Fichiers',
        fileDesc: 'Fichiers firmware certifiés et solutions logicielles instantanées',
      },
      howTitle: 'Comment fonctionne la réparation via USB Redirector ?',
      howSubtitle: 'Nous relions uniquement le port USB de votre téléphone au serveur de notre technicien via un tunnel chiffré sans accéder à vos fichiers personnels.',
      howImgAlt: 'Pont sécurisé USB Redirector entre l’ordinateur client et le technicien',
      step1Title: 'Télécharger USB Redirector Customer Module',
      step1Desc: 'Lancez l’utilitaire Windows officiel léger sur votre ordinateur sans configuration complexe.',
      step2Title: 'Saisir l’adresse serveur et partager le câble USB',
      step2Desc: 'Branchez votre téléphone et entrez l’adresse serveur reçue après commande pour partager le port.',
      step3Title: 'Réparation rapide et suivi en direct',
      step3Desc: 'Notre équipe effectue l’opération en quelques minutes et le résultat s’affiche dans votre historique.',
      downloadTool: 'Télécharger USB Redirector officiel',
      fullPrivacy: 'Confidentialité totale',
      rateBadge: '1 $ = 1 Crédit',
      specialties: {
        sectionTitle: 'Développement Web/Mobile & Récupération de Comptes',
        sectionSubtitle: 'Au-delà des services GSM et serveur, notre équipe conçoit des plateformes sur mesure et récupère vos comptes sociaux bloqués.',
        devKicker: '01. Ingénierie Web & Applications Mobiles',
        devTitle: 'Création de sites web et d’applications Android & iPhone (iOS)',
        devDesc: 'Conception et développement de sites web modernes, boutiques e-commerce, tableaux de bord et applications mobiles Android et iOS avec intégration API et paiements.',
        devImgAlt: 'Espace de développement affichant une interface web et des applications Android et iPhone',
        devFeatures: ['Sites Web & Plateformes SaaS', 'Applications Android & iOS (iPhone)', 'E-Commerce & Tableaux de bord', 'Intégrations API & Paiements'],
        devStatements: [
          {
            title: 'Architecture moderne et haute performance',
            text: 'Nous concevons des plateformes web et mobiles rapides et fiables sur ordinateur comme sur smartphone.',
          },
          {
            title: 'Interfaces soignées et gestion complète',
            text: 'Expériences utilisateurs multilingues associées à des tableaux de bord complets pour piloter votre activité.',
          },
          {
            title: 'Paiements et intégrations API sécurisées',
            text: 'Connexion fluide aux bases de données cloud, passerelles de paiement et APIs tierces.',
          },
        ],
        devCta: 'Voir les services de développement',
        socialKicker: '02. Récupération de Comptes Sociaux',
        socialTitle: 'Récupération des comptes sociaux bannis, suspendus ou restreints',
        socialDesc: 'Assistance spécialisée pour lever les blocages et restrictions sur les principaux réseaux sociaux et messageries, avec appels officiels et sécurisation complète après récupération.',
        socialImgAlt: 'Interface de vérification de sécurité et de récupération de compte social',
        socialPlatforms: ['Instagram & Facebook', 'TikTok & Snapchat', 'WhatsApp bloqué', 'YouTube & X (Twitter)'],
        socialStatements: [
          {
            title: 'Analyse approfondie et appels officiels',
            text: 'Nous examinons le motif exact de suspension et préparons des dossiers conformes aux règles de chaque plateforme.',
          },
          {
            title: 'Confidentialité absolue de vos données',
            text: 'Toutes les informations liées au compte sont traitées de manière strictement confidentielle.',
          },
          {
            title: 'Sécurisation complète après récupération',
            text: 'Configuration de la double authentification et vérification des accès pour éviter tout nouveau blocage.',
          },
        ],
        socialCta: 'Voir les services de récupération',
        secondaryCta: 'Créer un compte pour commander',
      },
    },
    auth: {
      registerTitle: 'Créer un compte',
      registerSubtitle: 'Rejoignez-nous et commandez vos services GSM à distance',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Adresse e-mail',
      countryCode: 'Indicatif pays',
      phone: 'Numéro de téléphone',
      phonePlaceholder: '612345678',
      password: 'Mot de passe',
      registerBtn: 'Créer le compte',
      alreadyAccount: 'Vous avez déjà un compte ?',
      loginLink: 'Se connecter',
      loginTitle: 'Connexion',
      loginSubtitle: 'Bienvenue sur GSM Elite Hub',
      loginBtn: 'Connexion',
      orVia: 'Ou continuer avec',
      googleBtn: 'Continuer avec Google',
      noAccount: 'Pas encore de compte ?',
      registerLink: 'Créer un compte',
      forgotPasswordLink: 'Mot de passe oublié ?',
      forgotTitle: 'Réinitialiser le mot de passe',
      forgotSubtitle: 'Entrez votre adresse e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.',
      sendResetBtn: 'Envoyer le lien',
      sendingResetBtn: 'Envoi en cours...',
      resetEmailSent: 'Un lien de réinitialisation a été envoyé à votre adresse e-mail. Vérifiez votre boîte de réception ou vos spams.',
      backToLogin: 'Retour à la connexion',
      invalidEmailError: 'Veuillez saisir une adresse e-mail valide.',
      verifyEmailTitle: 'Vérifiez votre e-mail pour finaliser l’inscription',
      verifyEmailSubtitle: 'Un lien de vérification a été envoyé à votre adresse e-mail. Cliquez sur ce lien dans votre boîte de réception pour activer votre compte.',
      verifyEmailSentTo: 'Envoyé à :',
      checkVerificationBtn: 'J’ai vérifié — Terminer l’inscription',
      checkingVerificationBtn: 'Vérification...',
      resendVerificationBtn: 'Renvoyer l’e-mail de vérification',
      resendingVerificationBtn: 'Envoi...',
      verificationNotDoneError: 'Votre e-mail n’est pas encore vérifié. Cliquez sur le lien dans votre boîte de réception ou vos spams puis réessayez.',
      verificationResentSuccess: 'Un nouvel e-mail de vérification vient d’être envoyé.',
      useAnotherEmailBtn: 'Utiliser une autre adresse / Déconnexion',
      publicAdminLoginBlocked: 'La connexion administrateur est désactivée sur le site public. Utilisez votre lien privé d’administration.',
    },
    dashboard: {
      title: 'Tableau de bord',
      welcome: 'Bienvenue,',
      depositBtn: 'Recharger',
      newOrderBtn: 'Nouvelle commande',
      addCreditsShort: '+ Recharger',
      availableBalance: 'Solde disponible sur votre compte',
      totalOrders: 'Total commandes',
      inProgress: 'En cours',
      completedOrders: 'Terminées',
      rejectedOrders: 'Échouées',
      remoteCardTitle: 'Réparation à distance (USB Redirector)',
      remoteCardDesc: 'Avant de commander un service Remote USB, assurez-vous que USB Redirector est ouvert sur votre PC.',
      downloadTool: 'Télécharger l’outil',
      remoteServicesBtn: 'Services Remote',
      recentOrders: 'Dernières opérations',
      viewAll: 'Voir tout l’historique',
      noOrdersYet: 'Aucune commande pour le moment. Parcourez les services pour commencer.',
      colService: 'Service',
      colImei: 'IMEI / SN',
      colDate: 'Date',
      colStatus: 'Statut',
      colCost: 'Coût',
    },
    services: {
      title: 'Catalogue des services',
      subtitleWithCount: (count) => `${count} services disponibles — choisissez le forfait adapté`,
      subtitleEmpty: 'Choisissez la formule logicielle adaptée à votre appareil',
      searchPlaceholder: 'Rechercher : Samsung, FRP, iCloud...',
      catAll: 'Tous',
      catImeiAll: 'Services IMEI',
      catRemote: 'Remote USB',
      saveToDbBtn: 'Enregistrer et synchroniser',
      saving: 'Enregistrement...',
      noCatalogYet: 'Aucun service publié dans le catalogue pour le moment',
      catalogHelp: 'Connectez un serveur externe (DHRU / API personnalisée) ou ajoutez des services depuis le panneau Admin.',
      goToAdminSync: 'Aller au panneau Admin',
      emptyCategoryTitle: (cat) => `Aucun service dans la catégorie (${cat}) pour l’instant`,
      emptyCategoryDesc: (count) => `${count} services sont disponibles dans les autres catégories.`,
      showAllServices: (count) => `Afficher tous les services (${count})`,
      addServiceInCat: (cat) => `Ajouter un service dans ${cat}`,
      defaultDesc: 'Service GSM certifié pour des opérations rapides et sécurisées.',
      customSectionTag: 'Catégorie personnalisée',
      servicesAvailableCount: (count) => `${count} services`,
    },
    orders: {
      title: 'Historique complet des commandes',
      emptyTitle: 'Aucune commande enregistrée sur votre compte',
      browseBtn: 'Voir les services',
      resultLabel: 'Résultat / Code',
      statusLabel: 'Statut',
    },
    profile: {
      membership: 'Rôle',
      balance: 'Solde',
      extraDepositTitle: 'Recharger du crédit',
      depositNowTitle: 'Recharger maintenant',
      depositNowDesc: 'Binance (BNB) ou portefeuille Jeeb (Yémen)',
    },
    deposit: {
      title: 'Nouveau dépôt de crédits',
      rate: 'Taux actuel : 1 $ USD = 1 Crédit',
      cryptoTab: 'Binance (Réseau BNB)',
      localTab: 'Portefeuille Jeeb (Yémen)',
      amountLabel: 'Montant (USD)',
      receiveHint: (amount) => `Vous recevrez ${amount} CR dès validation du paiement.`,
      quickAmountsLabel: 'Montants rapides :',
      submitBtn: 'Soumettre la demande de dépôt',
      submittingBtn: 'Envoi en cours...',
      submittedSuccess: 'Demande envoyée ! Effectuez maintenant le transfert selon les coordonnées ci-contre, puis envoyez votre justificatif au support sur WhatsApp ou Telegram.',
      postSubmitHint: 'Aucune preuve requise ici — créez d’abord la demande, effectuez le paiement puis contactez le support.',
      recentDepositsTitle: 'Vos dernières demandes de dépôt',
      instructionsTitle: 'Méthodes de paiement disponibles :',
      requiredNetwork: 'Réseau requis (Binance) :',
      walletAddress: 'Adresse du portefeuille (Binance BNB) :',
      cryptoNote: '* Transférez via Binance sur le réseau BNB vers l’adresse ci-dessus puis envoyez votre justificatif au support.',
      currentMethod: 'Paiement local (Yémen) :',
      localMethodName: 'Portefeuille Jeeb au Yémen',
      localNote: 'Transférez via Jeeb Wallet au numéro ci-dessus puis envoyez votre justificatif au support.',
      whatsappBtn: 'Envoyer la preuve (WhatsApp)',
      telegramBtn: 'Envoyer la preuve (Telegram)',
      jeebAccountLabel: 'Numéro Jeeb Wallet :',
      supportContactLabel: 'Équipe support (WhatsApp / Telegram) :',
      stepsTitle: 'Instructions de dépôt',
      step1: 'Soumettez une demande de dépôt sur votre compte avec le montant souhaité.',
      step2: 'Déposez le montant via Binance (réseau BNB) ou Jeeb Wallet.',
      step3: 'Après le virement, envoyez votre preuve de paiement au support sur WhatsApp ou Telegram au +967773266532.',
      step4: 'Dès vérification de votre justificatif, le solde sera crédité directement sur votre compte.',
      statusPending: 'En attente',
      statusApproved: 'Crédité',
      statusRejected: 'Refusé',
    },
    orderModal: {
      loginToContinue: 'Connectez-vous pour continuer',
      confirmOrderBtn: 'Commander',
      title: 'Confirmer la commande',
      imeiLabel: 'IMEI / SN',
      imeiPlaceholder: 'Saisissez l’IMEI ou le numéro de série...',
      imeiRequired: 'Veuillez saisir un IMEI ou numéro de série.',
      fieldRequired: (label) => `Veuillez renseigner « ${label} » pour continuer.`,
      invalidEmailField: (label) => `Veuillez saisir un e-mail valide dans « ${label} ».`,
      atLeastOneFieldRequired: 'Veuillez remplir les informations requises.',
      requiredBadge: 'Requis',
      optionalBadge: 'Optionnel',
      customFieldsNote: 'Saisissez les informations demandées avec précision pour traiter la commande.',
      serviceCost: 'Coût du service',
      yourBalance: 'Votre solde',
      finalBalance: 'Solde final',
      submitBtn: 'Valider la commande',
    },
    admin: {
      breadcrumb: 'Administration / Centre de contrôle',
      title: 'Gestion des utilisateurs, commandes et soldes',
      topUpUserBtn: 'Créditer un utilisateur',
      kpiUsers: 'Utilisateurs inscrits',
      kpiTotalCredits: 'Total crédits :',
      kpiOrders: 'Commandes clients',
      kpiOrdersSummary: (active, completed) => `Actives : ${active} • Terminées : ${completed}`,
      kpiPendingDeposits: 'Dépôts en attente',
      kpiTotalDeposits: 'Total demandes de dépôt :',
      kpiRevenue: 'Revenus & Catalogue',
      kpiSavedServices: 'Services enregistrés :',
      tabOverview: 'Vue d’ensemble',
      tabUsers: (count) => `Utilisateurs (${count})`,
      tabOrders: (count) => `Commandes (${count})`,
      tabDeposits: (pending) => `Dépôts (${pending} en attente)`,
      tabServices: (count) => `Services & APIs (${count})`,
      recentOrdersTitle: 'Dernières commandes',
      viewAllOrders: (count) => `Voir toutes les commandes (${count})`,
      noOrders: 'Aucune commande enregistrée.',
      updateBtn: 'Modifier',
      registeredUsersTitle: 'Utilisateurs inscrits',
      manageAllUsers: (count) => `Gérer tous les utilisateurs (${count})`,
      noUsers: 'Aucun utilisateur inscrit.',
      topUpBtn: 'Créditer',
      pendingDepositsTitle: (count) => `Dépôts en attente (${count})`,
      fullDepositsLog: 'Journal complet des dépôts',
      noPendingDeposits: 'Aucune demande en attente.',
      approveAndCredit: 'Approuver & Créditer',
      reject: 'Refuser',
      userSearchPlaceholder: 'Rechercher par nom, e-mail, téléphone ou UID...',
      filterAll: (count) => `Tous (${count})`,
      filterUsers: (count) => `Clients (${count})`,
      filterAdmins: (count) => `Admins (${count})`,
      noMatchingUsers: 'Aucun utilisateur correspondant',
      resetSearch: 'Réinitialiser',
      colUser: 'Utilisateur',
      colPhone: 'Téléphone',
      colRole: 'Rôle',
      colOrdersCount: 'Commandes',
      colCurrentBalance: 'Solde',
      colActions: 'Actions compte & solde',
      orderCountSuffix: 'cmd',
      deductBtn: 'Déduire',
      makeUser: 'Passer client',
      makeAdmin: 'Passer admin',
      orderSearchPlaceholder: 'Rechercher par IMEI, service, e-mail ou ID...',
      noMatchingOrders: 'Aucune commande correspondante',
      showAllOrders: 'Tout afficher',
      colServiceOrder: 'Service & Commande',
      colClient: 'Client',
      colCost: 'Coût',
      colDate: 'Date',
      colStatus: 'Statut',
      colResult: 'Réponse / Code',
      colManage: 'Gérer',
      updateStatusBtn: 'Mettre à jour',
      noDeposits: 'Aucune demande de dépôt.',
      amountLabel: 'Montant',
      acceptBtn: 'Accepter',
      approvedDone: 'Approuvé et crédité',
      rejectedDone: 'Refusé',
      savedCount: (count) => `${count} services enregistrés`,
      profitMarginLabel: 'Pourcentage de marge (%)',
      applyingMarginBtn: 'Mise à jour des prix...',
      colOriginalPrice: 'Prix d’origine',
      colProfitValue: 'Marge',
      colSellingPrice: 'Prix de vente',
      manualSourceLabel: 'Manuel',
      marginFormulaHint: 'Prix de vente = Prix original × (1 + Marge % ÷ 100)',
      addManualTitle: 'Ajouter un service manuellement',
      serviceNamePlaceholder: 'Nom du service (ex : Samsung FRP Remote USB)',
      pricePlaceholder: 'Prix (CR)',
      deliveryPlaceholder: 'Délai (ex : 15-30 Mins)',
      descPlaceholder: 'Brève description du service...',
      addingBtn: 'Ajout...',
      addServiceBtn: 'Ajouter le service',
      topUpModalTitle: 'Créditer / Ajuster le solde',
      targetUserLabel: 'Utilisateur cible',
      noUsersOption: 'Aucun utilisateur',
      addCreditMode: 'Ajouter (+)',
      deductCreditMode: 'Déduire (-)',
      amountCrLabel: 'Montant (CR)',
      noteLabel: 'Note / Motif',
      notePlaceholder: 'Ex : Virement bancaire, remboursement, bonus...',
      expectedBalance: 'Nouveau solde estimé :',
      executing: 'Traitement...',
      confirmOp: 'Confirmer',
      editOrderTitle: (id) => `Gérer la commande #${id}`,
      changeStatusLabel: 'Modifier le statut',
      resultNoteLabel: 'Résultat / Code / Note admin',
      resultNotePlaceholder: 'Entrez le code de déblocage, lien ou motif...',
      refundCheckbox: (cost) => `Rembourser automatiquement (${cost} CR) sur le compte client`,
      savingChanges: 'Enregistrement...',
      saveChangesBtn: 'Enregistrer',
      categoriesTitle: 'Gérer les catégories de services',
      categoriesDesc: 'Créez de nouvelles sections visibles par les utilisateurs dans le catalogue et la navigation.',
      catNamePlaceholder: 'Nom de la catégorie (ex : Box Activations, Xiaomi Auth...)',
      catDescPlaceholder: 'Courte description de la catégorie (optionnel)...',
      catColorLabel: 'Couleur d’accent',
      addCategoryBtn: 'Ajouter la catégorie',
      addingCategoryBtn: 'Ajout...',
      noCustomCategories: 'Aucune catégorie personnalisée pour le moment.',
      addServiceUnderCat: 'Ajouter un service ici',
      servicesInCatCount: (count) => `${count} services`,
      activeLabel: 'Visible',
      inactiveLabel: 'Masqué',
      deleteBtn: 'Supprimer',
      confirmDeleteBtn: 'Confirmer ?',
      builtInCatGroup: 'Catégories Système',
      customCatGroup: 'Catégories personnalisées',
      groupNamePlaceholder: 'Sous-groupe / Marque (optionnel, ex : Samsung)',
      selectCategoryLabel: 'Catégorie du service',
      editServiceTitle: 'Modifier les détails du service',
      updateServiceBtn: 'Enregistrer les modifications',
      cancelEditBtn: 'Annuler',
      savedServicesListTitle: 'Gérer les services du catalogue',
      filterSourceAll: 'Tous',
      filterSourceManual: 'Manuels / Personnalisés',
      filterSourceDhru: 'RegionUnlocker / DHRU',
      searchServicesPlaceholder: 'Rechercher par nom, catégorie ou groupe...',
      noServicesMatch: 'Aucun service ne correspond au filtre.',
      editBtn: 'Modifier',
      catExistsError: 'Cette catégorie existe déjà.',
      catAddedMsg: (name) => `Catégorie « ${name} » créée avec succès !`,
      catDeletedMsg: (name) => `Catégorie « ${name} » supprimée.`,
      serviceUpdatedMsg: (name) => `Service « ${name} » mis à jour.`,
      dhruTitle: 'Serveur Externe (RegionUnlocker / DHRU Fusion API)',
      dhruDesc: 'Connectez un serveur GSM DHRU externe pour afficher les tarifs d’origine, appliquer votre marge et synchroniser le catalogue.',
      dhruConnectedBadge: 'Connecté',
      dhruNotConfiguredBadge: 'Non configuré',
      dhruConnectionStringLabel: 'Chaîne de connexion rapide (URL,Utilisateur,Clé_API)',
      dhruConnectionStringPlaceholder: 'https://regionunlocker.com/public,email@example.com,XXXX-XXXX-XXXX-XXXX',
      dhruUrlLabel: 'URL du serveur',
      dhruUsernameLabel: 'Nom d’utilisateur / E-mail',
      dhruApiKeyLabel: 'Clé API (API Access Key)',
      dhruSaveConnectBtn: 'Enregistrer et tester',
      dhruSavingConnectBtn: 'Connexion...',
      dhruDisconnectBtn: 'Déconnecter',
      dhruAccountBalanceLabel: 'Solde sur le serveur :',
      dhruFetchOriginalBtn: 'Charger les tarifs originaux du serveur',
      dhruFetchingOriginalBtn: 'Chargement du serveur...',
      dhruLiveOriginalCount: (count) => `${count} services serveur au tarif d’origine`,
      dhruApplyMarginSavedBtn: (pct) => `Appliquer +${pct}% aux enregistrés`,
      dhruSyncNowBtn: 'Synchroniser les services serveur avec marge',
      dhruSyncingBtn: 'Synchronisation...',
      dhruShowCatalogBtn: 'Afficher les services serveur au prix original',
      dhruHideCatalogBtn: 'Masquer la liste serveur originale',
      dhruColOriginalPrice: 'Coût Serveur',
      dhruSearchPlaceholder: 'Rechercher dans le serveur par nom, ID ou groupe...',
      portalBadge: 'PORTAIL ADMIN PRIVÉ ISOLÉ',
      portalTitle: 'Centre de Contrôle Admin',
      portalSubtitle: 'Dédié aux opérations d’administration (crédits, commandes, services et API) — séparé de la boutique client.',
      navSectionTitle: 'Opérations Admin',
      openAdminPortal: 'Portail Admin Privé',
      backToStorefront: 'Aperçu Boutique Client',
      adminGateTitle: 'Connexion Portail Admin Privé',
      adminGateSubtitle: 'Cette interface privée est exclusivement réservée à l’administration et masque le catalogue client.',
      adminGateOnlyNote: 'Connectez-vous avec un compte administrateur pour gérer soldes, commandes et API.',
      accessDeniedTitle: 'Accès Admin Restreint',
      accessDeniedDesc: 'Votre compte actuel ne possède pas les droits administrateur pour ce portail privé.',
      switchAccountBtn: 'Changer de compte',
      adminSessionLabel: 'Session Admin Active',
      copyPrivateUrlBtn: 'Copier le lien privé',
      privateUrlCopied: 'Lien copié',
      customApiSectionTitle: 'Ajouter une API et filtrer les services avant publication',
      customApiSectionDesc: 'Connectez une API pour prévisualiser ses groupes et services côté admin, puis sélectionnez uniquement les services à publier et assignez chaque groupe à une section client.',
      customApiGroupNameLabel: 'Nom de la source / Section par défaut (Optionnel)',
      customApiGroupNamePlaceholder: 'Ex : Déblocage iPhone (ou laisser vide pour assigner par groupe)',
      customApiGroupNameHint: 'Après chargement, vous pourrez filtrer chaque groupe et définir sa propre section client.',
      customApiCatDescLabel: 'Description de la catégorie (Optionnel)',
      customApiCatDescPlaceholder: 'Services officiels de déblocage...',
      customApiProtocolLabel: 'Protocole API',
      customApiProtocolDhru: 'DHRU Fusion API (URL + Utilisateur + Clé)',
      customApiProtocolJson: 'API REST JSON personnalisée',
      customApiUrlLabel: 'URL de l’API',
      customApiUsernameLabel: 'Nom d’utilisateur',
      customApiKeyLabel: 'Clé API / Token',
      customApiQuickConnLabel: 'Chaîne rapide DHRU (Optionnel)',
      customApiQuickConnPlaceholder: 'https://provider.com/public,user@mail.com,XXXX-XXXX-XXXX-XXXX',
      customApiAuthModeLabel: 'Authentification',
      customApiAuthHeaderLabel: 'Nom d’en-tête / paramètre',
      customApiOrderUrlLabel: 'URL de commande POST (Optionnel)',
      customApiSaveSyncBtn: 'Connecter et afficher les services pour sélection',
      customApiSavingSyncBtn: 'Connexion et chargement...',
      customApiConnectedTitle: 'Sources API personnalisées connectées',
      customApiNoSources: 'Aucune API personnalisée ajoutée pour le moment.',
      customApiPreviewBtn: 'Filtrer & sélectionner',
      customApiResyncBtn: 'Actualiser les publiés',
      customApiApplyMarginBtn: 'Appliquer marge',
      customApiDeleteBtn: 'Supprimer source & services',
      filterSourceCustomApi: 'APIs Personnalisées',
      customApiWorkbenchTitle: 'Filtrer les groupes et sélectionner les services',
      customApiWorkbenchSubtitle: 'Choisissez un groupe, définissez la section client cible, puis cochez uniquement les services à publier.',
      customApiAllGroups: 'Tous les groupes',
      customApiGroupsSummary: (groups, total) => `${groups} groupes · ${total} services`,
      customApiSelectedBadge: (selected) => `${selected} sélectionnés`,
      customApiTargetCatLabel: 'Section client pour ce groupe :',
      customApiTargetCatPlaceholder: 'Choisir ou saisir un nom de section...',
      customApiSelectAllVisible: 'Tout sélectionner (filtré)',
      customApiDeselectVisible: 'Tout désélectionner (filtré)',
      customApiClearAllSelection: 'Tout effacer',
      customApiFilterSelected: 'Sélectionnés',
      customApiFilterUnselected: 'Non sélectionnés',
      customApiFilterPublished: 'Publiés',
      customApiPublishedBadge: 'Publié',
      customApiDraftBadge: 'Aperçu',
      customApiProviderGroupCol: 'Groupe fournisseur',
      customApiTargetSectionCol: 'Section client',
      customApiPublishSelectedBtn: (count) => `Publier uniquement les sélectionnés (${count})`,
      customApiPublishingBtn: 'Publication en cours...',
      customApiCloseWorkbenchBtn: 'Fermer',
      bulkDeleteFilteredBtn: (count) => `Supprimer filtrés (${count})`,
      bulkDeleteConfirmBtn: (count) => `Confirmer suppression de ${count} services ?`,
      orphanedSourcesTitle: 'Services enregistrés provenant de sources API supprimées',
      orphanedSourcesDesc: 'Ces services restent enregistrés en base et visibles par les clients bien que leur source ne soit plus connectée.',
      purgeProviderBtn: (count) => `Supprimer tous (${count})`,
      customFieldsTitle: 'Personnaliser les champs de commande client',
      customFieldsDesc: 'Définissez les champs affichés aux clients lors de la commande pour ce groupe (IMEI, e-mail pour location d’outils, téléphone pour récupération de compte...).',
      customFieldsPresetImei: 'Modèle IMEI / SN',
      customFieldsPresetToolRental: 'Modèle Location d’outils',
      customFieldsPresetSocialRecovery: 'Modèle Récupération sociale',
      customFieldsPresetRemoteUsb: 'Modèle USB à distance',
      customFieldsAddFieldBtn: '+ Ajouter un champ',
      customFieldsApplyAllGroupsBtn: 'Appliquer à tous les groupes',
      customFieldsAppliedAllMsg: 'Champs appliqués à tous les groupes de cette source.',
      customFieldsPreviewTitle: 'Aperçu formulaire client :',
      customFieldsColHeader: 'Champs requis',
      customFieldsCountBadge: (count) => `${count} champs`,
      customFieldsEmptyHint: 'Sans champ personnalisé, le champ IMEI / SN par défaut est affiché.',
      customFieldsFieldLabelPlaceholder: 'Libellé affiché au client (ex : E-mail ou WhatsApp)',
      customFieldsFieldPlaceholderHint: 'Texte indicatif (optionnel)...',
      customFieldsFieldTypeLabel: 'Type',
      customFieldsTypeText: 'Texte',
      customFieldsTypeEmail: 'E-mail',
      customFieldsTypeTel: 'Téléphone / WhatsApp',
      customFieldsTypeNumber: 'Nombre / IMEI',
      customFieldsTypeTextarea: 'Notes longues',
      customFieldsRequiredToggle: 'Obligatoire',
      customFieldsOptionalToggle: 'Optionnel',
      customFieldsPickGroupHint: 'Sélectionnez un groupe ci-dessus pour personnaliser sa section cible et ses champs de commande.',
      colOrderInputs: 'Données de commande',
      tabAddedApis: 'Added APIs',
      addedApisTitle: 'Added APIs',
      addedApisSubtitle: 'Consultez les API ajoutées et leurs sociétés fournisseurs, affichez leurs services dans un tableau ou ajoutez une nouvelle API.',
      addNewApiBtn: 'Add new api',
      addNewApiModalTitle: 'Ajouter une nouvelle API',
      addNewApiModalSubtitle: 'Renseignez le nom du fournisseur et les identifiants de l’API pour l’enregistrer dans la liste.',
      apiCompanyNameLabel: 'Nom de la société fournisseur',
      apiCompanyNamePlaceholder: 'Ex : RegionUnlocker, GSM Server',
      apiSourceNameLabel: 'Nom de l’API / Groupe par défaut (Optionnel)',
      saveApiBtn: 'Enregistrer l’API',
      savingApiBtn: 'Vérification et enregistrement...',
      addedApisListTitle: 'Liste des APIs ajoutées',
      addedApisListCount: (count) => `${count} APIs`,
      addedApisEmptyTitle: 'Aucune API ajoutée',
      addedApisEmptyDesc: 'Cliquez sur Add new api pour enregistrer votre première API.',
      selectApiPromptTitle: 'Sélectionnez une API dans la liste',
      selectApiPromptDesc: 'Choisissez une API pour afficher tous ses services dans un tableau structuré.',
      apiCompanyLabel: 'Société :',
      apiServicesTableTitle: 'Services de l’API',
      apiRefreshServicesBtn: 'Actualiser',
      apiOpenInWorkbenchBtn: 'Publier & champs',
      apiGroupFilterAll: 'Tous les groupes',
      apiColId: 'ID API',
      apiColService: 'Service et détails',
      apiColGroup: 'Groupe',
      apiColDelivery: 'Délai',
      apiColBasePrice: 'Prix d’origine',
      apiColSellPrice: 'Prix de vente',
      apiColPublishState: 'Statut boutique',
      apiStatusPublished: 'Publié',
      apiStatusNotPublished: 'API uniquement',
      apiSearchServicesPlaceholder: 'Rechercher par nom, ID ou groupe...',
      apiServicesLoading: 'Chargement des services de l’API...',
      apiPrimaryDhruBadge: 'API Principale',
      apiShowMoreServices: (remaining) => `Afficher plus (${remaining} restants)`,
      apiSaveSuccessMsg: (company, count) => `API de « ${company} » enregistrée (${count} services). Sélectionnez-la dans la liste pour voir ses services.`,
      apiTemplateColHeader: 'Modèle',
      apiSelectedGroupsTemplatesTitle: 'Section & modèle par groupe sélectionné',
      apiSelectedGroupsTemplatesDesc: 'Choisissez le modèle de formulaire adapté pour chaque groupe sélectionné avant publication.',
      apiTemplateCustomOption: 'Modèle personnalisé...',
      apiCustomizeFieldsBtn: 'Personnaliser les champs',
      apiNoGroupSelectedForPublish: 'Sélectionnez des services dans le tableau ci-dessous pour configurer le modèle de chaque groupe.',
      apiUnpublishDeleteBtn: 'Retirer de la boutique',
      apiUnpublishSelectedBtn: (count) => `Supprimer publiés (${count})`,
      apiUnpublishingBtn: 'Suppression en cours...',
    },
    footer: {
      aboutText: 'Plateforme spécialisée en déblocage IMEI, suppression FRP Google, location d’outils GSM, réparation USB à distance et développement web/mobile.',
      quickLinksTitle: 'Liens rapides',
      linkHome: 'Accueil',
      linkAbout: 'À propos',
      linkServices: 'Catalogue des services',
      linkRegister: 'Créer un compte',
      linkDashboard: 'Tableau de bord',
      supportTitle: 'Support & Contact direct',
      supportDesc: 'Contactez notre équipe technique sur WhatsApp ou Telegram pour toute question ou recharge de crédits :',
      supportPhoneLabel: 'Numéro officiel du support',
      whatsappSupport: 'Support WhatsApp',
      telegramSupport: 'Support Telegram',
      copyright: '© 2026 GSM ELITE HUB • Portail de services GSM serveur et USB à distance',
    },
    appMode: {
      openAppBtn: 'App Android',
      openAppShort: 'App',
      installAppBtn: 'Installer l’app Android',
      installAppShort: 'Installer',
      installedBadge: 'App installée',
      backToWeb: 'Version Web',
      offlineBanner: 'Vous êtes hors ligne — affichage des données en cache.',
      tabHome: 'Accueil',
      tabServices: 'Services',
      tabOrders: 'Commandes',
      tabWallet: 'Portefeuille',
      tabAccount: 'Compte',
      heroGreeting: 'Bonjour,',
      guestHeadline: 'Application Android GSM Elite',
      guestSubtitle: 'Commandez vos services IMEI, FRP, location d’outils et gérez votre solde sur mobile.',
      signInNow: 'Connexion',
      createAccountNow: 'Créer un compte',
      walletPassTitle: 'Pass Portefeuille',
      quickLaunchersTitle: 'Accès rapide',
      launcherImei: 'Déblocage IMEI',
      launcherImeiSub: 'Apple · Samsung · Xiaomi',
      launcherFrp: 'Google FRP',
      launcherFrpSub: 'Suppression directe',
      launcherRentals: 'Location d’outils',
      launcherRentalsSub: 'UnlockTool · Chimera',
      launcherRemote: 'Remote USB',
      launcherRemoteSub: 'USB Redirector',
      featuredTitle: 'Services populaires',
      featuredSeeAll: 'Tout voir',
      supportStripTitle: 'Support technique direct',
      supportStripSub: 'Assistance WhatsApp & Telegram',
      activeOrdersCount: (count) => `${count} actives`,
      allOrdersFilter: 'Toutes',
      orderSubmittedToast: 'Commande envoyée ! Suivez son avancée dans Commandes.',
      orderInsufficientBalance: 'Votre solde est insuffisant pour ce service.',
      goToWalletToTopUp: 'Recharger le portefeuille',
      orderSheetTitle: 'Confirmer la commande',
      installGuideTitle: 'Installer GSM Elite sur Android',
      installGuideSubtitle: 'Ajoutez GSM Elite à votre écran d’accueil Android pour une expérience applicative dédiée.',
      installGuideAndroidStep1: 'Ouvrez cette page dans Chrome sur votre téléphone Android.',
      installGuideAndroidStep2: 'Appuyez sur le menu (⋮) en haut à droite.',
      installGuideAndroidStep3: 'Sélectionnez « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
      installGuideIosStep1: 'Appuyez sur le bouton Partager en bas de Safari.',
      installGuideIosStep2: 'Choisissez « Sur l’écran d’accueil ».',
      installGuideDesktopHint: 'Sur ordinateur, cliquez sur l’icône d’installation dans la barre d’adresse.',
      copyAppLink: 'Copier le lien',
      appPreferencesTitle: 'Préférences de l’application',
      noFeaturedYet: 'Les services publiés apparaîtront ici automatiquement.',
      refreshBtn: 'Actualiser',
    },
  },

  es: {
    common: {
      brandSubtitle: 'Portal de servicios GSM por servidor y USB remoto',
      loading: 'Cargando...',
      credits: 'CR',
      cancel: 'Cancelar',
      save: 'Guardar',
      confirm: 'Confirmar',
      close: 'Cerrar',
      copied: 'Copiado',
      copyImei: 'Copiar IMEI',
      available: 'Disponible',
      noData: '---',
      adminRole: 'Administrador',
      userRole: 'Cuenta de cliente',
      status: {
        pending: 'Pendiente',
        processing: 'En proceso',
        completed: 'Completado',
        failed: 'Fallido / Rechazado',
      },
    },
    nav: {
      mainMenu: 'Menú principal',
      serviceCategories: 'Categorías de servicios',
      ordersWallet: 'Pedidos y Cartera',
      adminSection: 'Administración',
      dashboard: 'Panel de control',
      orderNewService: 'Nuevo pedido',
      imeiService: 'Servicio IMEI',
      serverServices: 'Servicios de Servidor',
      remoteService: 'Servicio Remoto',
      fileServices: 'Servicios de Archivos',
      orderHistory: 'Historial de pedidos',
      depositCredits: 'Recargar saldo',
      myProfile: 'Mi perfil',
      adminPanel: 'Panel de Admin',
      logout: 'Cerrar sesión',
      services: 'Servicios',
      orders: 'Pedidos',
      admin: 'Admin',
      verifyEmailAlert: 'Verifica tu correo',
      login: 'Iniciar sesión',
      register: 'Registrarse',
      menu: 'Menú',
      allServices: 'Todos los servicios',
      availableBalance: 'Saldo disponible',
      adminAccount: 'Administrador',
      clientAccount: 'Cuenta de cliente',
      languageLabel: 'Idioma',
      themeLabel: 'Tema',
      themeDefault: 'Predeterminado',
      themeLight: 'Claro',
      switchToLight: 'Cambiar a tema claro',
      switchToDefault: 'Volver al tema predeterminado',
    },
    hero: {
      eyebrow: 'Estudio digital integral: reparación GSM remota, desarrollo Web/Móvil y recuperación de cuentas',
      titleBefore: 'Soluciones técnicas completas ',
      titleHighlight: 'a distancia',
      titleAfter: ' para tu teléfono y proyectos',
      subtitle:
        'Reparación remota mediante USB Redirector y servicios de servidor, desarrollo de sitios web y aplicaciones Android e iOS, y recuperación de cuentas de redes sociales bloqueadas o restringidas.',
      ctaStart: 'Comenzar ahora',
      ctaBrowse: 'Explorar servicios',
      ctaLogin: 'Iniciar sesión',
      heroImgAlt: 'Conexión del smartphone al ordenador mediante cable USB para reparación remota',
      slider: {
        prevAria: 'Diapositiva anterior',
        nextAria: 'Siguiente diapositiva',
        imeiUnlock: {
          tabLabel: 'Liberación IMEI',
          kicker: '01. Liberación Oficial de Red',
          title: 'Liberación de operadores mediante número IMEI',
          desc: 'Desbloquea de forma oficial iPhone, Samsung, Xiaomi y Motorola por servidor mediante IMEI sin programas adicionales ni pérdida de garantía.',
          highlights: [
            'Desbloqueo permanente de fábrica vía servidor IMEI',
            'Cobertura amplia para operadores de todo el mundo',
            'Seguimiento instantáneo del estado en tu cuenta',
          ],
          brandsLabel: 'Apple · Samsung · Xiaomi · Motorola · Operadores Globales',
          cta: 'Explorar liberaciones IMEI',
        },
        frpBypass: {
          tabLabel: 'FRP Google por IMEI',
          kicker: '02. Eliminación Oficial Google FRP',
          title: 'Eliminación de cuentas Google (FRP) por IMEI',
          desc: 'Remueve el bloqueo FRP de Google de manera segura y directa mediante IMEI o número de serie en Samsung, Honor, Huawei y más.',
          highlights: [
            'Proceso directo por IMEI o serie sin flasheos riesgosos',
            'Compatible con las últimas versiones de Android',
            'Sin alterar el firmware ni comprometer el equipo',
          ],
          brandsLabel: 'Samsung · Honor · Huawei · Xiaomi · Infinix',
          cta: 'Ver servicios Google FRP',
        },
        toolRental: {
          tabLabel: 'Alquiler de herramientas',
          kicker: '03. Alquiler de herramientas técnicas',
          title: 'Alquiler de las herramientas GSM más populares',
          desc: 'Alquila cuentas y activaciones de herramientas profesionales por horas o días con entrega rápida y sin costosas licencias anuales.',
          cta: 'Ver alquiler de herramientas',
          tools: [
            {
              name: 'UnlockTool',
              duration: 'Alquiler 6 / 12 / 24h',
              desc: 'La herramienta líder para eliminar FRP, desbloquear bootloader y remover Mi Account.',
            },
            {
              name: 'Chimera Tool',
              duration: 'Activación rápida',
              desc: 'Reparación avanzada, lectura de códigos y servicio de red para Samsung, Xiaomi y Huawei.',
            },
            {
              name: 'Cheetah Tool Pro',
              duration: 'Alquiler flexible',
              desc: 'Flasheo de firmware y liberación de seguridad para procesadores MTK, Qualcomm y SPD.',
            },
          ],
        },
      },
      about: {
        kicker: 'Sobre nosotros',
        title: 'Tu plataforma confiable para servicios GSM, alquiler de herramientas y software',
        p1: 'Somos un equipo especializado en software móvil e ingeniería digital que ofrece a técnicos, talleres y usuarios un portal rápido para liberación por IMEI, eliminación FRP de Google, alquiler de herramientas y reparación USB remota.',
        p2: 'Con conexión directa a servidores globales y una billetera transparente ($1 = 1 Crédito), cada pedido cuenta con seguimiento en vivo y soporte directo.',
        ctaServices: 'Explorar todos los servicios',
        ctaSupport: 'Contactar soporte',
        pillars: [
          {
            title: 'Ejecución directa y automatizada',
            desc: 'Conectados directamente a servidores verificados para procesamiento rápido en tiempo real.',
          },
          {
            title: 'Precios claros en créditos',
            desc: 'Sistema sencillo ($1 = 1 Crédito) con reembolso automático si un pedido no puede completarse.',
          },
          {
            title: 'Soporte técnico continuo',
            desc: 'Atención directa por WhatsApp y Telegram para seguimiento de pedidos y recargas.',
          },
        ],
      },
      categories: {
        remoteTitle: 'Remote USB',
        remoteDesc: 'Reparación en vivo y eliminación de FRP compartiendo puerto USB',
        imeiTitle: 'IMEI y Liberación',
        imeiDesc: 'Liberación de operador y verificación por número de serie',
        serverTitle: 'Servicios de Servidor',
        serverDesc: 'Activaciones de servidor y créditos para herramientas técnicas',
        fileTitle: 'Servicios de Archivos',
        fileDesc: 'Archivos firmware certificados y soluciones instantáneas',
      },
      howTitle: '¿Cómo funciona la reparación remota con USB Redirector?',
      howSubtitle: 'Conectamos únicamente el puerto USB de tu teléfono al servidor técnico mediante un túnel cifrado sin acceder a tus archivos personales.',
      howImgAlt: 'Puente seguro USB Redirector entre el equipo del cliente y el técnico',
      step1Title: 'Descargar USB Redirector Customer Module',
      step1Desc: 'Ejecuta la herramienta oficial ligera para Windows en tu PC sin configuraciones complicadas.',
      step2Title: 'Ingresar dirección del servidor y compartir USB',
      step2Desc: 'Conecta tu teléfono con el cable e introduce la dirección recibida tras confirmar el pedido.',
      step3Title: 'Reparación rápida y seguimiento en vivo',
      step3Desc: 'Nuestro equipo completa el proceso en minutos y el resultado aparece en tu historial.',
      downloadTool: 'Descargar USB Redirector oficial',
      fullPrivacy: 'Privacidad total de datos',
      rateBadge: '$1 = 1 Crédito',
      specialties: {
        sectionTitle: 'Desarrollo Web/Móvil y Recuperación de Cuentas Sociales',
        sectionSubtitle: 'Además de nuestros servicios GSM y de servidor, creamos sitios web y apps móviles y recuperamos cuentas restringidas o suspendidas.',
        devKicker: '01. Ingeniería Web y Apps Móviles',
        devTitle: 'Desarrollo de Sitios Web y Aplicaciones Android e iOS (iPhone)',
        devDesc: 'Diseñamos y programamos sitios web rápidos, tiendas online y paneles de gestión, junto con aplicaciones móviles para Android y iPhone integradas con APIs y pasarelas de pago.',
        devImgAlt: 'Estudio de desarrollo mostrando aplicación web y prototipos móviles Android y iPhone',
        devFeatures: ['Sitios Web y Plataformas SaaS', 'Aplicaciones Android y iPhone (iOS)', 'Tiendas Online y Paneles Admin', 'Integración de APIs y Pagos'],
        devStatements: [
          {
            title: 'Arquitectura moderna y alto rendimiento',
            text: 'Desarrollamos plataformas web y aplicaciones móviles veloces, estables y adaptadas a cada pantalla.',
          },
          {
            title: 'Diseño a medida y control administrativo',
            text: 'Interfaces modernas combinadas con paneles claros para administrar pedidos, clientes y reportes.',
          },
          {
            title: 'Pagos e integraciones API seguras',
            text: 'Integración fluida con bases de datos en la nube, pasarelas de pago y APIs externas.',
          },
        ],
        devCta: 'Explorar servicios de desarrollo',
        socialKicker: '02. Recuperación de Cuentas Sociales',
        socialTitle: 'Recuperación de cuentas de redes sociales bloqueadas o restringidas',
        socialDesc: 'Especialistas en levantar bloqueos, suspensiones y restricciones en redes sociales y mensajería mediante apelaciones formales y protección de cuenta tras la recuperación.',
        socialImgAlt: 'Interfaz de verificación de seguridad y recuperación de cuentas en móvil y portátil',
        socialPlatforms: ['Instagram y Facebook', 'TikTok y Snapchat', 'WhatsApp bloqueado', 'YouTube y X (Twitter)'],
        socialStatements: [
          {
            title: 'Análisis del bloqueo y apelaciones formales',
            text: 'Evaluamos la causa de la suspensión y redactamos solicitudes oficiales acordes a las políticas de cada red.',
          },
          {
            title: 'Confidencialidad absoluta de tus datos',
            text: 'Toda la información de tu cuenta se maneja bajo estricta privacidad y sin compartirse con terceros.',
          },
          {
            title: 'Protección integral tras la recuperación',
            text: 'Configuramos verificación en dos pasos y revisamos permisos para evitar bloqueos futuros.',
          },
        ],
        socialCta: 'Explorar recuperación de cuentas',
        secondaryCta: 'Crear cuenta para solicitar',
      },
    },
    auth: {
      registerTitle: 'Crear una cuenta nueva',
      registerSubtitle: 'Únete ahora y solicita servicios GSM y liberación remota',
      firstName: 'Nombre',
      lastName: 'Apellido',
      email: 'Correo electrónico',
      countryCode: 'Código de país',
      phone: 'Teléfono',
      phonePlaceholder: '612345678',
      password: 'Contraseña',
      registerBtn: 'Crear cuenta',
      alreadyAccount: '¿Ya tienes una cuenta?',
      loginLink: 'Iniciar sesión',
      loginTitle: 'Iniciar sesión',
      loginSubtitle: 'Bienvenido a GSM Elite Hub',
      loginBtn: 'Entrar',
      orVia: 'O continuar con',
      googleBtn: 'Continuar con Google',
      noAccount: '¿No tienes cuenta?',
      registerLink: 'Crear cuenta',
      forgotPasswordLink: '¿Olvidaste tu contraseña?',
      forgotTitle: 'Restablecer contraseña',
      forgotSubtitle: 'Ingresa tu correo registrado y te enviaremos un enlace para restablecer tu contraseña.',
      sendResetBtn: 'Enviar enlace',
      sendingResetBtn: 'Enviando enlace...',
      resetEmailSent: 'Se ha enviado un enlace para restablecer tu contraseña a tu correo electrónico. Revisa tu bandeja de entrada o spam.',
      backToLogin: 'Volver a iniciar sesión',
      invalidEmailError: 'Por favor, ingresa un correo electrónico válido.',
      verifyEmailTitle: 'Verifica tu correo para completar el registro',
      verifyEmailSubtitle: 'Enviamos un enlace de verificación a tu correo electrónico. Abre el mensaje y haz clic en el enlace para activar tu cuenta.',
      verifyEmailSentTo: 'Enviado a:',
      checkVerificationBtn: 'Ya verifiqué mi correo — Completar registro',
      checkingVerificationBtn: 'Verificando...',
      resendVerificationBtn: 'Reenviar correo de verificación',
      resendingVerificationBtn: 'Reenviando...',
      verificationNotDoneError: 'Tu correo aún no ha sido verificado. Haz clic en el enlace de verificación en tu bandeja o spam e inténtalo de nuevo.',
      verificationResentSuccess: 'Se ha enviado un nuevo correo de verificación.',
      useAnotherEmailBtn: 'Usar otro correo / Cerrar sesión',
      publicAdminLoginBlocked: 'El acceso de administrador está deshabilitado en el sitio público. Usa tu enlace privado de administración.',
    },
    dashboard: {
      title: 'Panel de control',
      welcome: 'Bienvenido,',
      depositBtn: 'Recargar saldo',
      newOrderBtn: 'Nuevo pedido',
      addCreditsShort: '+ Recargar',
      availableBalance: 'Saldo disponible en tu cuenta',
      totalOrders: 'Pedidos totales',
      inProgress: 'En proceso',
      completedOrders: 'Completados',
      rejectedOrders: 'Rechazados',
      remoteCardTitle: 'Reparación remota (USB Redirector)',
      remoteCardDesc: 'Antes de solicitar servicios Remote USB, asegúrate de tener USB Redirector abierto en tu PC.',
      downloadTool: 'Descargar herramienta',
      remoteServicesBtn: 'Servicios Remote',
      recentOrders: 'Últimas operaciones',
      viewAll: 'Ver historial completo',
      noOrdersYet: 'Aún no has enviado pedidos. Explora el catálogo para empezar.',
      colService: 'Servicio',
      colImei: 'IMEI / SN',
      colDate: 'Fecha',
      colStatus: 'Estado',
      colCost: 'Costo',
    },
    services: {
      title: 'Catálogo de servicios',
      subtitleWithCount: (count) => `${count} servicios disponibles — elige el paquete adecuado`,
      subtitleEmpty: 'Elige el paquete de software adecuado para tu dispositivo',
      searchPlaceholder: 'Buscar: Samsung, FRP, iCloud...',
      catAll: 'Todos',
      catImeiAll: 'Servicios IMEI',
      catRemote: 'Remote USB',
      saveToDbBtn: 'Guardar y sincronizar',
      saving: 'Guardando...',
      noCatalogYet: 'Aún no se han publicado servicios en el catálogo',
      catalogHelp: 'Conecta un servidor externo (DHRU / API personalizada) o agrega servicios desde el Panel de Admin.',
      goToAdminSync: 'Ir al Panel de Admin',
      emptyCategoryTitle: (cat) => `No hay servicios en la categoría (${cat}) por ahora`,
      emptyCategoryDesc: (count) => `Hay ${count} servicios disponibles en las demás categorías.`,
      showAllServices: (count) => `Mostrar todos (${count})`,
      addServiceInCat: (cat) => `Agregar servicio en ${cat}`,
      defaultDesc: 'Servicio GSM certificado para desbloqueos y reparaciones rápidas y seguras.',
      customSectionTag: 'Categoría personalizada',
      servicesAvailableCount: (count) => `${count} servicios`,
    },
    orders: {
      title: 'Historial completo de pedidos',
      emptyTitle: 'Aún no tienes pedidos registrados',
      browseBtn: 'Explorar servicios',
      resultLabel: 'Resultado / Código',
      statusLabel: 'Estado',
    },
    profile: {
      membership: 'Membresía',
      balance: 'Saldo',
      extraDepositTitle: 'Recargar saldo adicional',
      depositNowTitle: 'Recargar saldo ahora',
      depositNowDesc: 'Binance (BNB) o billetera Jeeb (Yemen)',
    },
    deposit: {
      title: 'Nuevo depósito de saldo',
      rate: 'Tasa actual: $1 USD = 1 Crédito',
      cryptoTab: 'Binance (Red BNB)',
      localTab: 'Billetera Jeeb (Yemen)',
      amountLabel: 'Monto (USD)',
      receiveHint: (amount) => `Recibirás ${amount} CR cuando el pago sea verificado.`,
      quickAmountsLabel: 'Montos rápidos:',
      submitBtn: 'Enviar solicitud de depósito',
      submittingBtn: 'Enviando solicitud...',
      submittedSuccess: '¡Solicitud enviada! Ahora realiza la transferencia y envía tu comprobante de pago al soporte por WhatsApp o Telegram para acreditar tu saldo.',
      postSubmitHint: 'No se pide comprobante aquí — envía primero la solicitud, transfiere y luego envía el comprobante a soporte.',
      recentDepositsTitle: 'Tus solicitudes de depósito recientes',
      instructionsTitle: 'Métodos de pago disponibles:',
      requiredNetwork: 'Red requerida (Binance):',
      walletAddress: 'Dirección de billetera (Binance BNB):',
      cryptoNote: '* Transfiere vía Binance en la red BNB a la dirección indicada y luego envía tu comprobante al soporte.',
      currentMethod: 'Pago local (Yemen):',
      localMethodName: 'Billetera Jeeb en Yemen',
      localNote: 'Envía el monto por Jeeb Wallet al número indicado y contacta a soporte con tu comprobante.',
      whatsappBtn: 'Enviar comprobante (WhatsApp)',
      telegramBtn: 'Enviar comprobante (Telegram)',
      jeebAccountLabel: 'Número de Jeeb Wallet:',
      supportContactLabel: 'Soporte (WhatsApp / Telegram):',
      stepsTitle: 'Instrucciones de depósito',
      step1: 'Envía una solicitud de depósito a tu cuenta con el monto que desees.',
      step2: 'Deposita el monto usando Binance (red BNB) o Jeeb Wallet.',
      step3: 'Después de pagar, envía tu comprobante al soporte por WhatsApp o Telegram al +967773266532.',
      step4: 'En cuanto se verifique tu comprobante, el saldo se añadirá directamente a tu cuenta.',
      statusPending: 'Pendiente',
      statusApproved: 'Acreditado',
      statusRejected: 'Rechazado',
    },
    orderModal: {
      loginToContinue: 'Inicia sesión para continuar',
      confirmOrderBtn: 'Solicitar ahora',
      title: 'Confirmar pedido',
      imeiLabel: 'IMEI / SN',
      imeiPlaceholder: 'Introduce el IMEI o número de serie...',
      imeiRequired: 'Por favor introduce un IMEI o número de serie válido.',
      fieldRequired: (label) => `Por favor completa "${label}" para continuar.`,
      invalidEmailField: (label) => `Introduce un correo válido en "${label}".`,
      atLeastOneFieldRequired: 'Por favor completa los datos requeridos del pedido.',
      requiredBadge: 'Obligatorio',
      optionalBadge: 'Opcional',
      customFieldsNote: 'Completa los campos solicitados con precisión para procesar tu pedido.',
      serviceCost: 'Costo del servicio',
      yourBalance: 'Tu saldo',
      finalBalance: 'Saldo final',
      submitBtn: 'Completar pedido',
    },
    admin: {
      breadcrumb: 'Admin / Panel Central de Control',
      title: 'Gestión de usuarios, pedidos y saldos',
      topUpUserBtn: 'Recargar saldo a usuario',
      kpiUsers: 'Usuarios registrados',
      kpiTotalCredits: 'Saldo total:',
      kpiOrders: 'Pedidos de usuarios',
      kpiOrdersSummary: (active, completed) => `Activos: ${active} • Completados: ${completed}`,
      kpiPendingDeposits: 'Depósitos pendientes',
      kpiTotalDeposits: 'Total solicitudes:',
      kpiRevenue: 'Ingresos y Servicios',
      kpiSavedServices: 'Servicios guardados:',
      tabOverview: 'Resumen',
      tabUsers: (count) => `Usuarios (${count})`,
      tabOrders: (count) => `Pedidos (${count})`,
      tabDeposits: (pending) => `Depósitos (${pending} pend.)`,
      tabServices: (count) => `Servicios y APIs (${count})`,
      recentOrdersTitle: 'Últimos pedidos',
      viewAllOrders: (count) => `Ver todos los pedidos (${count})`,
      noOrders: 'No hay pedidos registrados.',
      updateBtn: 'Actualizar',
      registeredUsersTitle: 'Usuarios registrados',
      manageAllUsers: (count) => `Gestionar usuarios (${count})`,
      noUsers: 'No hay usuarios registrados.',
      topUpBtn: 'Recargar',
      pendingDepositsTitle: (count) => `Depósitos pendientes (${count})`,
      fullDepositsLog: 'Historial completo',
      noPendingDeposits: 'No hay solicitudes pendientes.',
      approveAndCredit: 'Aprobar y recargar',
      reject: 'Rechazar',
      userSearchPlaceholder: 'Buscar por nombre, correo, teléfono o UID...',
      filterAll: (count) => `Todos (${count})`,
      filterUsers: (count) => `Clientes (${count})`,
      filterAdmins: (count) => `Admins (${count})`,
      noMatchingUsers: 'No hay usuarios que coincidan',
      resetSearch: 'Restablecer',
      colUser: 'Usuario',
      colPhone: 'Teléfono',
      colRole: 'Rol',
      colOrdersCount: 'Pedidos',
      colCurrentBalance: 'Saldo actual',
      colActions: 'Acciones de saldo y cuenta',
      orderCountSuffix: 'ped.',
      deductBtn: 'Descontar',
      makeUser: 'Cambiar a cliente',
      makeAdmin: 'Hacer admin',
      orderSearchPlaceholder: 'Buscar por IMEI, servicio, correo o ID...',
      noMatchingOrders: 'No hay pedidos coincidentes',
      showAllOrders: 'Mostrar todos',
      colServiceOrder: 'Servicio y Pedido',
      colClient: 'Cliente',
      colCost: 'Costo',
      colDate: 'Fecha',
      colStatus: 'Estado',
      colResult: 'Respuesta / Código',
      colManage: 'Gestionar',
      updateStatusBtn: 'Actualizar estado',
      noDeposits: 'No hay solicitudes de depósito.',
      amountLabel: 'Monto',
      acceptBtn: 'Aprobar',
      approvedDone: 'Aprobado y acreditado',
      rejectedDone: 'Rechazado',
      savedCount: (count) => `${count} servicios guardados`,
      profitMarginLabel: 'Porcentaje de ganancia (%)',
      applyingMarginBtn: 'Actualizando precios...',
      colOriginalPrice: 'Costo original',
      colProfitValue: 'Ganancia',
      colSellingPrice: 'Precio de venta',
      manualSourceLabel: 'Manual',
      marginFormulaHint: 'Precio de venta = Costo original × (1 + Ganancia % ÷ 100)',
      addManualTitle: 'Agregar servicio manualmente',
      serviceNamePlaceholder: 'Nombre del servicio (ej. Samsung FRP Remote USB)',
      pricePlaceholder: 'Precio (CR)',
      deliveryPlaceholder: 'Tiempo de entrega (ej. 15-30 Mins)',
      descPlaceholder: 'Breve descripción del servicio...',
      addingBtn: 'Agregando...',
      addServiceBtn: 'Agregar servicio',
      topUpModalTitle: 'Recargar / Ajustar saldo',
      targetUserLabel: 'Usuario destino',
      noUsersOption: 'No hay usuarios',
      addCreditMode: 'Agregar saldo (+)',
      deductCreditMode: 'Descontar saldo (-)',
      amountCrLabel: 'Monto (CR)',
      noteLabel: 'Nota / Motivo',
      notePlaceholder: 'Ej. Transferencia bancaria, reembolso, bono...',
      expectedBalance: 'Saldo esperado tras la operación:',
      executing: 'Procesando...',
      confirmOp: 'Confirmar operación',
      editOrderTitle: (id) => `Gestionar pedido #${id}`,
      changeStatusLabel: 'Cambiar estado del pedido',
      resultNoteLabel: 'Resultado / Código / Nota admin',
      resultNotePlaceholder: 'Introduce código de liberación, enlace o motivo...',
      refundCheckbox: (cost) => `Reembolsar automáticamente (${cost} CR) al saldo del usuario`,
      savingChanges: 'Guardando...',
      saveChangesBtn: 'Guardar cambios',
      categoriesTitle: 'Gestionar categorías de servicios',
      categoriesDesc: 'Crea nuevas secciones de servicio visibles para los clientes en el catálogo y menú.',
      catNamePlaceholder: 'Nombre de categoría (ej. Activaciones Box, Xiaomi Auth...)',
      catDescPlaceholder: 'Breve descripción de la categoría (opcional)...',
      catColorLabel: 'Color de categoría',
      addCategoryBtn: 'Agregar nueva categoría',
      addingCategoryBtn: 'Agregando...',
      noCustomCategories: 'Aún no hay categorías personalizadas. Crea una arriba para agregar servicios.',
      addServiceUnderCat: 'Agregar servicio aquí',
      servicesInCatCount: (count) => `${count} servicios`,
      activeLabel: 'Visible',
      inactiveLabel: 'Oculto',
      deleteBtn: 'Eliminar',
      confirmDeleteBtn: '¿Confirmar?',
      builtInCatGroup: 'Categorías del sistema',
      customCatGroup: 'Categorías personalizadas',
      groupNamePlaceholder: 'Subgrupo / Marca (opcional, ej. Samsung o Apple)',
      selectCategoryLabel: 'Categoría del servicio',
      editServiceTitle: 'Editar detalles del servicio',
      updateServiceBtn: 'Guardar cambios del servicio',
      cancelEditBtn: 'Cancelar edición',
      savedServicesListTitle: 'Gestionar servicios del catálogo',
      filterSourceAll: 'Todos',
      filterSourceManual: 'Manuales / Personalizados',
      filterSourceDhru: 'RegionUnlocker / DHRU',
      searchServicesPlaceholder: 'Buscar por servicio, categoría o grupo...',
      noServicesMatch: 'No hay servicios que coincidan con el filtro.',
      editBtn: 'Editar',
      catExistsError: 'Ya existe una categoría con este nombre.',
      catAddedMsg: (name) => `Categoría "${name}" creada correctamente.`,
      catDeletedMsg: (name) => `Categoría "${name}" eliminada.`,
      serviceUpdatedMsg: (name) => `Servicio "${name}" actualizado correctamente.`,
      dhruTitle: 'Servidor Externo (RegionUnlocker / DHRU Fusion API)',
      dhruDesc: 'Conecta un servidor GSM DHRU externo para ver los costos originales, aplicar tu margen de ganancia y sincronizar servicios.',
      dhruConnectedBadge: 'Conectado',
      dhruNotConfiguredBadge: 'No configurado',
      dhruConnectionStringLabel: 'Cadena de conexión rápida (URL,Usuario,Clave_API)',
      dhruConnectionStringPlaceholder: 'https://regionunlocker.com/public,email@example.com,XXXX-XXXX-XXXX-XXXX',
      dhruUrlLabel: 'URL del servidor',
      dhruUsernameLabel: 'Usuario / Correo',
      dhruApiKeyLabel: 'Clave API (API Access Key)',
      dhruSaveConnectBtn: 'Guardar y probar conexión',
      dhruSavingConnectBtn: 'Conectando...',
      dhruDisconnectBtn: 'Desconectar',
      dhruAccountBalanceLabel: 'Saldo en el servidor:',
      dhruFetchOriginalBtn: 'Obtener precios originales del servidor',
      dhruFetchingOriginalBtn: 'Cargando catálogo del servidor...',
      dhruLiveOriginalCount: (count) => `${count} servicios del servidor a precio original`,
      dhruApplyMarginSavedBtn: (pct) => `Aplicar +${pct}% a guardados`,
      dhruSyncNowBtn: 'Sincronizar servicios del servidor con margen',
      dhruSyncingBtn: 'Sincronizando...',
      dhruShowCatalogBtn: 'Ver servicios del servidor a precio original',
      dhruHideCatalogBtn: 'Ocultar lista original del servidor',
      dhruColOriginalPrice: 'Costo Servidor',
      dhruSearchPlaceholder: 'Buscar en el servidor por nombre, ID o grupo...',
      portalBadge: 'PORTAL ADMIN PRIVADO AISLADO',
      portalTitle: 'Centro de Control Administrativo',
      portalSubtitle: 'Exclusivo para operaciones de gestión (saldos, pedidos, servicios y APIs) — separado de la tienda de clientes.',
      navSectionTitle: 'Operaciones Admin',
      openAdminPortal: 'Portal Admin Privado',
      backToStorefront: 'Ver Tienda de Clientes',
      adminGateTitle: 'Acceso Privado de Administración',
      adminGateSubtitle: 'Esta ruta privada es exclusiva para administración y no muestra la tienda pública.',
      adminGateOnlyNote: 'Inicia sesión con una cuenta de administrador para gestionar saldos, pedidos y APIs.',
      accessDeniedTitle: 'Acceso Restringido',
      accessDeniedDesc: 'Tu cuenta actual no tiene permisos de administrador para este portal privado.',
      switchAccountBtn: 'Cambiar de cuenta',
      adminSessionLabel: 'Sesión Admin Activa',
      copyPrivateUrlBtn: 'Copiar enlace privado',
      privateUrlCopied: 'Enlace copiado',
      customApiSectionTitle: 'Agregar API manual y filtrar servicios antes de publicar',
      customApiSectionDesc: 'Conecta una API para revisar primero sus grupos y servicios en el panel admin, selecciona solo los servicios que quieras mostrar y asigna cada grupo a su propia sección.',
      customApiGroupNameLabel: 'Nombre de fuente / Sección predeterminada (Opcional)',
      customApiGroupNamePlaceholder: 'Ej. Liberación iPhone (o deja vacío para asignar por grupo)',
      customApiGroupNameHint: 'Después de cargar los servicios, podrás filtrar cada grupo y asignarle su propia sección para clientes.',
      customApiCatDescLabel: 'Descripción corta de la sección (Opcional)',
      customApiCatDescPlaceholder: 'Servicios oficiales de desbloqueo...',
      customApiProtocolLabel: 'Tipo de protocolo API',
      customApiProtocolDhru: 'DHRU Fusion API (URL + Usuario + Clave)',
      customApiProtocolJson: 'API REST JSON personalizada',
      customApiUrlLabel: 'URL del endpoint API',
      customApiUsernameLabel: 'Usuario',
      customApiKeyLabel: 'Clave API / Token',
      customApiQuickConnLabel: 'Cadena rápida DHRU (Opcional)',
      customApiQuickConnPlaceholder: 'https://provider.com/public,user@mail.com,XXXX-XXXX-XXXX-XXXX',
      customApiAuthModeLabel: 'Método de autenticación',
      customApiAuthHeaderLabel: 'Nombre de Header / Query',
      customApiOrderUrlLabel: 'URL para enviar pedidos (Opcional)',
      customApiSaveSyncBtn: 'Conectar y mostrar servicios para seleccionar',
      customApiSavingSyncBtn: 'Conectando y cargando servicios...',
      customApiConnectedTitle: 'Fuentes API personalizadas conectadas',
      customApiNoSources: 'Aún no hay fuentes API personalizadas agregadas.',
      customApiPreviewBtn: 'Filtrar y seleccionar',
      customApiResyncBtn: 'Actualizar publicados',
      customApiApplyMarginBtn: 'Aplicar margen',
      customApiDeleteBtn: 'Eliminar fuente y servicios',
      filterSourceCustomApi: 'APIs Personalizadas',
      customApiWorkbenchTitle: 'Filtrar grupos y seleccionar servicios a publicar',
      customApiWorkbenchSubtitle: 'Elige un grupo del proveedor, asigna bajo qué sección aparecerá para los usuarios y marca solo los servicios deseados.',
      customApiAllGroups: 'Todos los grupos',
      customApiGroupsSummary: (groups, total) => `${groups} grupos · ${total} servicios`,
      customApiSelectedBadge: (selected) => `${selected} seleccionados`,
      customApiTargetCatLabel: 'Sección para clientes de este grupo:',
      customApiTargetCatPlaceholder: 'Elige o escribe una nueva sección...',
      customApiSelectAllVisible: 'Seleccionar visibles',
      customApiDeselectVisible: 'Deseleccionar visibles',
      customApiClearAllSelection: 'Limpiar selección',
      customApiFilterSelected: 'Seleccionados',
      customApiFilterUnselected: 'No seleccionados',
      customApiFilterPublished: 'Publicados',
      customApiPublishedBadge: 'Publicado',
      customApiDraftBadge: 'Vista previa',
      customApiProviderGroupCol: 'Grupo origen',
      customApiTargetSectionCol: 'Sección clientes',
      customApiPublishSelectedBtn: (count) => `Publicar solo seleccionados (${count})`,
      customApiPublishingBtn: 'Publicando seleccionados...',
      customApiCloseWorkbenchBtn: 'Cerrar',
      bulkDeleteFilteredBtn: (count) => `Eliminar filtrados (${count})`,
      bulkDeleteConfirmBtn: (count) => `¿Confirmar eliminar ${count} servicios?`,
      orphanedSourcesTitle: 'Servicios guardados de fuentes API eliminadas previamente',
      orphanedSourcesDesc: 'Estos servicios siguen guardados en la base de datos y visibles para los usuarios aunque su fuente API ya no esté conectada.',
      purgeProviderBtn: (count) => `Eliminar todos (${count})`,
      customFieldsTitle: 'Personalizar campos del pedido para clientes',
      customFieldsDesc: 'Configura los campos que verá el cliente al solicitar servicios de este grupo (IMEI, correo/WhatsApp para alquiler de herramientas, teléfono/correo para recuperar cuentas).',
      customFieldsPresetImei: 'Plantilla IMEI / SN',
      customFieldsPresetToolRental: 'Plantilla Alquiler de Herramientas',
      customFieldsPresetSocialRecovery: 'Plantilla Recuperación Social',
      customFieldsPresetRemoteUsb: 'Plantilla USB Remoto',
      customFieldsAddFieldBtn: '+ Añadir campo',
      customFieldsApplyAllGroupsBtn: 'Aplicar a todos los grupos',
      customFieldsAppliedAllMsg: 'Plantilla de campos aplicada a todos los grupos de esta fuente.',
      customFieldsPreviewTitle: 'Vista previa para el cliente:',
      customFieldsColHeader: 'Campos pedido',
      customFieldsCountBadge: (count) => `${count} campos`,
      customFieldsEmptyHint: 'Si no agregas campos, se mostrará el campo IMEI / SN predeterminado.',
      customFieldsFieldLabelPlaceholder: 'Etiqueta del campo (ej. Correo o WhatsApp)',
      customFieldsFieldPlaceholderHint: 'Texto de ayuda (opcional)...',
      customFieldsFieldTypeLabel: 'Tipo',
      customFieldsTypeText: 'Texto',
      customFieldsTypeEmail: 'Correo',
      customFieldsTypeTel: 'Teléfono / WhatsApp',
      customFieldsTypeNumber: 'Número / IMEI',
      customFieldsTypeTextarea: 'Notas largas',
      customFieldsRequiredToggle: 'Obligatorio',
      customFieldsOptionalToggle: 'Opcional',
      customFieldsPickGroupHint: 'Elige un grupo específico arriba para configurar su sección y campos personalizados.',
      colOrderInputs: 'Datos del pedido',
      tabAddedApis: 'Added APIs',
      addedApisTitle: 'Added APIs',
      addedApisSubtitle: 'Consulta las APIs agregadas y sus empresas proveedoras, visualiza todos sus servicios en una tabla o agrega una nueva API.',
      addNewApiBtn: 'Add new api',
      addNewApiModalTitle: 'Agregar nueva API',
      addNewApiModalSubtitle: 'Ingresa el nombre de la empresa proveedora y los datos de conexión para guardar la API.',
      apiCompanyNameLabel: 'Nombre de la empresa proveedora',
      apiCompanyNamePlaceholder: 'Ej. RegionUnlocker, GSM Server',
      apiSourceNameLabel: 'Nombre de API / Grupo predeterminado (Opcional)',
      saveApiBtn: 'Guardar datos de API',
      savingApiBtn: 'Verificando y guardando...',
      addedApisListTitle: 'Lista de APIs agregadas',
      addedApisListCount: (count) => `${count} APIs`,
      addedApisEmptyTitle: 'Aún no hay APIs agregadas',
      addedApisEmptyDesc: 'Haz clic en Add new api para guardar tu primera API y explorar sus servicios.',
      selectApiPromptTitle: 'Selecciona una API de la lista',
      selectApiPromptDesc: 'Elige cualquier API de la lista para ver todos sus servicios organizados en una tabla.',
      apiCompanyLabel: 'Empresa proveedora:',
      apiServicesTableTitle: 'Servicios de la API',
      apiRefreshServicesBtn: 'Actualizar servicios',
      apiOpenInWorkbenchBtn: 'Publicar y configurar campos',
      apiGroupFilterAll: 'Todos los grupos',
      apiColId: 'ID API',
      apiColService: 'Servicio y detalles',
      apiColGroup: 'Grupo',
      apiColDelivery: 'Tiempo',
      apiColBasePrice: 'Precio original',
      apiColSellPrice: 'Precio de venta',
      apiColPublishState: 'Estado tienda',
      apiStatusPublished: 'Publicado',
      apiStatusNotPublished: 'Solo en API',
      apiSearchServicesPlaceholder: 'Buscar servicios por nombre, ID o grupo...',
      apiServicesLoading: 'Cargando servicios de la API...',
      apiPrimaryDhruBadge: 'API Principal',
      apiShowMoreServices: (remaining) => `Mostrar más (${remaining} restantes)`,
      apiSaveSuccessMsg: (company, count) => `API de "${company}" guardada (${count} servicios). Selecciónala en la lista para ver todos sus servicios.`,
      apiTemplateColHeader: 'Plantilla',
      apiSelectedGroupsTemplatesTitle: 'Categoría y plantilla por grupo seleccionado',
      apiSelectedGroupsTemplatesDesc: 'Elige la plantilla de campos adecuada para cada grupo seleccionado antes de publicar.',
      apiTemplateCustomOption: 'Plantilla personalizada...',
      apiCustomizeFieldsBtn: 'Personalizar campos',
      apiNoGroupSelectedForPublish: 'Selecciona uno o más servicios en la tabla inferior para asignar la plantilla de cada grupo.',
      apiUnpublishDeleteBtn: 'Eliminar de la tienda',
      apiUnpublishSelectedBtn: (count) => `Eliminar publicados (${count})`,
      apiUnpublishingBtn: 'Eliminando de la tienda...',
    },
    footer: {
      aboutText: 'Plataforma especializada en liberación por IMEI, eliminación FRP de Google, alquiler de herramientas GSM, reparación USB remota y desarrollo web/móvil.',
      quickLinksTitle: 'Enlaces rápidos',
      linkHome: 'Inicio',
      linkAbout: 'Sobre nosotros',
      linkServices: 'Catálogo de servicios',
      linkRegister: 'Crear cuenta',
      linkDashboard: 'Panel de control',
      supportTitle: 'Soporte y contacto directo',
      supportDesc: 'Comunícate con nuestro equipo técnico en WhatsApp o Telegram para consultas, pedidos y recargas:',
      supportPhoneLabel: 'Número oficial de soporte',
      whatsappSupport: 'Soporte WhatsApp',
      telegramSupport: 'Soporte Telegram',
      copyright: '© 2026 GSM ELITE HUB • Portal de servicios GSM por servidor y USB remoto',
    },
    appMode: {
      openAppBtn: 'App Android',
      openAppShort: 'App',
      installAppBtn: 'Instalar App Android',
      installAppShort: 'Instalar',
      installedBadge: 'App instalada',
      backToWeb: 'Versión Web',
      offlineBanner: 'Estás sin conexión — mostrando datos guardados.',
      tabHome: 'Inicio',
      tabServices: 'Servicios',
      tabOrders: 'Pedidos',
      tabWallet: 'Cartera',
      tabAccount: 'Cuenta',
      heroGreeting: 'Hola,',
      guestHeadline: 'App Android GSM Elite',
      guestSubtitle: 'Solicita servicios IMEI, FRP, alquiler de herramientas y gestiona tu saldo desde tu móvil.',
      signInNow: 'Iniciar sesión',
      createAccountNow: 'Crear cuenta',
      walletPassTitle: 'Tarjeta de Cartera',
      quickLaunchersTitle: 'Acceso rápido',
      launcherImei: 'Liberación IMEI',
      launcherImeiSub: 'Apple · Samsung · Xiaomi',
      launcherFrp: 'Google FRP',
      launcherFrpSub: 'Eliminación directa',
      launcherRentals: 'Alquiler herramientas',
      launcherRentalsSub: 'UnlockTool · Chimera',
      launcherRemote: 'Remote USB',
      launcherRemoteSub: 'USB Redirector',
      featuredTitle: 'Servicios destacados',
      featuredSeeAll: 'Ver todo',
      supportStripTitle: 'Soporte técnico directo',
      supportStripSub: 'Ayuda por WhatsApp y Telegram',
      activeOrdersCount: (count) => `${count} activos`,
      allOrdersFilter: 'Todos',
      orderSubmittedToast: '¡Pedido enviado! Sigue el estado en la pestaña Pedidos.',
      orderInsufficientBalance: 'Saldo insuficiente para completar este servicio.',
      goToWalletToTopUp: 'Recargar en Cartera',
      orderSheetTitle: 'Confirmar pedido',
      installGuideTitle: 'Instalar GSM Elite en Android',
      installGuideSubtitle: 'Instala GSM Elite en tu pantalla de inicio Android para usarla como una app independiente.',
      installGuideAndroidStep1: 'Abre esta página en Chrome desde tu teléfono Android.',
      installGuideAndroidStep2: 'Toca el menú del navegador (⋮) en la esquina superior.',
      installGuideAndroidStep3: 'Elige "Instalar aplicación" o "Añadir a pantalla de inicio".',
      installGuideIosStep1: 'Toca el botón Compartir en la parte inferior de Safari.',
      installGuideIosStep2: 'Selecciona "Añadir a pantalla de inicio".',
      installGuideDesktopHint: 'En escritorio, haz clic en el icono de instalación en la barra de direcciones.',
      copyAppLink: 'Copiar enlace',
      appPreferencesTitle: 'Preferencias de la App',
      noFeaturedYet: 'Los servicios publicados aparecerán aquí automáticamente.',
      refreshBtn: 'Actualizar',
    },
  },
};
