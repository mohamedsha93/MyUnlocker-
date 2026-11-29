import React from 'react';
import {
  Activity,
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Coins,
  Copy,
  CreditCard,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FolderPlus,
  Globe,
  LogIn,
  LogOut,
  Mail,
  Menu,
  MinusCircle,
  Moon,
  Package,
  Plus,
  PlusCircle,
  RefreshCw,
  Search,
  Server,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Tag,
  Trash2,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CategoryColor,
  GsmService,
  Order,
  ServiceCategoryDoc,
  ServiceOrderField,
  ServiceOrderFieldType,
  UserProfile,
} from '../lib/firebase';
import { Language, LANGUAGES, TranslationDict } from '../i18n/translations';

export interface CustomApiSourceSummary {
  id: string;
  companyName: string;
  serviceGroupName: string;
  apiType: 'dhru' | 'json';
  apiUrl: string;
  username: string;
  maskedKey: string;
  authMode: 'none' | 'bearer' | 'header' | 'query';
  authHeaderName: string;
  httpMethod: 'GET' | 'POST';
  orderUrl: string;
  profitMargin: number;
  lastServiceCount: number;
  createdAt: string;
}

export interface CustomApiFormState {
  companyName: string;
  serviceGroupName: string;
  categoryDescription: string;
  categoryColor: CategoryColor;
  apiType: 'dhru' | 'json';
  connectionString: string;
  apiUrl: string;
  username: string;
  apiKey: string;
  authMode: 'none' | 'bearer' | 'header' | 'query';
  authHeaderName: string;
  httpMethod: 'GET' | 'POST';
  orderUrl: string;
  profitMargin: number;
}

export interface AdminPortalProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationDict;
  isRtl: boolean;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  adminPortalPath: string;
  user: UserProfile | null;
  regForm: {
    firstName: string;
    lastName: string;
    email: string;
    countryCode: string;
    phone: string;
    password: string;
  };
  setRegForm: React.Dispatch<React.SetStateAction<AdminPortalProps['regForm']>>;
  authError: string;
  authBusy: boolean;
  handleLoginEmail: (e: React.FormEvent) => void;
  handleGoogleSignIn: () => void;
  forgotPasswordOpen: boolean;
  setForgotPasswordOpen: React.Dispatch<React.SetStateAction<boolean>>;
  resetPasswordSuccess: string;
  setResetPasswordSuccess: React.Dispatch<React.SetStateAction<string>>;
  handlePasswordReset: (e: React.FormEvent) => void;
  setAuthError: React.Dispatch<React.SetStateAction<string>>;
  handleLogout: () => void;
  navigateToStorefront: (target?: 'hero' | 'dashboard' | 'services') => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  desktopSidebarOpen: boolean;
  setDesktopSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  adminTab: 'overview' | 'users' | 'orders' | 'deposits' | 'services' | 'added-apis';
  setAdminTab: React.Dispatch<React.SetStateAction<'overview' | 'users' | 'orders' | 'deposits' | 'services' | 'added-apis'>>;
  adminNotice: { type: 'success' | 'error'; message: string } | null;
  setAdminNotice: React.Dispatch<React.SetStateAction<{ type: 'success' | 'error'; message: string } | null>>;
  allUsers: UserProfile[];
  adminOrders: Order[];
  deposits: any[];
  services: GsmService[];
  categories: ServiceCategoryDoc[];
  builtInCategories: readonly string[];
  categoryColorMap: Record<CategoryColor, { gradient: string; text: string; bg: string; border: string; dot: string }>;
  loadingAdminUsers: boolean;
  loadingAdminOrders: boolean;
  userSearch: string;
  setUserSearch: (v: string) => void;
  userRoleFilter: 'ALL' | 'user' | 'admin';
  setUserRoleFilter: (v: 'ALL' | 'user' | 'admin') => void;
  orderSearch: string;
  setOrderSearch: (v: string) => void;
  orderStatusFilter: 'ALL' | Order['status'];
  setOrderStatusFilter: (v: 'ALL' | Order['status']) => void;
  openTopUpModal: (target?: UserProfile | null, mode?: 'deposit' | 'deduction') => void;
  handleToggleUserRole: (u: UserProfile) => void;
  openOrderEditModal: (order: Order) => void;
  processDeposit: (deposit: any, action: 'approved' | 'rejected') => void;
  // Categories & Manual service
  newCategory: { name: string; description: string; color: CategoryColor };
  setNewCategory: React.Dispatch<React.SetStateAction<{ name: string; description: string; color: CategoryColor }>>;
  addingCategory: boolean;
  adminCategoryMsg: { type: 'success' | 'error'; message: string } | null;
  handleAddCategory: (e: React.FormEvent) => void;
  handleToggleCategoryStatus: (cat: ServiceCategoryDoc) => void;
  confirmDeleteCatId: string | null;
  setConfirmDeleteCatId: (id: string | null) => void;
  handleDeleteCategory: (cat: ServiceCategoryDoc) => void;
  newService: {
    name: string;
    price: number;
    category: string;
    groupName: string;
    deliveryTime: string;
    description: string;
    status: 'active' | 'inactive';
    customFields: ServiceOrderField[];
  };
  setNewService: React.Dispatch<React.SetStateAction<AdminPortalProps['newService']>>;
  editingServiceId: string | null;
  addingService: boolean;
  adminServiceMsg: string | null;
  handleAddService: (e: React.FormEvent) => void;
  startEditService: (srv: GsmService) => void;
  cancelEditService: () => void;
  handleToggleServiceStatus: (srv: GsmService) => void;
  confirmDeleteServiceId: string | null;
  setConfirmDeleteServiceId: (id: string | null) => void;
  handleDeleteService: (srv: GsmService) => void;
  // Custom Named External APIs
  customApiSourcesList: CustomApiSourceSummary[];
  customApiForm: CustomApiFormState;
  setCustomApiForm: React.Dispatch<React.SetStateAction<CustomApiFormState>>;
  handleCustomApiConnStrChange: (val: string) => void;
  showCustomApiKey: boolean;
  setShowCustomApiKey: React.Dispatch<React.SetStateAction<boolean>>;
  savingCustomApi: boolean;
  saveAndSyncCustomApiSource: (e: React.FormEvent) => void;
  loadingCustomApiActionId: string | null;
  customApiNotice: { type: 'success' | 'error'; message: string } | null;
  setCustomApiNotice: React.Dispatch<React.SetStateAction<{ type: 'success' | 'error'; message: string } | null>>;
  previewCustomApiSourceServices: (src: CustomApiSourceSummary) => void;
  resyncCustomApiSource: (src: CustomApiSourceSummary) => void;
  deleteCustomApiSource: (src: CustomApiSourceSummary) => void;
  previewCustomApiSource: CustomApiSourceSummary | null;
  setPreviewCustomApiSource: React.Dispatch<React.SetStateAction<CustomApiSourceSummary | null>>;
  previewCustomApiServices: GsmService[];
  previewCustomApiSearch: string;
  setPreviewCustomApiSearch: (v: string) => void;
  previewCustomApiLimit: number;
  setPreviewCustomApiLimit: React.Dispatch<React.SetStateAction<number>>;
  selectedCustomApiMap: Record<string, boolean>;
  toggleCustomApiServiceSelection: (serviceId: string) => void;
  setCustomApiServicesBatchSelection: (serviceIds: string[], selected: boolean) => void;
  clearAllCustomApiSelection: () => void;
  customApiGroupTargetMap: Record<string, string>;
  setGroupTargetCategory: (groupName: string, targetCategory: string) => void;
  customApiGroupFieldsMap: Record<string, ServiceOrderField[]>;
  setGroupCustomFields: (groupName: string, fields: ServiceOrderField[]) => void;
  applyCustomFieldsToAllGroups: (fields: ServiceOrderField[]) => void;
  customApiPreviewGroup: string;
  setCustomApiPreviewGroup: (grp: string) => void;
  customApiSelectionFilter: 'ALL' | 'selected' | 'unselected' | 'published';
  setCustomApiSelectionFilter: (f: 'ALL' | 'selected' | 'unselected' | 'published') => void;
  customApiWorkbenchMargin: number;
  setCustomApiWorkbenchMargin: (m: number) => void;
  publishingCustomApiServices: boolean;
  publishSelectedCustomApiServices: () => void;
  purgeProviderServices: (providerTag: string) => void;
  handleBulkDeleteServices: (targetServices: GsmService[]) => void;
  bulkDeletingServices: boolean;
  // Added APIs Explorer & Add New API Modal
  selectedAddedApiId: string | null;
  setSelectedAddedApiId: React.Dispatch<React.SetStateAction<string | null>>;
  addedApiServicesCache: Record<string, GsmService[]>;
  loadingAddedApiId: string | null;
  addedApiError: string | null;
  selectAddedApiSource: (apiId: string, forceRefresh?: boolean) => void;
  addNewApiModalOpen: boolean;
  setAddNewApiModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addNewApiModalError: string | null;
  setAddNewApiModalError: React.Dispatch<React.SetStateAction<string | null>>;
  saveNewApiFromModal: (e: React.FormEvent) => void;
  addedApiSelectedMap: Record<string, boolean>;
  toggleAddedApiServiceSelection: (serviceId: string) => void;
  setAddedApiServicesBatchSelection: (serviceIds: string[], selected: boolean) => void;
  clearAllAddedApiSelection: () => void;
  addedApiGroupTargetMap: Record<string, string>;
  setAddedApiGroupTarget: (groupName: string, targetCategory: string) => void;
  addedApiGroupFieldsMap: Record<string, ServiceOrderField[]>;
  setAddedApiGroupFields: (groupName: string, fields: ServiceOrderField[]) => void;
  applyAddedApiFieldsToAllGroups: (fields: ServiceOrderField[], targetGroupNames?: string[]) => void;
  addedApiPublishMargin: number;
  setAddedApiPublishMargin: (m: number) => void;
  publishingAddedApiServices: boolean;
  publishSelectedAddedApiServices: () => void;
  unpublishingAddedApiServices: boolean;
  unpublishAddedApiServices: (targetServices: GsmService[]) => void;
  // DHRU / RegionUnlocker
  liveDhruServices: GsmService[];
  loadingDhru: boolean;
  dhruStatus: {
    configured: boolean;
    apiUrl?: string;
    username?: string;
    maskedKey?: string;
    source?: string;
    error?: string;
    accountInfo?: { credit?: string; currency?: string; mail?: string } | null;
  } | null;
  dhruForm: { connectionString: string; apiUrl: string; username: string; apiKey: string };
  setDhruForm: React.Dispatch<React.SetStateAction<{ connectionString: string; apiUrl: string; username: string; apiKey: string }>>;
  handleDhruConnectionStringChange: (v: string) => void;
  showDhruKey: boolean;
  setShowDhruKey: React.Dispatch<React.SetStateAction<boolean>>;
  savingDhruConfig: boolean;
  saveAndTestDhruConfig: (e: React.FormEvent) => void;
  disconnectDhruServer: () => void;
  syncingDhruServices: boolean;
  applyingDhruMargin: boolean;
  dhruSyncResult: { type: 'success' | 'error'; message: string } | null;
  dhruProfitMargin: number;
  setDhruProfitMargin: (v: number) => void;
  hasSavedDhru: boolean;
  fetchDhruLive: () => void;
  applyDhruProfitMarginToSavedServices: () => void;
  syncServicesFromDhru: () => void;
  showLiveDhruCatalog: boolean;
  setShowLiveDhruCatalog: React.Dispatch<React.SetStateAction<boolean>>;
  dhruSearch: string;
  setDhruSearch: (v: string) => void;
  dhruLimit: number;
  setDhruLimit: React.Dispatch<React.SetStateAction<number>>;
  // Saved services table filters
  isCustomApiService: (s: GsmService) => boolean;
  adminServiceFilter: 'ALL' | 'manual' | 'dhru' | 'custom_api';
  setAdminServiceFilter: (v: 'ALL' | 'manual' | 'dhru' | 'custom_api') => void;
  adminServiceCategoryFilter: string;
  setAdminServiceCategoryFilter: (v: string) => void;
  adminServiceSearch: string;
  setAdminServiceSearch: (v: string) => void;
  adminServiceLimit: number;
  setAdminServiceLimit: React.Dispatch<React.SetStateAction<number>>;
  // Modals
  topUpModalOpen: boolean;
  setTopUpModalOpen: (v: boolean) => void;
  topUpTargetUser: UserProfile | null;
  setTopUpTargetUser: (u: UserProfile | null) => void;
  topUpMode: 'deposit' | 'deduction';
  setTopUpMode: (m: 'deposit' | 'deduction') => void;
  topUpAmount: number;
  setTopUpAmount: (v: number) => void;
  topUpNote: string;
  setTopUpNote: (v: string) => void;
  topUpSubmitting: boolean;
  handleAdminTopUp: (e: React.FormEvent) => void;
  editingOrder: Order | null;
  setEditingOrder: (o: Order | null) => void;
  editOrderStatus: Order['status'];
  setEditOrderStatus: (s: Order['status']) => void;
  editOrderResult: string;
  setEditOrderResult: (v: string) => void;
  refundOnFail: boolean;
  setRefundOnFail: (v: boolean) => void;
  updatingOrder: boolean;
  handleAdminUpdateOrder: (e: React.FormEvent) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = (props) => {
  const {
    lang,
    setLang,
    t,
    isRtl,
    theme,
    toggleTheme,
    adminPortalPath,
    user,
    regForm,
    setRegForm,
    authError,
    authBusy,
    handleLoginEmail,
    handleGoogleSignIn,
    forgotPasswordOpen,
    setForgotPasswordOpen,
    resetPasswordSuccess,
    setResetPasswordSuccess,
    handlePasswordReset,
    setAuthError,
    handleLogout,
    navigateToStorefront,
    mobileMenuOpen,
    setMobileMenuOpen,
    desktopSidebarOpen,
    setDesktopSidebarOpen,
    adminTab,
    setAdminTab,
    adminNotice,
    setAdminNotice,
    allUsers,
    adminOrders,
    deposits,
    services,
    categories,
    builtInCategories,
    categoryColorMap,
    loadingAdminUsers,
    loadingAdminOrders,
    userSearch,
    setUserSearch,
    userRoleFilter,
    setUserRoleFilter,
    orderSearch,
    setOrderSearch,
    orderStatusFilter,
    setOrderStatusFilter,
    openTopUpModal,
    handleToggleUserRole,
    openOrderEditModal,
    processDeposit,
    newCategory,
    setNewCategory,
    addingCategory,
    adminCategoryMsg,
    handleAddCategory,
    handleToggleCategoryStatus,
    confirmDeleteCatId,
    setConfirmDeleteCatId,
    handleDeleteCategory,
    newService,
    setNewService,
    editingServiceId,
    addingService,
    adminServiceMsg,
    handleAddService,
    startEditService,
    cancelEditService,
    handleToggleServiceStatus,
    confirmDeleteServiceId,
    setConfirmDeleteServiceId,
    handleDeleteService,
    customApiSourcesList,
    customApiForm,
    setCustomApiForm,
    handleCustomApiConnStrChange,
    showCustomApiKey,
    setShowCustomApiKey,
    savingCustomApi,
    saveAndSyncCustomApiSource,
    loadingCustomApiActionId,
    customApiNotice,
    setCustomApiNotice,
    previewCustomApiSourceServices,
    resyncCustomApiSource,
    deleteCustomApiSource,
    previewCustomApiSource,
    setPreviewCustomApiSource,
    previewCustomApiServices,
    previewCustomApiSearch,
    setPreviewCustomApiSearch,
    previewCustomApiLimit,
    setPreviewCustomApiLimit,
    selectedCustomApiMap,
    toggleCustomApiServiceSelection,
    setCustomApiServicesBatchSelection,
    clearAllCustomApiSelection,
    customApiGroupTargetMap,
    setGroupTargetCategory,
    customApiGroupFieldsMap,
    setGroupCustomFields,
    applyCustomFieldsToAllGroups,
    customApiPreviewGroup,
    setCustomApiPreviewGroup,
    customApiSelectionFilter,
    setCustomApiSelectionFilter,
    customApiWorkbenchMargin,
    setCustomApiWorkbenchMargin,
    publishingCustomApiServices,
    publishSelectedCustomApiServices,
    purgeProviderServices,
    handleBulkDeleteServices,
    bulkDeletingServices,
    selectedAddedApiId,
    setSelectedAddedApiId,
    addedApiServicesCache,
    loadingAddedApiId,
    addedApiError,
    selectAddedApiSource,
    addNewApiModalOpen,
    setAddNewApiModalOpen,
    addNewApiModalError,
    setAddNewApiModalError,
    saveNewApiFromModal,
    addedApiSelectedMap,
    toggleAddedApiServiceSelection,
    setAddedApiServicesBatchSelection,
    clearAllAddedApiSelection,
    addedApiGroupTargetMap,
    setAddedApiGroupTarget,
    addedApiGroupFieldsMap,
    setAddedApiGroupFields,
    applyAddedApiFieldsToAllGroups,
    addedApiPublishMargin,
    setAddedApiPublishMargin,
    publishingAddedApiServices,
    publishSelectedAddedApiServices,
    unpublishingAddedApiServices,
    unpublishAddedApiServices,
    liveDhruServices,
    loadingDhru,
    dhruStatus,
    dhruForm,
    setDhruForm,
    handleDhruConnectionStringChange,
    showDhruKey,
    setShowDhruKey,
    savingDhruConfig,
    saveAndTestDhruConfig,
    disconnectDhruServer,
    syncingDhruServices,
    applyingDhruMargin,
    dhruSyncResult,
    dhruProfitMargin,
    setDhruProfitMargin,
    hasSavedDhru,
    fetchDhruLive,
    applyDhruProfitMarginToSavedServices,
    syncServicesFromDhru,
    showLiveDhruCatalog,
    setShowLiveDhruCatalog,
    dhruSearch,
    setDhruSearch,
    dhruLimit,
    setDhruLimit,
    isCustomApiService,
    adminServiceFilter,
    setAdminServiceFilter,
    adminServiceCategoryFilter,
    setAdminServiceCategoryFilter,
    adminServiceSearch,
    setAdminServiceSearch,
    adminServiceLimit,
    setAdminServiceLimit,
    topUpModalOpen,
    setTopUpModalOpen,
    topUpTargetUser,
    setTopUpTargetUser,
    topUpMode,
    setTopUpMode,
    topUpAmount,
    setTopUpAmount,
    topUpNote,
    setTopUpNote,
    topUpSubmitting,
    handleAdminTopUp,
    editingOrder,
    setEditingOrder,
    editOrderStatus,
    setEditOrderStatus,
    editOrderResult,
    setEditOrderResult,
    refundOnFail,
    setRefundOnFail,
    updatingOrder,
    handleAdminUpdateOrder,
  } = props;

  const [confirmDeleteSourceId, setConfirmDeleteSourceId] = React.useState<string | null>(null);
  const [confirmPurgeProviderTag, setConfirmPurgeProviderTag] = React.useState<string | null>(null);
  const [confirmBulkDeleteSaved, setConfirmBulkDeleteSaved] = React.useState<boolean>(false);
  const [copiedPrivateUrl, setCopiedPrivateUrl] = React.useState<boolean>(false);
  const [addedApiServicesSearch, setAddedApiServicesSearch] = React.useState<string>('');
  const [addedApiGroupFilter, setAddedApiGroupFilter] = React.useState<string>('ALL');
  const [addedApiSelectionFilter, setAddedApiSelectionFilter] = React.useState<'ALL' | 'selected' | 'unselected' | 'published'>('ALL');
  const [editingAddedApiTemplateGroup, setEditingAddedApiTemplateGroup] = React.useState<string | null>(null);
  const [addedApiTableLimit, setAddedApiTableLimit] = React.useState<number>(50);
  const [confirmDeleteAddedApiId, setConfirmDeleteAddedApiId] = React.useState<string | null>(null);
  const [confirmUnpublishAddedApiId, setConfirmUnpublishAddedApiId] = React.useState<string | null>(null);
  const [confirmUnpublishSelectedAddedApi, setConfirmUnpublishSelectedAddedApi] = React.useState<boolean>(false);
  const [apiComboboxOpen, setApiComboboxOpen] = React.useState<boolean>(false);
  const [apiComboboxQuery, setApiComboboxQuery] = React.useState<string>('');
  const apiComboboxRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!apiComboboxOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (apiComboboxRef.current && !apiComboboxRef.current.contains(event.target as Node)) {
        setApiComboboxOpen(false);
        setApiComboboxQuery('');
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setApiComboboxOpen(false);
        setApiComboboxQuery('');
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [apiComboboxOpen]);

  // CASE A: Unauthenticated -> Dedicated Admin Gate Login Page (Private Route)
  if (!user) {
    return (
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="min-h-screen w-full max-w-full overflow-x-clip bg-[var(--gsm-admin-bg)] text-[var(--gsm-ink)] font-sans flex flex-col justify-between p-4 sm:p-6 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[min(92vw,560px)] h-[280px] rounded-full bg-[#F27457]/[0.12] blur-[120px]"
        />

        {/* Minimal Command Top Strip */}
        <header className="max-w-5xl w-full mx-auto flex items-center justify-between gap-2 sm:gap-3 relative z-10 min-w-0">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="bg-[#F27457] p-2 rounded-xl shadow-lg shadow-[#F27457]/25 shrink-0">
              <Shield className="w-5 h-5 text-[#1B1717]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-black tracking-tight text-[var(--gsm-ink)] truncate">
                GSM <span className="text-[var(--gsm-coral)]">ADMIN</span>
              </div>
              <div className="text-[10px] font-mono text-[var(--gsm-teal)] truncate">PRIVATE GATE</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDefault}
              aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDefault}
              className="inline-flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#F27457]/50 text-xs font-bold text-[var(--gsm-ink)] transition-colors whitespace-nowrap"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[var(--gsm-coral)]" />
                  <span className="hidden sm:inline">{t.nav.themeLight}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
                  <span className="hidden sm:inline">{t.nav.themeDefault}</span>
                </>
              )}
            </button>
            <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)]">
              <Globe className="w-3.5 h-3.5 text-[var(--gsm-teal)] shrink-0" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
                aria-label={t.nav.languageLabel}
                className="bg-transparent text-xs font-bold text-[var(--gsm-ink)] outline-none cursor-pointer max-w-[68px] sm:max-w-none"
              >
                {LANGUAGES.map((item) => (
                  <option key={item.code} value={item.code} className="bg-[var(--gsm-surface)] text-[var(--gsm-ink)]">
                    {item.nativeName}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => navigateToStorefront('hero')}
              title={t.admin.backToStorefront}
              className="kafill-btn-ghost px-2.5 sm:px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{t.admin.backToStorefront}</span>
            </button>
          </div>
        </header>

        {/* Centered Admin Gate Auth Card */}
        <main className="max-w-md w-full mx-auto my-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="bento-card border-[#F27457]/30 shadow-2xl space-y-6"
          >
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F27457]/15 border border-[#F27457]/35 text-[var(--gsm-coral)] text-[11px] font-black">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t.admin.portalBadge}</span>
              </div>
              <h1 className="text-2xl font-black text-[var(--gsm-ink)]">{t.admin.adminGateTitle}</h1>
              <p className="text-xs text-[var(--gsm-ink-sec)] leading-relaxed">{t.admin.adminGateSubtitle}</p>
            </div>

            {forgotPasswordOpen ? (
              <form onSubmit={handlePasswordReset} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.auth.email}</label>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={regForm.email}
                    onChange={(e) => setRegForm((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] outline-none focus:border-[#F27457] transition-colors"
                  />
                </div>

                {authError && (
                  <p className="text-rose-600 dark:text-rose-400 text-xs font-bold text-center">{authError}</p>
                )}

                {resetPasswordSuccess && (
                  <div className="p-3 rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{resetPasswordSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full kafill-btn-coral py-3.5 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Mail className="w-4 h-4" />
                  <span>{authBusy ? t.auth.sendingResetBtn : t.auth.sendResetBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setForgotPasswordOpen(false);
                    setResetPasswordSuccess('');
                    setAuthError('');
                  }}
                  className="w-full text-center text-xs font-bold text-[var(--gsm-teal)] hover:text-[var(--gsm-coral)] pt-1"
                >
                  {t.auth.backToLogin}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLoginEmail} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.auth.email}</label>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={regForm.email}
                    onChange={(e) => setRegForm((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] outline-none focus:border-[#F27457] transition-colors"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label className="block text-xs font-bold text-[var(--gsm-ink-sec)]">{t.auth.password}</label>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError('');
                        setResetPasswordSuccess('');
                        setForgotPasswordOpen(true);
                      }}
                      className="text-xs font-bold text-[var(--gsm-coral)] hover:underline"
                    >
                      {t.auth.forgotPasswordLink}
                    </button>
                  </div>
                  <input
                    type="password"
                    required
                    autoComplete="current-password"
                    value={regForm.password}
                    onChange={(e) => setRegForm((prev) => ({ ...prev, password: e.target.value }))}
                    className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] outline-none focus:border-[#F27457] transition-colors"
                  />
                </div>

                {authError && <p className="text-rose-600 dark:text-rose-400 text-xs font-bold text-center">{authError}</p>}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full kafill-btn-coral py-3.5 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{t.auth.loginBtn}</span>
                </button>
              </form>
            )}

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--gsm-border)]" />
              </div>
              <div className="relative flex justify-center text-xs font-bold">
                <span className="bg-[var(--gsm-surface)] px-3 text-[var(--gsm-ink-muted)]">{t.auth.orVia}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={authBusy}
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-3 kafill-btn-ghost py-3 text-sm disabled:opacity-60"
            >
              <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
              <span>{t.auth.googleBtn}</span>
            </button>

            <div className="p-3 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[11px] text-[var(--gsm-teal)] text-center font-bold">
              {t.admin.adminGateOnlyNote}
            </div>
          </motion.div>
        </main>

        <footer className="text-center text-[11px] font-mono text-[var(--gsm-ink-muted)] relative z-10">
          {t.admin.portalTitle} · PRIVATE GATE
        </footer>
      </div>
    );
  }

  // CASE B: Signed in as Regular Customer (role !== 'admin') -> Strict Admin Access Denied
  if (user.role !== 'admin') {
    return (
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="min-h-screen bg-[var(--gsm-admin-bg)] text-[var(--gsm-ink)] font-sans flex items-center justify-center p-4"
      >
        <div className="max-w-md w-full bento-card border-rose-500/35 text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <Shield className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-mono text-rose-700 dark:text-rose-300">403 · RESTRICTED</div>
            <h1 className="text-2xl font-black text-[var(--gsm-ink)]">{t.admin.accessDeniedTitle}</h1>
            <p className="text-sm text-[var(--gsm-ink-sec)] leading-relaxed">{t.admin.accessDeniedDesc}</p>
            <div className="text-xs font-mono text-[var(--gsm-ink-muted)] pt-1">{user.email}</div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleLogout}
              className="flex-1 kafill-btn-coral py-3 text-sm inline-flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.admin.switchAccountBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateToStorefront('dashboard')}
              className="flex-1 kafill-btn-ghost py-3 text-sm inline-flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{t.admin.backToStorefront}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // CASE C: Authenticated Admin Control Center (100% isolated from Customer UI)
  const usersById = new Map<string, UserProfile>();
  allUsers.forEach((u) => usersById.set(u.uid, u));

  const orderStatsByUser = new Map<string, { count: number; spent: number }>();
  adminOrders.forEach((o) => {
    const prev = orderStatsByUser.get(o.userId) || { count: 0, spent: 0 };
    orderStatsByUser.set(o.userId, {
      count: prev.count + 1,
      spent: prev.spent + (Number(o.cost) || 0),
    });
  });

  const pendingDepositsCount = deposits.filter((d) => d.status === 'pending').length;
  const pendingOrdersCount = adminOrders.filter((o) => o.status === 'pending' || o.status === 'processing').length;
  const completedOrdersCount = adminOrders.filter((o) => o.status === 'completed').length;
  const failedOrdersCount = adminOrders.filter((o) => o.status === 'failed').length;
  const totalUserCredits = allUsers.reduce((sum, u) => sum + (Number(u.credits) || 0), 0);
  const totalOrdersRevenue = adminOrders
    .filter((o) => o.status !== 'failed')
    .reduce((sum, o) => sum + (Number(o.cost) || 0), 0);

  const filteredUsers = allUsers.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (u.displayName || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q) ||
      (u.phoneNumber || '').toLowerCase().includes(q) ||
      (u.uid || '').toLowerCase().includes(q);
    const matchesRole = userRoleFilter === 'ALL' || u.role === userRoleFilter;
    return matchesSearch && matchesRole;
  });

  const filteredAdminOrders = adminOrders.filter((o) => {
    const owner = usersById.get(o.userId);
    const q = orderSearch.trim().toLowerCase();
    const matchesCustomInputs = Array.isArray(o.customInputs)
      ? o.customInputs.some(
          (ci) =>
            (ci.value || '').toLowerCase().includes(q) ||
            (ci.label || '').toLowerCase().includes(q)
        )
      : false;
    const matchesSearch =
      !q ||
      (o.serviceName || '').toLowerCase().includes(q) ||
      (o.imei || '').toLowerCase().includes(q) ||
      matchesCustomInputs ||
      (o.id || '').toLowerCase().includes(q) ||
      (o.userEmail || owner?.email || '').toLowerCase().includes(q) ||
      (owner?.displayName || '').toLowerCase().includes(q);
    const matchesStatus = orderStatusFilter === 'ALL' || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatOrderDate = (ts: any) => {
    if (!ts) return '---';
    if (typeof ts?.toDate === 'function') {
      return ts.toDate().toLocaleString('en-GB', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    return '---';
  };

  const orderStatusMeta: Record<Order['status'], { label: string; colorClass: string; badgeClass: string }> = {
    pending: {
      label: t.common.status.pending,
      colorClass: 'text-[var(--gsm-coral)]',
      badgeClass: 'bg-[#F27457]/15 text-[var(--gsm-coral)] border border-[#F27457]/30',
    },
    processing: {
      label: t.common.status.processing,
      colorClass: 'text-[var(--gsm-teal)]',
      badgeClass: 'bg-[#1C6360]/12 dark:bg-[#1C6360]/25 text-[var(--gsm-teal)] border border-[#1C6360]/30 dark:border-[#A0CDCD]/30',
    },
    completed: {
      label: t.common.status.completed,
      colorClass: 'text-emerald-600 dark:text-emerald-400',
      badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30',
    },
    failed: {
      label: t.common.status.failed,
      colorClass: 'text-rose-600 dark:text-rose-400',
      badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30',
    },
  };

  const adminNavItems: Array<{ id: typeof adminTab; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: t.admin.tabOverview, icon: <Activity className="w-4 h-4" /> },
    { id: 'users', label: t.admin.tabUsers(allUsers.length), icon: <Users className="w-4 h-4" /> },
    { id: 'orders', label: t.admin.tabOrders(adminOrders.length), icon: <Package className="w-4 h-4" /> },
    { id: 'deposits', label: t.admin.tabDeposits(pendingDepositsCount), icon: <CreditCard className="w-4 h-4" /> },
    { id: 'services', label: t.admin.tabServices(services.length), icon: <Server className="w-4 h-4" /> },
    { id: 'added-apis', label: t.admin.tabAddedApis, icon: <Code2 className="w-4 h-4" /> },
  ];

  // Filter saved services in tab 5
  const adminFilteredServices = services.filter((s) => {
    const isCustom = isCustomApiService(s);
    const isDhru = !isCustom && (s.provider === 'dhru' || String(s.id).startsWith('dhru_'));
    const isLegacyUb = !isCustom && !isDhru && (s.provider === 'unlockbase' || String(s.id).startsWith('ub_'));
    if (isLegacyUb) return false;
    if (adminServiceFilter === 'manual' && (isCustom || isDhru)) return false;
    if (adminServiceFilter === 'dhru' && !isDhru) return false;
    if (adminServiceFilter === 'custom_api' && !isCustom) return false;
    if (adminServiceCategoryFilter !== 'ALL' && s.category !== adminServiceCategoryFilter) return false;
    const q = adminServiceSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (s.name || '').toLowerCase().includes(q) ||
      (s.category || '').toLowerCase().includes(q) ||
      (s.groupName || '').toLowerCase().includes(q) ||
      (s.description || '').toLowerCase().includes(q)
    );
  });

  const allSelectableCategories = Array.from(
    new Set([...builtInCategories, ...categories.map((c) => c.name)])
  );

  const dhruBasePriceById = new Map<string, number>();
  const dhruBasePriceByApiId = new Map<string, number>();
  liveDhruServices.forEach((ds) => {
    const orig = Number(ds.basePrice ?? ds.price ?? 0);
    dhruBasePriceById.set(ds.id, orig);
    if (ds.apiId) dhruBasePriceByApiId.set(String(ds.apiId), orig);
  });

  const filteredLiveDhru = liveDhruServices.filter((ds) => {
    const q = dhruSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (ds.name || '').toLowerCase().includes(q) ||
      (ds.groupName || '').toLowerCase().includes(q) ||
      (ds.category || '').toLowerCase().includes(q) ||
      String(ds.apiId || '').toLowerCase().includes(q)
    );
  });

  const savedServiceIdsSet = new Set(services.map((s) => s.id));
  const connectedCustomSourceIds = new Set(customApiSourcesList.map((s) => s.id));

  // Detect any custom_* services saved in Firestore whose API source is NOT in customApiSourcesList (e.g. deleted earlier)
  const orphanedCustomProvidersMap = new Map<string, { count: number; categories: Set<string> }>();
  services.forEach((s) => {
    const prov = String(s.provider || '');
    const idPrefixMatch = String(s.id).match(/^capi_([a-zA-Z0-9_-]+?)_/);
    const derivedSourceId = prov.startsWith('custom_')
      ? prov.replace(/^custom_/, '')
      : idPrefixMatch
      ? idPrefixMatch[1]
      : '';
    if (!derivedSourceId) return;
    if (connectedCustomSourceIds.has(derivedSourceId)) return;
    const providerKey = prov.startsWith('custom_') ? prov : `custom_${derivedSourceId}`;
    const entry = orphanedCustomProvidersMap.get(providerKey) || { count: 0, categories: new Set<string>() };
    entry.count += 1;
    if (s.category) entry.categories.add(s.category);
    orphanedCustomProvidersMap.set(providerKey, entry);
  });
  const orphanedCustomProviders = Array.from(orphanedCustomProvidersMap.entries()).map(([providerTag, info]) => ({
    providerTag,
    count: info.count,
    categories: Array.from(info.categories),
  }));

  // Compute distinct provider groups inside the Custom API Workbench
  const customApiWorkbenchGroups = (() => {
    const map = new Map<string, { name: string; total: number; selected: number; published: number }>();
    const fallbackName = previewCustomApiSource?.serviceGroupName || 'General';
    previewCustomApiServices.forEach((cs) => {
      const grp = (cs.groupName || fallbackName).trim();
      const entry = map.get(grp) || { name: grp, total: 0, selected: 0, published: 0 };
      entry.total += 1;
      if (selectedCustomApiMap[cs.id]) entry.selected += 1;
      if (savedServiceIdsSet.has(cs.id)) entry.published += 1;
      map.set(grp, entry);
    });
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  })();

  const selectedCustomApiTotalCount = previewCustomApiServices.reduce(
    (acc, cs) => acc + (selectedCustomApiMap[cs.id] ? 1 : 0),
    0
  );

  const filteredPreviewCustomApi = previewCustomApiServices.filter((cs) => {
    const grp = (cs.groupName || previewCustomApiSource?.serviceGroupName || 'General').trim();
    if (customApiPreviewGroup !== 'ALL' && grp !== customApiPreviewGroup) return false;
    const isSel = Boolean(selectedCustomApiMap[cs.id]);
    const isPub = savedServiceIdsSet.has(cs.id);
    if (customApiSelectionFilter === 'selected' && !isSel) return false;
    if (customApiSelectionFilter === 'unselected' && isSel) return false;
    if (customApiSelectionFilter === 'published' && !isPub) return false;
    const q = previewCustomApiSearch.trim().toLowerCase();
    if (!q) return true;
    const mappedTarget = (customApiGroupTargetMap[grp] || '').toLowerCase();
    return (
      (cs.name || '').toLowerCase().includes(q) ||
      grp.toLowerCase().includes(q) ||
      mappedTarget.includes(q) ||
      String(cs.apiId || '').toLowerCase().includes(q)
    );
  });

  type AddedApiListEntry = {
    id: string;
    companyName: string;
    serviceGroupName: string;
    apiType: 'dhru' | 'json';
    apiUrl: string;
    maskedKey: string;
    profitMargin: number;
    totalCount: number;
    isPrimaryDhru: boolean;
    rawSource?: CustomApiSourceSummary;
  };

  const deriveHostCompanyLabel = (rawUrl?: string) => {
    if (!rawUrl) return 'DHRU Fusion';
    try {
      const host = new URL(rawUrl).hostname.replace(/^www\./, '');
      return host || 'DHRU Fusion';
    } catch {
      return 'DHRU Fusion';
    }
  };

  const addedApisEntries: AddedApiListEntry[] = [
    ...(dhruStatus?.configured
      ? [
          {
            id: '__primary_dhru__',
            companyName: deriveHostCompanyLabel(dhruStatus.apiUrl),
            serviceGroupName: dhruStatus.username || t.admin.apiPrimaryDhruBadge,
            apiType: 'dhru' as const,
            apiUrl: dhruStatus.apiUrl || '',
            maskedKey: dhruStatus.maskedKey || '',
            profitMargin: dhruProfitMargin,
            totalCount: liveDhruServices.length,
            isPrimaryDhru: true,
          },
        ]
      : []),
    ...customApiSourcesList.map((src) => ({
      id: src.id,
      companyName: src.companyName || src.serviceGroupName || deriveHostCompanyLabel(src.apiUrl),
      serviceGroupName: src.serviceGroupName,
      apiType: src.apiType,
      apiUrl: src.apiUrl,
      maskedKey: src.maskedKey,
      profitMargin: src.profitMargin,
      totalCount: addedApiServicesCache[src.id]?.length ?? src.lastServiceCount ?? 0,
      isPrimaryDhru: false,
      rawSource: src,
    })),
  ];

  const selectedAddedApiEntry = addedApisEntries.find((entry) => entry.id === selectedAddedApiId) || null;
  const rawSelectedAddedApiServices: GsmService[] =
    selectedAddedApiId === '__primary_dhru__'
      ? liveDhruServices
      : selectedAddedApiId
      ? addedApiServicesCache[selectedAddedApiId] || []
      : [];

  const addedApiFallbackGroup = selectedAddedApiEntry?.isPrimaryDhru
    ? 'General'
    : selectedAddedApiEntry?.serviceGroupName || 'General';

  const addedApiSelectedTotalCount = rawSelectedAddedApiServices.reduce(
    (acc, s) => acc + (addedApiSelectedMap[s.id] ? 1 : 0),
    0
  );

  const addedApiGroupStats = (() => {
    const map = new Map<string, { name: string; total: number; selected: number; published: number }>();
    rawSelectedAddedApiServices.forEach((s) => {
      const grp = (s.groupName || addedApiFallbackGroup).trim();
      const item = map.get(grp) || { name: grp, total: 0, selected: 0, published: 0 };
      item.total += 1;
      if (addedApiSelectedMap[s.id]) item.selected += 1;
      if (savedServiceIdsSet.has(s.id)) item.published += 1;
      map.set(grp, item);
    });
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  })();

  const selectedAddedApiGroups = addedApiGroupStats.filter((g) => g.selected > 0);
  const selectedPublishedAddedApiServices = rawSelectedAddedApiServices.filter(
    (s) => Boolean(addedApiSelectedMap[s.id]) && savedServiceIdsSet.has(s.id)
  );

  const filteredAddedApiServices = rawSelectedAddedApiServices.filter((s) => {
    const grp = (s.groupName || addedApiFallbackGroup).trim();
    if (addedApiGroupFilter !== 'ALL' && grp !== addedApiGroupFilter) return false;
    const isSel = Boolean(addedApiSelectedMap[s.id]);
    const isPub = savedServiceIdsSet.has(s.id);
    if (addedApiSelectionFilter === 'selected' && !isSel) return false;
    if (addedApiSelectionFilter === 'unselected' && isSel) return false;
    if (addedApiSelectionFilter === 'published' && !isPub) return false;
    const q = addedApiServicesSearch.trim().toLowerCase();
    if (!q) return true;
    const targetName = (addedApiGroupTargetMap[grp] || '').toLowerCase();
    return (
      (s.name || '').toLowerCase().includes(q) ||
      grp.toLowerCase().includes(q) ||
      targetName.includes(q) ||
      (s.description || '').toLowerCase().includes(q) ||
      String(s.apiId || s.id || '').toLowerCase().includes(q)
    );
  });

  const openAddNewApiModal = () => {
    setAddNewApiModalError(null);
    setCustomApiForm((prev) => ({
      ...prev,
      companyName: '',
      serviceGroupName: '',
      categoryDescription: '',
      connectionString: '',
      apiUrl: '',
      username: '',
      apiKey: '',
      orderUrl: '',
    }));
    setAddNewApiModalOpen(true);
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen w-full max-w-full overflow-x-clip bg-[var(--gsm-admin-bg)] text-[var(--gsm-ink)] font-sans selection:bg-[#F27457]/30 selection:text-[var(--gsm-ink)] flex"
    >
      {/* Dedicated Admin Desktop Sidebar */}
      {desktopSidebarOpen && (
        <aside className="hidden lg:flex flex-col w-68 shrink-0 bg-[var(--gsm-surface-alt)] border-e border-[#F27457]/20 sticky top-0 h-screen overflow-y-auto shadow-[8px_0_32px_-12px_rgba(15,23,42,0.12)] dark:shadow-[8px_0_32px_-12px_rgba(0,0,0,0.75)]">
          <div className="p-5 border-b border-[var(--gsm-border)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="bg-[#F27457] p-2 rounded-xl shadow-lg shadow-[#F27457]/25">
                <Shield className="w-5 h-5 text-[#1B1717]" />
              </div>
              <div>
                <span className="text-base font-black text-[var(--gsm-ink)] tracking-tight block">
                  GSM <span className="text-[var(--gsm-coral)]">ADMIN</span>
                </span>
                <span className="text-[10px] font-mono text-[var(--gsm-teal)] truncate max-w-[140px] block" dir="ltr">
                  {adminPortalPath}
                </span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-[#F27457]/15 border border-[#F27457]/30 text-[10px] font-mono font-bold text-[var(--gsm-coral)]">
              ROOT
            </span>
          </div>

          <div className="p-4 flex flex-col gap-5 flex-1">
            {/* Admin Identity Box (Operations Only — No Storefront Balance) */}
            <div className="p-4 rounded-2xl bg-[var(--gsm-admin-bg)] border border-[#F27457]/25 space-y-2">
              <div className="text-[10px] font-black uppercase tracking-wider text-[var(--gsm-coral)]">
                {t.admin.adminSessionLabel}
              </div>
              <div className="text-sm font-bold text-[var(--gsm-ink)] truncate">{user.displayName || t.common.adminRole}</div>
              <div className="text-[11px] font-mono text-[var(--gsm-ink-muted)] truncate">{user.email}</div>
            </div>

            {/* Admin Operations Navigation */}
            <div>
              <div className="text-[11px] font-bold text-[var(--gsm-ink-muted)] mb-2 px-2">{t.admin.navSectionTitle}</div>
              <div className="space-y-1.5">
                {adminNavItems.map((item) => {
                  const active = adminTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAdminTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                        active
                          ? 'bg-[#F27457] text-[#1B1717] border-[#F27457] shadow-md shadow-[#F27457]/20'
                          : 'text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)] hover:bg-[var(--gsm-surface)] border-transparent'
                      }`}
                    >
                      {item.icon}
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Admin Operations Shortcut */}
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => openTopUpModal(null, 'deposit')}
                className="w-full py-2.5 px-3 rounded-xl bg-[#1C6360]/12 dark:bg-[#1C6360]/25 hover:bg-[#1C6360]/12 dark:bg-[#1C6360]/25 dark:hover:bg-[#1C6360]/40 border border-[#1C6360]/30 dark:border-[#A0CDCD]/30 text-[var(--gsm-teal)] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Coins className="w-4 h-4" />
                <span className="truncate">{t.admin.topUpUserBtn}</span>
              </button>
            </div>
          </div>

          <div className="p-4 border-t border-[var(--gsm-border)] space-y-2 bg-[var(--gsm-admin-bg)]/80">
            <button
              type="button"
              onClick={() => navigateToStorefront('services')}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl kafill-btn-ghost text-xs font-bold"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
              <span className="truncate">{t.admin.backToStorefront}</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.nav.logout}</span>
            </button>
          </div>
        </aside>
      )}

      {/* Mobile Admin Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: isRtl ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '100%' : '-100%' }}
              transition={{ duration: 0.25 }}
              className={`absolute ${isRtl ? 'right-0 border-l' : 'left-0 border-r'} top-0 bottom-0 w-[min(285px,88vw)] bg-[var(--gsm-surface-alt)] border-[#F27457]/25 p-5 overflow-y-auto space-y-5`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="bg-[#F27457] p-1.5 rounded-xl">
                    <Shield className="w-4 h-4 text-[#1B1717]" />
                  </div>
                  <span className="font-black text-[var(--gsm-ink)]">{t.admin.portalBadge}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3 rounded-xl bg-[var(--gsm-admin-bg)] border border-[#F27457]/20 text-xs">
                <div className="font-bold text-[var(--gsm-ink)]">{user.displayName}</div>
                <div className="font-mono text-[var(--gsm-ink-muted)] truncate">{user.email}</div>
              </div>

              <div className="p-3 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)]">
                <div className="text-[11px] font-bold text-[var(--gsm-ink-muted)] mb-2 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
                  {t.nav.languageLabel}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`px-2 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        lang === item.code
                          ? 'bg-[#F27457] text-[#1B1717]'
                          : 'bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)]'
                      }`}
                    >
                      {item.nativeName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                {adminNavItems.map((item) => {
                  const active = adminTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setAdminTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold border ${
                        active
                          ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                          : 'text-[var(--gsm-ink-sec)] border-transparent hover:bg-[var(--gsm-surface)]'
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[var(--gsm-border)] space-y-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full py-2.5 kafill-btn-ghost text-xs flex items-center justify-center gap-2"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-[var(--gsm-coral)]" />
                      <span>{t.nav.switchToLight}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
                      <span>{t.nav.switchToDefault}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => navigateToStorefront('services')}
                  className="w-full py-2.5 kafill-btn-ghost text-xs flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t.admin.backToStorefront}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t.nav.logout}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Admin Workspace Column */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0 w-full overflow-x-clip">
        {/* Dedicated Admin Command Topbar */}
        <header className="sticky top-0 z-50 w-full overflow-x-clip bg-[var(--gsm-surface-alt)]/95 backdrop-blur-md border-b border-[#F27457]/20">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
                    setDesktopSidebarOpen((prev) => !prev);
                  } else {
                    setMobileMenuOpen((prev) => !prev);
                  }
                }}
                aria-label={t.nav.menu}
                className="w-9 h-9 shrink-0 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] flex items-center justify-center text-[var(--gsm-ink)] hover:border-[#F27457]"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <h1 className="text-sm sm:text-base font-black text-[var(--gsm-ink)] truncate">{t.admin.portalTitle}</h1>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        navigator.clipboard.writeText(`${window.location.origin}${adminPortalPath}`);
                        setCopiedPrivateUrl(true);
                        setTimeout(() => setCopiedPrivateUrl(false), 2000);
                      }
                    }}
                    title={t.admin.copyPrivateUrlBtn}
                    className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[var(--gsm-admin-bg)] border border-[#1C6360]/30 dark:border-[#A0CDCD]/30 hover:border-[#F27457]/50 text-[10px] font-mono text-[var(--gsm-teal)] transition-colors shrink-0"
                    dir="ltr"
                  >
                    <span>{adminPortalPath}</span>
                    {copiedPrivateUrl ? (
                      <Check className="w-3 h-3 text-emerald-500" />
                    ) : (
                      <Copy className="w-3 h-3 opacity-75" />
                    )}
                  </button>
                </div>
                <p className="hidden md:block text-[11px] text-[var(--gsm-ink-muted)] truncate">{t.admin.portalSubtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                title={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDefault}
                aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDefault}
                className="inline-flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#F27457]/50 text-xs font-bold text-[var(--gsm-ink)] transition-colors whitespace-nowrap"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[var(--gsm-coral)]" />
                    <span className="hidden md:inline">{t.nav.themeLight}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
                    <span className="hidden md:inline">{t.nav.themeDefault}</span>
                  </>
                )}
              </button>

              <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)]">
                <Globe className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as Language)}
                  aria-label={t.nav.languageLabel}
                  className="bg-transparent text-xs font-bold text-[var(--gsm-ink)] outline-none cursor-pointer"
                >
                  {LANGUAGES.map((item) => (
                    <option key={item.code} value={item.code} className="bg-[var(--gsm-surface)] text-[var(--gsm-ink)]">
                      {item.nativeName}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => openTopUpModal(null, 'deposit')}
                className="hidden sm:inline-flex items-center gap-1.5 kafill-btn-coral px-3.5 py-2 text-xs whitespace-nowrap"
              >
                <Coins className="w-3.5 h-3.5" />
                <span>{t.admin.topUpUserBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => navigateToStorefront('services')}
                title={t.admin.backToStorefront}
                className="kafill-btn-ghost p-2 sm:px-3 sm:py-2 text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
                <span className="hidden md:inline">{t.admin.backToStorefront}</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                title={t.nav.logout}
                className="p-2 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-rose-600 dark:text-rose-400 hover:bg-rose-500/15 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7 w-full min-w-0 flex-1 space-y-6 overflow-x-clip">
          {/* Inline Admin Notification */}
          {adminNotice && (
            <div
              className={`flex items-center justify-between gap-4 p-4 rounded-xl border text-sm font-bold ${
                adminNotice.type === 'success'
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 border-rose-500/30 text-rose-700 dark:text-rose-300'
              }`}
            >
              <div className="flex items-center gap-3">
                {adminNotice.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
                <span>{adminNotice.message}</span>
              </div>
              <button
                type="button"
                onClick={() => setAdminNotice(null)}
                className="p-1 hover:bg-black/[0.06] dark:hover:bg-[#F2FAFA]/10 rounded-lg"
                aria-label={t.common.close}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* KPI Strip & Horizontal Tab Pills (hidden on Added APIs dedicated page) */}
          {adminTab !== 'added-apis' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  type="button"
                  onClick={() => setAdminTab('users')}
                  className="bento-card text-start hover:border-[#1C6360]/45 dark:hover:border-[#A0CDCD]/45 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[var(--gsm-ink-muted)]">{t.admin.kpiUsers}</span>
                    <div className="w-8 h-8 rounded-xl bg-[#1C6360]/12 dark:bg-[#1C6360]/25 text-[var(--gsm-teal)] border border-[#1C6360]/25 dark:border-[#A0CDCD]/25 flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-[var(--gsm-ink)] font-mono tabular-nums">{allUsers.length}</div>
                  <div className="mt-2 text-xs text-[var(--gsm-ink-sec)] font-mono tabular-nums">
                    {t.admin.kpiTotalCredits} {totalUserCredits.toFixed(2)} {t.common.credits}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAdminTab('orders')}
                  className="bento-card text-start hover:border-violet-400/45 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[var(--gsm-ink-muted)]">{t.admin.kpiOrders}</span>
                    <div className="w-8 h-8 rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-400/25 flex items-center justify-center">
                      <Package className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-[var(--gsm-ink)] font-mono tabular-nums">{adminOrders.length}</div>
                  <div className="mt-2 text-xs text-[var(--gsm-ink-sec)] font-mono tabular-nums">
                    {t.admin.kpiOrdersSummary(pendingOrdersCount, completedOrdersCount)}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAdminTab('deposits')}
                  className="bento-card text-start hover:border-[#F27457]/55 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[var(--gsm-ink-muted)]">{t.admin.kpiPendingDeposits}</span>
                    <div className="w-8 h-8 rounded-xl bg-[#F27457]/15 text-[var(--gsm-coral)] border border-[#F27457]/30 flex items-center justify-center">
                      <CreditCard className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-[var(--gsm-coral)] font-mono tabular-nums">{pendingDepositsCount}</div>
                  <div className="mt-2 text-xs text-[var(--gsm-ink-sec)] font-mono tabular-nums">
                    {t.admin.kpiTotalDeposits} {deposits.length}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAdminTab('services')}
                  className="kafill-featured-frame p-6 text-start hover:border-[#A0CDCD]/55 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#A0CDCD]">{t.admin.kpiRevenue}</span>
                    <div className="w-8 h-8 rounded-xl bg-[#1B1717]/35 text-[#F2FAFA] border border-[#F2FAFA]/15 flex items-center justify-center">
                      <Coins className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-[#F2FAFA] font-mono tabular-nums">
                    {totalOrdersRevenue.toFixed(2)} <span className="text-sm text-[#A0CDCD]">{t.common.credits}</span>
                  </div>
                  <div className="mt-2 text-xs text-[#F2FAFA]/80 font-mono tabular-nums">
                    {t.admin.kpiSavedServices} {services.length}
                  </div>
                </button>
              </div>

              {/* Admin Navigation Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-[var(--gsm-border)] pb-3">
                {adminNavItems.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAdminTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap border ${
                      adminTab === tab.id
                        ? 'bg-[#F27457] text-[#1B1717] border-[#F27457] shadow-sm shadow-[#F27457]/20'
                        : 'bg-[var(--gsm-surface)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)] hover:border-[#F27457]/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* TAB 1: OVERVIEW */}
          {adminTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bento-card space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[var(--gsm-ink)]">{t.admin.recentOrdersTitle}</h3>
                  <button onClick={() => setAdminTab('orders')} className="text-xs font-bold text-[var(--gsm-coral)] hover:underline">
                    {t.admin.viewAllOrders(adminOrders.length)}
                  </button>
                </div>
                {loadingAdminOrders ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-12 bg-[var(--gsm-bg)] rounded-xl animate-pulse" />
                    ))}
                  </div>
                ) : adminOrders.length === 0 ? (
                  <div className="py-10 text-center text-sm text-[var(--gsm-ink-muted)]">{t.admin.noOrders}</div>
                ) : (
                  <div className="divide-y divide-[var(--gsm-border-soft)]">
                    {adminOrders.slice(0, 6).map((o) => {
                      const owner = usersById.get(o.userId);
                      const statusInfo = orderStatusMeta[o.status] || orderStatusMeta.pending;
                      return (
                        <div key={o.id} className="py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-bold text-[var(--gsm-ink)] truncate">{o.serviceName}</div>
                            <div className="text-xs text-[var(--gsm-ink-muted)] truncate">
                              {owner?.displayName || o.userEmail || owner?.email || o.userId.slice(0, 10)} ·{' '}
                              <span className="font-mono tabular-nums">{o.imei}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                            <span className="text-xs font-mono tabular-nums text-[var(--gsm-ink)] font-bold">
                              {o.cost} {t.common.credits}
                            </span>
                            <span className={`px-2 py-0.5 rounded-lg text-[11px] font-bold ${statusInfo.badgeClass}`}>
                              {statusInfo.label}
                            </span>
                            <button
                              onClick={() => openOrderEditModal(o)}
                              className="px-2.5 py-1.5 text-xs font-bold bg-[var(--gsm-bg)] border border-[var(--gsm-border)] hover:border-[#F27457] hover:text-[var(--gsm-coral)] text-[var(--gsm-ink-sec)] rounded-lg"
                            >
                              {t.admin.updateBtn}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="bento-card space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[var(--gsm-ink)]">{t.admin.registeredUsersTitle}</h3>
                  <button onClick={() => setAdminTab('users')} className="text-xs font-bold text-[var(--gsm-coral)] hover:underline shrink-0">
                    {t.admin.manageAllUsers(allUsers.length)}
                  </button>
                </div>
                {loadingAdminUsers ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-12 bg-[var(--gsm-bg)] rounded-xl animate-pulse" />
                    ))}
                  </div>
                ) : allUsers.length === 0 ? (
                  <div className="py-10 text-center text-sm text-[var(--gsm-ink-muted)]">{t.admin.noUsers}</div>
                ) : (
                  <div className="divide-y divide-[var(--gsm-border-soft)]">
                    {allUsers.slice(0, 6).map((u) => (
                      <div key={u.uid} className="py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-[var(--gsm-ink)] truncate">
                            {u.displayName || t.common.userRole}{' '}
                            {u.role === 'admin' && <span className="text-xs text-[var(--gsm-coral)] font-mono">(Admin)</span>}
                          </div>
                          <div className="text-xs text-[var(--gsm-ink-muted)] truncate">{u.email}</div>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                          <span className="text-sm font-mono tabular-nums font-bold text-[var(--gsm-teal)]">
                            {Number(u.credits || 0).toFixed(2)} {t.common.credits}
                          </span>
                          <button
                            onClick={() => openTopUpModal(u, 'deposit')}
                            className="px-3 py-1.5 text-xs font-bold bg-[#1C6360]/15 dark:bg-[#1C6360]/30 text-[var(--gsm-teal)] border border-[#1C6360]/30 dark:border-[#A0CDCD]/30 hover:bg-[#F27457] hover:text-[#1B1717] hover:border-[#F27457] rounded-lg transition-colors"
                          >
                            {t.admin.topUpBtn}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-2 bento-card space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[var(--gsm-ink)]">{t.admin.pendingDepositsTitle(pendingDepositsCount)}</h3>
                  <button onClick={() => setAdminTab('deposits')} className="text-xs font-bold text-[var(--gsm-coral)] hover:underline">
                    {t.admin.fullDepositsLog}
                  </button>
                </div>
                {pendingDepositsCount === 0 ? (
                  <div className="py-6 text-center text-sm text-[var(--gsm-ink-muted)]">{t.admin.noPendingDeposits}</div>
                ) : (
                  <div className="divide-y divide-[var(--gsm-border-soft)]">
                    {deposits
                      .filter((d) => d.status === 'pending')
                      .map((d) => (
                        <div key={d.id} className="py-3 flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <div className="text-sm font-bold text-[var(--gsm-ink)]">{d.userEmail}</div>
                            <div className="text-xs text-[var(--gsm-ink-muted)] font-mono">
                              {d.method}
                              {d.paymentDetails ? ` · REF: ${d.paymentDetails}` : ''}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-lg font-black text-[var(--gsm-teal)] font-mono tabular-nums">${d.amount}</span>
                            <button
                              onClick={() => processDeposit(d, 'approved')}
                              className="px-3 py-1.5 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold hover:bg-emerald-500 hover:text-[#1B1717]"
                            >
                              {t.admin.approveAndCredit}
                            </button>
                            <button
                              onClick={() => processDeposit(d, 'rejected')}
                              className="px-3 py-1.5 bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 rounded-lg text-xs font-bold hover:bg-rose-500 hover:text-white"
                            >
                              {t.admin.reject}
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: USERS */}
          {adminTab === 'users' && (
            <div className="bento-card space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <div className="relative flex-1 min-w-full sm:min-w-[240px]">
                  <Search className="w-4 h-4 text-[var(--gsm-ink-muted)] absolute start-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder={t.admin.userSearchPlaceholder}
                    className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl ps-10 pe-4 py-2.5 text-sm text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'ALL', label: t.admin.filterAll(allUsers.length) },
                    { id: 'user', label: t.admin.filterUsers(allUsers.filter((u) => u.role === 'user').length) },
                    { id: 'admin', label: t.admin.filterAdmins(allUsers.filter((u) => u.role === 'admin').length) },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setUserRoleFilter(f.id as typeof userRoleFilter)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                        userRoleFilter === f.id
                          ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                          : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {loadingAdminUsers ? (
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-11 bg-[var(--gsm-bg)] rounded-lg animate-pulse" />
                  ))}
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <Users className="w-10 h-10 text-[var(--gsm-ink-muted)] mx-auto" />
                  <div className="text-sm font-bold text-[var(--gsm-ink)]">{t.admin.noMatchingUsers}</div>
                  {userSearch && (
                    <button
                      onClick={() => {
                        setUserSearch('');
                        setUserRoleFilter('ALL');
                      }}
                      className="px-4 py-2 bg-[#1C6360]/12 dark:bg-[#1C6360]/25 border border-[#1C6360]/30 dark:border-[#A0CDCD]/30 rounded-xl text-xs font-bold text-[var(--gsm-teal)]"
                    >
                      {t.admin.resetSearch}
                    </button>
                  )}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--gsm-border)] text-xs font-bold text-[var(--gsm-ink-muted)]">
                        <th className="py-3 px-3 text-start">{t.admin.colUser}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colPhone}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colRole}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colOrdersCount}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colCurrentBalance}</th>
                        <th className="py-3 px-3 text-end">{t.admin.colActions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--gsm-border-soft)] text-sm">
                      {filteredUsers.map((u) => {
                        const stats = orderStatsByUser.get(u.uid) || { count: 0, spent: 0 };
                        return (
                          <tr key={u.uid} className="hover:bg-black/[0.03] dark:hover:bg-[#F2FAFA]/[0.03] transition-colors">
                            <td className="py-3 px-3">
                              <div className="font-bold text-[var(--gsm-ink)]">{u.displayName || t.common.userRole}</div>
                              <div className="text-xs text-[var(--gsm-ink-muted)] font-mono">{u.email}</div>
                            </td>
                            <td className="py-3 px-3 text-xs text-[var(--gsm-ink-sec)] font-mono tabular-nums">
                              {u.phoneNumber || t.common.noData}
                            </td>
                            <td className="py-3 px-3">
                              <span className={`text-xs font-bold font-mono ${u.role === 'admin' ? 'text-[var(--gsm-coral)]' : 'text-[var(--gsm-ink-sec)]'}`}>
                                {u.role === 'admin' ? t.common.adminRole : t.common.userRole}
                              </span>
                            </td>
                            <td className="py-3 px-3 font-mono tabular-nums text-xs text-[var(--gsm-ink)]">
                              {stats.count} {t.admin.orderCountSuffix}
                              <span className="block text-[var(--gsm-ink-muted)]">
                                {stats.spent.toFixed(2)} {t.common.credits}
                              </span>
                            </td>
                            <td className="py-3 px-3 font-mono tabular-nums font-black text-[var(--gsm-teal)]">
                              {Number(u.credits || 0).toFixed(2)} {t.common.credits}
                            </td>
                            <td className="py-3 px-3">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => openTopUpModal(u, 'deposit')}
                                  className="px-3 py-1.5 rounded-lg kafill-btn-coral text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
                                >
                                  <PlusCircle className="w-3.5 h-3.5" />
                                  {t.admin.topUpBtn}
                                </button>
                                <button
                                  onClick={() => openTopUpModal(u, 'deduction')}
                                  className="px-2.5 py-1.5 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-rose-600 dark:text-rose-400 hover:border-rose-500/40 text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap"
                                >
                                  <MinusCircle className="w-3.5 h-3.5" />
                                  {t.admin.deductBtn}
                                </button>
                                {u.uid !== user.uid && (
                                  <button
                                    onClick={() => handleToggleUserRole(u)}
                                    className="px-2.5 py-1.5 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-teal)] hover:border-[#1C6360]/40 dark:hover:border-[#A0CDCD]/40 text-xs font-bold whitespace-nowrap"
                                  >
                                    {u.role === 'admin' ? t.admin.makeUser : t.admin.makeAdmin}
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ORDERS */}
          {adminTab === 'orders' && (
            <div className="bento-card space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <div className="relative flex-1 min-w-full sm:min-w-[240px]">
                  <Search className="w-4 h-4 text-[var(--gsm-ink-muted)] absolute start-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder={t.admin.orderSearchPlaceholder}
                    className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl ps-10 pe-4 py-2.5 text-sm text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'ALL', label: t.admin.filterAll(adminOrders.length) },
                    { id: 'pending', label: `${t.common.status.pending} (${adminOrders.filter((o) => o.status === 'pending').length})` },
                    { id: 'processing', label: `${t.common.status.processing} (${adminOrders.filter((o) => o.status === 'processing').length})` },
                    { id: 'completed', label: `${t.common.status.completed} (${completedOrdersCount})` },
                    { id: 'failed', label: `${t.common.status.failed} (${failedOrdersCount})` },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setOrderStatusFilter(s.id as typeof orderStatusFilter)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold font-mono tabular-nums border ${
                        orderStatusFilter === s.id
                          ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                          : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {loadingAdminOrders ? (
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-12 bg-[var(--gsm-bg)] rounded-lg animate-pulse" />
                  ))}
                </div>
              ) : filteredAdminOrders.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <Package className="w-10 h-10 text-[var(--gsm-ink-muted)] mx-auto" />
                  <div className="text-sm font-bold text-[var(--gsm-ink)]">{t.admin.noMatchingOrders}</div>
                  {(orderSearch || orderStatusFilter !== 'ALL') && (
                    <button
                      onClick={() => {
                        setOrderSearch('');
                        setOrderStatusFilter('ALL');
                      }}
                      className="px-4 py-2 bg-[#1C6360]/12 dark:bg-[#1C6360]/25 border border-[#1C6360]/30 dark:border-[#A0CDCD]/30 rounded-xl text-xs font-bold text-[var(--gsm-teal)]"
                    >
                      {t.admin.showAllOrders}
                    </button>
                  )}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--gsm-border)] text-xs font-bold text-[var(--gsm-ink-muted)]">
                        <th className="py-3 px-3 text-start">{t.admin.colServiceOrder}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colClient}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colOrderInputs}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colCost}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colDate}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colStatus}</th>
                        <th className="py-3 px-3 text-start">{t.admin.colResult}</th>
                        <th className="py-3 px-3 text-end">{t.admin.colManage}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--gsm-border-soft)] text-sm">
                      {filteredAdminOrders.map((o) => {
                        const owner = usersById.get(o.userId);
                        const statusInfo = orderStatusMeta[o.status] || orderStatusMeta.pending;
                        return (
                          <tr key={o.id} className="hover:bg-black/[0.03] dark:hover:bg-[#F2FAFA]/[0.03]">
                            <td className="py-3 px-3 max-w-[240px]">
                              <div className="font-bold text-[var(--gsm-ink)] truncate">{o.serviceName}</div>
                              <div className="text-[11px] text-[var(--gsm-ink-muted)] font-mono">#{o.id.slice(0, 8)}</div>
                            </td>
                            <td className="py-3 px-3">
                              <div className="text-xs font-bold text-[var(--gsm-ink)]">{owner?.displayName || t.common.userRole}</div>
                              <div className="text-[11px] text-[var(--gsm-ink-muted)] font-mono">
                                {owner?.email || o.userEmail || o.userId.slice(0, 12)}
                              </div>
                            </td>
                            <td className="py-3 px-3 text-xs text-[var(--gsm-ink-sec)]">
                              {o.customInputs && o.customInputs.length > 0 ? (
                                <div className="space-y-0.5 max-w-[260px]">
                                  {o.customInputs.map((ci, idx) => (
                                    <div key={`${ci.key}-${idx}`} className="flex items-center gap-1.5 min-w-0">
                                      <span className="font-bold text-[var(--gsm-ink-muted)] shrink-0">{ci.label}:</span>
                                      <span className="font-mono text-[var(--gsm-ink)] truncate">{ci.value}</span>
                                      <button
                                        type="button"
                                        onClick={() => navigator.clipboard.writeText(ci.value)}
                                        className="p-0.5 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-coral)] shrink-0"
                                        title={t.common.copied}
                                      >
                                        <Copy className="w-3 h-3" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="flex items-center gap-1.5 font-mono tabular-nums">
                                  <span>{o.imei}</span>
                                  <button
                                    type="button"
                                    onClick={() => navigator.clipboard.writeText(o.imei)}
                                    className="p-1 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-coral)]"
                                    title={t.common.copyImei}
                                  >
                                    <Copy className="w-3 h-3" />
                                  </button>
                                </div>
                              )}
                            </td>
                            <td className="py-3 px-3 font-mono tabular-nums font-bold text-[var(--gsm-ink)] text-xs">
                              {Number(o.cost || 0).toFixed(2)} {t.common.credits}
                            </td>
                            <td className="py-3 px-3 font-mono tabular-nums text-[11px] text-[var(--gsm-ink-muted)] whitespace-nowrap">
                              {formatOrderDate(o.createdAt)}
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${statusInfo.badgeClass}`}>
                                {statusInfo.label}
                              </span>
                            </td>
                            <td className="py-3 px-3 max-w-[200px]">
                              <div className="text-xs font-mono text-[var(--gsm-ink-sec)] truncate">{o.result || t.common.noData}</div>
                            </td>
                            <td className="py-3 px-3 text-end">
                              <button
                                onClick={() => openOrderEditModal(o)}
                                className="px-3 py-1.5 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] hover:border-[#F27457] hover:text-[var(--gsm-coral)] text-[var(--gsm-ink-sec)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                {t.admin.updateStatusBtn}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: DEPOSITS */}
          {adminTab === 'deposits' && (
            <div className="space-y-3">
              {deposits.length === 0 ? (
                <div className="bento-card text-center py-16 text-[var(--gsm-ink-muted)]">{t.admin.noDeposits}</div>
              ) : (
                deposits.map((d) => (
                  <div
                    key={d.id}
                    className="bento-card flex flex-wrap items-center justify-between gap-6 hover:border-[#F27457]/40 transition-all"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <div
                        className={`p-3 rounded-xl border shrink-0 ${
                          d.method === 'crypto'
                            ? 'bg-[#1C6360]/12 dark:bg-[#1C6360]/25 text-[var(--gsm-teal)] border-[#1C6360]/30 dark:border-[#A0CDCD]/30'
                            : 'bg-[#F27457]/15 text-[var(--gsm-coral)] border-[#F27457]/30'
                        }`}
                      >
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-[var(--gsm-ink)] break-all">{d.userEmail}</div>
                        <div className="text-xs text-[var(--gsm-ink-muted)] flex flex-wrap items-center gap-2 font-mono tabular-nums">
                          <span>{d.method}</span>
                          <span>·</span>
                          <span>{d.createdAt?.toDate ? d.createdAt.toDate().toLocaleString() : t.common.noData}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                      <div className="text-start">
                        <div className="text-xs text-[var(--gsm-ink-muted)] mb-0.5 font-bold">{t.admin.amountLabel}</div>
                        <div className="text-xl font-black text-[var(--gsm-teal)] font-mono tabular-nums">${d.amount}</div>
                      </div>
                      {d.status === 'pending' ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => processDeposit(d, 'approved')}
                            className="px-3.5 py-2 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 rounded-xl hover:bg-emerald-500 hover:text-[#1B1717] text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <Check className="w-4 h-4" />
                            {t.admin.acceptBtn}
                          </button>
                          <button
                            onClick={() => processDeposit(d, 'rejected')}
                            className="px-3.5 py-2 bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 rounded-xl hover:bg-rose-500 hover:text-white text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <XCircle className="w-4 h-4" />
                            {t.admin.reject}
                          </button>
                        </div>
                      ) : (
                        <span
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                            d.status === 'approved'
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30'
                          }`}
                        >
                          {d.status === 'approved' ? t.admin.approvedDone : t.admin.rejectedDone}
                        </span>
                      )}
                    </div>

                    {d.paymentDetails ? (
                      <div className="w-full pt-3 border-t border-[var(--gsm-border-soft)] text-xs text-[var(--gsm-ink-muted)] font-mono break-all">
                        REF: {d.paymentDetails}
                      </div>
                    ) : null}
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 5: SERVICES, CATEGORIES & EXTERNAL APIs */}
          {adminTab === 'services' && (
            <div className="space-y-6">
              {/* Top Grid: Categories + Manual Service */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bento-card space-y-4">
                  <div>
                    <h3 className="font-bold text-[var(--gsm-ink)] flex items-center gap-2">
                      <FolderPlus className="w-4 h-4 text-[var(--gsm-coral)]" />
                      {t.admin.categoriesTitle}
                    </h3>
                    <p className="text-xs text-[var(--gsm-ink-sec)] mt-1 leading-relaxed">{t.admin.categoriesDesc}</p>
                  </div>

                  <form onSubmit={handleAddCategory} className="space-y-3 p-3.5 rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)]">
                    <input
                      type="text"
                      required
                      maxLength={80}
                      placeholder={t.admin.catNamePlaceholder}
                      value={newCategory.name}
                      onChange={(e) => setNewCategory((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                    />
                    <input
                      type="text"
                      maxLength={295}
                      placeholder={t.admin.catDescPlaceholder}
                      value={newCategory.description}
                      onChange={(e) => setNewCategory((prev) => ({ ...prev, description: e.target.value }))}
                      className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--gsm-ink-sec)]">{t.admin.catColorLabel}</span>
                      <div className="flex items-center gap-2">
                        {(['blue', 'orange', 'violet', 'emerald', 'cyan', 'rose'] as CategoryColor[]).map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setNewCategory((prev) => ({ ...prev, color: c }))}
                            aria-label={c}
                            className={`w-6 h-6 rounded-full ${categoryColorMap[c].dot} transition-transform ${
                              newCategory.color === c ? 'ring-2 ring-offset-2 ring-offset-[#1B1717] ring-[#F2FAFA] scale-110' : 'opacity-70 hover:opacity-100'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={addingCategory}
                      className="w-full kafill-btn-coral py-2.5 text-xs flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      <PlusCircle className="w-4 h-4" />
                      {addingCategory ? t.admin.addingCategoryBtn : t.admin.addCategoryBtn}
                    </button>
                    {adminCategoryMsg && (
                      <div
                        className={`p-2.5 rounded-xl text-xs font-bold border ${
                          adminCategoryMsg.type === 'success'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                            : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                        }`}
                      >
                        {adminCategoryMsg.message}
                      </div>
                    )}
                  </form>

                  <div className="space-y-2 max-h-64 overflow-y-auto pe-1">
                    {categories.length === 0 ? (
                      <div className="text-center py-6 text-xs text-[var(--gsm-ink-muted)] bg-[var(--gsm-bg)] rounded-xl border border-dashed border-[var(--gsm-border)] px-4">
                        {t.admin.noCustomCategories}
                      </div>
                    ) : (
                      categories.map((cat) => {
                        const colorTheme = categoryColorMap[cat.color || 'blue'] || categoryColorMap.blue;
                        const catCount = services.filter((s) => s.category === cat.name).length;
                        return (
                          <div key={cat.id} className="p-3 rounded-xl border border-[var(--gsm-border)] bg-[var(--gsm-bg)] flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className={`w-3 h-3 rounded-full shrink-0 ${colorTheme.dot}`} />
                              <div className="min-w-0">
                                <div className="font-bold text-xs text-[var(--gsm-ink)] flex items-center gap-1.5 truncate">
                                  <span className="truncate">{cat.name}</span>
                                  <span className="font-mono text-[11px] text-[var(--gsm-ink-muted)]">({t.admin.servicesInCatCount(catCount)})</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => setNewService((prev) => ({ ...prev, category: cat.name }))}
                                className="px-2.5 py-1 rounded-lg bg-[#1C6360]/12 dark:bg-[#1C6360]/25 text-[var(--gsm-teal)] hover:bg-[#1C6360]/12 dark:bg-[#1C6360]/25 dark:hover:bg-[#1C6360]/45 text-[11px] font-bold"
                              >
                                + {t.admin.addServiceUnderCat}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleCategoryStatus(cat)}
                                className={`px-2 py-1 rounded-lg text-[11px] font-bold border flex items-center gap-1 ${
                                  cat.status === 'active'
                                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                    : 'bg-[var(--gsm-surface)] text-[var(--gsm-ink-muted)] border-[var(--gsm-border)]'
                                }`}
                              >
                                {cat.status === 'active' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                                {cat.status === 'active' ? t.admin.activeLabel : t.admin.inactiveLabel}
                              </button>
                              {confirmDeleteCatId === cat.id ? (
                                <div className="flex items-center gap-1">
                                  <button type="button" onClick={() => handleDeleteCategory(cat)} className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold">
                                    {t.admin.confirmDeleteBtn}
                                  </button>
                                  <button type="button" onClick={() => setConfirmDeleteCatId(null)} className="px-1.5 py-1 rounded-lg bg-[var(--gsm-surface)] text-[var(--gsm-ink-sec)] text-[11px] font-bold">
                                    {t.common.cancel}
                                  </button>
                                </div>
                              ) : (
                                <button type="button" onClick={() => setConfirmDeleteCatId(cat.id)} className="p-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/15">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Card 2: Add / Edit Manual Service */}
                <div className="bento-card space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-[var(--gsm-ink)] flex items-center gap-2">
                      <PlusCircle className="w-4 h-4 text-[var(--gsm-coral)]" />
                      {editingServiceId ? t.admin.editServiceTitle : t.admin.addManualTitle}
                    </h3>
                    {editingServiceId && (
                      <button type="button" onClick={cancelEditService} className="text-xs font-bold text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)] underline">
                        {t.admin.cancelEditBtn}
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleAddService} className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.selectCategoryLabel}</label>
                      <select
                        value={newService.category}
                        onChange={(e) => setNewService((prev) => ({ ...prev, category: e.target.value }))}
                        className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                      >
                        {categories.length > 0 && (
                          <optgroup label={t.admin.customCatGroup}>
                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.name}>
                                {cat.name}
                              </option>
                            ))}
                          </optgroup>
                        )}
                        <optgroup label={t.admin.builtInCatGroup}>
                          {builtInCategories.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </optgroup>
                      </select>
                    </div>
                    <input
                      type="text"
                      required
                      maxLength={295}
                      placeholder={t.admin.serviceNamePlaceholder}
                      value={newService.name}
                      onChange={(e) => setNewService((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                    />
                    <input
                      type="text"
                      maxLength={195}
                      placeholder={t.admin.groupNamePlaceholder}
                      value={newService.groupName}
                      onChange={(e) => setNewService((prev) => ({ ...prev, groupName: e.target.value }))}
                      className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        placeholder={t.admin.pricePlaceholder}
                        value={newService.price}
                        onChange={(e) => setNewService((prev) => ({ ...prev, price: Number(e.target.value) }))}
                        className="w-full min-w-0 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs text-[var(--gsm-ink)] font-mono tabular-nums outline-none focus:border-[#F27457]"
                      />
                      <input
                        type="text"
                        maxLength={95}
                        placeholder={t.admin.deliveryPlaceholder}
                        value={newService.deliveryTime}
                        onChange={(e) => setNewService((prev) => ({ ...prev, deliveryTime: e.target.value }))}
                        className="w-full min-w-0 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                      />
                      <select
                        value={newService.status}
                        onChange={(e) => setNewService((prev) => ({ ...prev, status: e.target.value as 'active' | 'inactive' }))}
                        className="w-full min-w-0 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                      >
                        <option value="active">{t.admin.activeLabel}</option>
                        <option value="inactive">{t.admin.inactiveLabel}</option>
                      </select>
                    </div>
                    <textarea
                      rows={3}
                      maxLength={950}
                      placeholder={t.admin.descPlaceholder}
                      value={newService.description}
                      onChange={(e) => setNewService((prev) => ({ ...prev, description: e.target.value }))}
                      className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2 text-xs text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                    />
                    <OrderFieldsEditor
                      compact
                      fields={newService.customFields || []}
                      onChange={(nextFields) => setNewService((prev) => ({ ...prev, customFields: nextFields }))}
                      t={t}
                      lang={lang}
                    />
                    <div className="flex gap-2">
                      {editingServiceId && (
                        <button type="button" onClick={cancelEditService} className="px-4 py-3 kafill-btn-ghost text-xs">
                          {t.common.cancel}
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={addingService}
                        className="flex-1 bg-[#1C6360] hover:bg-[#224D50] border border-[#A0CDCD]/30 text-[#F2FAFA] py-3 rounded-xl font-bold text-sm disabled:opacity-50"
                      >
                        {addingService ? t.admin.addingBtn : editingServiceId ? t.admin.updateServiceBtn : t.admin.addServiceBtn}
                      </button>
                    </div>
                    {adminServiceMsg && (
                      <div className="p-2.5 rounded-xl text-xs font-bold bg-[#1C6360]/12 dark:bg-[#1C6360]/25 text-[var(--gsm-teal)] border border-[#1C6360]/30 dark:border-[#A0CDCD]/30">
                        {adminServiceMsg}
                      </div>
                    )}
                  </form>
                </div>
              </div>

              {/* NEW CARD: CUSTOM NAMED EXTERNAL API SOURCE MANAGER */}
              <div className="bento-card space-y-5 border-[#1C6360]/35 dark:border-[#A0CDCD]/35">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-[var(--gsm-ink)] flex items-center gap-2 text-base">
                      <Code2 className="w-5 h-5 text-[var(--gsm-coral)]" />
                      {t.admin.customApiSectionTitle}
                    </h3>
                    <p className="text-xs text-[var(--gsm-ink-sec)] mt-1 leading-relaxed">{t.admin.customApiSectionDesc}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-[var(--gsm-teal)] bg-[#1C6360]/12 dark:bg-[#1C6360]/25 border border-[#1C6360]/30 dark:border-[#A0CDCD]/30 px-3 py-1 rounded-lg">
                    {t.admin.customApiConnectedTitle} ({customApiSourcesList.length})
                  </span>
                </div>

                <form onSubmit={saveAndSyncCustomApiSource} className="p-4 rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] space-y-4">
                  {/* Row 1: Provider Company Name, Optional Section Label & Category Visual Meta */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                    <div className="md:col-span-3">
                      <label className="block text-xs font-bold text-[var(--gsm-ink)] mb-1">
                        {t.admin.apiCompanyNameLabel}
                      </label>
                      <input
                        type="text"
                        maxLength={80}
                        value={customApiForm.companyName}
                        onChange={(e) => setCustomApiForm((prev) => ({ ...prev, companyName: e.target.value }))}
                        placeholder={t.admin.apiCompanyNamePlaceholder}
                        className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3.5 py-2.5 text-sm font-bold text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                      />
                    </div>
                    <div className="md:col-span-4">
                      <label className="block text-xs font-bold text-[var(--gsm-teal)] mb-1">
                        {t.admin.customApiGroupNameLabel}
                      </label>
                      <input
                        type="text"
                        maxLength={80}
                        value={customApiForm.serviceGroupName}
                        onChange={(e) => setCustomApiForm((prev) => ({ ...prev, serviceGroupName: e.target.value }))}
                        placeholder={t.admin.customApiGroupNamePlaceholder}
                        className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3.5 py-2.5 text-sm font-bold text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                      />
                      <p className="text-[11px] text-[var(--gsm-ink-muted)] mt-1">{t.admin.customApiGroupNameHint}</p>
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.customApiCatDescLabel}</label>
                      <input
                        type="text"
                        maxLength={295}
                        value={customApiForm.categoryDescription}
                        onChange={(e) => setCustomApiForm((prev) => ({ ...prev, categoryDescription: e.target.value }))}
                        placeholder={t.admin.customApiCatDescPlaceholder}
                        className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-2">{t.admin.catColorLabel}</label>
                      <div className="flex items-center gap-1.5 pt-1 flex-wrap">
                        {(['blue', 'orange', 'violet', 'emerald', 'cyan', 'rose'] as CategoryColor[]).map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setCustomApiForm((prev) => ({ ...prev, categoryColor: c }))}
                            aria-label={c}
                            className={`w-5 h-5 rounded-full ${categoryColorMap[c].dot} transition-transform ${
                              customApiForm.categoryColor === c ? 'ring-2 ring-offset-2 ring-offset-[#1B1717] ring-[#F2FAFA] scale-110' : 'opacity-70 hover:opacity-100'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Row 2: API Protocol Switcher */}
                  <div>
                    <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.admin.customApiProtocolLabel}</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(
                        [
                          { id: 'dhru', label: t.admin.customApiProtocolDhru },
                          { id: 'json', label: t.admin.customApiProtocolJson },
                        ] as const
                      ).map((proto) => (
                        <button
                          key={proto.id}
                          type="button"
                          onClick={() => setCustomApiForm((prev) => ({ ...prev, apiType: proto.id }))}
                          className={`px-3 py-2.5 rounded-xl text-xs font-bold border text-start transition-all ${
                            customApiForm.apiType === proto.id
                              ? 'bg-[#F27457]/15 border-[#F27457] text-[var(--gsm-ink)]'
                              : 'bg-[var(--gsm-surface)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]'
                          }`}
                        >
                          {proto.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Row 3: Quick Connection String for DHRU */}
                  {customApiForm.apiType === 'dhru' && (
                    <div>
                      <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.customApiQuickConnLabel}</label>
                      <input
                        type="text"
                        dir="ltr"
                        value={customApiForm.connectionString}
                        onChange={(e) => handleCustomApiConnStrChange(e.target.value)}
                        placeholder={t.admin.customApiQuickConnPlaceholder}
                        className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                      />
                    </div>
                  )}

                  {/* Row 4: Endpoint URL & Auth Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.customApiUrlLabel} *</label>
                      <input
                        type="url"
                        dir="ltr"
                        required
                        value={customApiForm.apiUrl}
                        onChange={(e) => setCustomApiForm((prev) => ({ ...prev, apiUrl: e.target.value }))}
                        placeholder={
                          customApiForm.apiType === 'dhru'
                            ? 'https://provider.com/public'
                            : 'https://api.provider.com/v1/services'
                        }
                        className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                      />
                    </div>

                    {customApiForm.apiType === 'dhru' && (
                      <div>
                        <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.customApiUsernameLabel} *</label>
                        <input
                          type="text"
                          dir="ltr"
                          required
                          value={customApiForm.username}
                          onChange={(e) => setCustomApiForm((prev) => ({ ...prev, username: e.target.value }))}
                          placeholder="user@domain.com"
                          className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                        />
                      </div>
                    )}

                    {(customApiForm.apiType !== 'json' || customApiForm.authMode !== 'none') && (
                      <div>
                        <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.customApiKeyLabel}</label>
                        <div className="relative">
                          <input
                            type={showCustomApiKey ? 'text' : 'password'}
                            dir="ltr"
                            required={customApiForm.apiType === 'dhru' && !customApiForm.connectionString.trim()}
                            value={customApiForm.apiKey}
                            onChange={(e) => setCustomApiForm((prev) => ({ ...prev, apiKey: e.target.value }))}
                            placeholder="API Key / Token"
                            className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl py-2.5 ps-3 pe-9 text-xs font-mono text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowCustomApiKey((prev) => !prev)}
                            className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)]"
                          >
                            {showCustomApiKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* JSON extra options */}
                  {customApiForm.apiType === 'json' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.customApiAuthModeLabel}</label>
                        <select
                          value={customApiForm.authMode}
                          onChange={(e) => setCustomApiForm((prev) => ({ ...prev, authMode: e.target.value as any }))}
                          className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                        >
                          <option value="bearer">Bearer Token</option>
                          <option value="header">Custom Header</option>
                          <option value="query">Query Parameter</option>
                          <option value="none">No Auth</option>
                        </select>
                      </div>
                      {(customApiForm.authMode === 'header' || customApiForm.authMode === 'query') && (
                        <div>
                          <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.customApiAuthHeaderLabel}</label>
                          <input
                            type="text"
                            dir="ltr"
                            value={customApiForm.authHeaderName}
                            onChange={(e) => setCustomApiForm((prev) => ({ ...prev, authHeaderName: e.target.value }))}
                            placeholder={customApiForm.authMode === 'header' ? 'X-API-Key' : 'api_key'}
                            className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                          />
                        </div>
                      )}
                      <div>
                        <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.customApiOrderUrlLabel}</label>
                        <input
                          type="url"
                          dir="ltr"
                          value={customApiForm.orderUrl}
                          onChange={(e) => setCustomApiForm((prev) => ({ ...prev, orderUrl: e.target.value }))}
                          placeholder="https://api.provider.com/v1/orders"
                          className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Profit Margin + Submit */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end pt-2 border-t border-[var(--gsm-border)]">
                    <div className="lg:col-span-6 space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[var(--gsm-ink-sec)]">{t.admin.profitMarginLabel}</label>
                        <span className="text-xs font-black font-mono text-[var(--gsm-coral)]">+{customApiForm.profitMargin}%</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="1"
                          value={Math.min(100, Math.max(0, customApiForm.profitMargin))}
                          onChange={(e) => setCustomApiForm((prev) => ({ ...prev, profitMargin: Number(e.target.value) }))}
                          className="flex-1 accent-[#F27457]"
                        />
                        <input
                          type="number"
                          min="0"
                          max="500"
                          step="0.5"
                          value={customApiForm.profitMargin}
                          onChange={(e) =>
                            setCustomApiForm((prev) => ({
                              ...prev,
                              profitMargin: Math.min(500, Math.max(0, Number(e.target.value) || 0)),
                            }))
                          }
                          className="w-24 bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2 text-sm font-mono font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[0, 10, 15, 20, 30, 50].map((pct) => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => setCustomApiForm((prev) => ({ ...prev, profitMargin: pct }))}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border ${
                              customApiForm.profitMargin === pct
                                ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                                : 'bg-[var(--gsm-surface)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)]'
                            }`}
                          >
                            {pct}%
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-6 flex justify-end">
                      <button
                        type="submit"
                        disabled={savingCustomApi}
                        className="w-full lg:w-auto kafill-btn-coral px-6 py-3 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <RefreshCw className={`w-4 h-4 ${savingCustomApi ? 'animate-spin' : ''}`} />
                        <span>{savingCustomApi ? t.admin.customApiSavingSyncBtn : t.admin.customApiSaveSyncBtn}</span>
                      </button>
                    </div>
                  </div>
                </form>

                {customApiNotice && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold border flex items-center justify-between gap-2 ${
                      customApiNotice.type === 'success'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                        : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                    }`}
                  >
                    <span>{customApiNotice.message}</span>
                    <button type="button" onClick={() => setCustomApiNotice(null)} className="p-1">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Orphaned Saved Services from Previously Deleted / Disconnected API Sources */}
                {orphanedCustomProviders.length > 0 && (
                  <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-black text-rose-700 dark:text-rose-300">
                          {t.admin.orphanedSourcesTitle}
                        </div>
                        <p className="text-[11px] text-[var(--gsm-ink-sec)] mt-0.5 leading-relaxed">
                          {t.admin.orphanedSourcesDesc}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {orphanedCustomProviders.map((op) => (
                        <div
                          key={op.providerTag}
                          className="flex flex-wrap items-center gap-2 px-3 py-2 rounded-xl bg-[var(--gsm-surface)] border border-rose-500/30 text-xs"
                        >
                          <span className="font-mono font-bold text-[var(--gsm-ink)]">{op.providerTag}</span>
                          {op.categories.length > 0 && (
                            <span className="text-[11px] text-[var(--gsm-ink-muted)] truncate max-w-[200px]">
                              ({op.categories.slice(0, 3).join('، ')}{op.categories.length > 3 ? '...' : ''})
                            </span>
                          )}
                          {confirmPurgeProviderTag === op.providerTag ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                disabled={bulkDeletingServices}
                                onClick={() => {
                                  purgeProviderServices(op.providerTag);
                                  setConfirmPurgeProviderTag(null);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold text-[11px]"
                              >
                                {t.admin.confirmDeleteBtn}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmPurgeProviderTag(null)}
                                className="px-2 py-1 rounded-lg bg-[var(--gsm-bg)] text-[var(--gsm-ink-sec)] font-bold text-[11px]"
                              >
                                {t.common.cancel}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              disabled={bulkDeletingServices}
                              onClick={() => setConfirmPurgeProviderTag(op.providerTag)}
                              className="px-2.5 py-1 rounded-lg bg-rose-600/15 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white font-bold text-[11px] inline-flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                              {t.admin.purgeProviderBtn(op.count)}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Connected Custom API Sources List */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-[var(--gsm-ink-sec)]">{t.admin.customApiConnectedTitle}</div>
                  {customApiSourcesList.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[var(--gsm-ink-muted)] rounded-xl bg-[var(--gsm-bg)] border border-dashed border-[var(--gsm-border)]">
                      {t.admin.customApiNoSources}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {customApiSourcesList.map((src) => {
                        const busy = loadingCustomApiActionId === src.id;
                        const publishedCountForSrc = services.filter(
                          (s) => s.provider === `custom_${src.id}` || String(s.id).startsWith(`capi_${src.id}_`)
                        ).length;
                        return (
                          <div key={src.id} className="p-4 rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-black text-sm text-[var(--gsm-ink)]">
                                    {src.companyName || src.serviceGroupName}
                                  </span>
                                  {src.companyName && src.serviceGroupName && src.companyName !== src.serviceGroupName && (
                                    <span className="text-xs font-bold text-[var(--gsm-ink-sec)]">
                                      · {src.serviceGroupName}
                                    </span>
                                  )}
                                  <span className="px-2 py-0.5 rounded bg-[#F27457]/15 text-[var(--gsm-coral)] font-mono text-[10px] font-bold uppercase">
                                    {src.apiType}
                                  </span>
                                  <span className="px-2 py-0.5 rounded bg-[#1C6360]/12 dark:bg-[#1C6360]/25 text-[var(--gsm-teal)] font-mono text-[10px] font-bold">
                                    +{src.profitMargin}%
                                  </span>
                                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] font-bold">
                                    {publishedCountForSrc} {t.admin.customApiPublishedBadge}
                                  </span>
                                </div>
                                <div className="text-[11px] font-mono text-[var(--gsm-ink-muted)] truncate mt-1" dir="ltr">
                                  {src.apiUrl}
                                </div>
                                <div className="text-[11px] font-mono text-[var(--gsm-ink-sec)] mt-0.5">
                                  {src.lastServiceCount} total · Key: {src.maskedKey || '---'}
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--gsm-border-soft)]">
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => previewCustomApiSourceServices(src)}
                                className="px-3 py-1.5 rounded-lg bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#1C6360] dark:hover:border-[#A0CDCD] text-xs font-bold text-[var(--gsm-teal)] inline-flex items-center gap-1.5"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                {t.admin.customApiPreviewBtn}
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => resyncCustomApiSource(src)}
                                className="px-3 py-1.5 rounded-lg bg-[#1C6360]/15 dark:bg-[#1C6360]/30 border border-[#1C6360]/30 dark:border-[#A0CDCD]/30 hover:bg-[#1C6360]/25 text-xs font-bold text-[var(--gsm-ink)] inline-flex items-center gap-1.5"
                              >
                                <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} />
                                {t.admin.customApiResyncBtn}
                              </button>
                              {confirmDeleteSourceId === src.id ? (
                                <div className="inline-flex items-center gap-1 ms-auto">
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() => {
                                      deleteCustomApiSource(src);
                                      setConfirmDeleteSourceId(null);
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold"
                                  >
                                    {t.admin.confirmDeleteBtn}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteSourceId(null)}
                                    className="px-2 py-1.5 rounded-lg bg-[var(--gsm-surface)] text-[var(--gsm-ink-sec)] text-xs font-bold"
                                  >
                                    {t.common.cancel}
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => setConfirmDeleteSourceId(src.id)}
                                  className="px-2.5 py-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/15 text-xs font-bold inline-flex items-center gap-1 ms-auto"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  {t.admin.customApiDeleteBtn}
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Staged Group-Filtering & Selective Publish Workbench */}
                {previewCustomApiSource && previewCustomApiServices.length > 0 && (
                  <div className="rounded-2xl border-2 border-[#F27457]/40 bg-[var(--gsm-bg)] overflow-hidden shadow-lg min-w-0 max-w-full">
                    {/* Workbench Top Bar */}
                    <div className="p-4 border-b border-[var(--gsm-border)] bg-[var(--gsm-surface)] space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <Tag className="w-4 h-4 text-[var(--gsm-coral)]" />
                            <h4 className="font-black text-sm text-[var(--gsm-ink)]">
                              {t.admin.customApiWorkbenchTitle} — {previewCustomApiSource.serviceGroupName}
                            </h4>
                            <span className="px-2.5 py-0.5 rounded-lg bg-[#1C6360]/15 text-[var(--gsm-teal)] font-mono text-[11px] font-bold">
                              {t.admin.customApiGroupsSummary(customApiWorkbenchGroups.length, previewCustomApiServices.length)}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-lg bg-[#F27457]/15 text-[var(--gsm-coral)] font-mono text-[11px] font-black">
                              {t.admin.customApiSelectedBadge(selectedCustomApiTotalCount)}
                            </span>
                          </div>
                          <p className="text-[11px] text-[var(--gsm-ink-sec)] mt-1">{t.admin.customApiWorkbenchSubtitle}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPreviewCustomApiSource(null)}
                          className="px-3 py-1.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-xs font-bold text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)] inline-flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>{t.admin.customApiCloseWorkbenchBtn}</span>
                        </button>
                      </div>

                      {/* Provider Group Filter Chips */}
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5 max-h-36 overflow-y-auto p-1">
                          <button
                            type="button"
                            onClick={() => {
                              setCustomApiPreviewGroup('ALL');
                              setPreviewCustomApiLimit(40);
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                              customApiPreviewGroup === 'ALL'
                                ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                                : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]'
                            }`}
                          >
                            {t.admin.customApiAllGroups} ({previewCustomApiServices.length})
                          </button>
                          {customApiWorkbenchGroups.map((grp) => {
                            const active = customApiPreviewGroup === grp.name;
                            const mappedSec = customApiGroupTargetMap[grp.name] || '';
                            const grpFields = customApiGroupFieldsMap[grp.name] || [];
                            return (
                              <button
                                key={grp.name}
                                type="button"
                                onClick={() => {
                                  setCustomApiPreviewGroup(grp.name);
                                  setPreviewCustomApiLimit(40);
                                }}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${
                                  active
                                    ? 'bg-[#1C6360] text-[#F2FAFA] border-[#1C6360]'
                                    : grp.selected > 0
                                    ? 'bg-[#F27457]/12 border-[#F27457]/45 text-[var(--gsm-ink)]'
                                    : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]'
                                }`}
                              >
                                <span className="truncate max-w-[190px]">{grp.name}</span>
                                <span className="font-mono text-[10px] opacity-85">
                                  ({grp.selected}/{grp.total})
                                </span>
                                {grpFields.length > 0 && (
                                  <span className={`text-[10px] font-mono ${active ? 'text-[#A0CDCD]' : 'text-[var(--gsm-teal)]'}`}>
                                    · {t.admin.customFieldsCountBadge(grpFields.length)}
                                  </span>
                                )}
                                {mappedSec && mappedSec !== grp.name && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/15 dark:bg-white/10 truncate max-w-[110px]">
                                    → {mappedSec}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Target Customer Section + Order Fields Builder for Active Group */}
                      {customApiPreviewGroup === 'ALL' ? (
                        <div className="p-3 rounded-xl bg-[#1C6360]/10 dark:bg-[#1C6360]/20 border border-[#1C6360]/25 dark:border-[#A0CDCD]/25 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                          <div className="flex items-center gap-2 text-[var(--gsm-ink)] font-bold min-w-0">
                            <SlidersHorizontal className="w-4 h-4 text-[var(--gsm-coral)] shrink-0" />
                            <span>{t.admin.customFieldsPickGroupHint}</span>
                          </div>
                          {customApiWorkbenchGroups[0] && (
                            <button
                              type="button"
                              onClick={() => {
                                setCustomApiPreviewGroup(customApiWorkbenchGroups[0].name);
                                setPreviewCustomApiLimit(40);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#F27457] text-[#1B1717] text-xs font-bold shrink-0"
                            >
                              {customApiWorkbenchGroups[0].name}
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="p-3 rounded-xl bg-[#1C6360]/10 dark:bg-[#1C6360]/25 border border-[#1C6360]/30 dark:border-[#A0CDCD]/30 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                            <div className="md:col-span-5">
                              <label className="block text-[11px] font-bold text-[var(--gsm-teal)] mb-1">
                                {t.admin.customApiTargetCatLabel} <span className="text-[var(--gsm-ink)]">({customApiPreviewGroup})</span>
                              </label>
                              <input
                                type="text"
                                maxLength={80}
                                value={customApiGroupTargetMap[customApiPreviewGroup] ?? ''}
                                onChange={(e) => setGroupTargetCategory(customApiPreviewGroup, e.target.value)}
                                placeholder={t.admin.customApiTargetCatPlaceholder}
                                className="w-full bg-[var(--gsm-surface)] border border-[#F27457]/45 rounded-xl px-3 py-2 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                              />
                            </div>
                            <div className="md:col-span-4">
                              <select
                                value={
                                  allSelectableCategories.includes(customApiGroupTargetMap[customApiPreviewGroup] || '')
                                    ? customApiGroupTargetMap[customApiPreviewGroup]
                                    : ''
                                }
                                onChange={(e) => {
                                  if (e.target.value) setGroupTargetCategory(customApiPreviewGroup, e.target.value);
                                }}
                                className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                              >
                                <option value="">{t.admin.selectCategoryLabel}...</option>
                                {allSelectableCategories.map((catName) => (
                                  <option key={catName} value={catName}>
                                    {catName}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="md:col-span-3 flex gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setCustomApiServicesBatchSelection(
                                    filteredPreviewCustomApi.map((item) => item.id),
                                    true
                                  )
                                }
                                className="flex-1 px-2.5 py-2 rounded-xl bg-[#F27457] text-[#1B1717] text-[11px] font-bold"
                              >
                                {t.admin.customApiSelectAllVisible}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setCustomApiServicesBatchSelection(
                                    filteredPreviewCustomApi.map((item) => item.id),
                                    false
                                  )
                                }
                                className="px-2.5 py-2 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] text-[11px] font-bold"
                              >
                                {t.admin.customApiDeselectVisible}
                              </button>
                            </div>
                          </div>

                          <OrderFieldsEditor
                            fields={customApiGroupFieldsMap[customApiPreviewGroup] || []}
                            onChange={(nextFields) => setGroupCustomFields(customApiPreviewGroup, nextFields)}
                            onApplyAllGroups={
                              customApiWorkbenchGroups.length > 1
                                ? () => applyCustomFieldsToAllGroups(customApiGroupFieldsMap[customApiPreviewGroup] || [])
                                : undefined
                            }
                            t={t}
                            lang={lang}
                          />
                        </div>
                      )}

                      {/* Search, Selection Filters, Batch Actions & Live Profit Margin */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                        <div className="lg:col-span-4 relative">
                          <Search className="w-3.5 h-3.5 text-[var(--gsm-ink-muted)] absolute start-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={previewCustomApiSearch}
                            onChange={(e) => {
                              setPreviewCustomApiSearch(e.target.value);
                              setPreviewCustomApiLimit(40);
                            }}
                            placeholder={t.admin.searchServicesPlaceholder}
                            className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2 ps-8 pe-3 text-xs text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                          />
                        </div>

                        <div className="lg:col-span-5 flex flex-wrap items-center gap-1.5">
                          {(
                            [
                              { id: 'ALL', label: t.admin.filterSourceAll },
                              { id: 'selected', label: t.admin.customApiFilterSelected },
                              { id: 'unselected', label: t.admin.customApiFilterUnselected },
                              { id: 'published', label: t.admin.customApiFilterPublished },
                            ] as const
                          ).map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => setCustomApiSelectionFilter(f.id)}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                                customApiSelectionFilter === f.id
                                  ? 'bg-[#1C6360] text-[#F2FAFA] border-[#1C6360]'
                                  : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)]'
                              }`}
                            >
                              {f.label}
                            </button>
                          ))}
                          {customApiPreviewGroup === 'ALL' && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  setCustomApiServicesBatchSelection(
                                    filteredPreviewCustomApi.map((item) => item.id),
                                    true
                                  )
                                }
                                className="px-2.5 py-1.5 rounded-lg bg-[#F27457]/15 border border-[#F27457]/40 text-[var(--gsm-coral)] text-[11px] font-bold"
                              >
                                {t.admin.customApiSelectAllVisible}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setCustomApiServicesBatchSelection(
                                    filteredPreviewCustomApi.map((item) => item.id),
                                    false
                                  )
                                }
                                className="px-2.5 py-1.5 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] text-[11px] font-bold"
                              >
                                {t.admin.customApiDeselectVisible}
                              </button>
                            </>
                          )}
                          {selectedCustomApiTotalCount > 0 && (
                            <button
                              type="button"
                              onClick={clearAllCustomApiSelection}
                              className="px-2.5 py-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 text-[11px] font-bold"
                            >
                              {t.admin.customApiClearAllSelection}
                            </button>
                          )}
                        </div>

                        <div className="lg:col-span-3 flex items-center justify-end gap-2">
                          <span className="text-[11px] font-bold text-[var(--gsm-ink-sec)] whitespace-nowrap">
                            {t.admin.profitMarginLabel}
                          </span>
                          <input
                            type="number"
                            min="0"
                            max="500"
                            step="0.5"
                            value={customApiWorkbenchMargin}
                            onChange={(e) => setCustomApiWorkbenchMargin(Math.min(500, Math.max(0, Number(e.target.value) || 0)))}
                            className="w-20 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-2.5 py-1.5 text-xs font-mono font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Services Checkbox Table */}
                    <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
                      {filteredPreviewCustomApi.length === 0 ? (
                        <div className="p-8 text-center text-xs text-[var(--gsm-ink-muted)]">{t.admin.noServicesMatch}</div>
                      ) : (
                        <table className="w-full text-start">
                          <thead className="sticky top-0 bg-[var(--gsm-surface)] border-b border-[var(--gsm-border)] z-10">
                            <tr className="text-[11px] font-bold text-[var(--gsm-ink-muted)]">
                              <th className="px-3 py-2.5 text-center w-10">
                                <input
                                  type="checkbox"
                                  checked={
                                    filteredPreviewCustomApi.length > 0 &&
                                    filteredPreviewCustomApi.every((item) => Boolean(selectedCustomApiMap[item.id]))
                                  }
                                  onChange={(e) =>
                                    setCustomApiServicesBatchSelection(
                                      filteredPreviewCustomApi.map((item) => item.id),
                                      e.target.checked
                                    )
                                  }
                                  className="w-4 h-4 accent-[#F27457] cursor-pointer"
                                />
                              </th>
                              <th className="px-3 py-2.5 text-start">{t.dashboard.colService}</th>
                              <th className="px-3 py-2.5 text-start">{t.admin.customApiProviderGroupCol}</th>
                              <th className="px-3 py-2.5 text-start">{t.admin.customApiTargetSectionCol}</th>
                              <th className="px-3 py-2.5 text-start">{t.admin.customFieldsColHeader}</th>
                              <th className="px-3 py-2.5 text-start">{t.admin.colOriginalPrice}</th>
                              <th className="px-3 py-2.5 text-end">{t.admin.colSellingPrice} (+{customApiWorkbenchMargin}%)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--gsm-border-soft)] text-xs">
                            {filteredPreviewCustomApi.slice(0, previewCustomApiLimit).map((cs) => {
                              const orig = Number(cs.basePrice ?? cs.price ?? 0);
                              const sell = Math.max(
                                0,
                                Math.round(orig * (1 + Math.max(0, customApiWorkbenchMargin) / 100) * 100) / 100
                              );
                              const grp = (cs.groupName || previewCustomApiSource.serviceGroupName || 'General').trim();
                              const targetSection = (customApiGroupTargetMap[grp] || grp).trim();
                              const grpFields = customApiGroupFieldsMap[grp] || [];
                              const isSelected = Boolean(selectedCustomApiMap[cs.id]);
                              const isPublished = savedServiceIdsSet.has(cs.id);

                              return (
                                <tr
                                  key={cs.id}
                                  onClick={() => toggleCustomApiServiceSelection(cs.id)}
                                  className={`cursor-pointer transition-colors ${
                                    isSelected
                                      ? 'bg-[#F27457]/[0.08] hover:bg-[#F27457]/[0.12]'
                                      : 'hover:bg-black/[0.03] dark:hover:bg-[#F2FAFA]/[0.03]'
                                  }`}
                                >
                                  <td className="px-3 py-2.5 text-center" onClick={(e) => e.stopPropagation()}>
                                    <input
                                      type="checkbox"
                                      checked={isSelected}
                                      onChange={() => toggleCustomApiServiceSelection(cs.id)}
                                      className="w-4 h-4 accent-[#F27457] cursor-pointer"
                                    />
                                  </td>
                                  <td className="px-3 py-2.5">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="font-bold text-[var(--gsm-ink)]">{cs.name}</span>
                                      {isPublished ? (
                                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">
                                          {t.admin.customApiPublishedBadge}
                                        </span>
                                      ) : (
                                        <span className="px-1.5 py-0.5 rounded bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-muted)] font-bold text-[10px]">
                                          {t.admin.customApiDraftBadge}
                                        </span>
                                      )}
                                    </div>
                                    <div className="text-[11px] font-mono text-[var(--gsm-ink-muted)]">
                                      #{cs.apiId} {cs.deliveryTime ? `· ${cs.deliveryTime}` : ''}
                                    </div>
                                  </td>
                                  <td className="px-3 py-2.5">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setCustomApiPreviewGroup(grp);
                                      }}
                                      className="px-2 py-0.5 rounded bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:border-[#1C6360] text-[11px] font-bold"
                                    >
                                      {grp}
                                    </button>
                                  </td>
                                  <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}>
                                    <input
                                      type="text"
                                      maxLength={80}
                                      value={customApiGroupTargetMap[grp] ?? targetSection}
                                      onChange={(e) => setGroupTargetCategory(grp, e.target.value)}
                                      className="w-36 sm:w-44 bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-lg px-2 py-1 text-[11px] font-bold text-[var(--gsm-coral)] outline-none focus:border-[#F27457]"
                                    />
                                  </td>
                                  <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}>
                                    <button
                                      type="button"
                                      onClick={() => setCustomApiPreviewGroup(grp)}
                                      className="text-start hover:text-[var(--gsm-coral)] transition-colors"
                                    >
                                      {grpFields.length > 0 ? (
                                        <div className="text-[11px] font-semibold text-[var(--gsm-teal)] max-w-[180px] truncate">
                                          {grpFields.map((f) => f.label).join(' · ')}
                                        </div>
                                      ) : (
                                        <span className="text-[11px] text-[var(--gsm-ink-muted)]">IMEI / SN</span>
                                      )}
                                    </button>
                                  </td>
                                  <td className="px-3 py-2.5 font-mono tabular-nums text-[var(--gsm-ink)]">
                                    {orig.toFixed(2)} {t.common.credits}
                                  </td>
                                  <td className="px-3 py-2.5 text-end font-mono tabular-nums font-black text-[var(--gsm-teal)]">
                                    {sell.toFixed(2)} {t.common.credits}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      )}
                    </div>

                    {filteredPreviewCustomApi.length > previewCustomApiLimit && (
                      <div className="p-2.5 border-t border-[var(--gsm-border)] text-center bg-[var(--gsm-surface)]/80">
                        <button
                          type="button"
                          onClick={() => setPreviewCustomApiLimit((prev) => prev + 50)}
                          className="kafill-btn-ghost px-4 py-1 text-xs"
                        >
                          + ({filteredPreviewCustomApi.length - previewCustomApiLimit})
                        </button>
                      </div>
                    )}

                    {/* Workbench Publish Footer */}
                    <div className="p-4 border-t border-[var(--gsm-border)] bg-[var(--gsm-surface)] flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-[var(--gsm-ink-sec)] font-bold">
                        {t.admin.customApiSelectedBadge(selectedCustomApiTotalCount)}
                      </div>
                      <button
                        type="button"
                        disabled={publishingCustomApiServices}
                        onClick={publishSelectedCustomApiServices}
                        className="kafill-btn-coral px-6 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2 disabled:opacity-50"
                      >
                        <CheckCircle2 className={`w-4 h-4 ${publishingCustomApiServices ? 'animate-pulse' : ''}`} />
                        <span>
                          {publishingCustomApiServices
                            ? t.admin.customApiPublishingBtn
                            : t.admin.customApiPublishSelectedBtn(selectedCustomApiTotalCount)}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Secondary DHRU Fusion / RegionUnlocker Card */}
              <div className="bento-card space-y-5 border-[#F27457]/25">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-[var(--gsm-ink)] flex items-center gap-2">
                      <Server className="w-4 h-4 text-[var(--gsm-coral)]" />
                      {t.admin.dhruTitle}
                    </h3>
                    <p className="text-xs text-[var(--gsm-ink-sec)] mt-1 leading-relaxed">{t.admin.dhruDesc}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                        dhruStatus?.configured ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' : 'bg-[var(--gsm-bg)] text-[var(--gsm-ink-muted)] border-[var(--gsm-border)]'
                      }`}
                    >
                      {dhruStatus?.configured ? t.admin.dhruConnectedBadge : t.admin.dhruNotConfiguredBadge}
                    </span>
                    {dhruStatus?.configured && (
                      <span className="text-xs font-mono tabular-nums text-[var(--gsm-teal)] bg-[#1C6360]/12 dark:bg-[#1C6360]/20 border border-[#1C6360]/25 dark:border-[#A0CDCD]/25 px-2.5 py-1 rounded-lg">
                        {t.admin.dhruLiveOriginalCount(liveDhruServices.length)}
                      </span>
                    )}
                  </div>
                </div>

                <form onSubmit={saveAndTestDhruConfig} className="p-4 rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] space-y-3">
                  {dhruStatus?.configured && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--gsm-border)] text-xs">
                      <div className="flex flex-wrap items-center gap-3 text-[var(--gsm-ink-sec)]">
                        <span className="font-mono text-[var(--gsm-teal)]" dir="ltr">{dhruStatus.apiUrl}</span>
                        <span className="font-mono">{dhruStatus.username}</span>
                        {dhruStatus.maskedKey && <span className="font-mono text-[var(--gsm-ink-muted)]" dir="ltr">{dhruStatus.maskedKey}</span>}
                      </div>
                      {dhruStatus.source === 'runtime' && (
                        <button type="button" onClick={disconnectDhruServer} className="text-rose-600 dark:text-rose-400 hover:underline font-bold text-[11px]">
                          {t.admin.dhruDisconnectBtn}
                        </button>
                      )}
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.dhruConnectionStringLabel}</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={dhruForm.connectionString}
                      onChange={(e) => handleDhruConnectionStringChange(e.target.value)}
                      placeholder={t.admin.dhruConnectionStringPlaceholder}
                      className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.dhruUrlLabel}</label>
                      <input
                        type="url"
                        dir="ltr"
                        required
                        value={dhruForm.apiUrl}
                        onChange={(e) => setDhruForm((prev) => ({ ...prev, apiUrl: e.target.value }))}
                        className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.dhruUsernameLabel}</label>
                      <input
                        type="text"
                        dir="ltr"
                        required
                        value={dhruForm.username}
                        onChange={(e) => setDhruForm((prev) => ({ ...prev, username: e.target.value }))}
                        className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">{t.admin.dhruApiKeyLabel}</label>
                      <div className="relative">
                        <input
                          type={showDhruKey ? 'text' : 'password'}
                          dir="ltr"
                          required={!dhruForm.connectionString.trim()}
                          value={dhruForm.apiKey}
                          onChange={(e) => setDhruForm((prev) => ({ ...prev, apiKey: e.target.value }))}
                          className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl py-2.5 ps-3 pe-9 text-xs font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowDhruKey((prev) => !prev)}
                          className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)]"
                        >
                          {showDhruKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button type="submit" disabled={savingDhruConfig} className="kafill-btn-coral px-5 py-2.5 text-xs inline-flex items-center gap-2 disabled:opacity-50">
                      <RefreshCw className={`w-3.5 h-3.5 ${savingDhruConfig ? 'animate-spin' : ''}`} />
                      <span>{savingDhruConfig ? t.admin.dhruSavingConnectBtn : t.admin.dhruSaveConnectBtn}</span>
                    </button>
                  </div>
                </form>

                <div className="p-4 rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
                  <div className="lg:col-span-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[var(--gsm-ink-sec)]">{t.admin.profitMarginLabel}</label>
                      <span className="text-xs font-black font-mono text-[var(--gsm-coral)]">+{dhruProfitMargin}%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={Math.min(100, Math.max(0, dhruProfitMargin))}
                        onChange={(e) => setDhruProfitMargin(Math.max(0, Number(e.target.value)))}
                        className="flex-1 accent-[#F27457]"
                      />
                      <input
                        type="number"
                        min="0"
                        max="500"
                        step="0.5"
                        value={dhruProfitMargin}
                        onChange={(e) => setDhruProfitMargin(Math.min(500, Math.max(0, Number(e.target.value) || 0)))}
                        className="w-24 bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2 text-sm text-[var(--gsm-ink)] font-mono font-bold"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7 flex flex-wrap gap-2.5">
                    <button type="button" onClick={fetchDhruLive} disabled={loadingDhru} className="kafill-btn-ghost px-4 py-3 text-xs inline-flex items-center gap-2">
                      <RefreshCw className={`w-4 h-4 text-[var(--gsm-teal)] ${loadingDhru ? 'animate-spin' : ''}`} />
                      <span>{loadingDhru ? t.admin.dhruFetchingOriginalBtn : t.admin.dhruFetchOriginalBtn}</span>
                    </button>
                    {hasSavedDhru && (
                      <button
                        type="button"
                        onClick={applyDhruProfitMarginToSavedServices}
                        disabled={applyingDhruMargin || syncingDhruServices}
                        className="bg-[#1C6360] hover:bg-[#224D50] border border-[#A0CDCD]/30 text-[#F2FAFA] px-4 py-3 rounded-xl font-bold text-xs inline-flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        <span>{applyingDhruMargin ? t.admin.applyingMarginBtn : t.admin.dhruApplyMarginSavedBtn(dhruProfitMargin)}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={syncServicesFromDhru}
                      disabled={syncingDhruServices || applyingDhruMargin}
                      className="flex-1 min-w-0 sm:min-w-[180px] kafill-btn-coral px-4 py-3 text-xs flex items-center justify-center gap-2"
                    >
                      <RefreshCw className={`w-4 h-4 ${syncingDhruServices ? 'animate-spin' : ''}`} />
                      <span>{syncingDhruServices ? t.admin.dhruSyncingBtn : `${t.admin.dhruSyncNowBtn} (+${dhruProfitMargin}%)`}</span>
                    </button>
                  </div>
                </div>

                {dhruStatus?.error && (
                  <div className="p-3 rounded-xl text-xs font-bold border bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30">{dhruStatus.error}</div>
                )}
                {dhruSyncResult && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold border ${
                      dhruSyncResult.type === 'success'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                        : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                    }`}
                  >
                    {dhruSyncResult.message}
                  </div>
                )}

                {liveDhruServices.length > 0 && (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setShowLiveDhruCatalog((prev) => !prev)}
                        className="inline-flex items-center gap-2 text-xs font-bold text-[var(--gsm-teal)] hover:text-[var(--gsm-coral)]"
                      >
                        {showLiveDhruCatalog ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        <span>{showLiveDhruCatalog ? t.admin.dhruHideCatalogBtn : t.admin.dhruShowCatalogBtn}</span>
                        <span className="font-mono text-[var(--gsm-ink-muted)]">({liveDhruServices.length})</span>
                      </button>
                      {showLiveDhruCatalog && (
                        <div className="relative w-full sm:w-80">
                          <Search className="w-3.5 h-3.5 text-[var(--gsm-ink-muted)] absolute start-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={dhruSearch}
                            onChange={(e) => {
                              setDhruSearch(e.target.value);
                              setDhruLimit(25);
                            }}
                            placeholder={t.admin.dhruSearchPlaceholder}
                            className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2 ps-8 pe-3 text-xs text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                          />
                        </div>
                      )}
                    </div>

                    {showLiveDhruCatalog && (
                      <div className="rounded-2xl border border-[var(--gsm-border)] bg-[var(--gsm-bg)] overflow-hidden">
                        <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
                          <table className="w-full text-start">
                            <thead className="sticky top-0 bg-[var(--gsm-surface)] z-10 border-b border-[var(--gsm-border)]">
                              <tr className="text-[11px] font-bold text-[var(--gsm-ink-muted)]">
                                <th className="px-4 py-3 text-start">{t.dashboard.colService}</th>
                                <th className="px-4 py-3 text-start">{t.admin.selectCategoryLabel}</th>
                                <th className="px-4 py-3 text-start">{t.admin.dhruColOriginalPrice}</th>
                                <th className="px-4 py-3 text-end">{t.admin.colSellingPrice}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--gsm-border-soft)] text-xs">
                              {filteredLiveDhru.slice(0, dhruLimit).map((ds) => {
                                const orig = Number(ds.basePrice ?? ds.price ?? 0);
                                const sell = Math.max(0, Math.round(orig * (1 + Math.max(0, dhruProfitMargin) / 100) * 100) / 100);
                                return (
                                  <tr key={ds.id} className="hover:bg-black/[0.03] dark:hover:bg-[#F2FAFA]/[0.03]">
                                    <td className="px-4 py-2.5">
                                      <div className="font-bold text-[var(--gsm-ink)]">{ds.name}</div>
                                      <div className="text-[11px] font-mono text-[var(--gsm-ink-muted)]">#{ds.apiId}</div>
                                    </td>
                                    <td className="px-4 py-2.5">
                                      <span className="px-2 py-0.5 rounded-lg bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] font-bold">
                                        {ds.category}
                                      </span>
                                    </td>
                                    <td className="px-4 py-2.5 font-mono tabular-nums font-bold text-[var(--gsm-ink)]">
                                      {orig.toFixed(2)} {t.common.credits}
                                    </td>
                                    <td className="px-4 py-2.5 text-end font-mono tabular-nums font-black text-[var(--gsm-coral)]">
                                      {sell.toFixed(2)} {t.common.credits}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                        {filteredLiveDhru.length > dhruLimit && (
                          <div className="p-3 border-t border-[var(--gsm-border)] text-center bg-[var(--gsm-surface)]/80">
                            <button type="button" onClick={() => setDhruLimit((prev) => prev + 50)} className="kafill-btn-ghost px-4 py-1.5 text-xs">
                              + ({filteredLiveDhru.length - dhruLimit})
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Saved Services Management Table */}
              <div className="bento-card !p-0 overflow-hidden">
                <div className="p-5 border-b border-[var(--gsm-border)] flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-bold text-[var(--gsm-ink)] flex items-center gap-2">
                    <Package className="w-4 h-4 text-[var(--gsm-coral)]" />
                    {t.admin.savedServicesListTitle}
                    <span className="text-xs font-mono text-[var(--gsm-ink-muted)]">({adminFilteredServices.length})</span>
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {(['ALL', 'custom_api', 'manual', 'dhru'] as const).map((src) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => {
                          setAdminServiceFilter(src);
                          setConfirmBulkDeleteSaved(false);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                          adminServiceFilter === src
                            ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                            : 'bg-[var(--gsm-bg)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)] hover:text-[var(--gsm-ink)]'
                        }`}
                      >
                        {src === 'ALL'
                          ? t.admin.filterSourceAll
                          : src === 'custom_api'
                          ? t.admin.filterSourceCustomApi
                          : src === 'manual'
                          ? t.admin.filterSourceManual
                          : t.admin.filterSourceDhru}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 border-b border-[var(--gsm-border)] bg-[var(--gsm-bg)]/70 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div className="relative sm:col-span-6">
                    <Search className="w-4 h-4 text-[var(--gsm-ink-muted)] absolute start-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={adminServiceSearch}
                      onChange={(e) => {
                        setAdminServiceSearch(e.target.value);
                        setConfirmBulkDeleteSaved(false);
                      }}
                      placeholder={t.admin.searchServicesPlaceholder}
                      className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl py-2.5 ps-9 pe-3 text-xs text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                    />
                  </div>
                  <select
                    value={adminServiceCategoryFilter}
                    onChange={(e) => {
                      setAdminServiceCategoryFilter(e.target.value);
                      setConfirmBulkDeleteSaved(false);
                    }}
                    className="sm:col-span-3 bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                  >
                    <option value="ALL">{t.services.catAll}</option>
                    {allSelectableCategories.map((catName) => (
                      <option key={catName} value={catName}>
                        {catName}
                      </option>
                    ))}
                  </select>
                  <div className="sm:col-span-3 flex justify-end">
                    {adminFilteredServices.length > 0 && (
                      confirmBulkDeleteSaved ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={bulkDeletingServices}
                            onClick={() => {
                              handleBulkDeleteServices(adminFilteredServices);
                              setConfirmBulkDeleteSaved(false);
                            }}
                            className="px-3 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
                          >
                            {t.admin.bulkDeleteConfirmBtn(adminFilteredServices.length)}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmBulkDeleteSaved(false)}
                            className="px-2.5 py-2 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-xs font-bold text-[var(--gsm-ink-sec)]"
                          >
                            {t.common.cancel}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={bulkDeletingServices}
                          onClick={() => setConfirmBulkDeleteSaved(true)}
                          className="w-full sm:w-auto px-3 py-2 rounded-xl bg-rose-500/12 border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t.admin.bulkDeleteFilteredBtn(adminFilteredServices.length)}</span>
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  {adminFilteredServices.length === 0 ? (
                    <div className="p-10 text-center text-xs text-[var(--gsm-ink-muted)]">{t.admin.noServicesMatch}</div>
                  ) : (
                    <table className="w-full text-start">
                      <thead>
                        <tr className="text-[11px] font-bold text-[var(--gsm-ink-muted)] border-b border-[var(--gsm-border)] bg-[var(--gsm-surface-alt)]">
                          <th className="px-4 py-3 text-start">{t.dashboard.colService}</th>
                          <th className="px-4 py-3 text-start">{t.admin.selectCategoryLabel}</th>
                          <th className="px-4 py-3 text-start">{t.admin.colOriginalPrice}</th>
                          <th className="px-4 py-3 text-start">{t.admin.colSellingPrice}</th>
                          <th className="px-4 py-3 text-start">{t.admin.colStatus}</th>
                          <th className="px-4 py-3 text-end">{t.admin.colActions}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--gsm-border-soft)] text-xs">
                        {adminFilteredServices.slice(0, adminServiceLimit).map((srv) => {
                          const isCustom = isCustomApiService(srv);
                          const isDhru = !isCustom && (srv.provider === 'dhru' || String(srv.id).startsWith('dhru_'));
                          const origPrice = isDhru
                            ? (dhruBasePriceById.get(srv.id) ?? (srv.apiId ? dhruBasePriceByApiId.get(String(srv.apiId)) : undefined))
                            : undefined;
                          const sellPrice = Number(srv.price || 0);
                          const pctDiff = origPrice !== undefined && origPrice > 0 ? Math.round(((sellPrice - origPrice) / origPrice) * 1000) / 10 : null;

                          return (
                            <tr key={srv.id} className="hover:bg-black/[0.03] dark:hover:bg-[#F2FAFA]/[0.03]">
                              <td className="px-4 py-3">
                                <div className="font-bold text-[var(--gsm-ink)]">{srv.name}</div>
                                <div className="text-[11px] text-[var(--gsm-ink-muted)] flex flex-wrap items-center gap-2 mt-0.5">
                                  {isCustom && (
                                    <span className="px-1.5 py-0.5 rounded bg-[#1C6360]/15 dark:bg-[#1C6360]/30 text-[var(--gsm-teal)] font-mono text-[10px] font-bold">
                                      API
                                    </span>
                                  )}
                                  {isDhru && (
                                    <span className="px-1.5 py-0.5 rounded bg-[#F27457]/15 text-[var(--gsm-coral)] font-mono text-[10px] font-bold">
                                      DHRU
                                    </span>
                                  )}
                                  {srv.groupName && <span>{srv.groupName}</span>}
                                  {srv.deliveryTime && <span className="font-mono">· {srv.deliveryTime}</span>}
                                </div>
                                {Array.isArray(srv.customFields) && srv.customFields.length > 0 && (
                                  <div className="text-[11px] text-[var(--gsm-teal)] mt-0.5 truncate max-w-[300px]">
                                    {t.admin.customFieldsColHeader}: {srv.customFields.map((f) => f.label).join(' · ')}
                                  </div>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] font-bold">
                                  {srv.category}
                                </span>
                              </td>
                              <td className="px-4 py-3 font-mono tabular-nums text-[var(--gsm-ink-sec)]">
                                {isDhru ? (
                                  origPrice !== undefined ? (
                                    <span>{origPrice.toFixed(2)} {t.common.credits}</span>
                                  ) : (
                                    <span className="text-[var(--gsm-ink-muted)]">---</span>
                                  )
                                ) : isCustom ? (
                                  <span className="text-[var(--gsm-teal)]">API</span>
                                ) : (
                                  <span className="text-[var(--gsm-ink-muted)]">{t.admin.manualSourceLabel}</span>
                                )}
                              </td>
                              <td className="px-4 py-3 font-mono tabular-nums font-bold text-[var(--gsm-teal)]">
                                <div className="flex items-center gap-2">
                                  <span>{sellPrice.toFixed(2)} {t.common.credits}</span>
                                  {pctDiff !== null && pctDiff > 0 && <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">+{pctDiff}%</span>}
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <button
                                  type="button"
                                  onClick={() => handleToggleServiceStatus(srv)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border inline-flex items-center gap-1 ${
                                    srv.status !== 'inactive'
                                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                      : 'bg-[var(--gsm-bg)] text-[var(--gsm-ink-muted)] border-[var(--gsm-border)]'
                                  }`}
                                >
                                  {srv.status !== 'inactive' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                                  {srv.status !== 'inactive' ? t.admin.activeLabel : t.admin.inactiveLabel}
                                </button>
                              </td>
                              <td className="px-4 py-3 text-end">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => startEditService(srv)}
                                    className="px-2.5 py-1.5 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] hover:border-[#F27457] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-coral)] font-bold inline-flex items-center gap-1"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                    {t.admin.editBtn}
                                  </button>
                                  {confirmDeleteServiceId === srv.id ? (
                                    <div className="inline-flex items-center gap-1">
                                      <button type="button" onClick={() => handleDeleteService(srv)} className="px-2 py-1.5 rounded-lg bg-rose-600 text-white font-bold">
                                        {t.admin.confirmDeleteBtn}
                                      </button>
                                      <button type="button" onClick={() => setConfirmDeleteServiceId(null)} className="px-2 py-1.5 rounded-lg bg-[var(--gsm-bg)] text-[var(--gsm-ink-sec)] font-bold">
                                        {t.common.cancel}
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteServiceId(srv.id)}
                                      className="p-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/15"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
                {adminFilteredServices.length > adminServiceLimit && (
                  <div className="p-4 border-t border-[var(--gsm-border)] text-center">
                    <button type="button" onClick={() => setAdminServiceLimit((prev) => prev + 50)} className="kafill-btn-ghost px-5 py-2 text-xs">
                      + ({adminFilteredServices.length - adminServiceLimit})
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: ADDED APIS EXPLORER */}
          {adminTab === 'added-apis' && (() => {
            const comboboxTerm = apiComboboxQuery.trim().toLowerCase();
            const comboboxFilteredEntries = !comboboxTerm
              ? addedApisEntries
              : addedApisEntries.filter(
                  (entry) =>
                    entry.companyName.toLowerCase().includes(comboboxTerm) ||
                    (entry.serviceGroupName || '').toLowerCase().includes(comboboxTerm) ||
                    (entry.apiUrl || '').toLowerCase().includes(comboboxTerm) ||
                    entry.apiType.toLowerCase().includes(comboboxTerm)
                );

            const selectedDisplayText = selectedAddedApiEntry
              ? `${selectedAddedApiEntry.companyName}${
                  selectedAddedApiEntry.serviceGroupName &&
                  selectedAddedApiEntry.serviceGroupName !== selectedAddedApiEntry.companyName
                    ? ` · ${selectedAddedApiEntry.serviceGroupName}`
                    : ''
                } (${selectedAddedApiEntry.totalCount})`
              : '';

            const handlePickApiEntry = (entry: AddedApiListEntry) => {
              setAddedApiServicesSearch('');
              setAddedApiGroupFilter('ALL');
              setAddedApiSelectionFilter('ALL');
              setEditingAddedApiTemplateGroup(null);
              setAddedApiTableLimit(50);
              setConfirmDeleteAddedApiId(null);
              setConfirmUnpublishAddedApiId(null);
              setConfirmUnpublishSelectedAddedApi(false);
              setApiComboboxOpen(false);
              setApiComboboxQuery('');
              selectAddedApiSource(entry.id);
            };

            return (
              <div className="space-y-5">
                {/* Top Header Bar with Add New API Action */}
                <div className="bento-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <Code2 className="w-5 h-5 text-[var(--gsm-coral)] shrink-0" />
                      <h2 className="text-lg sm:text-xl font-black text-[var(--gsm-ink)]">{t.admin.addedApisTitle}</h2>
                      <span className="text-xs font-mono tabular-nums text-[var(--gsm-teal)] font-bold">
                        ({addedApisEntries.length})
                      </span>
                    </div>
                    <p className="text-xs text-[var(--gsm-ink-sec)] mt-1 leading-relaxed">
                      {t.admin.addedApisSubtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={openAddNewApiModal}
                    className="kafill-btn-coral px-5 py-2.5 text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4 shrink-0" />
                    <span>{t.admin.addNewApiBtn}</span>
                  </button>
                </div>

                {customApiNotice && (
                  <div
                    className={`p-3.5 rounded-xl text-xs font-bold border flex items-center justify-between gap-3 ${
                      customApiNotice.type === 'success'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                        : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {customApiNotice.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0" />
                      )}
                      <span className="leading-relaxed">{customApiNotice.message}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCustomApiNotice(null)}
                      aria-label={t.common.close}
                      className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Combobox Selector Card */}
                <div className="bento-card space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="added-api-combobox-input"
                      className="text-xs font-black text-[var(--gsm-ink)] flex items-center gap-2"
                    >
                      <Building2 className="w-4 h-4 text-[var(--gsm-teal)] shrink-0" />
                      <span>{t.admin.addedApisListTitle}</span>
                      <span className="text-xs font-mono tabular-nums font-bold text-[var(--gsm-ink-muted)]">
                        ({t.admin.addedApisListCount(addedApisEntries.length)})
                      </span>
                    </label>

                    {selectedAddedApiEntry && !selectedAddedApiEntry.isPrimaryDhru && selectedAddedApiEntry.rawSource && (
                      <div className="shrink-0">
                        {confirmDeleteAddedApiId === selectedAddedApiEntry.id ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={loadingCustomApiActionId === selectedAddedApiEntry.id}
                              onClick={() => {
                                deleteCustomApiSource(selectedAddedApiEntry.rawSource!);
                                setConfirmDeleteAddedApiId(null);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold whitespace-nowrap"
                            >
                              {t.admin.confirmDeleteBtn}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteAddedApiId(null)}
                              className="px-2.5 py-1.5 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] text-xs font-bold whitespace-nowrap"
                            >
                              {t.common.cancel}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteAddedApiId(selectedAddedApiEntry.id)}
                            className="px-2.5 py-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{t.admin.customApiDeleteBtn}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {addedApisEntries.length === 0 ? (
                    <div className="p-6 rounded-xl bg-[var(--gsm-bg)] border border-dashed border-[var(--gsm-border)] text-center space-y-3">
                      <div className="text-sm font-black text-[var(--gsm-ink)]">{t.admin.addedApisEmptyTitle}</div>
                      <p className="text-xs text-[var(--gsm-ink-sec)] leading-relaxed">{t.admin.addedApisEmptyDesc}</p>
                      <button
                        type="button"
                        onClick={openAddNewApiModal}
                        className="kafill-btn-coral px-4 py-2 text-xs inline-flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t.admin.addNewApiBtn}</span>
                      </button>
                    </div>
                  ) : (
                    <div ref={apiComboboxRef} className="relative">
                      <div className="relative flex items-center">
                        <input
                          id="added-api-combobox-input"
                          type="text"
                          role="combobox"
                          aria-expanded={apiComboboxOpen}
                          aria-controls="added-api-combobox-listbox"
                          aria-autocomplete="list"
                          value={apiComboboxOpen ? apiComboboxQuery : selectedDisplayText}
                          placeholder={
                            apiComboboxOpen && selectedDisplayText
                              ? selectedDisplayText
                              : t.admin.selectApiPromptTitle
                          }
                          onFocus={() => {
                            setApiComboboxOpen(true);
                            setApiComboboxQuery('');
                          }}
                          onClick={() => {
                            if (!apiComboboxOpen) {
                              setApiComboboxOpen(true);
                              setApiComboboxQuery('');
                            }
                          }}
                          onChange={(e) => {
                            if (!apiComboboxOpen) setApiComboboxOpen(true);
                            setApiComboboxQuery(e.target.value);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && apiComboboxOpen && comboboxFilteredEntries.length > 0) {
                              e.preventDefault();
                              handlePickApiEntry(comboboxFilteredEntries[0]);
                            }
                          }}
                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-3 ps-4 pe-11 text-sm font-bold text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457] transition-colors cursor-pointer focus:cursor-text"
                        />
                        <button
                          type="button"
                          aria-label={t.admin.selectApiPromptTitle}
                          onClick={() => {
                            setApiComboboxOpen((prev) => {
                              const next = !prev;
                              if (next) setApiComboboxQuery('');
                              return next;
                            });
                          }}
                          className="absolute end-2 top-1/2 -translate-y-1/2 p-2 rounded-lg text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)]"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${apiComboboxOpen ? 'rotate-180 text-[var(--gsm-coral)]' : ''}`}
                          />
                        </button>
                      </div>

                      {apiComboboxOpen && (
                        <div
                          id="added-api-combobox-listbox"
                          role="listbox"
                          className="absolute z-40 start-0 end-0 mt-2 max-h-72 overflow-y-auto rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] shadow-2xl divide-y divide-[var(--gsm-border-soft)]"
                        >
                          {comboboxFilteredEntries.length === 0 ? (
                            <div className="p-4 text-center text-xs text-[var(--gsm-ink-muted)]">
                              {t.admin.noServicesFound}
                            </div>
                          ) : (
                            comboboxFilteredEntries.map((entry) => {
                              const isSelected = selectedAddedApiId === entry.id;
                              return (
                                <button
                                  key={entry.id}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => handlePickApiEntry(entry)}
                                  className={`w-full px-4 py-3 text-start flex items-center justify-between gap-3 transition-colors ${
                                    isSelected
                                      ? 'bg-[#F27457]/[0.12] text-[var(--gsm-ink)]'
                                      : 'hover:bg-[var(--gsm-bg)] text-[var(--gsm-ink)]'
                                  }`}
                                >
                                  <div className="min-w-0 space-y-0.5">
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span className="text-sm font-black truncate">{entry.companyName}</span>
                                      {entry.serviceGroupName && entry.serviceGroupName !== entry.companyName && (
                                        <span className="text-xs font-semibold text-[var(--gsm-ink-sec)] truncate">
                                          · {entry.serviceGroupName}
                                        </span>
                                      )}
                                      {entry.isPrimaryDhru && (
                                        <span className="text-[11px] font-bold text-[var(--gsm-teal)] shrink-0">
                                          · {t.admin.apiPrimaryDhruBadge}
                                        </span>
                                      )}
                                    </div>
                                    <div className="text-[11px] font-mono text-[var(--gsm-ink-muted)] truncate" dir="ltr">
                                      {entry.apiUrl}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2 shrink-0 text-xs font-mono tabular-nums">
                                    <span className="uppercase font-bold text-[var(--gsm-coral)]">{entry.apiType}</span>
                                    <span className="text-[var(--gsm-ink-muted)]">·</span>
                                    <span className="font-bold text-[var(--gsm-teal)]">{entry.totalCount} srv</span>
                                    {isSelected && <Check className="w-4 h-4 text-[var(--gsm-coral)]" />}
                                  </div>
                                </button>
                              );
                            })
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Selected API Services Organized Table & Group Template Configurator */}
                <div className="bento-card !p-0 overflow-hidden">
                  {!selectedAddedApiEntry ? (
                    <div className="p-10 sm:p-12 text-center space-y-3">
                      <div className="w-12 h-12 mx-auto rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] flex items-center justify-center text-[var(--gsm-teal)]">
                        <Server className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-black text-[var(--gsm-ink)]">{t.admin.selectApiPromptTitle}</h3>
                      <p className="text-xs text-[var(--gsm-ink-sec)] max-w-md mx-auto leading-relaxed">
                        {t.admin.selectApiPromptDesc}
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Selected API Table Header */}
                      <div className="p-4 sm:p-5 border-b border-[var(--gsm-border)] space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <div className="text-[11px] font-bold text-[var(--gsm-teal)]">
                              {t.admin.apiCompanyLabel}{' '}
                              <span className="text-[var(--gsm-ink)] font-black">{selectedAddedApiEntry.companyName}</span>
                            </div>
                            <h3 className="text-base sm:text-lg font-black text-[var(--gsm-ink)] flex flex-wrap items-center gap-2">
                              <span>{t.admin.apiServicesTableTitle}</span>
                              {selectedAddedApiEntry.serviceGroupName &&
                                selectedAddedApiEntry.serviceGroupName !== selectedAddedApiEntry.companyName && (
                                  <span className="text-xs font-bold text-[var(--gsm-ink-sec)]">
                                    · {selectedAddedApiEntry.serviceGroupName}
                                  </span>
                                )}
                              <span className="text-xs font-mono tabular-nums font-bold text-[var(--gsm-coral)]">
                                ({filteredAddedApiServices.length} / {rawSelectedAddedApiServices.length})
                              </span>
                            </h3>
                            <div className="text-[11px] font-mono text-[var(--gsm-ink-muted)] truncate" dir="ltr">
                              {selectedAddedApiEntry.apiUrl}
                              {selectedAddedApiEntry.maskedKey ? ` · Key: ${selectedAddedApiEntry.maskedKey}` : ''}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <span className="px-3 py-1.5 rounded-xl bg-[#F27457]/15 border border-[#F27457]/35 text-[var(--gsm-coral)] text-xs font-black tabular-nums">
                              {t.admin.customApiSelectedBadge(addedApiSelectedTotalCount)}
                            </span>
                            <button
                              type="button"
                              disabled={loadingAddedApiId === selectedAddedApiEntry.id}
                              onClick={() => selectAddedApiSource(selectedAddedApiEntry.id, true)}
                              className="kafill-btn-ghost px-3.5 py-2 text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
                            >
                              <RefreshCw
                                className={`w-3.5 h-3.5 ${loadingAddedApiId === selectedAddedApiEntry.id ? 'animate-spin' : ''}`}
                              />
                              <span>{t.admin.apiRefreshServicesBtn}</span>
                            </button>
                          </div>
                        </div>

                        {/* Search, Group Filter, Selection Filter, Batch Controls & Live Profit Margin */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-center">
                          <div className="lg:col-span-5 relative">
                            <Search className="w-4 h-4 text-[var(--gsm-ink-muted)] absolute start-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={addedApiServicesSearch}
                              onChange={(e) => {
                                setAddedApiServicesSearch(e.target.value);
                                setAddedApiTableLimit(50);
                              }}
                              placeholder={t.admin.apiSearchServicesPlaceholder}
                              className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2 ps-9 pe-3 text-xs text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                            />
                          </div>
                          <div className="lg:col-span-4">
                            <select
                              value={addedApiGroupFilter}
                              onChange={(e) => {
                                setAddedApiGroupFilter(e.target.value);
                                setAddedApiTableLimit(50);
                              }}
                              className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                            >
                              <option value="ALL">
                                {t.admin.apiGroupFilterAll} ({rawSelectedAddedApiServices.length})
                              </option>
                              {addedApiGroupStats.map((grp) => (
                                <option key={grp.name} value={grp.name}>
                                  {grp.name} ({grp.selected > 0 ? `${grp.selected}/${grp.total}` : grp.total})
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="lg:col-span-3 flex items-center justify-end gap-2">
                            <span className="text-[11px] font-bold text-[var(--gsm-ink-sec)] whitespace-nowrap">
                              {t.admin.profitMarginLabel}
                            </span>
                            <input
                              type="number"
                              min="0"
                              max="500"
                              step="0.5"
                              value={addedApiPublishMargin}
                              onChange={(e) =>
                                setAddedApiPublishMargin(Math.min(500, Math.max(0, Number(e.target.value) || 0)))
                              }
                              className="w-20 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-2.5 py-1.5 text-xs font-mono tabular-nums font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {(
                              [
                                { id: 'ALL', label: t.admin.filterSourceAll },
                                { id: 'selected', label: t.admin.customApiFilterSelected },
                                { id: 'unselected', label: t.admin.customApiFilterUnselected },
                                { id: 'published', label: t.admin.customApiFilterPublished },
                              ] as const
                            ).map((f) => (
                              <button
                                key={f.id}
                                type="button"
                                onClick={() => setAddedApiSelectionFilter(f.id)}
                                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                                  addedApiSelectionFilter === f.id
                                    ? 'bg-[#1C6360] text-[#F2FAFA] border-[#1C6360]'
                                    : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:border-[#F27457]/50'
                                }`}
                              >
                                {f.label}
                              </button>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              disabled={filteredAddedApiServices.length === 0}
                              onClick={() =>
                                setAddedApiServicesBatchSelection(
                                  filteredAddedApiServices.map((item) => item.id),
                                  true
                                )
                              }
                              className="px-2.5 py-1.5 rounded-lg bg-[#F27457]/15 border border-[#F27457]/40 text-[var(--gsm-coral)] text-[11px] font-bold whitespace-nowrap disabled:opacity-40"
                            >
                              {t.admin.customApiSelectAllVisible}
                            </button>
                            <button
                              type="button"
                              disabled={filteredAddedApiServices.length === 0}
                              onClick={() =>
                                setAddedApiServicesBatchSelection(
                                  filteredAddedApiServices.map((item) => item.id),
                                  false
                                )
                              }
                              className="px-2.5 py-1.5 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] text-[11px] font-bold whitespace-nowrap disabled:opacity-40"
                            >
                              {t.admin.customApiDeselectVisible}
                            </button>
                            {addedApiSelectedTotalCount > 0 && (
                              <button
                                type="button"
                                onClick={clearAllAddedApiSelection}
                                className="px-2.5 py-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 text-[11px] font-bold whitespace-nowrap"
                              >
                                {t.admin.customApiClearAllSelection}
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Per-Selected-Group Template & Target Category Panel */}
                        <div className="p-3.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] space-y-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-xs font-black text-[var(--gsm-ink)] flex items-center gap-2">
                                <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--gsm-coral)] shrink-0" />
                                <span>{t.admin.apiSelectedGroupsTemplatesTitle}</span>
                                <span className="text-[11px] font-mono tabular-nums text-[var(--gsm-teal)] font-bold">
                                  ({selectedAddedApiGroups.length})
                                </span>
                              </div>
                              <p className="text-[11px] text-[var(--gsm-ink-sec)] mt-0.5 leading-relaxed">
                                {t.admin.apiSelectedGroupsTemplatesDesc}
                              </p>
                            </div>
                          </div>

                          {selectedAddedApiGroups.length === 0 ? (
                            <div className="p-3 rounded-lg bg-[var(--gsm-surface)] border border-dashed border-[var(--gsm-border)] text-[11px] text-[var(--gsm-ink-muted)] leading-relaxed">
                              {t.admin.apiNoGroupSelectedForPublish}
                            </div>
                          ) : (
                            <div className="space-y-2.5">
                              {selectedAddedApiGroups.map((grp) => {
                                const currentFields = addedApiGroupFieldsMap[grp.name] || [];
                                const currentPresetId = detectOrderTemplatePresetId(currentFields);
                                const currentTarget = addedApiGroupTargetMap[grp.name] ?? grp.name;
                                const isEditingFields = editingAddedApiTemplateGroup === grp.name;
                                return (
                                  <div
                                    key={grp.name}
                                    className="p-3 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-3"
                                  >
                                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
                                      <div className="md:col-span-3 min-w-0">
                                        <div className="text-xs font-black text-[var(--gsm-ink)] truncate" title={grp.name}>
                                          {grp.name}
                                        </div>
                                        <div className="text-[11px] font-mono tabular-nums text-[var(--gsm-teal)]">
                                          {grp.selected} / {grp.total}
                                        </div>
                                      </div>

                                      <div className="md:col-span-3">
                                        <input
                                          type="text"
                                          maxLength={80}
                                          value={currentTarget}
                                          onChange={(e) => setAddedApiGroupTarget(grp.name, e.target.value)}
                                          placeholder={t.admin.customApiTargetCatPlaceholder}
                                          aria-label={t.admin.customApiTargetSectionCol}
                                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-lg px-2.5 py-1.5 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                                        />
                                      </div>

                                      <div className="md:col-span-2">
                                        <select
                                          value={allSelectableCategories.includes(currentTarget) ? currentTarget : ''}
                                          onChange={(e) => {
                                            if (e.target.value) setAddedApiGroupTarget(grp.name, e.target.value);
                                          }}
                                          aria-label={t.admin.selectCategoryLabel}
                                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-lg px-2.5 py-1.5 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                                        >
                                          <option value="">{t.admin.selectCategoryLabel}...</option>
                                          {allSelectableCategories.map((catName) => (
                                            <option key={catName} value={catName}>
                                              {catName}
                                            </option>
                                          ))}
                                        </select>
                                      </div>

                                      <div className="md:col-span-3">
                                        <select
                                          value={currentPresetId}
                                          aria-label={t.admin.apiTemplateColHeader}
                                          onChange={(e) => {
                                            const chosen = e.target.value as 'imei' | 'rental' | 'social' | 'remote' | 'custom';
                                            if (chosen === 'custom') {
                                              setEditingAddedApiTemplateGroup(grp.name);
                                            } else {
                                              setAddedApiGroupFields(grp.name, buildOrderTemplatePreset(chosen, lang));
                                            }
                                          }}
                                          className="w-full bg-[var(--gsm-bg)] border border-[#F27457]/45 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                                        >
                                          <option value="imei">{t.admin.customFieldsPresetImei}</option>
                                          <option value="rental">{t.admin.customFieldsPresetToolRental}</option>
                                          <option value="social">{t.admin.customFieldsPresetSocialRecovery}</option>
                                          <option value="remote">{t.admin.customFieldsPresetRemoteUsb}</option>
                                          <option value="custom">{t.admin.apiTemplateCustomOption}</option>
                                        </select>
                                      </div>

                                      <div className="md:col-span-1 flex justify-end">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setEditingAddedApiTemplateGroup((prev) => (prev === grp.name ? null : grp.name))
                                          }
                                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border whitespace-nowrap transition-colors ${
                                            isEditingFields
                                              ? 'bg-[#F27457] text-[#1B1717] border-[#F27457]'
                                              : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:border-[#F27457]'
                                          }`}
                                        >
                                          {t.admin.apiCustomizeFieldsBtn}
                                        </button>
                                      </div>
                                    </div>

                                    {isEditingFields && (
                                      <OrderFieldsEditor
                                        fields={currentFields}
                                        onChange={(nextFields) => setAddedApiGroupFields(grp.name, nextFields)}
                                        onApplyAllGroups={
                                          selectedAddedApiGroups.length > 1
                                            ? () =>
                                                applyAddedApiFieldsToAllGroups(
                                                  currentFields,
                                                  selectedAddedApiGroups.map((g) => g.name)
                                                )
                                            : undefined
                                        }
                                        t={t}
                                        lang={lang}
                                      />
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Table Content: Loading / Error / Empty / Data */}
                      {loadingAddedApiId === selectedAddedApiEntry.id ? (
                        <div className="p-6 space-y-3">
                          <div className="text-xs font-bold text-[var(--gsm-teal)] flex items-center gap-2">
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>{t.admin.apiServicesLoading}</span>
                          </div>
                          {[0, 1, 2, 3, 4].map((rowIdx) => (
                            <div
                              key={rowIdx}
                              className="h-10 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border-soft)] animate-pulse"
                            />
                          ))}
                        </div>
                      ) : addedApiError ? (
                        <div className="p-8 text-center space-y-3">
                          <AlertCircle className="w-7 h-7 mx-auto text-rose-500" />
                          <div className="text-xs font-bold text-rose-700 dark:text-rose-300">{addedApiError}</div>
                          <button
                            type="button"
                            onClick={() => selectAddedApiSource(selectedAddedApiEntry.id, true)}
                            className="kafill-btn-ghost px-4 py-2 text-xs inline-flex items-center gap-1.5"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>{t.admin.apiRefreshServicesBtn}</span>
                          </button>
                        </div>
                      ) : filteredAddedApiServices.length === 0 ? (
                        <div className="p-10 text-center text-xs text-[var(--gsm-ink-muted)]">
                          {t.admin.noServicesFound}
                        </div>
                      ) : (
                        <>
                          <div className="overflow-x-auto">
                            <table className="w-full text-start border-collapse">
                              <thead className="bg-[var(--gsm-bg)] text-[var(--gsm-ink-muted)] text-[11px] font-bold border-b border-[var(--gsm-border)]">
                                <tr>
                                  <th className="py-3 px-3 text-center w-10">
                                    <input
                                      type="checkbox"
                                      aria-label={t.admin.customApiSelectAllVisible}
                                      checked={
                                        filteredAddedApiServices.length > 0 &&
                                        filteredAddedApiServices.every((item) => Boolean(addedApiSelectedMap[item.id]))
                                      }
                                      onChange={(e) =>
                                        setAddedApiServicesBatchSelection(
                                          filteredAddedApiServices.map((item) => item.id),
                                          e.target.checked
                                        )
                                      }
                                      className="w-4 h-4 accent-[#F27457] cursor-pointer"
                                    />
                                  </th>
                                  <th className="py-3 px-3 text-start whitespace-nowrap">{t.admin.apiColId}</th>
                                  <th className="py-3 px-3 text-start">{t.admin.apiColService}</th>
                                  <th className="py-3 px-3 text-start whitespace-nowrap">{t.admin.apiColGroup}</th>
                                  <th className="py-3 px-3 text-start whitespace-nowrap">{t.admin.apiTemplateColHeader}</th>
                                  <th className="py-3 px-3 text-start whitespace-nowrap">{t.admin.apiColDelivery}</th>
                                  <th className="py-3 px-3 text-start whitespace-nowrap">{t.admin.apiColBasePrice}</th>
                                  <th className="py-3 px-3 text-start whitespace-nowrap">
                                    {t.admin.apiColSellPrice} (+{addedApiPublishMargin}%)
                                  </th>
                                  <th className="py-3 px-3 text-start whitespace-nowrap">{t.admin.apiColPublishState}</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[var(--gsm-border-soft)] text-xs">
                                {filteredAddedApiServices.slice(0, addedApiTableLimit).map((srv) => {
                                  const baseVal = Number(srv.basePrice ?? srv.price ?? 0);
                                  const sellVal = Math.max(
                                    0,
                                    Math.round(baseVal * (1 + Math.max(0, addedApiPublishMargin) / 100) * 100) / 100
                                  );
                                  const isSelected = Boolean(addedApiSelectedMap[srv.id]);
                                  const isPublished = savedServiceIdsSet.has(srv.id);
                                  const grpName = (srv.groupName || addedApiFallbackGroup).trim();
                                  const grpFields = addedApiGroupFieldsMap[grpName] || [];
                                  const grpPresetId = detectOrderTemplatePresetId(grpFields);
                                  return (
                                    <tr
                                      key={srv.id}
                                      onClick={() => toggleAddedApiServiceSelection(srv.id)}
                                      className={`cursor-pointer transition-colors ${
                                        isSelected
                                          ? 'bg-[#F27457]/[0.08] hover:bg-[#F27457]/[0.12]'
                                          : 'hover:bg-[var(--gsm-bg)]/60'
                                      }`}
                                    >
                                      <td className="py-3 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                                        <input
                                          type="checkbox"
                                          aria-label={srv.name}
                                          checked={isSelected}
                                          onChange={() => toggleAddedApiServiceSelection(srv.id)}
                                          className="w-4 h-4 accent-[#F27457] cursor-pointer"
                                        />
                                      </td>
                                      <td className="py-3 px-3 font-mono tabular-nums text-[11px] text-[var(--gsm-ink-muted)] whitespace-nowrap">
                                        {srv.apiId || srv.id}
                                      </td>
                                      <td className="py-3 px-3 min-w-[200px] max-w-[340px]">
                                        <div className="font-bold text-[var(--gsm-ink)] leading-snug">{srv.name}</div>
                                        {srv.description && (
                                          <div className="text-[11px] text-[var(--gsm-ink-muted)] truncate mt-0.5">
                                            {srv.description}
                                          </div>
                                        )}
                                      </td>
                                      <td className="py-3 px-3 text-[var(--gsm-ink-sec)] whitespace-nowrap">
                                        {grpName}
                                      </td>
                                      <td className="py-3 px-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                                        <select
                                          value={grpPresetId}
                                          aria-label={`${t.admin.apiTemplateColHeader} - ${grpName}`}
                                          onChange={(e) => {
                                            const chosen = e.target.value as 'imei' | 'rental' | 'social' | 'remote' | 'custom';
                                            if (chosen === 'custom') {
                                              if (!isSelected) toggleAddedApiServiceSelection(srv.id);
                                              setEditingAddedApiTemplateGroup(grpName);
                                            } else {
                                              setAddedApiGroupFields(grpName, buildOrderTemplatePreset(chosen, lang));
                                            }
                                          }}
                                          className="bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-lg px-2 py-1 text-[11px] font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                                        >
                                          <option value="imei">{t.admin.customFieldsPresetImei}</option>
                                          <option value="rental">{t.admin.customFieldsPresetToolRental}</option>
                                          <option value="social">{t.admin.customFieldsPresetSocialRecovery}</option>
                                          <option value="remote">{t.admin.customFieldsPresetRemoteUsb}</option>
                                          <option value="custom">{t.admin.apiTemplateCustomOption}</option>
                                        </select>
                                      </td>
                                      <td className="py-3 px-3 text-[var(--gsm-ink-sec)] whitespace-nowrap">
                                        {srv.deliveryTime || '—'}
                                      </td>
                                      <td className="py-3 px-3 font-mono tabular-nums text-[var(--gsm-ink-sec)] whitespace-nowrap">
                                        ${baseVal.toFixed(2)}
                                      </td>
                                      <td className="py-3 px-3 font-mono tabular-nums font-bold text-[var(--gsm-teal)] whitespace-nowrap">
                                        ${sellVal.toFixed(2)}
                                      </td>
                                      <td className="py-3 px-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                                        <div className="flex items-center gap-2">
                                          <span
                                            className={`text-[11px] font-bold ${
                                              isPublished
                                                ? 'text-emerald-600 dark:text-emerald-400'
                                                : 'text-[var(--gsm-ink-muted)]'
                                            }`}
                                          >
                                            {isPublished ? t.admin.apiStatusPublished : t.admin.apiStatusNotPublished}
                                          </span>

                                          {isPublished && (
                                            confirmUnpublishAddedApiId === srv.id ? (
                                              <div className="inline-flex items-center gap-1">
                                                <button
                                                  type="button"
                                                  disabled={unpublishingAddedApiServices}
                                                  onClick={() => {
                                                    unpublishAddedApiServices([srv]);
                                                    setConfirmUnpublishAddedApiId(null);
                                                  }}
                                                  className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold whitespace-nowrap disabled:opacity-50"
                                                >
                                                  {t.admin.confirmDeleteBtn}
                                                </button>
                                                <button
                                                  type="button"
                                                  onClick={() => setConfirmUnpublishAddedApiId(null)}
                                                  className="px-2 py-1 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] text-[11px] font-bold whitespace-nowrap"
                                                >
                                                  {t.common.cancel}
                                                </button>
                                              </div>
                                            ) : (
                                              <button
                                                type="button"
                                                title={t.admin.apiUnpublishDeleteBtn}
                                                aria-label={`${t.admin.apiUnpublishDeleteBtn} - ${srv.name}`}
                                                onClick={() => setConfirmUnpublishAddedApiId(srv.id)}
                                                className="p-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/15 transition-colors"
                                              >
                                                <Trash2 className="w-3.5 h-3.5" />
                                              </button>
                                            )
                                          )}
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                          {filteredAddedApiServices.length > addedApiTableLimit && (
                            <div className="p-4 border-t border-[var(--gsm-border)] text-center">
                              <button
                                type="button"
                                onClick={() => setAddedApiTableLimit((prev) => prev + 50)}
                                className="kafill-btn-ghost px-5 py-2 text-xs"
                              >
                                {t.admin.apiShowMoreServices(filteredAddedApiServices.length - addedApiTableLimit)}
                              </button>
                            </div>
                          )}

                          {/* Publish & Delete Selected Services Bar */}
                          <div className="p-4 border-t border-[var(--gsm-border)] bg-[var(--gsm-bg)] flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-3 text-xs">
                              <span className="font-black text-[var(--gsm-coral)] tabular-nums">
                                {t.admin.customApiSelectedBadge(addedApiSelectedTotalCount)}
                              </span>
                              {selectedAddedApiGroups.length > 0 && (
                                <span className="text-[var(--gsm-ink-sec)] font-bold tabular-nums">
                                  ({selectedAddedApiGroups.length} {t.admin.apiColGroup})
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              {selectedPublishedAddedApiServices.length > 0 && (
                                confirmUnpublishSelectedAddedApi ? (
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={unpublishingAddedApiServices || publishingAddedApiServices}
                                      onClick={() => {
                                        unpublishAddedApiServices(selectedPublishedAddedApiServices);
                                        setConfirmUnpublishSelectedAddedApi(false);
                                      }}
                                      className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-black whitespace-nowrap disabled:opacity-50"
                                    >
                                      {unpublishingAddedApiServices
                                        ? t.admin.apiUnpublishingBtn
                                        : t.admin.confirmDeleteBtn}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmUnpublishSelectedAddedApi(false)}
                                      className="px-3 py-2 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] text-xs font-bold whitespace-nowrap"
                                    >
                                      {t.common.cancel}
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    disabled={unpublishingAddedApiServices || publishingAddedApiServices}
                                    onClick={() => setConfirmUnpublishSelectedAddedApi(true)}
                                    className="px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 hover:bg-rose-600 hover:text-white text-rose-700 dark:text-rose-300 text-xs font-black inline-flex items-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-50"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>{t.admin.apiUnpublishSelectedBtn(selectedPublishedAddedApiServices.length)}</span>
                                  </button>
                                )
                              )}

                              <button
                                type="button"
                                disabled={publishingAddedApiServices || unpublishingAddedApiServices}
                                onClick={publishSelectedAddedApiServices}
                                className="kafill-btn-coral px-5 py-2.5 text-xs font-black inline-flex items-center gap-2 whitespace-nowrap disabled:opacity-50"
                              >
                                {publishingAddedApiServices ? (
                                  <RefreshCw className="w-4 h-4 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="w-4 h-4" />
                                )}
                                <span>
                                  {publishingAddedApiServices
                                    ? t.admin.customApiPublishingBtn
                                    : t.admin.customApiPublishSelectedBtn(addedApiSelectedTotalCount)}
                                </span>
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })()}
        </main>

        <footer className="border-t border-[var(--gsm-border-soft)] py-5 bg-[var(--gsm-surface-alt)]/70 text-center text-[11px] font-mono text-[var(--gsm-ink-muted)]">
          {t.admin.portalTitle} · {adminPortalPath}
        </footer>
      </div>

      {/* MODAL: ADMIN CREDIT TOP-UP / DEDUCTION */}
      {topUpModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div onClick={() => !topUpSubmitting && setTopUpModalOpen(false)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
          <form onSubmit={handleAdminTopUp} className="relative w-full max-w-md bento-card !p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[var(--gsm-ink)]">{t.admin.topUpModalTitle}</h3>
              <button type="button" onClick={() => setTopUpModalOpen(false)} className="p-1.5 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)] rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.admin.targetUserLabel}</label>
              <select
                value={topUpTargetUser?.uid || ''}
                onChange={(e) => setTopUpTargetUser(allUsers.find((u) => u.uid === e.target.value) || null)}
                className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-sm text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                required
              >
                {allUsers.length === 0 && <option value="">{t.admin.noUsersOption}</option>}
                {allUsers.map((u) => (
                  <option key={u.uid} value={u.uid}>
                    {u.displayName || t.common.userRole} ({u.email}) — {Number(u.credits || 0).toFixed(2)} {t.common.credits}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTopUpMode('deposit')}
                className={`py-2.5 rounded-xl text-xs font-bold border ${
                  topUpMode === 'deposit' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-700 dark:text-emerald-300' : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)]'
                }`}
              >
                {t.admin.addCreditMode}
              </button>
              <button
                type="button"
                onClick={() => setTopUpMode('deduction')}
                className={`py-2.5 rounded-xl text-xs font-bold border ${
                  topUpMode === 'deduction' ? 'bg-rose-500/20 border-rose-400 text-rose-700 dark:text-rose-300' : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)]'
                }`}
              >
                {t.admin.deductCreditMode}
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.admin.amountCrLabel}</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {[5, 10, 25, 50, 100].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTopUpAmount(preset)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border ${
                      topUpAmount === preset ? 'bg-[#F27457] border-[#F27457] text-[#1B1717]' : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                value={topUpAmount}
                onChange={(e) => setTopUpAmount(Number(e.target.value))}
                className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-lg font-black font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.admin.noteLabel}</label>
              <input
                type="text"
                value={topUpNote}
                onChange={(e) => setTopUpNote(e.target.value)}
                placeholder={t.admin.notePlaceholder}
                className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-sm text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
              />
            </div>

            {topUpTargetUser && (
              <div className="p-3.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] flex items-center justify-between text-xs">
                <span className="text-[var(--gsm-ink-sec)] font-bold">{t.admin.expectedBalance}</span>
                <span className="font-mono font-black text-[var(--gsm-teal)]">
                  {(
                    Number(topUpTargetUser.credits || 0) +
                    (topUpMode === 'deposit' ? Number(topUpAmount || 0) : -Number(topUpAmount || 0))
                  ).toFixed(2)}{' '}
                  {t.common.credits}
                </span>
              </div>
            )}

            <div className="flex gap-3">
              <button type="button" onClick={() => setTopUpModalOpen(false)} className="flex-1 py-3 kafill-btn-ghost text-sm">
                {t.common.cancel}
              </button>
              <button type="submit" disabled={topUpSubmitting || !topUpTargetUser} className="flex-1 py-3 kafill-btn-coral text-sm disabled:opacity-50">
                {topUpSubmitting ? t.admin.executing : t.admin.confirmOp}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: ADMIN ORDER STATUS */}
      {editingOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div onClick={() => !updatingOrder && setEditingOrder(null)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
          <form onSubmit={handleAdminUpdateOrder} className="relative w-full max-w-lg bento-card !p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-[var(--gsm-ink)]">{t.admin.editOrderTitle(editingOrder.id.slice(0, 8))}</h3>
                <p className="text-xs text-[var(--gsm-ink-muted)]">{editingOrder.serviceName}</p>
              </div>
              <button type="button" onClick={() => setEditingOrder(null)} className="p-1.5 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)] rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-[var(--gsm-ink-muted)] mb-1 font-bold">{t.admin.colOrderInputs}</div>
                {editingOrder.customInputs && editingOrder.customInputs.length > 0 ? (
                  <div className="space-y-1">
                    {editingOrder.customInputs.map((ci, idx) => (
                      <div key={`${ci.key}-${idx}`} className="break-all">
                        <span className="text-[var(--gsm-ink-muted)] font-bold">{ci.label}: </span>
                        <span className="font-mono text-[var(--gsm-ink)] font-bold">{ci.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="font-mono text-[var(--gsm-ink)] font-bold break-all">{editingOrder.imei}</div>
                )}
              </div>
              <div>
                <div className="text-[var(--gsm-ink-muted)] mb-0.5 font-bold">{t.admin.colCost}</div>
                <div className="font-mono text-[var(--gsm-teal)] font-bold">
                  {Number(editingOrder.cost || 0).toFixed(2)} {t.common.credits}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-2">{t.admin.changeStatusLabel}</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['pending', 'processing', 'completed', 'failed'] as Order['status'][]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setEditOrderStatus(st);
                      if (st === 'failed' && editingOrder.status !== 'failed') {
                        setRefundOnFail(true);
                      }
                    }}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold border ${
                      editOrderStatus === st ? 'bg-[#F27457] border-[#F27457] text-[#1B1717]' : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)]'
                    }`}
                  >
                    {orderStatusMeta[st].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.admin.resultNoteLabel}</label>
              <textarea
                rows={3}
                value={editOrderResult}
                onChange={(e) => setEditOrderResult(e.target.value)}
                placeholder={t.admin.resultNotePlaceholder}
                className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl p-3 text-sm font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
              />
            </div>

            {editOrderStatus === 'failed' && editingOrder.status !== 'failed' && Number(editingOrder.cost) > 0 && (
              <label className="flex items-center gap-3 p-3 rounded-xl bg-[#F27457]/15 border border-[#F27457]/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={refundOnFail}
                  onChange={(e) => setRefundOnFail(e.target.checked)}
                  className="w-4 h-4 accent-[#F27457]"
                />
                <span className="text-xs font-bold text-[var(--gsm-ink)]">
                  {t.admin.refundCheckbox(Number(editingOrder.cost).toFixed(2))}
                </span>
              </label>
            )}

            <div className="flex gap-3">
              <button type="button" onClick={() => setEditingOrder(null)} className="flex-1 py-3 kafill-btn-ghost text-sm">
                {t.common.cancel}
              </button>
              <button type="submit" disabled={updatingOrder} className="flex-1 py-3 kafill-btn-coral text-sm disabled:opacity-50">
                {updatingOrder ? t.admin.savingChanges : t.admin.saveChangesBtn}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: ADD NEW API */}
      {addNewApiModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div
            onClick={() => !savingCustomApi && setAddNewApiModalOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <form
            onSubmit={saveNewApiFromModal}
            className="relative w-full max-w-2xl bento-card !p-6 space-y-5 shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--gsm-border)] pb-4">
              <div>
                <h3 className="text-lg font-black text-[var(--gsm-ink)] flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-[var(--gsm-coral)]" />
                  <span>{t.admin.addNewApiModalTitle}</span>
                </h3>
                <p className="text-xs text-[var(--gsm-ink-sec)] mt-1 leading-relaxed">
                  {t.admin.addNewApiModalSubtitle}
                </p>
              </div>
              <button
                type="button"
                disabled={savingCustomApi}
                onClick={() => setAddNewApiModalOpen(false)}
                aria-label={t.common.close}
                className="p-1.5 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)] rounded-lg shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {addNewApiModalError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{addNewApiModalError}</span>
              </div>
            )}

            {/* Company Name & Optional API Label */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[var(--gsm-ink)] mb-1.5">
                  {t.admin.apiCompanyNameLabel} *
                </label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={customApiForm.companyName}
                  onChange={(e) => setCustomApiForm((prev) => ({ ...prev, companyName: e.target.value }))}
                  placeholder={t.admin.apiCompanyNamePlaceholder}
                  className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3.5 py-2.5 text-sm font-bold text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">
                  {t.admin.apiSourceNameLabel}
                </label>
                <input
                  type="text"
                  maxLength={80}
                  value={customApiForm.serviceGroupName}
                  onChange={(e) => setCustomApiForm((prev) => ({ ...prev, serviceGroupName: e.target.value }))}
                  placeholder={t.admin.customApiGroupNamePlaceholder}
                  className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3.5 py-2.5 text-sm text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                />
              </div>
            </div>

            {/* API Protocol */}
            <div>
              <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">
                {t.admin.customApiProtocolLabel}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(
                  [
                    { id: 'dhru', label: t.admin.customApiProtocolDhru },
                    { id: 'json', label: t.admin.customApiProtocolJson },
                  ] as const
                ).map((proto) => (
                  <button
                    key={proto.id}
                    type="button"
                    onClick={() => setCustomApiForm((prev) => ({ ...prev, apiType: proto.id }))}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold border text-start transition-all ${
                      customApiForm.apiType === proto.id
                        ? 'bg-[#F27457]/15 border-[#F27457] text-[var(--gsm-ink)]'
                        : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]'
                    }`}
                  >
                    {proto.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Connection String for DHRU */}
            {customApiForm.apiType === 'dhru' && (
              <div>
                <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                  {t.admin.customApiQuickConnLabel}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={customApiForm.connectionString}
                  onChange={(e) => handleCustomApiConnStrChange(e.target.value)}
                  placeholder={t.admin.customApiQuickConnPlaceholder}
                  className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                />
              </div>
            )}

            {/* URL, Username, API Key */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className={customApiForm.apiType === 'dhru' ? 'sm:col-span-2' : ''}>
                <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                  {t.admin.customApiUrlLabel} *
                </label>
                <input
                  type="url"
                  dir="ltr"
                  required
                  value={customApiForm.apiUrl}
                  onChange={(e) => setCustomApiForm((prev) => ({ ...prev, apiUrl: e.target.value }))}
                  placeholder={
                    customApiForm.apiType === 'dhru'
                      ? 'https://provider.com/public'
                      : 'https://api.provider.com/v1/services'
                  }
                  className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                />
              </div>

              {customApiForm.apiType === 'dhru' && (
                <div>
                  <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                    {t.admin.customApiUsernameLabel} *
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    required
                    value={customApiForm.username}
                    onChange={(e) => setCustomApiForm((prev) => ({ ...prev, username: e.target.value }))}
                    placeholder="user@domain.com"
                    className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                  />
                </div>
              )}

              {(customApiForm.apiType !== 'json' || customApiForm.authMode !== 'none') && (
                <div>
                  <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                    {t.admin.customApiKeyLabel}
                  </label>
                  <div className="relative">
                    <input
                      type={showCustomApiKey ? 'text' : 'password'}
                      dir="ltr"
                      required={customApiForm.apiType === 'dhru' && !customApiForm.connectionString.trim()}
                      value={customApiForm.apiKey}
                      onChange={(e) => setCustomApiForm((prev) => ({ ...prev, apiKey: e.target.value }))}
                      placeholder="API Key / Token"
                      className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 ps-3 pe-9 text-xs font-mono text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCustomApiKey((prev) => !prev)}
                      className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-ink)]"
                    >
                      {showCustomApiKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* JSON Auth Options */}
            {customApiForm.apiType === 'json' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                    {t.admin.customApiAuthModeLabel}
                  </label>
                  <select
                    value={customApiForm.authMode}
                    onChange={(e) => setCustomApiForm((prev) => ({ ...prev, authMode: e.target.value as any }))}
                    className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                  >
                    <option value="bearer">Bearer Token</option>
                    <option value="header">Custom Header</option>
                    <option value="query">Query Parameter</option>
                    <option value="none">No Auth</option>
                  </select>
                </div>
                {(customApiForm.authMode === 'header' || customApiForm.authMode === 'query') && (
                  <div>
                    <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                      {t.admin.customApiAuthHeaderLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={customApiForm.authHeaderName}
                      onChange={(e) => setCustomApiForm((prev) => ({ ...prev, authHeaderName: e.target.value }))}
                      placeholder={customApiForm.authMode === 'header' ? 'X-API-Key' : 'api_key'}
                      className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-[11px] font-bold text-[var(--gsm-ink-sec)] mb-1">
                    {t.admin.customApiOrderUrlLabel}
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={customApiForm.orderUrl}
                    onChange={(e) => setCustomApiForm((prev) => ({ ...prev, orderUrl: e.target.value }))}
                    placeholder="https://api.provider.com/v1/orders"
                    className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 py-2.5 text-xs font-mono text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                  />
                </div>
              </div>
            )}

            {/* Profit Margin */}
            <div className="p-3.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[var(--gsm-ink-sec)]">{t.admin.profitMarginLabel}</label>
                <span className="text-xs font-black font-mono tabular-nums text-[var(--gsm-coral)]">
                  +{customApiForm.profitMargin}%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={Math.min(100, Math.max(0, customApiForm.profitMargin))}
                  onChange={(e) => setCustomApiForm((prev) => ({ ...prev, profitMargin: Number(e.target.value) }))}
                  className="flex-1 accent-[#F27457]"
                />
                <input
                  type="number"
                  min="0"
                  max="500"
                  step="0.5"
                  value={customApiForm.profitMargin}
                  onChange={(e) =>
                    setCustomApiForm((prev) => ({
                      ...prev,
                      profitMargin: Math.min(500, Math.max(0, Number(e.target.value) || 0)),
                    }))
                  }
                  className="w-24 bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl px-3 py-1.5 text-sm font-mono tabular-nums font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                disabled={savingCustomApi}
                onClick={() => setAddNewApiModalOpen(false)}
                className="flex-1 py-3 kafill-btn-ghost text-sm"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                disabled={savingCustomApi}
                className="flex-1 py-3 kafill-btn-coral text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${savingCustomApi ? 'animate-spin' : ''}`} />
                <span>{savingCustomApi ? t.admin.savingApiBtn : t.admin.saveApiBtn}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

type OrderTemplatePresetId = 'imei' | 'rental' | 'social' | 'remote';

function buildOrderTemplatePreset(presetId: OrderTemplatePresetId, lang: Language): ServiceOrderField[] {
  if (presetId === 'imei') {
    return [
      {
        key: 'imei',
        label:
          lang === 'ar'
            ? 'رقم IMEI / الرقم التسلسلي (SN)'
            : lang === 'fr'
            ? 'Numéro IMEI / Série (SN)'
            : lang === 'es'
            ? 'Número IMEI / Serie (SN)'
            : 'IMEI / Serial Number (SN)',
        type: 'text',
        placeholder: lang === 'ar' ? 'أدخل رقم الـ IMEI المكوّن من 15 رقم...' : 'Enter 15-digit IMEI or serial number...',
        required: true,
      },
    ];
  }
  if (presetId === 'rental') {
    return [
      {
        key: 'email',
        label:
          lang === 'ar'
            ? 'البريد الإلكتروني (Email)'
            : lang === 'fr'
            ? 'Adresse e-mail'
            : lang === 'es'
            ? 'Correo electrónico'
            : 'Account Email Address',
        type: 'email',
        placeholder: 'example@gmail.com',
        required: true,
      },
      {
        key: 'social_contact',
        label:
          lang === 'ar'
            ? 'رقم واتساب أو حساب تيليجرام'
            : lang === 'fr'
            ? 'Numéro WhatsApp ou compte Telegram'
            : lang === 'es'
            ? 'Número de WhatsApp o usuario de Telegram'
            : 'WhatsApp Number or Telegram Handle',
        type: 'text',
        placeholder: '+967... / @username',
        required: true,
      },
    ];
  }
  if (presetId === 'social') {
    return [
      {
        key: 'phone_number',
        label:
          lang === 'ar'
            ? 'رقم الهاتف المرتبط بالحساب المحظور'
            : lang === 'fr'
            ? 'Téléphone lié au compte bloqué'
            : lang === 'es'
            ? 'Teléfono vinculado a la cuenta bloqueada'
            : 'Phone Number Linked to Banned Account',
        type: 'tel',
        placeholder: '+967...',
        required: true,
      },
      {
        key: 'account_email',
        label:
          lang === 'ar'
            ? 'البريد الإلكتروني المرتبط بالحساب'
            : lang === 'fr'
            ? 'E-mail lié au compte'
            : lang === 'es'
            ? 'Correo vinculado a la cuenta'
            : 'Email Linked to Account',
        type: 'email',
        placeholder: 'account@gmail.com',
        required: true,
      },
      {
        key: 'account_handle',
        label:
          lang === 'ar'
            ? 'اسم المستخدم أو رابط الحساب (اختياري)'
            : lang === 'fr'
            ? 'Nom d’utilisateur ou lien du compte'
            : lang === 'es'
            ? 'Usuario o enlace de la cuenta'
            : 'Account Username / Link',
        type: 'text',
        placeholder: '@username',
        required: false,
      },
    ];
  }
  return [
    {
      key: 'device_model',
      label:
        lang === 'ar'
          ? 'موديل الجهاز'
          : lang === 'fr'
          ? 'Modèle d’appareil'
          : lang === 'es'
          ? 'Modelo del dispositivo'
          : 'Device Model',
      type: 'text',
      placeholder: 'Samsung S23 / Redmi Note 12',
      required: true,
    },
    {
      key: 'whatsapp',
      label:
        lang === 'ar'
          ? 'رقم الواتساب أو تيليجرام للتواصل'
          : lang === 'fr'
          ? 'WhatsApp / Telegram de contact'
          : lang === 'es'
          ? 'WhatsApp / Telegram de contacto'
          : 'WhatsApp / Telegram Contact',
      type: 'tel',
      placeholder: '+967...',
      required: false,
    },
  ];
}

function detectOrderTemplatePresetId(
  fields: ServiceOrderField[] | undefined
): OrderTemplatePresetId | 'custom' {
  if (!fields || fields.length === 0) return 'imei';
  if (fields.length === 1 && fields[0].key === 'imei') return 'imei';
  if (fields.length === 2 && fields[0].key === 'email' && fields[1].key === 'social_contact') return 'rental';
  if (fields.length === 3 && fields[0].key === 'phone_number' && fields[1].key === 'account_email') return 'social';
  if (fields.length === 2 && fields[0].key === 'device_model' && fields[1].key === 'whatsapp') return 'remote';
  return 'custom';
}

function OrderFieldsEditor({
  fields,
  onChange,
  onApplyAllGroups,
  t,
  lang,
  compact = false,
}: {
  fields: ServiceOrderField[];
  onChange: (next: ServiceOrderField[]) => void;
  onApplyAllGroups?: () => void;
  t: TranslationDict;
  lang: Language;
  compact?: boolean;
}) {
  const [appliedFlash, setAppliedFlash] = React.useState(false);

  const presets: Array<{
    id: OrderTemplatePresetId;
    label: string;
    items: ServiceOrderField[];
  }> = [
    {
      id: 'imei',
      label: t.admin.customFieldsPresetImei,
      items: buildOrderTemplatePreset('imei', lang),
    },
    {
      id: 'rental',
      label: t.admin.customFieldsPresetToolRental,
      items: buildOrderTemplatePreset('rental', lang),
    },
    {
      id: 'social',
      label: t.admin.customFieldsPresetSocialRecovery,
      items: buildOrderTemplatePreset('social', lang),
    },
    {
      id: 'remote',
      label: t.admin.customFieldsPresetRemoteUsb,
      items: buildOrderTemplatePreset('remote', lang),
    },
  ];

  const handleAddField = () => {
    if (fields.length >= 12) return;
    const nextIdx = fields.length + 1;
    onChange([
      ...fields,
      {
        key: `field_${nextIdx}_${Date.now().toString(36).slice(-3)}`,
        label: '',
        type: 'text',
        placeholder: '',
        required: true,
      },
    ]);
  };

  const handleUpdateField = (index: number, patch: Partial<ServiceOrderField>) => {
    const next = fields.map((item, idx) => (idx === index ? { ...item, ...patch } : item));
    onChange(next);
  };

  const handleMoveField = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= fields.length) return;
    const next = [...fields];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  const handleRemoveField = (index: number) => {
    onChange(fields.filter((_, idx) => idx !== index));
  };

  return (
    <div className="p-3 sm:p-3.5 rounded-xl bg-[var(--gsm-surface)] border border-[#F27457]/30 space-y-3 min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-xs font-black text-[var(--gsm-ink)] flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--gsm-coral)] shrink-0" />
            <span>{t.admin.customFieldsTitle}</span>
            <span className="text-[11px] font-mono text-[var(--gsm-teal)]">({fields.length})</span>
          </div>
          {!compact && (
            <p className="text-[11px] text-[var(--gsm-ink-sec)] mt-0.5 leading-relaxed">{t.admin.customFieldsDesc}</p>
          )}
        </div>
        {onApplyAllGroups && fields.length > 0 && (
          <button
            type="button"
            onClick={() => {
              onApplyAllGroups();
              setAppliedFlash(true);
              setTimeout(() => setAppliedFlash(false), 2000);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-[#1C6360]/15 dark:bg-[#1C6360]/30 border border-[#1C6360]/35 dark:border-[#A0CDCD]/35 hover:border-[#F27457] text-[11px] font-bold text-[var(--gsm-teal)] shrink-0"
          >
            {appliedFlash ? t.admin.customFieldsAppliedAllMsg : t.admin.customFieldsApplyAllGroupsBtn}
          </button>
        )}
      </div>

      {/* 1-Click Quick Templates */}
      <div className="flex flex-wrap items-center gap-1.5">
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => onChange(preset.items.map((item) => ({ ...item })))}
            className="px-2.5 py-1 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] hover:border-[#F27457] hover:text-[var(--gsm-coral)] text-[11px] font-bold text-[var(--gsm-ink-sec)] transition-colors"
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          onClick={handleAddField}
          disabled={fields.length >= 12}
          className="px-2.5 py-1 rounded-lg bg-[#F27457]/15 border border-[#F27457]/40 hover:bg-[#F27457] hover:text-[#1B1717] text-[11px] font-bold text-[var(--gsm-coral)] transition-colors disabled:opacity-40"
        >
          {t.admin.customFieldsAddFieldBtn}
        </button>
      </div>

      {/* Editable Fields List */}
      {fields.length === 0 ? (
        <div className="p-2.5 rounded-lg bg-[var(--gsm-bg)] border border-dashed border-[var(--gsm-border)] text-[11px] text-[var(--gsm-ink-muted)]">
          {t.admin.customFieldsEmptyHint}
        </div>
      ) : (
        <div className="space-y-2">
          {fields.map((field, idx) => (
            <div
              key={`${field.key}-${idx}`}
              className="p-2.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] grid grid-cols-1 sm:grid-cols-12 gap-2 items-center min-w-0"
            >
              <div className={compact ? 'sm:col-span-5' : 'sm:col-span-4'}>
                <input
                  type="text"
                  maxLength={120}
                  value={field.label}
                  onChange={(e) => handleUpdateField(idx, { label: e.target.value })}
                  placeholder={t.admin.customFieldsFieldLabelPlaceholder}
                  className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-lg px-2.5 py-1.5 text-xs font-bold text-[var(--gsm-ink)] placeholder:font-normal placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                />
              </div>
              <div className={compact ? 'sm:col-span-3' : 'sm:col-span-2'}>
                <select
                  value={field.type}
                  aria-label={t.admin.customFieldsFieldTypeLabel}
                  onChange={(e) =>
                    handleUpdateField(idx, { type: e.target.value as ServiceOrderFieldType })
                  }
                  className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-lg px-2 py-1.5 text-xs font-bold text-[var(--gsm-ink)] outline-none focus:border-[#F27457]"
                >
                  <option value="text">{t.admin.customFieldsTypeText}</option>
                  <option value="email">{t.admin.customFieldsTypeEmail}</option>
                  <option value="tel">{t.admin.customFieldsTypeTel}</option>
                  <option value="number">{t.admin.customFieldsTypeNumber}</option>
                  <option value="textarea">{t.admin.customFieldsTypeTextarea}</option>
                </select>
              </div>
              <div className={compact ? 'sm:col-span-4' : 'sm:col-span-3'}>
                <input
                  type="text"
                  maxLength={160}
                  value={field.placeholder || ''}
                  onChange={(e) => handleUpdateField(idx, { placeholder: e.target.value })}
                  placeholder={t.admin.customFieldsFieldPlaceholderHint}
                  className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-lg px-2.5 py-1.5 text-xs text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] outline-none focus:border-[#F27457]"
                />
              </div>
              <div className={`${compact ? 'sm:col-span-12 justify-end' : 'sm:col-span-3 justify-end'} flex items-center gap-1.5`}>
                <button
                  type="button"
                  onClick={() => handleUpdateField(idx, { required: !field.required })}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                    field.required
                      ? 'bg-[#F27457]/15 border-[#F27457]/45 text-[var(--gsm-coral)]'
                      : 'bg-[var(--gsm-surface)] border-[var(--gsm-border)] text-[var(--gsm-ink-muted)]'
                  }`}
                >
                  {field.required ? t.admin.customFieldsRequiredToggle : t.admin.customFieldsOptionalToggle}
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveField(idx, -1)}
                  disabled={idx === 0}
                  className="p-1 rounded-lg bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)] disabled:opacity-30"
                >
                  <ArrowUp className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveField(idx, 1)}
                  disabled={idx === fields.length - 1}
                  className="p-1 rounded-lg bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)] disabled:opacity-30"
                >
                  <ArrowDown className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveField(idx)}
                  className="p-1 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/15"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Live Preview of Fields */}
      {!compact && fields.some((f) => f.label.trim().length > 0) && (
        <div className="pt-2 border-t border-[var(--gsm-border-soft)]">
          <div className="text-[10px] font-bold text-[var(--gsm-teal)] mb-1.5">{t.admin.customFieldsPreviewTitle}</div>
          <div className="flex flex-wrap gap-2">
            {fields
              .filter((f) => f.label.trim().length > 0)
              .map((f, i) => (
                <div
                  key={`${f.key}-preview-${i}`}
                  className="px-2.5 py-1.5 rounded-lg bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-[11px] flex items-center gap-1.5"
                >
                  <span className="font-bold text-[var(--gsm-ink)]">
                    {f.label}
                    {f.required && <span className="text-[var(--gsm-coral)] ms-0.5">*</span>}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--gsm-ink-muted)]">({f.type})</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
