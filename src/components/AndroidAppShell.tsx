import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coins,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  FileCode,
  Globe,
  History,
  Home,
  LayoutGrid,
  LogIn,
  LogOut,
  Mail,
  MessageCircle,
  Monitor,
  Moon,
  Package,
  RefreshCw,
  Search,
  Send,
  Server,
  Share,
  ShieldCheck,
  Smartphone,
  Sun,
  Tag,
  Unlock,
  User as UserIcon,
  UserPlus,
  Wallet,
  WifiOff,
  Wrench,
  X,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, LANGUAGES, TranslationDict } from '../i18n/translations';
import {
  GsmService,
  Order,
  OrderCustomInput,
  ServiceCategoryDoc,
  ServiceOrderField,
  UserProfile,
} from '../lib/firebase';
import { useOnlineStatus, usePWAInstall } from '../lib/usePWA';

export type AndroidTab = 'home' | 'services' | 'orders' | 'wallet' | 'account';

interface AndroidAppShellProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationDict;
  isRtl: boolean;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  user: UserProfile | null;
  orders: Order[];
  deposits: any[];
  catalogServices: GsmService[];
  publicCustomCategories: ServiceCategoryDoc[];
  resolveEffectiveOrderFields: (service: GsmService) => ServiceOrderField[];
  placeOrder: (service: GsmService, imei: string, customInputs?: OrderCustomInput[]) => Promise<void>;
  handleDepositRequest: (amount: number, method: 'crypto' | 'local') => Promise<void>;
  depositAmount: number;
  setDepositAmount: (val: number) => void;
  activeDepositMethod: 'crypto' | 'local';
  setActiveDepositMethod: (val: 'crypto' | 'local') => void;
  submittingDeposit: boolean;
  depositSubmitted: boolean;
  setDepositSubmitted: (val: boolean) => void;
  lastDepositSummary: { amount: number; method: 'crypto' | 'local' } | null;
  regForm: {
    firstName: string;
    lastName: string;
    email: string;
    countryCode: string;
    phone: string;
    password: string;
  };
  setRegForm: React.Dispatch<
    React.SetStateAction<{
      firstName: string;
      lastName: string;
      email: string;
      countryCode: string;
      phone: string;
      password: string;
    }>
  >;
  countryDialCodes: Array<{ code: string; nameAr: string; nameEn: string }>;
  authError: string;
  setAuthError: (msg: string) => void;
  authBusy: boolean;
  handleLoginEmail: (e: React.FormEvent) => Promise<void>;
  handleRegister: (e: React.FormEvent) => Promise<void>;
  handleGoogleSignIn: () => Promise<void>;
  handlePasswordReset: (e: React.FormEvent) => Promise<void>;
  forgotPasswordOpen: boolean;
  setForgotPasswordOpen: (v: boolean) => void;
  resetPasswordSuccess: string;
  setResetPasswordSuccess: (v: string) => void;
  pendingVerifyEmail: string | null;
  checkingVerifyEmail: boolean;
  resendingVerifyEmail: boolean;
  verifyStatusNotice: string;
  verifyErrorNotice: string;
  handleCheckEmailVerification: () => Promise<void>;
  handleResendVerificationEmail: () => Promise<void>;
  handleLogout: () => Promise<void>;
  onNavigateToWebsite: () => void;
}

export function OfflineIndicatorBanner({ text }: { text: string }) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;
  return (
    <div
      role="status"
      className="w-full bg-amber-500/15 border-b border-amber-500/35 text-amber-800 dark:text-amber-200 px-3 py-2 text-xs font-bold flex items-center justify-center gap-2 text-center"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>{text}</span>
    </div>
  );
}

export function AndroidAppShell({
  lang,
  setLang,
  t,
  isRtl,
  theme,
  toggleTheme,
  user,
  orders,
  deposits,
  catalogServices,
  publicCustomCategories,
  resolveEffectiveOrderFields,
  placeOrder,
  handleDepositRequest,
  depositAmount,
  setDepositAmount,
  activeDepositMethod,
  setActiveDepositMethod,
  submittingDeposit,
  depositSubmitted,
  setDepositSubmitted,
  lastDepositSummary,
  regForm,
  setRegForm,
  countryDialCodes,
  authError,
  setAuthError,
  authBusy,
  handleLoginEmail,
  handleRegister,
  handleGoogleSignIn,
  handlePasswordReset,
  forgotPasswordOpen,
  setForgotPasswordOpen,
  resetPasswordSuccess,
  setResetPasswordSuccess,
  pendingVerifyEmail,
  checkingVerifyEmail,
  resendingVerifyEmail,
  verifyStatusNotice,
  verifyErrorNotice,
  handleCheckEmailVerification,
  handleResendVerificationEmail,
  handleLogout,
  onNavigateToWebsite,
}: AndroidAppShellProps) {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();

  const [activeTab, setActiveTab] = useState<AndroidTab>(() => {
    if (typeof window !== 'undefined') {
      const tabParam = new URLSearchParams(window.location.search).get('tab');
      if (
        tabParam === 'home' ||
        tabParam === 'services' ||
        tabParam === 'orders' ||
        tabParam === 'wallet' ||
        tabParam === 'account'
      ) {
        return tabParam;
      }
    }
    return 'home';
  });

  const [servicesSearch, setServicesSearch] = useState('');
  const [servicesCat, setServicesCat] = useState<string>('ALL');
  const [servicesLimit, setServicesLimit] = useState(30);
  const [orderStatusFilter, setOrderStatusFilter] = useState<'ALL' | Order['status']>('ALL');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [activeOrderService, setActiveOrderService] = useState<GsmService | null>(null);
  const [imeiInput, setImeiInput] = useState('');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [orderValidationError, setOrderValidationError] = useState('');
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [installModalOpen, setInstallModalOpen] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  const copyText = (id: string, value: string) => {
    try {
      navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  useEffect(() => {
    setServicesLimit(30);
  }, [servicesCat, servicesSearch]);

  const handleInstallAction = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        showToast(t.appMode.installedBadge);
        return;
      }
    }
    setInstallModalOpen(true);
  };

  const openServicesCategory = (category: string, keyword = '') => {
    setServicesCat(category);
    setServicesSearch(keyword);
    setActiveTab('services');
  };

  const openQuickLauncher = (kind: 'imei' | 'frp' | 'rental' | 'remote') => {
    if (kind === 'imei') {
      openServicesCategory('IMEI_ALL');
      return;
    }
    if (kind === 'remote') {
      openServicesCategory('Remote');
      return;
    }
    if (kind === 'frp') {
      const matched = publicCustomCategories.find((c) => /frp|google|تخطي|قوقل|جوجل/i.test(c.name));
      if (matched) {
        openServicesCategory(matched.name);
      } else {
        openServicesCategory('ALL', 'FRP');
      }
      return;
    }
    const matchedRental = publicCustomCategories.find((c) =>
      /rent|rental|tool|unlocktool|chimera|تأجير|تاجير|أدوات|ادوات/i.test(c.name)
    );
    if (matchedRental) {
      openServicesCategory(matchedRental.name);
    } else {
      openServicesCategory('ALL', 'UnlockTool');
    }
  };

  const openOrderBottomSheet = (service: GsmService) => {
    if (!user) {
      setAuthMode('login');
      setActiveTab('account');
      showToast(t.orderModal.loginToContinue);
      return;
    }
    setOrderValidationError('');
    const dynamicFields = resolveEffectiveOrderFields(service);
    if (dynamicFields.length > 0) {
      const init: Record<string, string> = {};
      dynamicFields.forEach((f) => {
        init[f.key] = '';
      });
      setFieldValues(init);
    } else {
      setImeiInput('');
    }
    setActiveOrderService(service);
  };

  const activeDynamicFields = useMemo(
    () => (activeOrderService ? resolveEffectiveOrderFields(activeOrderService) : []),
    [activeOrderService, resolveEffectiveOrderFields]
  );

  const handleConfirmOrder = async () => {
    if (!activeOrderService || !user || submittingOrder) return;
    if (user.credits < activeOrderService.price) {
      setOrderValidationError(t.appMode.orderInsufficientBalance);
      return;
    }

    const hasCustomFields = activeDynamicFields.length > 0;
    let summaryString = '';
    let collectedInputs: OrderCustomInput[] | undefined;

    if (!hasCustomFields) {
      if (!imeiInput.trim()) {
        setOrderValidationError(t.orderModal.imeiRequired);
        return;
      }
      summaryString = imeiInput.trim();
    } else {
      for (const field of activeDynamicFields) {
        const val = (fieldValues[field.key] || '').trim();
        if (field.required && !val) {
          setOrderValidationError(t.orderModal.fieldRequired(field.label));
          return;
        }
        if (val && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setOrderValidationError(t.orderModal.invalidEmailField(field.label));
          return;
        }
      }

      collectedInputs = activeDynamicFields
        .map((f) => ({
          key: f.key,
          label: f.label,
          value: (fieldValues[f.key] || '').trim(),
        }))
        .filter((item) => item.value.length > 0);

      if (collectedInputs.length === 0) {
        setOrderValidationError(t.orderModal.atLeastOneFieldRequired);
        return;
      }

      const primaryField = collectedInputs.find(
        (c) =>
          c.key.toLowerCase().includes('imei') ||
          c.key.toLowerCase().includes('serial') ||
          c.key === 'sn'
      );
      summaryString =
        primaryField?.value || collectedInputs.map((c) => `${c.label}: ${c.value}`).join(' | ');
    }

    setSubmittingOrder(true);
    try {
      await placeOrder(activeOrderService, summaryString.slice(0, 395), collectedInputs);
      setActiveOrderService(null);
      setImeiInput('');
      setFieldValues({});
      showToast(t.appMode.orderSubmittedToast);
      setActiveTab('orders');
    } finally {
      setSubmittingOrder(false);
    }
  };

  const filteredServices = useMemo(() => {
    const q = servicesSearch.trim().toLowerCase();
    return catalogServices.filter((s) => {
      const matchesCat =
        servicesCat === 'ALL' ||
        (servicesCat === 'IMEI_ALL'
          ? ['IMEI', 'Unlock', 'FRP', 'iCloud', 'MDM'].includes(s.category)
          : s.category === servicesCat);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        (s.category || '').toLowerCase().includes(q) ||
        (s.groupName || '').toLowerCase().includes(q) ||
        (s.description || '').toLowerCase().includes(q)
      );
    });
  }, [catalogServices, servicesCat, servicesSearch]);

  const visibleServices = filteredServices.slice(0, servicesLimit);
  const featuredServices = catalogServices.slice(0, 8);
  const activeOrdersCount = orders.filter((o) => o.status === 'pending' || o.status === 'processing').length;

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'ALL') return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const formatOrderTime = (createdAt: any) => {
    if (!createdAt?.seconds) return '...';
    return new Date(createdAt.seconds * 1000).toLocaleDateString(
      lang === 'ar' ? 'ar-SA' : lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US',
      { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
    );
  };

  const appInstallUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/mobile-app` : '/mobile-app';

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-dvh w-full bg-[var(--gsm-bg)] text-[var(--gsm-ink)] flex flex-col items-center justify-start md:justify-center md:py-5"
    >
      {/* Mobile-native edge-to-edge shell; centered clean phone frame on desktop */}
      <div className="w-full md:max-w-[440px] h-dvh md:h-[min(860px,calc(100dvh-2.5rem))] bg-[var(--gsm-bg)] md:bg-[var(--gsm-bg)] md:rounded-[34px] md:border md:border-[var(--gsm-border-strong)] md:shadow-[0_28px_80px_-20px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden relative">
        {/* Offline status notice */}
        <OfflineIndicatorBanner text={t.appMode.offlineBanner} />

        {/* Sticky Android Top App Bar */}
        <header className="shrink-0 z-30 bg-[var(--gsm-surface)]/95 backdrop-blur-md border-b border-[var(--gsm-border)] px-3.5 pt-[max(0.65rem,env(safe-area-inset-top))] pb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F27457] to-[#D84A2A] flex items-center justify-center shadow-md shadow-[#F27457]/25 shrink-0">
              <Smartphone className="w-4.5 h-4.5 text-[#1B1717]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-black tracking-tight text-[var(--gsm-ink)] truncate">
                GSM <span className="text-[var(--gsm-coral)]">ELITE</span>
              </div>
              <div className="text-[10px] font-bold text-[var(--gsm-ink-muted)] truncate">
                {user
                  ? `${user.credits.toFixed(2)} ${t.common.credits}`
                  : t.appMode.openAppBtn}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallAction}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F27457] text-[#1B1717] text-[11px] font-black shadow-sm active:scale-95 transition-transform whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{t.appMode.installAppShort}</span>
              </button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDefault}
              className="w-9 h-9 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] flex items-center justify-center text-[var(--gsm-ink)] hover:border-[#F27457]/50 transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[var(--gsm-coral)]" />
              ) : (
                <Moon className="w-4 h-4 text-[var(--gsm-teal)]" />
              )}
            </button>
            {!isInstalled && (
              <button
                type="button"
                onClick={onNavigateToWebsite}
                title={t.appMode.backToWeb}
                aria-label={t.appMode.backToWeb}
                className="w-9 h-9 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] flex items-center justify-center text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-coral)] hover:border-[#F27457]/50 transition-colors"
              >
                <Globe className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {/* Floating Feedback Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="absolute top-16 inset-x-3 z-50 p-3 rounded-2xl bg-[var(--gsm-surface)] border border-[#1C6360]/50 shadow-xl flex items-center gap-2.5 text-xs font-bold text-[var(--gsm-ink)]"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="flex-1 leading-snug">{toastMessage}</span>
              <button
                type="button"
                onClick={() => setToastMessage(null)}
                className="p-1 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Scrollable App Viewport */}
        <main className="flex-1 overflow-y-auto overscroll-contain px-3.5 py-4 space-y-5">
          {/* TAB 1: HOME */}
          {activeTab === 'home' && (
            <div className="space-y-5">
              {/* Digital Wallet Pass / Guest Welcome Card */}
              {user ? (
                <section className="rounded-2xl bg-gradient-to-br from-[#1C6360] via-[#224D50] to-[#173A3C] border border-[#A0CDCD]/25 p-4 text-[#F2FAFA] shadow-xl space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#A0CDCD]">
                        {t.appMode.heroGreeting} {user.displayName}
                      </div>
                      <div className="text-xs font-semibold text-[#F2FAFA]/80 mt-0.5 truncate">
                        {t.appMode.walletPassTitle}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="px-2.5 py-1 rounded-lg bg-[#1B1717]/30 border border-[#F2FAFA]/15 text-[11px] font-bold text-[#F2FAFA] tabular-nums whitespace-nowrap"
                    >
                      {t.appMode.activeOrdersCount(activeOrdersCount)}
                    </button>
                  </div>

                  <div className="flex items-end justify-between gap-3 pt-1">
                    <div>
                      <div className="text-[11px] text-[#A0CDCD] font-bold">
                        {t.dashboard.availableBalance}
                      </div>
                      <div className="text-3xl font-black font-mono tabular-nums tracking-tight text-[#F2FAFA] mt-0.5">
                        {Number(user.credits || 0).toFixed(2)}{' '}
                        <span className="text-sm font-bold text-[#A0CDCD]">{t.common.credits}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveTab('wallet')}
                        className="px-3.5 py-2.5 rounded-xl bg-[#F27457] text-[#1B1717] text-xs font-black shadow-md active:scale-95 transition-transform flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Coins className="w-3.5 h-3.5" />
                        <span>{t.dashboard.depositBtn}</span>
                      </button>
                    </div>
                  </div>
                </section>
              ) : (
                <section className="rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] p-4 space-y-3.5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F27457] to-[#1C6360] flex items-center justify-center shrink-0">
                      <Smartphone className="w-5 h-5 text-[#F2FAFA]" />
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-base font-black text-[var(--gsm-ink)] leading-snug">
                        {t.appMode.guestHeadline}
                      </h1>
                      <p className="text-xs text-[var(--gsm-ink-sec)] leading-relaxed mt-1">
                        {t.appMode.guestSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('login');
                        setActiveTab('account');
                      }}
                      className="py-2.5 px-3 rounded-xl kafill-btn-coral text-xs flex items-center justify-center gap-1.5"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>{t.appMode.signInNow}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('register');
                        setActiveTab('account');
                      }}
                      className="py-2.5 px-3 rounded-xl kafill-btn-ghost text-xs flex items-center justify-center gap-1.5"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>{t.appMode.createAccountNow}</span>
                    </button>
                  </div>
                </section>
              )}

              {/* 2x2 Quick Service Launchers */}
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-black text-[var(--gsm-ink)]">
                    {t.appMode.quickLaunchersTitle}
                  </h2>
                  <span className="text-[11px] font-bold text-[var(--gsm-ink-muted)] tabular-nums">
                    {catalogServices.length} {t.nav.services}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => openQuickLauncher('imei')}
                    className="p-3.5 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#F27457]/55 active:scale-[0.98] transition-all text-start space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#F27457]/15 text-[var(--gsm-coral)] flex items-center justify-center">
                      <Unlock className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-[var(--gsm-ink)] truncate">
                        {t.appMode.launcherImei}
                      </div>
                      <div className="text-[10px] font-medium text-[var(--gsm-ink-muted)] truncate mt-0.5">
                        {t.appMode.launcherImeiSub}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => openQuickLauncher('frp')}
                    className="p-3.5 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#1C6360]/55 active:scale-[0.98] transition-all text-start space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#1C6360]/15 text-[var(--gsm-teal)] flex items-center justify-center">
                      <ShieldCheck className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-[var(--gsm-ink)] truncate">
                        {t.appMode.launcherFrp}
                      </div>
                      <div className="text-[10px] font-medium text-[var(--gsm-ink-muted)] truncate mt-0.5">
                        {t.appMode.launcherFrpSub}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => openQuickLauncher('rental')}
                    className="p-3.5 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#F27457]/55 active:scale-[0.98] transition-all text-start space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                      <Wrench className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-[var(--gsm-ink)] truncate">
                        {t.appMode.launcherRentals}
                      </div>
                      <div className="text-[10px] font-medium text-[var(--gsm-ink-muted)] truncate mt-0.5">
                        {t.appMode.launcherRentalsSub}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => openQuickLauncher('remote')}
                    className="p-3.5 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#1C6360]/55 active:scale-[0.98] transition-all text-start space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                      <Monitor className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-[var(--gsm-ink)] truncate">
                        {t.appMode.launcherRemote}
                      </div>
                      <div className="text-[10px] font-medium text-[var(--gsm-ink-muted)] truncate mt-0.5">
                        {t.appMode.launcherRemoteSub}
                      </div>
                    </div>
                  </button>
                </div>
              </section>

              {/* Featured Services Horizontal Scroll Strip */}
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-black text-[var(--gsm-ink)]">
                    {t.appMode.featuredTitle}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('services')}
                    className="text-xs font-bold text-[var(--gsm-coral)] flex items-center gap-0.5"
                  >
                    <span>{t.appMode.featuredSeeAll}</span>
                    {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {featuredServices.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-xs text-[var(--gsm-ink-muted)] text-center">
                    {t.appMode.noFeaturedYet}
                  </div>
                ) : (
                  <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
                    {featuredServices.map((srv) => (
                      <div
                        key={srv.id}
                        className="snap-start shrink-0 w-[230px] p-3.5 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-[var(--gsm-teal)]">
                            <span className="truncate">{srv.category}</span>
                            {srv.deliveryTime && (
                              <span className="shrink-0 text-[var(--gsm-ink-muted)]">{srv.deliveryTime}</span>
                            )}
                          </div>
                          <h3 className="text-xs font-black text-[var(--gsm-ink)] line-clamp-2 leading-snug">
                            {srv.name}
                          </h3>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--gsm-border-soft)]">
                          <span className="text-sm font-black font-mono tabular-nums text-[var(--gsm-coral)]">
                            {srv.price} <span className="text-[10px]">{t.common.credits}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => openOrderBottomSheet(srv)}
                            className="px-3 py-1.5 rounded-lg bg-[#F27457] text-[#1B1717] text-[11px] font-black active:scale-95 transition-transform"
                          >
                            {t.orderModal.confirmOrderBtn}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Recent Orders Preview for Authenticated Users */}
              {user && orders.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-black text-[var(--gsm-ink)]">
                      {t.dashboard.recentOrders}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="text-xs font-bold text-[var(--gsm-teal)]"
                    >
                      {t.dashboard.viewAll}
                    </button>
                  </div>

                  <div className="space-y-2">
                    {orders.slice(0, 3).map((ord) => (
                      <div
                        key={ord.id}
                        onClick={() => setActiveTab('orders')}
                        className="p-3 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[var(--gsm-ink)] truncate">
                            {ord.serviceName}
                          </div>
                          <div className="text-[10px] font-mono text-[var(--gsm-ink-muted)] truncate mt-0.5">
                            {ord.imei}
                          </div>
                        </div>
                        <div className="shrink-0 text-end">
                          <div className="text-xs font-black font-mono tabular-nums text-[var(--gsm-ink)]">
                            {ord.cost} {t.common.credits}
                          </div>
                          <div className="mt-0.5">
                            <MobileOrderStatus status={ord.status} t={t} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Direct Support Card */}
              <section className="p-4 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-3">
                <div>
                  <h2 className="text-xs font-black text-[var(--gsm-ink)]">
                    {t.appMode.supportStripTitle}
                  </h2>
                  <p className="text-[11px] text-[var(--gsm-ink-muted)] mt-0.5">
                    {t.appMode.supportStripSub}
                  </p>
                </div>

                <div className="space-y-2">
                  {[
                    { id: 'sup-1', phone: '+967773266532', wa: 'https://wa.me/967773266532', tg: 'https://t.me/+967773266532' },
                    { id: 'sup-2', phone: '+967772654542', wa: 'https://wa.me/967772654542', tg: 'https://t.me/+967772654542' },
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border-soft)] flex items-center justify-between gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => copyText(item.id, item.phone)}
                        dir="ltr"
                        className="inline-flex items-center gap-1.5 text-xs font-black font-mono tabular-nums text-[var(--gsm-ink)]"
                      >
                        <span>{item.phone}</span>
                        {copiedId === item.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3 h-3 text-[var(--gsm-ink-muted)]" />
                        )}
                      </button>

                      <div className="flex items-center gap-1.5">
                        <a
                          href={item.wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-[#1C6360] text-[#F2FAFA] text-[10px] font-bold inline-flex items-center gap-1"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={item.tg}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink)] text-[10px] font-bold inline-flex items-center gap-1"
                        >
                          <Send className="w-3 h-3 text-[var(--gsm-teal)]" />
                          <span>Telegram</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: SERVICES CATALOG */}
          {activeTab === 'services' && (
            <div className="space-y-3.5">
              {/* Sticky Search + Filter Header */}
              <div className="space-y-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-[var(--gsm-ink-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={servicesSearch}
                    onChange={(e) => setServicesSearch(e.target.value)}
                    placeholder={t.services.searchPlaceholder}
                    className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl py-2.5 ps-10 pe-9 text-xs text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] focus:border-[#F27457] outline-none"
                  />
                  {servicesSearch && (
                    <button
                      type="button"
                      onClick={() => setServicesSearch('')}
                      aria-label={t.common.close}
                      className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Horizontal Category Filter Strip */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {[
                    { id: 'ALL', label: t.services.catAll },
                    { id: 'IMEI_ALL', label: t.services.catImeiAll },
                    { id: 'Server', label: 'Server' },
                    { id: 'Remote', label: t.services.catRemote },
                    { id: 'File', label: 'Files' },
                    ...publicCustomCategories.map((c) => ({ id: c.name, label: c.name })),
                  ].map((cat) => {
                    const isActive = servicesCat === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setServicesCat(cat.id)}
                        className={`shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                            : 'bg-[var(--gsm-surface)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)] hover:border-[#F27457]/45'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between text-[11px] font-bold text-[var(--gsm-ink-muted)] px-0.5">
                  <span className="tabular-nums">
                    {t.services.servicesAvailableCount(filteredServices.length)}
                  </span>
                  {servicesCat !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => {
                        setServicesCat('ALL');
                        setServicesSearch('');
                      }}
                      className="text-[var(--gsm-coral)]"
                    >
                      {t.services.catAll}
                    </button>
                  )}
                </div>
              </div>

              {/* Services List */}
              {filteredServices.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-center space-y-3">
                  <Package className="w-9 h-9 text-[var(--gsm-ink-muted)] mx-auto" />
                  <p className="text-xs font-bold text-[var(--gsm-ink-sec)]">
                    {t.services.noCatalogYet}
                  </p>
                  {servicesCat !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => {
                        setServicesCat('ALL');
                        setServicesSearch('');
                      }}
                      className="px-4 py-2 rounded-xl kafill-btn-coral text-xs"
                    >
                      {t.services.showAllServices(catalogServices.length)}
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {visibleServices.map((srv) => (
                    <div
                      key={srv.id}
                      className="p-3.5 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--gsm-teal)]">
                            <span className="truncate">{srv.category}</span>
                            {srv.groupName && (
                              <>
                                <span className="text-[var(--gsm-ink-muted)]">·</span>
                                <span className="text-[var(--gsm-ink-muted)] truncate">{srv.groupName}</span>
                              </>
                            )}
                          </div>
                          <h3 className="text-xs sm:text-sm font-black text-[var(--gsm-ink)] leading-snug">
                            {srv.name}
                          </h3>
                        </div>

                        <div className="shrink-0 text-end">
                          <div className="text-sm font-black font-mono tabular-nums text-[var(--gsm-coral)]">
                            {srv.price} <span className="text-[10px]">{t.common.credits}</span>
                          </div>
                          {srv.deliveryTime && (
                            <div className="text-[10px] text-[var(--gsm-ink-muted)] mt-0.5">
                              {srv.deliveryTime}
                            </div>
                          )}
                        </div>
                      </div>

                      {srv.description && (
                        <p className="text-[11px] text-[var(--gsm-ink-sec)] line-clamp-2 leading-relaxed">
                          {srv.description}
                        </p>
                      )}

                      <div className="pt-1 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => openOrderBottomSheet(srv)}
                          className="w-full py-2.5 rounded-xl kafill-btn-coral text-xs flex items-center justify-center gap-1.5"
                        >
                          <span>
                            {user ? t.orderModal.confirmOrderBtn : t.orderModal.loginToContinue}
                          </span>
                          <ChevronRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {filteredServices.length > servicesLimit && (
                    <button
                      type="button"
                      onClick={() => setServicesLimit((prev) => prev + 30)}
                      className="w-full py-3 rounded-xl kafill-btn-ghost text-xs"
                    >
                      {t.admin.apiShowMoreServices(filteredServices.length - servicesLimit)}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: MY ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-3.5">
              {!user ? (
                <div className="p-6 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-center space-y-3">
                  <History className="w-10 h-10 text-[var(--gsm-coral)] mx-auto" />
                  <p className="text-xs font-bold text-[var(--gsm-ink-sec)]">
                    {t.orderModal.loginToContinue}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setActiveTab('account');
                    }}
                    className="w-full py-2.5 rounded-xl kafill-btn-coral text-xs"
                  >
                    {t.appMode.signInNow}
                  </button>
                </div>
              ) : (
                <>
                  {/* Status Filter Row */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {(
                      [
                        { id: 'ALL', label: t.appMode.allOrdersFilter },
                        { id: 'pending', label: t.common.status.pending },
                        { id: 'processing', label: t.common.status.processing },
                        { id: 'completed', label: t.common.status.completed },
                        { id: 'failed', label: t.common.status.failed },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setOrderStatusFilter(st.id)}
                        className={`shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                          orderStatusFilter === st.id
                            ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                            : 'bg-[var(--gsm-surface)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)]'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>

                  {filteredOrders.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-center space-y-3">
                      <Package className="w-9 h-9 text-[var(--gsm-ink-muted)] mx-auto" />
                      <p className="text-xs font-bold text-[var(--gsm-ink-sec)]">
                        {t.orders.emptyTitle}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveTab('services')}
                        className="px-5 py-2.5 rounded-xl kafill-btn-coral text-xs"
                      >
                        {t.orders.browseBtn}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {filteredOrders.map((ord) => (
                        <div
                          key={ord.id}
                          className="p-3.5 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-xs font-black text-[var(--gsm-ink)] leading-snug">
                                {ord.serviceName}
                              </h3>
                              <div className="text-[10px] text-[var(--gsm-ink-muted)] mt-0.5 tabular-nums">
                                {formatOrderTime(ord.createdAt)}
                              </div>
                            </div>
                            <div className="shrink-0 text-end">
                              <MobileOrderStatus status={ord.status} t={t} />
                              <div className="text-xs font-black font-mono tabular-nums text-[var(--gsm-coral)] mt-1">
                                {ord.cost} {t.common.credits}
                              </div>
                            </div>
                          </div>

                          {ord.imei && (
                            <div className="p-2.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border-soft)] flex items-center justify-between gap-2">
                              <span
                                dir="ltr"
                                className="text-[11px] font-mono text-[var(--gsm-ink)] break-all"
                              >
                                {ord.imei}
                              </span>
                              <button
                                type="button"
                                onClick={() => copyText(`ord-imei-${ord.id}`, ord.imei)}
                                className="p-1.5 rounded-lg text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-coral)] shrink-0"
                                aria-label={t.common.copyImei}
                              >
                                {copiedId === `ord-imei-${ord.id}` ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          )}

                          {ord.customInputs && ord.customInputs.length > 0 && (
                            <div className="space-y-1 text-[11px] bg-[var(--gsm-bg)] p-2.5 rounded-xl border border-[var(--gsm-border-soft)]">
                              {ord.customInputs.map((ci, idx) => (
                                <div key={idx} className="flex items-center justify-between gap-2">
                                  <span className="text-[var(--gsm-ink-muted)] font-bold truncate">
                                    {ci.label}:
                                  </span>
                                  <span className="font-mono text-[var(--gsm-ink)] truncate">
                                    {ci.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}

                          {ord.result && (
                            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                                  {t.orders.resultLabel}
                                </div>
                                <div className="text-xs font-mono text-[var(--gsm-ink)] break-all mt-0.5">
                                  {ord.result}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => copyText(`ord-res-${ord.id}`, ord.result || '')}
                                className="p-1.5 rounded-lg text-emerald-700 dark:text-emerald-300 shrink-0"
                              >
                                {copiedId === `ord-res-${ord.id}` ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* TAB 4: WALLET & DEPOSITS */}
          {activeTab === 'wallet' && (
            <div className="space-y-4">
              {!user ? (
                <div className="p-6 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-center space-y-3">
                  <Wallet className="w-10 h-10 text-[var(--gsm-teal)] mx-auto" />
                  <p className="text-xs font-bold text-[var(--gsm-ink-sec)]">
                    {t.orderModal.loginToContinue}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setActiveTab('account');
                    }}
                    className="w-full py-2.5 rounded-xl kafill-btn-coral text-xs"
                  >
                    {t.appMode.signInNow}
                  </button>
                </div>
              ) : (
                <>
                  {/* Wallet Summary */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-[#224D50] to-[#1C6360] border border-[#A0CDCD]/25 text-[#F2FAFA]">
                    <div className="text-[11px] font-bold text-[#A0CDCD]">
                      {t.dashboard.availableBalance}
                    </div>
                    <div className="text-3xl font-black font-mono tabular-nums mt-1">
                      {Number(user.credits || 0).toFixed(2)}{' '}
                      <span className="text-sm font-bold text-[#A0CDCD]">{t.common.credits}</span>
                    </div>
                    <div className="text-[11px] text-[#F2FAFA]/80 mt-1">{t.deposit.rate}</div>
                  </div>

                  {/* Deposit Form */}
                  <div className="p-4 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-3.5">
                    <h2 className="text-sm font-black text-[var(--gsm-ink)]">{t.deposit.title}</h2>

                    {/* Payment Method Switch */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveDepositMethod('crypto');
                          setDepositSubmitted(false);
                        }}
                        className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-colors ${
                          activeDepositMethod === 'crypto'
                            ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                            : 'bg-[var(--gsm-bg)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)]'
                        }`}
                      >
                        {t.deposit.cryptoTab}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveDepositMethod('local');
                          setDepositSubmitted(false);
                        }}
                        className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-colors ${
                          activeDepositMethod === 'local'
                            ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                            : 'bg-[var(--gsm-bg)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)]'
                        }`}
                      >
                        {t.deposit.localTab}
                      </button>
                    </div>

                    {/* Quick Amount Presets */}
                    <div>
                      <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1.5">
                        {t.deposit.quickAmountsLabel}
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {[10, 25, 50, 100].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => {
                              setDepositAmount(amt);
                              setDepositSubmitted(false);
                            }}
                            className={`py-2 rounded-xl text-xs font-black font-mono tabular-nums border ${
                              depositAmount === amt
                                ? 'bg-[#1C6360] text-[#F2FAFA] border-[#1C6360]'
                                : 'bg-[var(--gsm-bg)] text-[var(--gsm-ink)] border-[var(--gsm-border)]'
                            }`}
                          >
                            ${amt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1.5">
                        {t.deposit.amountLabel}
                      </label>
                      <input
                        type="number"
                        min={1}
                        step="any"
                        value={depositAmount}
                        onChange={(e) => {
                          setDepositAmount(Math.max(1, Number(e.target.value) || 0));
                          setDepositSubmitted(false);
                        }}
                        dir="ltr"
                        className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3.5 text-sm font-black font-mono tabular-nums text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                      />
                      <p className="text-[11px] text-[var(--gsm-teal)] font-bold mt-1">
                        {t.deposit.receiveHint(depositAmount || 0)}
                      </p>
                    </div>

                    {/* Payment Channel Details */}
                    {activeDepositMethod === 'crypto' ? (
                      <div className="p-3 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border-soft)] space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[var(--gsm-ink-muted)] font-bold">
                            {t.deposit.requiredNetwork}
                          </span>
                          <span className="font-black text-[var(--gsm-coral)]">BNB Smart Chain (BEP20)</span>
                        </div>
                        <div className="text-[11px] font-bold text-[var(--gsm-ink-muted)]">
                          {t.deposit.walletAddress}
                        </div>
                        <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[var(--gsm-surface)] border border-[var(--gsm-border)]">
                          <span dir="ltr" className="text-[11px] font-mono text-[var(--gsm-ink)] break-all">
                            14aq7vKqEqsbixvqhFT4moMNuQHsPwLPDo
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyText('bnb-addr', '14aq7vKqEqsbixvqhFT4moMNuQHsPwLPDo')
                            }
                            className="p-1.5 text-[var(--gsm-coral)] shrink-0"
                          >
                            {copiedId === 'bnb-addr' ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border-soft)] space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[var(--gsm-ink-muted)] font-bold">
                            {t.deposit.jeebAccountLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyText('jeeb-num', '773266532')}
                            dir="ltr"
                            className="inline-flex items-center gap-1.5 font-black font-mono text-sm text-[var(--gsm-ink)]"
                          >
                            <span>773266532</span>
                            {copiedId === 'jeeb-num' ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-[var(--gsm-coral)]" />
                            )}
                          </button>
                        </div>
                        <p className="text-[11px] text-[var(--gsm-ink-sec)] leading-relaxed">
                          {t.deposit.localNote}
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={submittingDeposit || depositAmount <= 0}
                      onClick={() => handleDepositRequest(depositAmount, activeDepositMethod)}
                      className="w-full py-3 rounded-xl kafill-btn-coral text-xs disabled:opacity-50"
                    >
                      {submittingDeposit ? t.deposit.submittingBtn : t.deposit.submitBtn}
                    </button>

                    {depositSubmitted && (
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2.5">
                        <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300 leading-relaxed">
                          {t.deposit.submittedSuccess}
                          {lastDepositSummary ? ` ($${lastDepositSummary.amount})` : ''}
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <a
                            href="https://wa.me/967773266532"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2 px-2.5 rounded-lg bg-[#1C6360] text-[#F2FAFA] text-[11px] font-bold flex items-center justify-center gap-1"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href="https://t.me/+967773266532"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2 px-2.5 rounded-lg bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink)] text-[11px] font-bold flex items-center justify-center gap-1"
                          >
                            <Send className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
                            <span>Telegram</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Recent Deposits List */}
                  {deposits.length > 0 && (
                    <div className="p-4 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-2.5">
                      <h3 className="text-xs font-black text-[var(--gsm-ink)]">
                        {t.deposit.recentDepositsTitle}
                      </h3>
                      <div className="space-y-2">
                        {deposits.slice(0, 6).map((dep) => (
                          <div
                            key={dep.id}
                            className="p-2.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border-soft)] flex items-center justify-between gap-2"
                          >
                            <div>
                              <div className="text-xs font-black font-mono tabular-nums text-[var(--gsm-ink)]">
                                +${dep.amount} ({dep.method === 'crypto' ? 'Binance BNB' : 'Jeeb'})
                              </div>
                              <div className="text-[10px] text-[var(--gsm-ink-muted)] mt-0.5">
                                {formatOrderTime(dep.createdAt)}
                              </div>
                            </div>
                            <span
                              className={`text-[10px] font-black px-2 py-1 rounded-lg ${
                                dep.status === 'approved'
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : dep.status === 'rejected'
                                  ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                  : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              {dep.status === 'approved'
                                ? t.deposit.statusApproved
                                : dep.status === 'rejected'
                                ? t.deposit.statusRejected
                                : t.deposit.statusPending}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* TAB 5: ACCOUNT & PREFERENCES */}
          {activeTab === 'account' && (
            <div className="space-y-4">
              {pendingVerifyEmail ? (
                <div className="p-4 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-3.5 text-center">
                  <Mail className="w-10 h-10 text-[var(--gsm-coral)] mx-auto" />
                  <h2 className="text-base font-black text-[var(--gsm-ink)]">
                    {t.auth.verifyEmailTitle}
                  </h2>
                  <p className="text-xs text-[var(--gsm-ink-sec)] leading-relaxed">
                    {t.auth.verifyEmailSubtitle}
                  </p>
                  <div className="text-xs font-mono font-bold text-[var(--gsm-teal)]" dir="ltr">
                    {pendingVerifyEmail}
                  </div>
                  {verifyStatusNotice && (
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      {verifyStatusNotice}
                    </div>
                  )}
                  {verifyErrorNotice && (
                    <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-bold text-rose-700 dark:text-rose-300">
                      {verifyErrorNotice}
                    </div>
                  )}
                  <button
                    type="button"
                    disabled={checkingVerifyEmail}
                    onClick={handleCheckEmailVerification}
                    className="w-full py-3 rounded-xl kafill-btn-coral text-xs"
                  >
                    {checkingVerifyEmail
                      ? t.auth.checkingVerificationBtn
                      : t.auth.checkVerificationBtn}
                  </button>
                  <button
                    type="button"
                    disabled={resendingVerifyEmail}
                    onClick={handleResendVerificationEmail}
                    className="w-full py-2.5 rounded-xl kafill-btn-ghost text-xs"
                  >
                    {resendingVerifyEmail
                      ? t.auth.resendingVerificationBtn
                      : t.auth.resendVerificationBtn}
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="text-xs font-bold text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-coral)]"
                  >
                    {t.auth.useAnotherEmailBtn}
                  </button>
                </div>
              ) : user ? (
                <>
                  {/* Profile Card */}
                  <div className="p-4 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F27457] to-[#1C6360] flex items-center justify-center text-[#F2FAFA] font-black text-lg shrink-0">
                        {(user.displayName?.[0] || 'U').toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-sm font-black text-[var(--gsm-ink)] truncate">
                          {user.displayName}
                        </h2>
                        <div className="text-xs font-mono text-[var(--gsm-ink-muted)] truncate" dir="ltr">
                          {user.email}
                        </div>
                        {user.phoneNumber && (
                          <div className="text-[11px] font-mono text-[var(--gsm-teal)] mt-0.5" dir="ltr">
                            {user.phoneNumber}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[var(--gsm-border-soft)]">
                      <div className="p-2.5 rounded-xl bg-[var(--gsm-bg)]">
                        <div className="text-[10px] font-bold text-[var(--gsm-ink-muted)]">
                          {t.profile.balance}
                        </div>
                        <div className="text-sm font-black font-mono tabular-nums text-[var(--gsm-coral)] mt-0.5">
                          {Number(user.credits || 0).toFixed(2)} {t.common.credits}
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-[var(--gsm-bg)]">
                        <div className="text-[10px] font-bold text-[var(--gsm-ink-muted)]">
                          {t.dashboard.totalOrders}
                        </div>
                        <div className="text-sm font-black font-mono tabular-nums text-[var(--gsm-ink)] mt-0.5">
                          {orders.length}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : forgotPasswordOpen ? (
                <form
                  onSubmit={handlePasswordReset}
                  className="p-4 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-3.5"
                >
                  <h2 className="text-base font-black text-[var(--gsm-ink)]">{t.auth.forgotTitle}</h2>
                  <p className="text-xs text-[var(--gsm-ink-sec)] leading-relaxed">
                    {t.auth.forgotSubtitle}
                  </p>
                  {authError && (
                    <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-bold text-rose-700 dark:text-rose-300">
                      {authError}
                    </div>
                  )}
                  {resetPasswordSuccess && (
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      {resetPasswordSuccess}
                    </div>
                  )}
                  <input
                    type="email"
                    required
                    dir="ltr"
                    placeholder="email@example.com"
                    value={regForm.email}
                    onChange={(e) => setRegForm((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3.5 text-sm text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                  />
                  <button
                    type="submit"
                    disabled={authBusy}
                    className="w-full py-3 rounded-xl kafill-btn-coral text-xs"
                  >
                    {authBusy ? t.auth.sendingResetBtn : t.auth.sendResetBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotPasswordOpen(false);
                      setAuthError('');
                      setResetPasswordSuccess('');
                    }}
                    className="w-full text-xs font-bold text-[var(--gsm-teal)]"
                  >
                    {t.auth.backToLogin}
                  </button>
                </form>
              ) : (
                <div className="p-4 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-3.5">
                  {/* Auth Switcher */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('login');
                        setAuthError('');
                      }}
                      className={`py-2 rounded-xl text-xs font-black border ${
                        authMode === 'login'
                          ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                          : 'bg-[var(--gsm-bg)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)]'
                      }`}
                    >
                      {t.auth.loginBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('register');
                        setAuthError('');
                      }}
                      className={`py-2 rounded-xl text-xs font-black border ${
                        authMode === 'register'
                          ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                          : 'bg-[var(--gsm-bg)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)]'
                      }`}
                    >
                      {t.nav.register}
                    </button>
                  </div>

                  {authError && (
                    <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-bold text-rose-700 dark:text-rose-300 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{authError}</span>
                    </div>
                  )}

                  {authMode === 'login' ? (
                    <form onSubmit={handleLoginEmail} className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                          {t.auth.email}
                        </label>
                        <input
                          type="email"
                          required
                          dir="ltr"
                          value={regForm.email}
                          onChange={(e) =>
                            setRegForm((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="name@example.com"
                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3.5 text-sm text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[11px] font-bold text-[var(--gsm-ink-sec)]">
                            {t.auth.password}
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setForgotPasswordOpen(true);
                              setAuthError('');
                            }}
                            className="text-[11px] font-bold text-[var(--gsm-teal)]"
                          >
                            {t.auth.forgotPasswordLink}
                          </button>
                        </div>
                        <input
                          type="password"
                          required
                          value={regForm.password}
                          onChange={(e) =>
                            setRegForm((prev) => ({ ...prev, password: e.target.value }))
                          }
                          placeholder="••••••••"
                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3.5 text-sm text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={authBusy}
                        className="w-full py-3 rounded-xl kafill-btn-coral text-xs disabled:opacity-50"
                      >
                        {authBusy ? t.common.loading : t.auth.loginBtn}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleRegister} className="space-y-2.5">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                            {t.auth.firstName}
                          </label>
                          <input
                            type="text"
                            required
                            value={regForm.firstName}
                            onChange={(e) =>
                              setRegForm((prev) => ({ ...prev, firstName: e.target.value }))
                            }
                            className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3 text-xs text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                            {t.auth.lastName}
                          </label>
                          <input
                            type="text"
                            required
                            value={regForm.lastName}
                            onChange={(e) =>
                              setRegForm((prev) => ({ ...prev, lastName: e.target.value }))
                            }
                            className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3 text-xs text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                          {t.auth.email}
                        </label>
                        <input
                          type="email"
                          required
                          dir="ltr"
                          value={regForm.email}
                          onChange={(e) =>
                            setRegForm((prev) => ({ ...prev, email: e.target.value }))
                          }
                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3 text-xs text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-5 gap-2">
                        <div className="col-span-2">
                          <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                            {t.auth.countryCode}
                          </label>
                          <select
                            dir="ltr"
                            value={regForm.countryCode}
                            onChange={(e) =>
                              setRegForm((prev) => ({ ...prev, countryCode: e.target.value }))
                            }
                            className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-2 text-xs text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                          >
                            {countryDialCodes.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.code} {lang === 'ar' ? c.nameAr : c.nameEn}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="col-span-3">
                          <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                            {t.auth.phone}
                          </label>
                          <input
                            type="tel"
                            required
                            dir="ltr"
                            placeholder={t.auth.phonePlaceholder}
                            value={regForm.phone}
                            onChange={(e) =>
                              setRegForm((prev) => ({ ...prev, phone: e.target.value }))
                            }
                            className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3 text-xs text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                          {t.auth.password}
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={regForm.password}
                          onChange={(e) =>
                            setRegForm((prev) => ({ ...prev, password: e.target.value }))
                          }
                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3 text-xs text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={authBusy}
                        className="w-full py-3 rounded-xl kafill-btn-coral text-xs disabled:opacity-50"
                      >
                        {authBusy ? t.common.loading : t.auth.registerBtn}
                      </button>
                    </form>
                  )}

                  <div className="relative py-1 flex items-center justify-center">
                    <div className="absolute inset-x-0 h-px bg-[var(--gsm-border)]" />
                    <span className="relative px-2.5 bg-[var(--gsm-surface)] text-[10px] font-bold text-[var(--gsm-ink-muted)]">
                      {t.auth.orVia}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={handleGoogleSignIn}
                    className="w-full py-2.5 rounded-xl kafill-btn-ghost text-xs flex items-center justify-center gap-2"
                  >
                    <Globe className="w-4 h-4 text-[var(--gsm-teal)]" />
                    <span>{t.auth.googleBtn}</span>
                  </button>
                </div>
              )}

              {/* App Preferences (Language, Theme, Install, Website Switch) */}
              <div className="p-4 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-3.5">
                <h3 className="text-xs font-black text-[var(--gsm-ink)]">
                  {t.appMode.appPreferencesTitle}
                </h3>

                {/* Language Selector */}
                <div>
                  <div className="text-[11px] font-bold text-[var(--gsm-ink-muted)] mb-1.5 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
                    <span>{t.nav.languageLabel}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {LANGUAGES.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setLang(item.code)}
                        className={`py-2 rounded-xl text-[11px] font-bold border transition-colors ${
                          lang === item.code
                            ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                            : 'bg-[var(--gsm-bg)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Theme Selector */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full py-2.5 px-3 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] flex items-center justify-between text-xs font-bold text-[var(--gsm-ink)]"
                >
                  <span className="flex items-center gap-2">
                    {theme === 'dark' ? (
                      <Moon className="w-4 h-4 text-[var(--gsm-teal)]" />
                    ) : (
                      <Sun className="w-4 h-4 text-[var(--gsm-coral)]" />
                    )}
                    <span>{t.nav.themeLabel}</span>
                  </span>
                  <span className="text-[var(--gsm-coral)]">
                    {theme === 'dark' ? t.nav.themeDefault : t.nav.themeLight}
                  </span>
                </button>

                {/* Install Android App Row */}
                <button
                  type="button"
                  onClick={handleInstallAction}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#1C6360]/15 border border-[#1C6360]/35 flex items-center justify-between text-xs font-bold text-[var(--gsm-ink)]"
                >
                  <span className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-[var(--gsm-teal)]" />
                    <span>
                      {isInstalled ? t.appMode.installedBadge : t.appMode.installAppBtn}
                    </span>
                  </span>
                  <ChevronRight className={`w-4 h-4 text-[var(--gsm-teal)] ${isRtl ? 'rotate-180' : ''}`} />
                </button>

                {/* Back to Website */}
                <button
                  type="button"
                  onClick={onNavigateToWebsite}
                  className="w-full py-2.5 px-3 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] flex items-center justify-between text-xs font-bold text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]"
                >
                  <span className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-[var(--gsm-ink-muted)]" />
                    <span>{t.appMode.backToWeb}</span>
                  </span>
                  <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>

                {user && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full py-2.5 px-3 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center gap-2 text-xs font-black text-rose-600 dark:text-rose-400"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t.nav.logout}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </main>

        {/* Bottom Android Navigation Bar (5 Tabs, >=44px touch targets) */}
        <nav
          aria-label="Mobile Navigation"
          className="shrink-0 z-30 bg-[var(--gsm-surface)]/95 backdrop-blur-md border-t border-[var(--gsm-border)] px-1.5 pt-1 pb-[max(0.45rem,env(safe-area-inset-bottom))] grid grid-cols-5 gap-1"
        >
          {(
            [
              { id: 'home', label: t.appMode.tabHome, icon: Home },
              { id: 'services', label: t.appMode.tabServices, icon: LayoutGrid },
              { id: 'orders', label: t.appMode.tabOrders, icon: History, badge: activeOrdersCount },
              { id: 'wallet', label: t.appMode.tabWallet, icon: Wallet },
              { id: 'account', label: t.appMode.tabAccount, icon: UserIcon },
            ] as Array<{ id: AndroidTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }>
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive
                    ? 'text-[var(--gsm-coral)]'
                    : 'text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-4 h-[3px] rounded-b-full bg-[#F27457]"
                  />
                )}
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {tab.badge && tab.badge > 0 ? (
                    <span className="absolute -top-1.5 -end-2 min-w-[16px] h-4 px-1 rounded-full bg-[#F27457] text-[#1B1717] text-[9px] font-black flex items-center justify-center tabular-nums">
                      {tab.badge}
                    </span>
                  ) : null}
                </div>
                <span className="text-[10px] font-bold truncate max-w-full px-0.5">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Native Slide-Up Order Bottom Sheet */}
        <AnimatePresence>
          {activeOrderService && (
            <div className="fixed md:absolute inset-0 z-50 flex items-end justify-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveOrderService(null)}
                className="absolute inset-0 bg-black/70 backdrop-blur-xs"
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                className="relative w-full max-w-[440px] bg-[var(--gsm-surface)] border-t border-[var(--gsm-border-strong)] rounded-t-[26px] p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4 max-h-[85dvh] overflow-y-auto shadow-2xl"
              >
                <div className="w-10 h-1 rounded-full bg-[var(--gsm-border-strong)] mx-auto" />

                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[var(--gsm-teal)]">
                      {t.appMode.orderSheetTitle}
                    </div>
                    <h3 className="text-sm font-black text-[var(--gsm-ink)] mt-0.5 leading-snug">
                      {activeOrderService.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveOrderService(null)}
                    aria-label={t.common.close}
                    className="p-2 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Dynamic Order Inputs (same engine as storefront) */}
                {activeDynamicFields.length > 0 ? (
                  <div className="space-y-3">
                    <p className="text-[11px] font-bold text-[var(--gsm-teal)]">
                      {t.orderModal.customFieldsNote}
                    </p>
                    {activeDynamicFields.map((field, idx) => {
                      const val = fieldValues[field.key] ?? '';
                      const isLtrInput =
                        field.type === 'email' || field.type === 'tel' || field.type === 'number';
                      return (
                        <div key={`${field.key}-${idx}`}>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <label className="text-[11px] font-bold text-[var(--gsm-ink-sec)]">
                              {field.label}{' '}
                              {field.required && <span className="text-[var(--gsm-coral)]">*</span>}
                            </label>
                            <span
                              className={`text-[10px] font-bold ${
                                field.required
                                  ? 'text-[var(--gsm-coral)]'
                                  : 'text-[var(--gsm-ink-muted)]'
                              }`}
                            >
                              {field.required
                                ? t.orderModal.requiredBadge
                                : t.orderModal.optionalBadge}
                            </span>
                          </div>
                          {field.type === 'textarea' ? (
                            <textarea
                              rows={3}
                              maxLength={400}
                              placeholder={field.placeholder || ''}
                              value={val}
                              onChange={(e) => {
                                setFieldValues((prev) => ({
                                  ...prev,
                                  [field.key]: e.target.value,
                                }));
                                if (orderValidationError) setOrderValidationError('');
                              }}
                              className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3 text-xs text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                            />
                          ) : (
                            <input
                              type={field.type === 'number' ? 'text' : field.type}
                              inputMode={
                                field.type === 'number' || field.type === 'tel' ? 'tel' : undefined
                              }
                              dir={isLtrInput ? 'ltr' : undefined}
                              maxLength={400}
                              placeholder={field.placeholder || ''}
                              value={val}
                              onChange={(e) => {
                                setFieldValues((prev) => ({
                                  ...prev,
                                  [field.key]: e.target.value,
                                }));
                                if (orderValidationError) setOrderValidationError('');
                              }}
                              className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3.5 text-xs font-mono text-[var(--gsm-ink)] placeholder:font-sans focus:border-[#F27457] outline-none"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div>
                    <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1.5">
                      {t.orderModal.imeiLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={imeiInput}
                      onChange={(e) => {
                        setImeiInput(e.target.value);
                        if (orderValidationError) setOrderValidationError('');
                      }}
                      placeholder={t.orderModal.imeiPlaceholder}
                      className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-3 px-3.5 text-xs font-mono text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                    />
                  </div>
                )}

                {orderValidationError && (
                  <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                    {orderValidationError}
                  </p>
                )}

                {/* Price & Balance Breakdown */}
                {user && (
                  <div className="p-3 rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[var(--gsm-ink-muted)] font-bold">
                        {t.orderModal.serviceCost}
                      </span>
                      <span className="font-black font-mono tabular-nums text-[var(--gsm-ink)]">
                        {activeOrderService.price} {t.common.credits}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--gsm-ink-muted)] font-bold">
                        {t.orderModal.yourBalance}
                      </span>
                      <span className="font-black font-mono tabular-nums text-[var(--gsm-ink)]">
                        {Number(user.credits || 0).toFixed(2)} {t.common.credits}
                      </span>
                    </div>
                    <div className="h-px bg-[var(--gsm-border)]" />
                    <div className="flex justify-between font-black">
                      <span>{t.orderModal.finalBalance}</span>
                      <span
                        className={`font-mono tabular-nums ${
                          user.credits < activeOrderService.price
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-[var(--gsm-teal)]'
                        }`}
                      >
                        {(user.credits - activeOrderService.price).toFixed(2)} {t.common.credits}
                      </span>
                    </div>
                  </div>
                )}

                {user && user.credits < activeOrderService.price ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveOrderService(null);
                      setActiveTab('wallet');
                    }}
                    className="w-full py-3 rounded-xl bg-[#1C6360] text-[#F2FAFA] text-xs font-black"
                  >
                    {t.appMode.goToWalletToTopUp}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submittingOrder}
                    onClick={handleConfirmOrder}
                    className="w-full py-3.5 rounded-xl kafill-btn-coral text-xs disabled:opacity-50"
                  >
                    {submittingOrder ? t.common.loading : t.orderModal.submitBtn}
                  </button>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Android Install Guide Bottom Sheet */}
        <AnimatePresence>
          {installModalOpen && (
            <div className="fixed md:absolute inset-0 z-50 flex items-end justify-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setInstallModalOpen(false)}
                className="absolute inset-0 bg-black/70 backdrop-blur-xs"
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                className="relative w-full max-w-[440px] bg-[var(--gsm-surface)] border-t border-[var(--gsm-border-strong)] rounded-t-[26px] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4 shadow-2xl"
              >
                <div className="w-10 h-1 rounded-full bg-[var(--gsm-border-strong)] mx-auto" />

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F27457]/15 border border-[#F27457]/35 flex items-center justify-center shrink-0">
                      <Smartphone className="w-5 h-5 text-[var(--gsm-coral)]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-[var(--gsm-ink)]">
                        {t.appMode.installGuideTitle}
                      </h3>
                      <p className="text-[11px] text-[var(--gsm-ink-sec)] mt-0.5 leading-snug">
                        {t.appMode.installGuideSubtitle}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInstallModalOpen(false)}
                    className="p-2 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {isIOS ? (
                  <ol className="space-y-2 text-xs text-[var(--gsm-ink)] bg-[var(--gsm-bg)] p-3.5 rounded-2xl border border-[var(--gsm-border)]">
                    <li className="flex items-start gap-2">
                      <span className="font-black text-[var(--gsm-coral)]">1.</span>
                      <span className="flex items-center gap-1.5 flex-wrap">
                        {t.appMode.installGuideIosStep1} <Share className="w-3.5 h-3.5 inline text-[var(--gsm-teal)]" />
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-black text-[var(--gsm-coral)]">2.</span>
                      <span>{t.appMode.installGuideIosStep2}</span>
                    </li>
                  </ol>
                ) : isAndroid ? (
                  <ol className="space-y-2 text-xs text-[var(--gsm-ink)] bg-[var(--gsm-bg)] p-3.5 rounded-2xl border border-[var(--gsm-border)]">
                    <li className="flex items-start gap-2">
                      <span className="font-black text-[var(--gsm-coral)]">1.</span>
                      <span>{t.appMode.installGuideAndroidStep1}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-black text-[var(--gsm-coral)]">2.</span>
                      <span>{t.appMode.installGuideAndroidStep2}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-black text-[var(--gsm-coral)]">3.</span>
                      <span>{t.appMode.installGuideAndroidStep3}</span>
                    </li>
                  </ol>
                ) : (
                  <div className="space-y-2.5 text-xs text-[var(--gsm-ink)] bg-[var(--gsm-bg)] p-3.5 rounded-2xl border border-[var(--gsm-border)]">
                    <p className="leading-relaxed">{t.appMode.installGuideDesktopHint}</p>
                    <div className="pt-2 border-t border-[var(--gsm-border-soft)] space-y-1.5">
                      <li className="list-none flex items-start gap-2">
                        <span className="font-black text-[var(--gsm-coral)]">•</span>
                        <span>{t.appMode.installGuideAndroidStep1}</span>
                      </li>
                      <li className="list-none flex items-start gap-2">
                        <span className="font-black text-[var(--gsm-coral)]">•</span>
                        <span>{t.appMode.installGuideAndroidStep3}</span>
                      </li>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => copyText('app-url', appInstallUrl)}
                    className="flex-1 py-2.5 rounded-xl kafill-btn-ghost text-xs flex items-center justify-center gap-1.5"
                  >
                    {copiedId === 'app-url' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedId === 'app-url' ? t.common.copied : t.appMode.copyAppLink}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setInstallModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl kafill-btn-coral text-xs"
                  >
                    {t.common.close}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function MobileOrderStatus({ status, t }: { status: Order['status']; t: TranslationDict }) {
  const styles: Record<Order['status'], { cls: string; label: string; icon: React.ReactNode }> = {
    pending: {
      cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
      label: t.common.status.pending,
      icon: <Clock className="w-3 h-3" />,
    },
    processing: {
      cls: 'bg-[#1C6360]/20 text-[var(--gsm-teal)]',
      label: t.common.status.processing,
      icon: <RefreshCw className="w-3 h-3" />,
    },
    completed: {
      cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      label: t.common.status.completed,
      icon: <CheckCircle2 className="w-3 h-3" />,
    },
    failed: {
      cls: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
      label: t.common.status.failed,
      icon: <XCircle className="w-3 h-3" />,
    },
  };
  const item = styles[status] || styles.pending;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black ${item.cls}`}
    >
      {item.icon}
      <span>{item.label}</span>
    </span>
  );
}
