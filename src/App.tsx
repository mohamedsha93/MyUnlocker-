/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, 
  ShieldCheck, 
  Unlock, 
  Wallet, 
  History, 
  Settings, 
  LogOut, 
  LogIn, 
  Cpu, 
  AlertCircle,
  PlusCircle,
  CheckCircle2,
  Clock,
  Search,
  Menu,
  X,
  CreditCard,
  User as UserIcon,
  UserPlus,
  ChevronRight,
  Check,
  XCircle,
  Copy,
  ExternalLink,
  Coins,
  Package,
  Server,
  Monitor,
  FileCode,
  Tag,
  Users,
  Bell,
  Mail,
  FileText,
  HelpCircle,
  Activity,
  Download,
  Info,
  MapPin,
  List,
  RefreshCw,
  Shield,
  Edit3,
  MinusCircle,
  Globe,
  Trash2,
  Eye,
  EyeOff,
  FolderPlus,
  Code2,
  MessageCircle,
  Send,
  Sun,
  Moon,
  ChevronLeft,
  Wrench
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  KafillScrollProgress,
  KafillBackToTop,
  KafillReveal,
  KafillParallaxImage,
  KafillCounter,
} from './components/KafillMotion';
import { AdminPortal, CustomApiSourceSummary } from './components/AdminPortal';
import { AndroidAppShell, OfflineIndicatorBanner } from './components/AndroidAppShell';
import { isCapacitorNative, resolveApiUrl } from './lib/apiUrl';
import { Language, LANGUAGES, translations, TranslationDict } from './i18n/translations';
import { 
  auth, 
  db, 
  googleProvider, 
  signInWithPopup, 
  onAuthStateChanged,
  getUserProfile,
  createUserProfile,
  handleFirestoreError,
  isFirestorePermissionError,
  isFirestoreOfflineError,
  OperationType,
  UserProfile,
  GsmService,
  ServiceOrderField,
  OrderCustomInput,
  ServiceCategoryDoc,
  CategoryColor,
  Order,
  doc, 
  setDoc, 
  updateDoc, 
  deleteDoc,
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  serverTimestamp, 
  increment, 
  orderBy,
  getDocs,
  writeBatch,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile
} from './lib/firebase';

const BUILT_IN_CATEGORIES = ['Remote', 'IMEI', 'Unlock', 'FRP', 'iCloud', 'MDM', 'Server', 'File'] as const;

const VALID_ORDER_FIELD_TYPES = new Set(['text', 'email', 'tel', 'number', 'textarea']);

function sanitizeServiceOrderFields(fields?: ServiceOrderField[] | null): ServiceOrderField[] {
  if (!Array.isArray(fields) || fields.length === 0) return [];
  const usedKeys = new Set<string>();
  const cleaned: ServiceOrderField[] = [];
  for (let i = 0; i < fields.length && cleaned.length < 12; i++) {
    const raw = fields[i];
    if (!raw) continue;
    const label = String(raw.label || '').trim().slice(0, 120);
    if (!label) continue;
    let key = String(raw.key || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 42);
    if (!key) key = `field_${cleaned.length + 1}`;
    let uniqueKey = key;
    let suffix = 2;
    while (usedKeys.has(uniqueKey)) {
      uniqueKey = `${key.slice(0, 38)}_${suffix++}`;
    }
    usedKeys.add(uniqueKey);
    const type = VALID_ORDER_FIELD_TYPES.has(String(raw.type))
      ? (raw.type as ServiceOrderField['type'])
      : 'text';
    const placeholder = String(raw.placeholder || '').trim().slice(0, 160);
    const entry: ServiceOrderField = {
      key: uniqueKey,
      label,
      type,
      required: Boolean(raw.required),
    };
    if (placeholder) entry.placeholder = placeholder;
    cleaned.push(entry);
  }
  return cleaned;
}

function normalizeArabicForMatch(text: string): string {
  return String(text || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي');
}

function inferOrderPresetForService(
  groupName: string,
  targetCategory = '',
  serviceName = ''
): { kind: 'rental' | 'social' | 'remote' | 'imei'; fields: ServiceOrderField[] } {
  const text = normalizeArabicForMatch(`${groupName} ${targetCategory} ${serviceName}`);
  if (
    /(rent|rental|tool|unlocktool|unlock\s*tool|chimera|cheetah|hydra|eft|dongle|griffin|tfm|dft|pandora|borneo|zxw|sigma|mrt|umt|octoplus|nck|samkey|magma|tsm|anonyshu|mdm\s*fix|kg\s*killer|credit|activation|license|تاجير|ايجار|استيجار|استاجار|اجار|اداه|ادوات|تفعيل|اشتراك|كراء)/.test(
      text
    )
  ) {
    return {
      kind: 'rental',
      fields: [
        {
          key: 'email',
          label: 'البريد الإلكتروني (Email)',
          type: 'email',
          placeholder: 'example@gmail.com',
          required: true,
        },
        {
          key: 'social_contact',
          label: 'رقم واتساب أو حساب تيليجرام للتواصل',
          type: 'text',
          placeholder: '+967... أو @username',
          required: true,
        },
      ],
    };
  }
  if (
    /(social\s*(media|recovery|unban)|instagram|insta|facebook|tiktok|snapchat|whatsapp|youtube|twitter|telegram|threads|استرداد\s*حساب|استرجاع\s*حساب|فك\s*حظر\s*(حساب|انست|فيس|تيك|سناب|واتس|تيلي)|حسابات\s*(التواصل|انست|فيس|تيك|سناب|واتس|تيلي)|تواصل\s*اجتماعي|انستا|انستقرام|انستغرام|فيسبوك|تيك\s*توك|سناب\s*شات|واتساب|تيليجرام|تليجرام|يوتيوب|تويتر)/.test(
      text
    )
  ) {
    return {
      kind: 'social',
      fields: [
        {
          key: 'phone_number',
          label: 'رقم الهاتف المرتبط بالحساب المحظور',
          type: 'tel',
          placeholder: '+967...',
          required: true,
        },
        {
          key: 'account_email',
          label: 'البريد الإلكتروني المرتبط بالحساب',
          type: 'email',
          placeholder: 'account@gmail.com',
          required: true,
        },
        {
          key: 'account_handle',
          label: 'اسم المستخدم أو رابط الحساب (اختياري)',
          type: 'text',
          placeholder: '@username أو رابط الحساب',
          required: false,
        },
      ],
    };
  }
  if (/(remote|usb|redirector|teamviewer|anydesk|flexihub|عن\s*بعد|ريموت)/.test(text)) {
    return {
      kind: 'remote',
      fields: [
        {
          key: 'device_model',
          label: 'موديل الجهاز',
          type: 'text',
          placeholder: 'مثال: Samsung S23 / Xiaomi Note 12',
          required: true,
        },
        {
          key: 'whatsapp',
          label: 'رقم واتساب أو تيليجرام للتنسيق',
          type: 'tel',
          placeholder: '+967...',
          required: false,
        },
      ],
    };
  }
  return {
    kind: 'imei',
    fields: [
      {
        key: 'imei',
        label: 'رقم IMEI / الرقم التسلسلي (SN)',
        type: 'text',
        placeholder: 'أدخل رقم الـ IMEI المكوّن من 15 رقم أو السيريال...',
        required: true,
      },
    ],
  };
}

function inferDefaultOrderFieldsForGroup(
  groupName: string,
  targetCategory = '',
  serviceName = ''
): ServiceOrderField[] {
  return inferOrderPresetForService(groupName, targetCategory, serviceName).fields;
}

function resolveEffectiveOrderFields(service: GsmService): ServiceOrderField[] {
  const saved = sanitizeServiceOrderFields(service.customFields);
  if (saved.length > 0) {
    return saved;
  }
  const inferred = inferOrderPresetForService(
    service.groupName || '',
    service.category || '',
    service.name || ''
  );
  return inferred.kind === 'imei' ? [] : inferred.fields;
}

const CATEGORY_COLOR_MAP: Record<CategoryColor, { gradient: string; text: string; bg: string; border: string; dot: string }> = {
  blue: {
    gradient: 'from-[#1C6360] to-[#224D50]',
    text: 'text-[var(--gsm-teal)]',
    bg: 'bg-[#1C6360]/15 dark:bg-[#1C6360]/20',
    border: 'hover:border-[#1C6360]/45 dark:hover:border-[#A0CDCD]/45',
    dot: 'bg-[#1C6360] dark:bg-[#A0CDCD]',
  },
  orange: {
    gradient: 'from-[#F27457] to-[#D95B3E]',
    text: 'text-[var(--gsm-coral)]',
    bg: 'bg-[#F27457]/15',
    border: 'hover:border-[#F27457]/55',
    dot: 'bg-[#F27457]',
  },
  violet: {
    gradient: 'from-violet-500 to-fuchsia-600',
    text: 'text-violet-700 dark:text-violet-300',
    bg: 'bg-violet-500/15',
    border: 'hover:border-violet-500/50 dark:hover:border-violet-400/50',
    dot: 'bg-violet-500 dark:bg-violet-400',
  },
  emerald: {
    gradient: 'from-emerald-500 to-[#1C6360]',
    text: 'text-emerald-700 dark:text-emerald-300',
    bg: 'bg-emerald-500/15',
    border: 'hover:border-emerald-500/50 dark:hover:border-emerald-400/50',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  cyan: {
    gradient: 'from-cyan-500 to-[#1C6360]',
    text: 'text-cyan-700 dark:text-cyan-300',
    bg: 'bg-cyan-500/15',
    border: 'hover:border-cyan-500/50 dark:hover:border-cyan-400/50',
    dot: 'bg-cyan-500 dark:bg-cyan-400',
  },
  rose: {
    gradient: 'from-rose-500 to-[#F27457]',
    text: 'text-rose-700 dark:text-rose-300',
    bg: 'bg-rose-500/15',
    border: 'hover:border-rose-500/50 dark:hover:border-rose-400/50',
    dot: 'bg-rose-500 dark:bg-rose-400',
  },
};

type View = 'hero' | 'services' | 'orders' | 'profile' | 'admin' | 'dashboard' | 'register' | 'login' | 'deposit';
type ThemeMode = 'dark' | 'light';

const DEFAULT_ADMIN_PORTAL_PATH = '/console-gsm-9x4k2m';

function resolveAdminPortalPath(): string {
  const raw = (import.meta.env?.VITE_ADMIN_PORTAL_PATH as string | undefined)?.trim() || '';
  if (!raw) return DEFAULT_ADMIN_PORTAL_PATH;
  const normalized = '/' + raw.replace(/^\/+|\/+$/g, '');
  const reservedPublicPaths = ['/', '/admin', '/login', '/register', '/dashboard', '/services', '/orders', '/profile', '/deposit'];
  if (reservedPublicPaths.includes(normalized.toLowerCase()) || normalized.length < 6) {
    return DEFAULT_ADMIN_PORTAL_PATH;
  }
  return normalized;
}

const ADMIN_PORTAL_PATH = resolveAdminPortalPath();
const ANDROID_APP_PATH = '/mobile-app';

function isCurrentPathAdminPortal(): boolean {
  if (typeof window === 'undefined') return false;
  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  return cleanPath === ADMIN_PORTAL_PATH;
}

function isCurrentPathAndroidApp(): boolean {
  if (typeof window === 'undefined') return false;
  if (isCapacitorNative()) return true;
  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const appParam = new URLSearchParams(window.location.search).get('app');
  return cleanPath === ANDROID_APP_PATH || appParam === 'android';
}

const COUNTRY_DIAL_CODES: Array<{ code: string; nameAr: string; nameEn: string }> = [
  { code: '+967', nameAr: 'اليمن', nameEn: 'Yemen' },
  { code: '+966', nameAr: 'السعودية', nameEn: 'Saudi Arabia' },
  { code: '+971', nameAr: 'الإمارات', nameEn: 'UAE' },
  { code: '+965', nameAr: 'الكويت', nameEn: 'Kuwait' },
  { code: '+974', nameAr: 'قطر', nameEn: 'Qatar' },
  { code: '+973', nameAr: 'البحرين', nameEn: 'Bahrain' },
  { code: '+968', nameAr: 'عُمان', nameEn: 'Oman' },
  { code: '+20', nameAr: 'مصر', nameEn: 'Egypt' },
  { code: '+962', nameAr: 'الأردن', nameEn: 'Jordan' },
  { code: '+964', nameAr: 'العراق', nameEn: 'Iraq' },
  { code: '+961', nameAr: 'لبنان', nameEn: 'Lebanon' },
  { code: '+963', nameAr: 'سوريا', nameEn: 'Syria' },
  { code: '+970', nameAr: 'فلسطين', nameEn: 'Palestine' },
  { code: '+212', nameAr: 'المغرب', nameEn: 'Morocco' },
  { code: '+213', nameAr: 'الجزائر', nameEn: 'Algeria' },
  { code: '+216', nameAr: 'تونس', nameEn: 'Tunisia' },
  { code: '+218', nameAr: 'ليبيا', nameEn: 'Libya' },
  { code: '+249', nameAr: 'السودان', nameEn: 'Sudan' },
  { code: '+90', nameAr: 'تركيا', nameEn: 'Turkey' },
  { code: '+1', nameAr: 'أمريكا / كندا', nameEn: 'USA / Canada' },
  { code: '+44', nameAr: 'بريطانيا', nameEn: 'UK' },
  { code: '+33', nameAr: 'فرنسا', nameEn: 'France' },
  { code: '+34', nameAr: 'إسبانيا', nameEn: 'Spain' },
  { code: '+49', nameAr: 'ألمانيا', nameEn: 'Germany' },
  { code: '+39', nameAr: 'إيطاليا', nameEn: 'Italy' },
  { code: '+60', nameAr: 'ماليزيا', nameEn: 'Malaysia' },
  { code: '+62', nameAr: 'إندونيسيا', nameEn: 'Indonesia' },
  { code: '+91', nameAr: 'الهند', nameEn: 'India' },
  { code: '+92', nameAr: 'باكستان', nameEn: 'Pakistan' },
  { code: '+86', nameAr: 'الصين', nameEn: 'China' },
];

export default function App() {
  const wantsAdminRoute = isCurrentPathAdminPortal();
  const wantsAndroidAppRoute = !wantsAdminRoute && isCurrentPathAndroidApp();
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('gsm_lang');
        if (saved === 'ar' || saved === 'en' || saved === 'fr' || saved === 'es') {
          return saved;
        }
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }
    return 'ar';
  });
  const t = translations[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    }
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('gsm_lang', lang);
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }
  }, [lang, isRtl]);

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('gsm_theme') === 'light' ? 'light' : 'dark';
      } catch {
        return 'dark';
      }
    }
    return 'dark';
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.classList.toggle('dark', theme === 'dark');
      root.classList.toggle('light', theme === 'light');
      root.style.colorScheme = theme;
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute('content', theme === 'light' ? '#F6F7F9' : '#1B1717');
      }
    }
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('gsm_theme', theme);
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(wantsAdminRoute);
  const [isAndroidAppRoute, setIsAndroidAppRoute] = useState<boolean>(wantsAndroidAppRoute);
  const [view, setView] = useState<View>(wantsAdminRoute ? 'admin' : 'hero');
  const [services, setServices] = useState<GsmService[]>([]);
  const [categories, setCategories] = useState<ServiceCategoryDoc[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [deposits, setDeposits] = useState<any[]>([]);
  const [activeDepositMethod, setActiveDepositMethod] = useState<'crypto' | 'local'>('crypto');
  const [depositAmount, setDepositAmount] = useState(10);
  const [submittingDeposit, setSubmittingDeposit] = useState(false);
  const [lastDepositSummary, setLastDepositSummary] = useState<{ amount: number; method: 'crypto' | 'local' } | null>(null);
  const [copiedWallet, setCopiedWallet] = useState<'binance' | 'jeeb' | 'support' | 'footer-support' | 'footer-support-2' | null>(null);
  const [depositSubmitted, setDepositSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesLoaded, setServicesLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Secondary Server (DHRU Fusion / RegionUnlocker) State
  const [liveDhruServices, setLiveDhruServices] = useState<GsmService[]>([]);
  const [loadingDhru, setLoadingDhru] = useState(false);
  const [dhruStatus, setDhruStatus] = useState<{
    configured: boolean;
    apiUrl?: string;
    username?: string;
    maskedKey?: string;
    source?: string;
    error?: string;
    accountInfo?: { credit?: string; currency?: string; mail?: string } | null;
  } | null>(null);
  const [dhruForm, setDhruForm] = useState({
    connectionString: '',
    apiUrl: 'https://regionunlocker.com/public',
    username: '',
    apiKey: '',
  });
  const [showDhruKey, setShowDhruKey] = useState(false);
  const [savingDhruConfig, setSavingDhruConfig] = useState(false);
  const [syncingDhruServices, setSyncingDhruServices] = useState(false);
  const [applyingDhruMargin, setApplyingDhruMargin] = useState(false);
  const [dhruSyncResult, setDhruSyncResult] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [dhruProfitMargin, setDhruProfitMargin] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = Number(localStorage.getItem('gsm_admin_dhru_profit_margin'));
      if (Number.isFinite(saved) && saved >= 0 && saved <= 500) {
        return saved;
      }
    }
    return 0;
  });
  const [showLiveDhruCatalog, setShowLiveDhruCatalog] = useState(true);
  const [dhruSearch, setDhruSearch] = useState('');
  const [dhruLimit, setDhruLimit] = useState(25);

  const [newCategory, setNewCategory] = useState<{
    name: string;
    description: string;
    color: CategoryColor;
  }>({
    name: '',
    description: '',
    color: 'blue',
  });
  const [addingCategory, setAddingCategory] = useState(false);
  const [adminCategoryMsg, setAdminCategoryMsg] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [confirmDeleteCatId, setConfirmDeleteCatId] = useState<string | null>(null);
  const [newService, setNewService] = useState<{
    name: string;
    price: number;
    category: string;
    groupName: string;
    deliveryTime: string;
    description: string;
    status: 'active' | 'inactive';
    customFields: ServiceOrderField[];
  }>({
    name: '',
    price: 5,
    category: 'Remote',
    groupName: '',
    deliveryTime: '15-30 Mins',
    description: '',
    status: 'active',
    customFields: [],
  });
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [addingService, setAddingService] = useState(false);
  const [adminServiceMsg, setAdminServiceMsg] = useState<string | null>(null);
  const [confirmDeleteServiceId, setConfirmDeleteServiceId] = useState<string | null>(null);
  const [adminServiceFilter, setAdminServiceFilter] = useState<'ALL' | 'manual' | 'dhru' | 'custom_api'>('ALL');
  const [adminServiceCategoryFilter, setAdminServiceCategoryFilter] = useState<string>('ALL');
  const [adminServiceSearch, setAdminServiceSearch] = useState<string>('');
  const [adminServiceLimit, setAdminServiceLimit] = useState<number>(40);

  // Custom Named API Sources State (Admin-added APIs with custom customer category names)
  const [customApiSourcesList, setCustomApiSourcesList] = useState<CustomApiSourceSummary[]>([]);
  const [customApiForm, setCustomApiForm] = useState<{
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
  }>({
    companyName: '',
    serviceGroupName: '',
    categoryDescription: '',
    categoryColor: 'orange',
    apiType: 'dhru',
    connectionString: '',
    apiUrl: '',
    username: '',
    apiKey: '',
    authMode: 'bearer',
    authHeaderName: 'X-API-Key',
    httpMethod: 'GET',
    orderUrl: '',
    profitMargin: 15,
  });
  const [showCustomApiKey, setShowCustomApiKey] = useState(false);
  const [savingCustomApi, setSavingCustomApi] = useState(false);
  const [loadingCustomApiActionId, setLoadingCustomApiActionId] = useState<string | null>(null);
  const [customApiNotice, setCustomApiNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [previewCustomApiSource, setPreviewCustomApiSource] = useState<CustomApiSourceSummary | null>(null);
  const [previewCustomApiServices, setPreviewCustomApiServices] = useState<GsmService[]>([]);
  const [previewCustomApiSearch, setPreviewCustomApiSearch] = useState('');
  const [previewCustomApiLimit, setPreviewCustomApiLimit] = useState(40);
  const [selectedCustomApiMap, setSelectedCustomApiMap] = useState<Record<string, boolean>>({});
  const [customApiGroupTargetMap, setCustomApiGroupTargetMap] = useState<Record<string, string>>({});
  const [customApiGroupFieldsMap, setCustomApiGroupFieldsMap] = useState<Record<string, ServiceOrderField[]>>({});
  const customApiEditedFieldGroupsRef = useRef<Set<string>>(new Set());
  const [customApiPreviewGroup, setCustomApiPreviewGroup] = useState<string>('ALL');
  const [customApiSelectionFilter, setCustomApiSelectionFilter] = useState<'ALL' | 'selected' | 'unselected' | 'published'>('ALL');
  const [customApiWorkbenchMargin, setCustomApiWorkbenchMargin] = useState<number>(15);
  const [publishingCustomApiServices, setPublishingCustomApiServices] = useState(false);
  const [bulkDeletingServices, setBulkDeletingServices] = useState(false);

  // Added APIs Explorer & Modal State
  const [selectedAddedApiId, setSelectedAddedApiId] = useState<string | null>(null);
  const [addedApiServicesCache, setAddedApiServicesCache] = useState<Record<string, GsmService[]>>({});
  const [loadingAddedApiId, setLoadingAddedApiId] = useState<string | null>(null);
  const [addedApiError, setAddedApiError] = useState<string | null>(null);
  const [addNewApiModalOpen, setAddNewApiModalOpen] = useState(false);
  const [addNewApiModalError, setAddNewApiModalError] = useState<string | null>(null);
  const [addedApiSelectedMap, setAddedApiSelectedMap] = useState<Record<string, boolean>>({});
  const [addedApiGroupTargetMap, setAddedApiGroupTargetMap] = useState<Record<string, string>>({});
  const [addedApiGroupFieldsMap, setAddedApiGroupFieldsMap] = useState<Record<string, ServiceOrderField[]>>({});
  const addedApiEditedFieldGroupsRef = useRef<Set<string>>(new Set());
  const [addedApiPublishMargin, setAddedApiPublishMargin] = useState<number>(15);
  const [publishingAddedApiServices, setPublishingAddedApiServices] = useState(false);
  const [unpublishingAddedApiServices, setUnpublishingAddedApiServices] = useState(false);

  // Admin Management State
  const [adminTab, setAdminTab] = useState<'overview' | 'users' | 'orders' | 'deposits' | 'services' | 'added-apis'>('overview');
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [adminOrders, setAdminOrders] = useState<Order[]>([]);
  const [loadingAdminUsers, setLoadingAdminUsers] = useState(false);
  const [loadingAdminOrders, setLoadingAdminOrders] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'ALL' | 'user' | 'admin'>('ALL');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'ALL' | Order['status']>('ALL');
  const [adminNotice, setAdminNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Admin Credit Top-Up Modal State
  const [topUpModalOpen, setTopUpModalOpen] = useState(false);
  const [topUpTargetUser, setTopUpTargetUser] = useState<UserProfile | null>(null);
  const [topUpMode, setTopUpMode] = useState<'deposit' | 'deduction'>('deposit');
  const [topUpAmount, setTopUpAmount] = useState<number>(10);
  const [topUpNote, setTopUpNote] = useState('');
  const [topUpSubmitting, setTopUpSubmitting] = useState(false);

  // Admin Order Edit Modal State
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [editOrderStatus, setEditOrderStatus] = useState<Order['status']>('pending');
  const [editOrderResult, setEditOrderResult] = useState('');
  const [refundOnFail, setRefundOnFail] = useState(false);
  const [updatingOrder, setUpdatingOrder] = useState(false);
  
  // Registration State
  const [regForm, setRegForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    countryCode: '+967',
    phone: '',
    password: ''
  });
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [pendingVerifyEmail, setPendingVerifyEmail] = useState<string | null>(null);
  const [checkingVerifyEmail, setCheckingVerifyEmail] = useState(false);
  const [resendingVerifyEmail, setResendingVerifyEmail] = useState(false);
  const [verifyStatusNotice, setVerifyStatusNotice] = useState('');
  const [verifyErrorNotice, setVerifyErrorNotice] = useState('');
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetPasswordSuccess, setResetPasswordSuccess] = useState('');

  const registeringRef = useRef(false);
  const blockingPublicAdminLoginRef = useRef(false);
  const cleanedUnlockBaseRef = useRef(false);

  const isFirebaseUserVerified = (fbUser: { emailVerified: boolean; providerData?: Array<{ providerId?: string }> }) =>
    Boolean(fbUser.emailVerified || fbUser.providerData?.some((p) => p.providerId === 'google.com'));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const hasLegacyAdminQuery = new URLSearchParams(window.location.search).get('view') === 'admin';
    if (cleanPath === '/admin' || hasLegacyAdminQuery) {
      window.history.replaceState({}, '', '/');
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    if (isAdminRoute) {
      robotsMeta.setAttribute('content', 'noindex, nofollow');
      document.title = 'Admin Control Center';
    } else if (isAndroidAppRoute) {
      robotsMeta.setAttribute('content', 'index, follow');
      document.title = 'GSM Elite — Android App';
    } else {
      robotsMeta.setAttribute('content', 'index, follow');
      document.title = 'GSM Elite Hub — Remote USB & Smartphone Services';
    }
  }, [isAdminRoute, isAndroidAppRoute]);

  useEffect(() => {
    // 1. Auth Listener
    const unsubAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        if (registeringRef.current || blockingPublicAdminLoginRef.current) {
          return;
        }

        if (!isFirebaseUserVerified(firebaseUser)) {
          setUser(null);
          setPendingVerifyEmail((firebaseUser.email || '').trim());
          setLoading(false);
          return;
        }

        setPendingVerifyEmail(null);
        setVerifyStatusNotice('');
        setVerifyErrorNotice('');

        try {
          let profile = await getUserProfile(firebaseUser.uid);
          if (!profile && !registeringRef.current) {
            profile = await createUserProfile(firebaseUser);
          }

          if (
            profile &&
            firebaseUser.email === 'okwerokteltel@gmail.com' &&
            firebaseUser.emailVerified &&
            profile.role !== 'admin'
          ) {
            try {
              await updateDoc(doc(db, 'users', firebaseUser.uid), { role: 'admin' });
              profile = { ...profile, role: 'admin' };
            } catch (err) {
              if (isFirestorePermissionError(err)) {
                handleFirestoreError(err, OperationType.UPDATE, `users/${firebaseUser.uid}`);
              }
            }
          }

          if (profile) {
            setUser(profile);
          }
        } catch (err) {
          if (isFirestoreOfflineError(err)) {
            const isVerifiedBootstrappedAdmin =
              firebaseUser.email === 'okwerokteltel@gmail.com' && firebaseUser.emailVerified;
            setUser({
              uid: firebaseUser.uid,
              email: (firebaseUser.email || '').slice(0, 254),
              displayName: (firebaseUser.displayName || 'User').slice(0, 120),
              role: isVerifiedBootstrappedAdmin ? 'admin' : 'user',
              credits: 0,
            });
          } else {
            console.error('Auth profile sync error:', err);
          }
        }
      } else {
        setUser(null);
        setPendingVerifyEmail(null);
      }
      setLoading(false);
    });

    // 2. Services Listener (Global & Public)
    let servicesUnsub = () => {};
    try {
      servicesUnsub = onSnapshot(collection(db, 'services'), (snap) => {
        const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as GsmService));
        setServices(list);
        setServicesLoaded(true);
      }, (error) => {
        setServicesLoaded(true);
        handleFirestoreError(error, OperationType.LIST, 'services');
      });
    } catch (err) {
      setServicesLoaded(true);
      console.error("Failed to attach services listener:", err);
    }

    // 3. Custom Categories Listener (Global & Public)
    let categoriesUnsub = () => {};
    try {
      categoriesUnsub = onSnapshot(query(collection(db, 'categories'), orderBy('createdAt', 'asc')), (snap) => {
        const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as ServiceCategoryDoc));
        setCategories(list);
      }, (error) => {
        handleFirestoreError(error, OperationType.LIST, 'categories');
      });
    } catch (err) {
      console.error("Failed to attach categories listener:", err);
    }

    return () => {
      unsubAuth();
      servicesUnsub();
      categoriesUnsub();
    };
  }, []);

  const navigateToAdmin = (tab?: typeof adminTab) => {
    if (typeof window !== 'undefined' && !isCurrentPathAdminPortal()) {
      window.history.pushState({}, '', ADMIN_PORTAL_PATH);
    }
    setIsAdminRoute(true);
    setIsAndroidAppRoute(false);
    setView('admin');
    if (tab) setAdminTab(tab);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToAndroidApp = () => {
    if (typeof window !== 'undefined' && !isCurrentPathAndroidApp()) {
      window.history.pushState({}, '', ANDROID_APP_PATH);
    }
    setIsAdminRoute(false);
    setIsAndroidAppRoute(true);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToStorefront = (targetView: View = 'hero') => {
    if (typeof window !== 'undefined' && (isCurrentPathAdminPortal() || isCurrentPathAndroidApp())) {
      window.history.pushState({}, '', '/');
    }
    setIsAdminRoute(false);
    setIsAndroidAppRoute(false);
    setView(targetView);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      const onAdminPath = isCurrentPathAdminPortal();
      const onAndroidPath = !onAdminPath && isCurrentPathAndroidApp();
      setIsAdminRoute(onAdminPath);
      setIsAndroidAppRoute(onAndroidPath);
      if (onAdminPath) {
        setView('admin');
      } else if (view === 'admin') {
        setView(user ? 'dashboard' : 'hero');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [user, view]);

  useEffect(() => {
    if (!loading) {
      if (isAdminRoute) {
        if (view !== 'admin') setView('admin');
        return;
      }
      if (user) {
        if (view === 'admin') {
          setView('dashboard');
        } else if (view === 'login' || view === 'register' || view === 'hero') {
          setView('dashboard');
        }
      } else {
        if (pendingVerifyEmail) {
          if (view === 'admin' || !['register', 'login', 'services'].includes(view)) {
            setView('register');
          }
          return;
        }
        if (view === 'admin') {
          setView('login');
        } else if (!['hero', 'login', 'register', 'services'].includes(view)) {
          setView('hero');
        }
      }
    }
  }, [user, view, loading, isAdminRoute, pendingVerifyEmail]);

  useEffect(() => {
    setForgotPasswordOpen(false);
    setResetPasswordSuccess('');
    setAuthError('');
  }, [view]);

  useEffect(() => {
    if (user?.uid) {
      const q = query(
        collection(db, 'orders'), 
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const ordersUnsub = onSnapshot(
        q,
        (snap) => {
          setOrders(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'orders');
        }
      );
      return () => ordersUnsub();
    } else {
      setOrders([]);
    }
  }, [user?.uid]);

  useEffect(() => {
    if (user?.uid) {
      const q = user.role === 'admin' 
        ? query(collection(db, 'deposits'), orderBy('createdAt', 'desc'))
        : query(collection(db, 'deposits'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
      
      const depositsUnsub = onSnapshot(
        q,
        (snap) => {
          setDeposits(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'deposits');
        }
      );
      return () => depositsUnsub();
    } else {
      setDeposits([]);
    }
  }, [user?.uid, user?.role]);

  // Keep current user's profile/credits synced in real time
  useEffect(() => {
    if (!user?.uid) return;
    let creatingFromSnapshot = false;
    const unsubProfile = onSnapshot(
      doc(db, 'users', user.uid),
      (snap) => {
        const isFromCache = snap.metadata.fromCache;
        if (snap.exists()) {
          const data = snap.data() as UserProfile;
          setUser((prev) => {
            if (!prev) return data;
            if (
              prev.credits === data.credits &&
              prev.role === data.role &&
              prev.displayName === data.displayName
            ) {
              return prev;
            }
            return { ...prev, ...data };
          });
        } else if (!isFromCache && auth.currentUser && auth.currentUser.uid === user.uid && !registeringRef.current && !creatingFromSnapshot) {
          creatingFromSnapshot = true;
          createUserProfile(auth.currentUser)
            .then((created) => setUser(created))
            .catch((err) => {
              if (!isFirestoreOfflineError(err)) {
                console.error('Auth profile sync error:', err);
              }
            })
            .finally(() => {
              creatingFromSnapshot = false;
            });
        }
      },
      (error) => {
        if (!isFirestoreOfflineError(error)) {
          handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
        }
      }
    );
    return () => unsubProfile();
  }, [user?.uid]);

  // Real-time Admin listeners for all registered users and all orders
  useEffect(() => {
    if (!user?.uid || user.role !== 'admin') {
      setAllUsers([]);
      setAdminOrders([]);
      return;
    }

    setLoadingAdminUsers(true);
    const usersUnsub = onSnapshot(
      collection(db, 'users'),
      (snap) => {
        const list = snap.docs.map((d) => ({ uid: d.id, ...d.data() } as UserProfile));
        list.sort((a, b) => (a.email || '').localeCompare(b.email || ''));
        setAllUsers(list);
        setLoadingAdminUsers(false);
      },
      (error) => {
        setLoadingAdminUsers(false);
        setAdminNotice({ type: 'error', message: `تعذر تحميل قائمة المستخدمين: ${error.message}` });
        handleFirestoreError(error, OperationType.LIST, 'users');
      }
    );

    setLoadingAdminOrders(true);
    const ordersUnsub = onSnapshot(
      query(collection(db, 'orders'), orderBy('createdAt', 'desc')),
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Order));
        setAdminOrders(list);
        setLoadingAdminOrders(false);
      },
      (error) => {
        setLoadingAdminOrders(false);
        setAdminNotice({ type: 'error', message: `تعذر تحميل طلبات المستخدمين: ${error.message}` });
        handleFirestoreError(error, OperationType.LIST, 'orders');
      }
    );

    return () => {
      usersUnsub();
      ordersUnsub();
    };
  }, [user?.uid, user?.role]);

  const parseJsonResponse = async (res: Response) => {
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      const trimmed = text.trim();
      if (trimmed.startsWith('<')) {
        throw new Error(`استجاب الخادم بصفحة HTML بدلاً من JSON (HTTP ${res.status}). يرجى التأكد من تشغيل خادم الباك اند أو إعادة تشغيل التطبيق.`);
      }
      throw new Error(trimmed.slice(0, 200) || `Invalid server response (HTTP ${res.status})`);
    }
  };

  const isCustomApiService = (s: GsmService) =>
    String(s.provider || '').startsWith('custom_') || String(s.id).startsWith('capi_');

  const isLegacyUnlockBaseService = (s: GsmService) =>
    !isCustomApiService(s) &&
    (s.provider === 'unlockbase' ||
      String(s.id).startsWith('ub_') ||
      (Boolean(s.apiId) && s.provider !== 'dhru' && !String(s.id).startsWith('dhru_')));
  const hasSavedDhru = services.some(
    s => !isCustomApiService(s) && (s.provider === 'dhru' || String(s.id).startsWith('dhru_'))
  );

  const getAuthHeaders = async (): Promise<Record<string, string>> => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (idToken) {
        headers.Authorization = `Bearer ${idToken}`;
      }
    } catch {
      // Ignore token error if signed out
    }
    return headers;
  };

  const apiFetch = (path: string, init?: RequestInit) => fetch(resolveApiUrl(path), init);

  const fetchDhruStatus = async () => {
    try {
      const res = await apiFetch('/api/dhru/status');
      const data = await parseJsonResponse(res);
      setDhruStatus((prev) => ({
        ...prev,
        configured: Boolean(data.configured),
        apiUrl: data.apiUrl,
        username: data.username,
        maskedKey: data.maskedKey,
        source: data.source,
      }));
      if (data.apiUrl || data.username) {
        setDhruForm((prev) => ({
          ...prev,
          apiUrl: prev.apiUrl || data.apiUrl || 'https://regionunlocker.com/public',
          username: prev.username || data.username || '',
        }));
      }
      return Boolean(data.configured);
    } catch {
      return false;
    }
  };

  const fetchDhruLive = async () => {
    setLoadingDhru(true);
    try {
      const res = await apiFetch('/api/dhru/services');
      const data = await parseJsonResponse(res);
      setDhruStatus((prev) => ({
        ...prev,
        configured: Boolean(data.configured),
        error: data.error,
      }));
      if (data.success && Array.isArray(data.services)) {
        setLiveDhruServices(data.services);
      }
    } catch (err: any) {
      setDhruStatus((prev) => ({
        ...prev,
        configured: false,
        error: err?.message || 'تعذر الاتصال بالسيرفر الخارجي لجلب الخدمات',
      }));
    } finally {
      setLoadingDhru(false);
    }
  };

  const handleDhruConnectionStringChange = (value: string) => {
    const parts = value.split(',').map((p) => p.trim());
    if (parts.length >= 3 && parts[0] && parts[1] && parts[2]) {
      setDhruForm({
        connectionString: value,
        apiUrl: parts[0],
        username: parts[1],
        apiKey: parts.slice(2).join(','),
      });
    } else {
      setDhruForm((prev) => ({ ...prev, connectionString: value }));
    }
  };

  const saveAndTestDhruConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'admin') return;
    setSavingDhruConfig(true);
    setDhruSyncResult(null);

    try {
      const headers = await getAuthHeaders();
      const payload = dhruForm.connectionString.trim()
        ? { connectionString: dhruForm.connectionString.trim() }
        : {
            apiUrl: dhruForm.apiUrl.trim(),
            username: dhruForm.username.trim(),
            apiKey: dhruForm.apiKey.trim(),
          };

      const res = await apiFetch('/api/admin/dhru/config', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
      const data = await parseJsonResponse(res);

      if (!res.ok || !data.success) {
        setDhruStatus((prev) => ({
          ...prev,
          configured: false,
          error: data.error || 'فشل الاتصال بالسيرفر الخارجي',
        }));
        setDhruSyncResult({
          type: 'error',
          message: data.error || 'فشل الاتصال بالسيرفر الخارجي',
        });
        return;
      }

      setDhruStatus({
        configured: true,
        apiUrl: data.apiUrl,
        username: data.username,
        maskedKey: data.maskedKey,
        source: data.source,
        accountInfo: data.accountInfo || null,
      });
      setDhruForm((prev) => ({
        ...prev,
        connectionString: '',
        apiUrl: data.apiUrl || prev.apiUrl,
        username: data.username || prev.username,
        apiKey: '',
      }));
      setDhruSyncResult({
        type: 'success',
        message: 'تم ربط السيرفر الخارجي والتحقق من الاتصال بنجاح. جاري جلب قائمة الخدمات...',
      });
      await fetchDhruLive();
    } catch (err: any) {
      setDhruSyncResult({
        type: 'error',
        message: err?.message || 'حدث خطأ أثناء الاتصال بالسيرفر الخارجي',
      });
    } finally {
      setSavingDhruConfig(false);
    }
  };

  const disconnectDhruServer = async () => {
    if (!user || user.role !== 'admin') return;
    try {
      const headers = await getAuthHeaders();
      const res = await apiFetch('/api/admin/dhru/config', {
        method: 'DELETE',
        headers,
      });
      const data = await parseJsonResponse(res);
      setDhruStatus({
        configured: Boolean(data.configured),
        apiUrl: data.apiUrl,
        username: data.username,
        maskedKey: data.maskedKey,
        source: data.source,
        accountInfo: null,
      });
      if (!data.configured) {
        setLiveDhruServices([]);
        const dhruSnapshot = await getDocs(query(collection(db, 'services'), where('provider', '==', 'dhru')));
        const matchedMap = new Map<string, GsmService>();
        dhruSnapshot.docs.forEach((d) => {
          matchedMap.set(d.id, { id: d.id, ...(d.data() as any) });
        });
        services.forEach((s) => {
          if (!isCustomApiService(s) && (s.provider === 'dhru' || String(s.id).startsWith('dhru_'))) {
            matchedMap.set(s.id, s);
          }
        });
        const deletedCount = await deleteFirestoreServicesAndEmptyCategories(Array.from(matchedMap.values()));
        setDhruSyncResult({
          type: 'success',
          message:
            deletedCount > 0
              ? `تم فصل السيرفر الخارجي وحذف ${deletedCount} خدمة مرتبطة به من واجهة المستخدمين.`
              : 'تم فصل السيرفر الخارجي بنجاح.',
        });
      } else {
        setDhruSyncResult(null);
      }
    } catch (err: any) {
      setDhruSyncResult({
        type: 'error',
        message: err?.message || 'تعذر إلغاء ربط السيرفر',
      });
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('gsm_admin_dhru_profit_margin', String(dhruProfitMargin));
    }
  }, [dhruProfitMargin]);

  useEffect(() => {
    if (servicesLoaded) {
      fetchDhruStatus().then((isConfigured) => {
        if (isConfigured && liveDhruServices.length === 0 && !loadingDhru && !dhruStatus?.error) {
          fetchDhruLive();
        }
      });
    }
  }, [servicesLoaded]);

  useEffect(() => {
    if (!servicesLoaded || user?.role !== 'admin' || cleanedUnlockBaseRef.current) return;
    cleanedUnlockBaseRef.current = true;
    const cleanupLegacyUnlockBase = async () => {
      try {
        const ubSnap = await getDocs(query(collection(db, 'services'), where('provider', '==', 'unlockbase')));
        const matchedMap = new Map<string, GsmService>();
        ubSnap.docs.forEach((d) => matchedMap.set(d.id, { id: d.id, ...(d.data() as any) }));
        services.forEach((s) => {
          if (isLegacyUnlockBaseService(s)) {
            matchedMap.set(s.id, s);
          }
        });
        if (matchedMap.size > 0) {
          await deleteFirestoreServicesAndEmptyCategories(Array.from(matchedMap.values()));
        }
      } catch (err) {
        console.warn('Legacy UnlockBase cleanup skipped:', err);
      }
    };
    cleanupLegacyUnlockBase();
  }, [servicesLoaded, user?.role]);

  const fetchCustomApiSources = async () => {
    if (!user || user.role !== 'admin') return;
    try {
      const headers = await getAuthHeaders();
      const res = await apiFetch('/api/admin/custom-apis', { headers });
      const data = await parseJsonResponse(res);
      if (res.ok && data.success && Array.isArray(data.sources)) {
        setCustomApiSourcesList(data.sources);
      }
    } catch {
      // Ignore silent load errors
    }
  };

  useEffect(() => {
    if (user?.role === 'admin' && view === 'admin') {
      fetchCustomApiSources();
      if (adminTab === 'services' || adminTab === 'added-apis') {
        fetchDhruStatus().then((isConfigured) => {
          if (isConfigured && liveDhruServices.length === 0 && !loadingDhru && !dhruStatus?.error) {
            fetchDhruLive();
          }
        });
      }
    }
  }, [user?.role, view, adminTab]);

  const applyDhruProfitMarginToSavedServices = async () => {
    if (!user || user.role !== 'admin') return;
    setApplyingDhruMargin(true);
    setDhruSyncResult(null);

    try {
      let sourceList = liveDhruServices;
      if (sourceList.length === 0) {
        const res = await apiFetch('/api/dhru/services');
        const data = await parseJsonResponse(res);
        setDhruStatus((prev) => ({ ...prev, configured: Boolean(data.configured), error: data.error }));
        if (!res.ok || !data.success || !Array.isArray(data.services)) {
          setDhruSyncResult({
            type: 'error',
            message: data.error || 'تعذر جلب الأسعار الأصلية من السيرفر لتطبيق نسبة الربح.',
          });
          return;
        }
        sourceList = data.services;
        setLiveDhruServices(sourceList);
      }

      const baseById = new Map<string, number>();
      const baseByApiId = new Map<string, number>();
      sourceList.forEach((s) => {
        const orig = Number(s.basePrice ?? s.price ?? 0);
        baseById.set(s.id, orig);
        if (s.apiId) baseByApiId.set(String(s.apiId), orig);
      });

      const savedDhruServices = services.filter(
        (s) => s.provider === 'dhru' || String(s.id).startsWith('dhru_')
      );

      if (savedDhruServices.length === 0) {
        await syncServicesFromDhru();
        return;
      }

      const updates: Array<{ id: string; price: number }> = [];
      for (const s of savedDhruServices) {
        const orig = baseById.get(s.id) ?? (s.apiId ? baseByApiId.get(String(s.apiId)) : undefined);
        if (orig === undefined) continue;
        const newPrice = Math.max(0, Math.round(orig * (1 + Math.max(0, dhruProfitMargin) / 100) * 100) / 100);
        updates.push({ id: s.id, price: newPrice });
      }

      const CHUNK_SIZE = 400;
      for (let i = 0; i < updates.length; i += CHUNK_SIZE) {
        const batch = writeBatch(db);
        const chunk = updates.slice(i, i + CHUNK_SIZE);
        for (const item of chunk) {
          batch.set(doc(db, 'services', item.id), { price: item.price }, { merge: true });
        }
        await batch.commit();
      }

      setDhruSyncResult({
        type: 'success',
        message: `تم تحديث أسعار ${updates.length} خدمة من السيرفر الخارجي بنسبة ربح (+${dhruProfitMargin}%) بنجاح.`,
      });
    } catch (err: any) {
      console.error('Apply DHRU profit margin failed:', err);
      setDhruSyncResult({
        type: 'error',
        message: err?.message || 'حدث خطأ أثناء تحديث أسعار خدمات السيرفر',
      });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.WRITE, 'services');
      }
    } finally {
      setApplyingDhruMargin(false);
    }
  };

  const syncServicesFromDhru = async () => {
    if (!user || user.role !== 'admin') return;
    setSyncingDhruServices(true);
    setDhruSyncResult(null);

    try {
      const headers = await getAuthHeaders();
      const res = await apiFetch('/api/admin/dhru/sync', {
        method: 'POST',
        headers,
        body: JSON.stringify({ marginPercent: dhruProfitMargin }),
      });
      const data = await parseJsonResponse(res);

      if (!res.ok || !data.success) {
        setDhruStatus((prev) => ({ ...prev, configured: Boolean(data.configured), error: data.error }));
        setDhruSyncResult({
          type: 'error',
          message: data.error || 'فشل جلب الخدمات من السيرفر الخارجي',
        });
        return;
      }

      const fetched: GsmService[] = data.services || [];
      setLiveDhruServices(fetched);
      setDhruStatus((prev) => ({ ...prev, configured: true, error: undefined }));

      const CHUNK_SIZE = 400;
      for (let i = 0; i < fetched.length; i += CHUNK_SIZE) {
        const batch = writeBatch(db);
        const chunk = fetched.slice(i, i + CHUNK_SIZE);
        for (const s of chunk) {
          const rawId = s.id || `dhru_imei_${s.apiId || Math.random().toString(36).slice(2, 10)}`;
          const docId = String(rawId).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
          batch.set(
            doc(db, 'services', docId),
            {
              name: String(s.name || 'Service').slice(0, 295),
              description: String(s.description || '').slice(0, 950),
              price: Math.max(0, Number(s.price) || 0),
              category: s.category,
              status: s.status || 'active',
              apiId: String(s.apiId || '').slice(0, 95),
              groupName: String(s.groupName || '').slice(0, 195),
              deliveryTime: String(s.deliveryTime || '').slice(0, 95),
              provider: 'dhru',
            },
            { merge: true }
          );
        }
        await batch.commit();
      }

      setDhruSyncResult({
        type: 'success',
        message: `تمت مزامنة وحفظ ${fetched.length} خدمة من السيرفر الخارجي بنسبة ربح (+${dhruProfitMargin}%) بنجاح.`,
      });
    } catch (err: any) {
      console.error('DHRU sync failed:', err);
      setDhruSyncResult({
        type: 'error',
        message: err?.message || 'حدث خطأ أثناء مزامنة خدمات السيرفر الخارجي',
      });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.WRITE, 'services');
      }
    } finally {
      setSyncingDhruServices(false);
    }
  };

  const handleCustomApiConnStrChange = (value: string) => {
    const parts = value.split(',').map((p) => p.trim());
    if (parts.length >= 3 && parts[0] && parts[1] && parts[2]) {
      setCustomApiForm((prev) => ({
        ...prev,
        connectionString: value,
        apiUrl: parts[0],
        username: parts[1],
        apiKey: parts.slice(2).join(','),
      }));
    } else {
      setCustomApiForm((prev) => ({ ...prev, connectionString: value }));
    }
  };

  const deleteFirestoreServicesAndEmptyCategories = async (targetServices: GsmService[]): Promise<number> => {
    if (targetServices.length === 0) return 0;
    const deletedIds = new Set<string>();
    const affectedCategoryNames = new Set<string>();
    targetServices.forEach((s) => {
      if (s?.id) deletedIds.add(s.id);
      if (s?.category) affectedCategoryNames.add(s.category.trim().toLowerCase());
    });

    const idsArray = Array.from(deletedIds);
    const CHUNK_SIZE = 400;
    for (let i = 0; i < idsArray.length; i += CHUNK_SIZE) {
      const batch = writeBatch(db);
      const chunk = idsArray.slice(i, i + CHUNK_SIZE);
      for (const docId of chunk) {
        batch.delete(doc(db, 'services', docId));
      }
      await batch.commit();
    }

    // Remove custom categories that were used by deleted services and now have 0 remaining services
    if (affectedCategoryNames.size > 0 && categories.length > 0) {
      const remainingCategoryNames = new Set(
        services
          .filter((s) => !deletedIds.has(s.id))
          .map((s) => (s.category || '').trim().toLowerCase())
          .filter(Boolean)
      );
      const emptyCustomCats = categories.filter((c) => {
        const key = c.name.trim().toLowerCase();
        return affectedCategoryNames.has(key) && !remainingCategoryNames.has(key);
      });
      for (let i = 0; i < emptyCustomCats.length; i += CHUNK_SIZE) {
        const catBatch = writeBatch(db);
        const chunk = emptyCustomCats.slice(i, i + CHUNK_SIZE);
        for (const catDoc of chunk) {
          catBatch.delete(doc(db, 'categories', catDoc.id));
        }
        await catBatch.commit();
      }
    }

    if (editingServiceId && deletedIds.has(editingServiceId)) {
      cancelEditService();
    }
    return idsArray.length;
  };

  const ensureCustomerCategoryExists = async (
    categoryName: string,
    description = '',
    color: CategoryColor = 'orange',
    localCreatedSet?: Set<string>
  ) => {
    const cleanName = categoryName.trim().slice(0, 80);
    if (!cleanName) return;
    const key = cleanName.toLowerCase();
    const existsBuiltIn = BUILT_IN_CATEGORIES.some((c) => c.toLowerCase() === key);
    const existsCustom = categories.some((c) => c.name.trim().toLowerCase() === key);
    const alreadyCreatedInRun = localCreatedSet?.has(key) || false;
    if (!existsBuiltIn && !existsCustom && !alreadyCreatedInRun) {
      localCreatedSet?.add(key);
      await addDoc(collection(db, 'categories'), {
        name: cleanName,
        description: description.trim().slice(0, 295),
        color,
        status: 'active',
        createdAt: serverTimestamp(),
      });
    }
  };

  const openCustomApiWorkbench = (
    sourceMeta: CustomApiSourceSummary,
    fetched: GsmService[],
    defaultSectionHint?: string
  ) => {
    const providerTag = `custom_${sourceMeta.id}`;
    const existingForSource = services.filter(
      (s) => s.provider === providerTag || String(s.id).startsWith(`capi_${sourceMeta.id}_`)
    );
    const publishedById = new Map<string, GsmService>();
    existingForSource.forEach((s) => publishedById.set(s.id, s));

    const nextSelected: Record<string, boolean> = {};
    const nextGroupTargets: Record<string, string> = {};
    const nextGroupFields: Record<string, ServiceOrderField[]> = {};
    const groupSampleNames: Record<string, string> = {};
    const fallbackHint = (defaultSectionHint || '').trim().slice(0, 80);
    customApiEditedFieldGroupsRef.current.clear();

    fetched.forEach((s) => {
      const grp = (s.groupName || sourceMeta.serviceGroupName || 'General').trim();
      if (!groupSampleNames[grp]) {
        groupSampleNames[grp] = s.name || '';
      } else if (groupSampleNames[grp].length < 400 && s.name) {
        groupSampleNames[grp] += ` ${s.name}`;
      }
      const existingPub = publishedById.get(s.id);
      if (existingPub) {
        nextSelected[s.id] = true;
        if (!nextGroupTargets[grp] && existingPub.category) {
          nextGroupTargets[grp] = existingPub.category;
        }
        const savedPubFields = sanitizeServiceOrderFields(existingPub.customFields);
        if (!nextGroupFields[grp] && savedPubFields.length > 0) {
          nextGroupFields[grp] = savedPubFields;
          customApiEditedFieldGroupsRef.current.add(grp);
        }
      }
      if (!nextGroupTargets[grp]) {
        nextGroupTargets[grp] = (fallbackHint || grp || sourceMeta.serviceGroupName || 'General').slice(0, 80);
      }
    });

    Object.keys(nextGroupTargets).forEach((grp) => {
      if (!nextGroupFields[grp]) {
        nextGroupFields[grp] = inferDefaultOrderFieldsForGroup(
          grp,
          nextGroupTargets[grp],
          groupSampleNames[grp] || ''
        );
      }
    });

    setPreviewCustomApiSource(sourceMeta);
    setPreviewCustomApiServices(fetched);
    setSelectedCustomApiMap(nextSelected);
    setCustomApiGroupTargetMap(nextGroupTargets);
    setCustomApiGroupFieldsMap(nextGroupFields);
    setCustomApiPreviewGroup('ALL');
    setCustomApiSelectionFilter('ALL');
    setPreviewCustomApiSearch('');
    setPreviewCustomApiLimit(40);
    setCustomApiWorkbenchMargin(Number(sourceMeta.profitMargin) || 0);
  };

  const submitCustomApiSource = async (e: React.FormEvent, fromAddedApisModal = false) => {
    e.preventDefault();
    if (!user || user.role !== 'admin') return;
    const companyName = customApiForm.companyName.trim().slice(0, 80);
    const optionalDefaultGroup = customApiForm.serviceGroupName.trim().slice(0, 80);

    setSavingCustomApi(true);
    setCustomApiNotice(null);
    if (fromAddedApisModal) setAddNewApiModalError(null);
    try {
      const headers = await getAuthHeaders();
      const res = await apiFetch('/api/admin/custom-apis', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          companyName,
          serviceGroupName: optionalDefaultGroup,
          apiType: customApiForm.apiType,
          connectionString: customApiForm.connectionString.trim(),
          apiUrl: customApiForm.apiUrl.trim(),
          username: customApiForm.username.trim(),
          apiKey: customApiForm.apiKey.trim(),
          authMode: customApiForm.authMode,
          authHeaderName: customApiForm.authHeaderName.trim(),
          httpMethod: customApiForm.httpMethod,
          orderUrl: customApiForm.orderUrl.trim(),
          profitMargin: customApiForm.profitMargin,
        }),
      });
      const data = await parseJsonResponse(res);
      if (!res.ok || !data.success) {
        const errMsg = data.error || 'تعذر الاتصال بمصدر API المحدد.';
        if (fromAddedApisModal) {
          setAddNewApiModalError(errMsg);
        } else {
          setCustomApiNotice({
            type: 'error',
            message: errMsg,
          });
        }
        return;
      }

      const sourceMeta: CustomApiSourceSummary = data.source;
      const fetched: GsmService[] = data.services || [];
      const distinctGroups = new Set(
        fetched.map((s) => (s.groupName || sourceMeta.serviceGroupName || 'General').trim())
      ).size;

      setCustomApiSourcesList((prev) => {
        const filtered = prev.filter((item) => item.id !== sourceMeta.id);
        return [sourceMeta, ...filtered];
      });
      setAddedApiServicesCache((prev) => ({
        ...prev,
        [sourceMeta.id]: fetched,
      }));

      if (fromAddedApisModal) {
        setAddNewApiModalOpen(false);
        setAddNewApiModalError(null);
        setCustomApiNotice({
          type: 'success',
          message: t.admin.apiSaveSuccessMsg(
            sourceMeta.companyName || sourceMeta.serviceGroupName,
            fetched.length
          ),
        });
      } else {
        // Stage 1: preview only inside Admin Workbench — do NOT publish anything to users yet!
        openCustomApiWorkbench(sourceMeta, fetched, optionalDefaultGroup);
        setCustomApiNotice({
          type: 'success',
          message: `تم جلب ${fetched.length} خدمة ضمن ${distinctGroups} مجموعة للمراجعة فقط (لم يتم نشرها للعملاء بعد). قم بتصفية المجموعات، وتعيين البند لكل مجموعة، واختيار الخدمات المطلوبة ثم اضغط نشر.`,
        });
      }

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
    } catch (err: any) {
      const errMsg = err?.message || 'حدث خطأ أثناء الاتصال بمصدر الـ API.';
      if (fromAddedApisModal) {
        setAddNewApiModalError(errMsg);
      } else {
        setCustomApiNotice({
          type: 'error',
          message: errMsg,
        });
      }
    } finally {
      setSavingCustomApi(false);
    }
  };

  const saveAndSyncCustomApiSource = async (e: React.FormEvent) => {
    await submitCustomApiSource(e, false);
  };

  const saveNewApiFromModal = async (e: React.FormEvent) => {
    await submitCustomApiSource(e, true);
  };

  const initializeAddedApiSelectionState = (
    apiId: string,
    fetched: GsmService[],
    fallbackGroupLabel?: string,
    marginOverride?: number
  ) => {
    const isPrimaryDhru = apiId === '__primary_dhru__';
    const providerTag = isPrimaryDhru ? 'dhru' : `custom_${apiId}`;
    const existingForSource = services.filter((s) =>
      isPrimaryDhru
        ? !isCustomApiService(s) && (s.provider === 'dhru' || String(s.id).startsWith('dhru_'))
        : s.provider === providerTag || String(s.id).startsWith(`capi_${apiId}_`)
    );
    const publishedById = new Map<string, GsmService>();
    existingForSource.forEach((s) => publishedById.set(s.id, s));

    const nextSelected: Record<string, boolean> = {};
    const nextGroupTargets: Record<string, string> = {};
    const nextGroupFields: Record<string, ServiceOrderField[]> = {};
    const groupSampleNames: Record<string, string> = {};
    const fallbackLabel = (fallbackGroupLabel || '').trim().slice(0, 80);
    addedApiEditedFieldGroupsRef.current.clear();

    fetched.forEach((s) => {
      const grp = (s.groupName || fallbackLabel || 'General').trim();
      if (!groupSampleNames[grp]) {
        groupSampleNames[grp] = s.name || '';
      } else if (groupSampleNames[grp].length < 400 && s.name) {
        groupSampleNames[grp] += ` ${s.name}`;
      }
      const existingPub = publishedById.get(s.id);
      if (existingPub) {
        nextSelected[s.id] = true;
        if (!nextGroupTargets[grp] && existingPub.category) {
          nextGroupTargets[grp] = existingPub.category;
        }
        const savedPubFields = sanitizeServiceOrderFields(existingPub.customFields);
        if (!nextGroupFields[grp] && savedPubFields.length > 0) {
          nextGroupFields[grp] = savedPubFields;
          addedApiEditedFieldGroupsRef.current.add(grp);
        }
      }
      if (!nextGroupTargets[grp]) {
        nextGroupTargets[grp] = (grp || fallbackLabel || s.category || 'General').slice(0, 80);
      }
    });

    Object.keys(nextGroupTargets).forEach((grp) => {
      if (!nextGroupFields[grp]) {
        nextGroupFields[grp] = inferDefaultOrderFieldsForGroup(
          grp,
          nextGroupTargets[grp],
          groupSampleNames[grp] || ''
        );
      }
    });

    setAddedApiSelectedMap(nextSelected);
    setAddedApiGroupTargetMap(nextGroupTargets);
    setAddedApiGroupFieldsMap(nextGroupFields);
    if (typeof marginOverride === 'number' && Number.isFinite(marginOverride)) {
      setAddedApiPublishMargin(marginOverride);
    } else if (isPrimaryDhru) {
      setAddedApiPublishMargin(dhruProfitMargin);
    } else {
      const srcMeta = customApiSourcesList.find((item) => item.id === apiId);
      setAddedApiPublishMargin(Number(srcMeta?.profitMargin) || 0);
    }
  };

  const selectAddedApiSource = async (apiId: string, forceRefresh = false) => {
    if (!user || user.role !== 'admin') return;
    setSelectedAddedApiId(apiId);
    setAddedApiError(null);

    if (apiId === '__primary_dhru__') {
      if (!forceRefresh && liveDhruServices.length > 0) {
        initializeAddedApiSelectionState(apiId, liveDhruServices, 'General', dhruProfitMargin);
        return;
      }
      setLoadingAddedApiId(apiId);
      try {
        const res = await apiFetch('/api/dhru/services');
        const data = await parseJsonResponse(res);
        setDhruStatus((prev) => ({
          ...prev,
          configured: Boolean(data.configured),
          error: data.error,
        }));
        if (res.ok && data.success && Array.isArray(data.services)) {
          setLiveDhruServices(data.services);
          initializeAddedApiSelectionState(apiId, data.services, 'General', dhruProfitMargin);
        } else {
          setAddedApiError(data.error || 'تعذر جلب خدمات هذا الـ API.');
        }
      } catch (err: any) {
        setAddedApiError(err?.message || 'تعذر الاتصال بالخادم لجلب خدمات الـ API.');
      } finally {
        setLoadingAddedApiId(null);
      }
      return;
    }

    const targetSrc = customApiSourcesList.find((s) => s.id === apiId);
    if (!forceRefresh && addedApiServicesCache[apiId]) {
      initializeAddedApiSelectionState(
        apiId,
        addedApiServicesCache[apiId],
        targetSrc?.serviceGroupName,
        targetSrc?.profitMargin
      );
      return;
    }

    setLoadingAddedApiId(apiId);
    try {
      const headers = await getAuthHeaders();
      const margin = targetSrc ? targetSrc.profitMargin : 0;
      const res = await apiFetch(`/api/admin/custom-apis/${encodeURIComponent(apiId)}/services?margin=${margin}`, {
        headers,
      });
      const data = await parseJsonResponse(res);
      if (!res.ok || !data.success) {
        setAddedApiError(data.error || 'تعذر جلب خدمات هذا الـ API.');
        return;
      }
      const fetched: GsmService[] = data.services || [];
      setAddedApiServicesCache((prev) => ({ ...prev, [apiId]: fetched }));
      if (data.source) {
        setCustomApiSourcesList((prev) =>
          prev.map((item) => (item.id === apiId ? { ...item, ...data.source } : item))
        );
      }
      initializeAddedApiSelectionState(
        apiId,
        fetched,
        data.source?.serviceGroupName || targetSrc?.serviceGroupName,
        data.source?.profitMargin ?? targetSrc?.profitMargin
      );
    } catch (err: any) {
      setAddedApiError(err?.message || 'تعذر الاتصال بالخادم لجلب خدمات الـ API.');
    } finally {
      setLoadingAddedApiId(null);
    }
  };

  const toggleAddedApiServiceSelection = (serviceId: string) => {
    setAddedApiSelectedMap((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }));
  };

  const setAddedApiServicesBatchSelection = (serviceIds: string[], selected: boolean) => {
    setAddedApiSelectedMap((prev) => {
      const next = { ...prev };
      for (const id of serviceIds) {
        if (selected) {
          next[id] = true;
        } else {
          delete next[id];
        }
      }
      return next;
    });
  };

  const clearAllAddedApiSelection = () => {
    setAddedApiSelectedMap({});
  };

  const setAddedApiGroupTarget = (groupName: string, targetCategory: string) => {
    const clean = targetCategory.slice(0, 80);
    setAddedApiGroupTargetMap((prev) => ({
      ...prev,
      [groupName]: clean,
    }));
    if (!addedApiEditedFieldGroupsRef.current.has(groupName) && selectedAddedApiId) {
      const list =
        selectedAddedApiId === '__primary_dhru__'
          ? liveDhruServices
          : addedApiServicesCache[selectedAddedApiId] || [];
      const targetSrc = customApiSourcesList.find((s) => s.id === selectedAddedApiId);
      const fallbackGrp = targetSrc?.serviceGroupName || 'General';
      const sampleNames = list
        .filter((s) => (s.groupName || fallbackGrp).trim() === groupName)
        .slice(0, 6)
        .map((s) => s.name)
        .join(' ');
      const inferred = inferDefaultOrderFieldsForGroup(groupName, clean, sampleNames);
      setAddedApiGroupFieldsMap((prev) => ({
        ...prev,
        [groupName]: inferred,
      }));
    }
  };

  const setAddedApiGroupFields = (groupName: string, fields: ServiceOrderField[]) => {
    addedApiEditedFieldGroupsRef.current.add(groupName);
    setAddedApiGroupFieldsMap((prev) => ({
      ...prev,
      [groupName]: fields.slice(0, 12),
    }));
  };

  const applyAddedApiFieldsToAllGroups = (fields: ServiceOrderField[], targetGroupNames?: string[]) => {
    const cloned = fields.slice(0, 12).map((f) => ({ ...f }));
    setAddedApiGroupFieldsMap((prev) => {
      const next: Record<string, ServiceOrderField[]> = { ...prev };
      const keys = targetGroupNames && targetGroupNames.length > 0
        ? targetGroupNames
        : Object.keys(addedApiGroupTargetMap);
      keys.forEach((grp) => {
        if (!grp) return;
        addedApiEditedFieldGroupsRef.current.add(grp);
        next[grp] = cloned.map((f) => ({ ...f }));
      });
      return next;
    });
  };

  const publishSelectedAddedApiServices = async () => {
    if (!user || user.role !== 'admin' || !selectedAddedApiId) return;
    const isPrimaryDhru = selectedAddedApiId === '__primary_dhru__';
    const targetSrc = isPrimaryDhru ? null : customApiSourcesList.find((s) => s.id === selectedAddedApiId) || null;
    if (!isPrimaryDhru && !targetSrc) return;

    const sourceServices: GsmService[] = isPrimaryDhru
      ? liveDhruServices
      : addedApiServicesCache[selectedAddedApiId] || [];
    const providerTag = isPrimaryDhru ? 'dhru' : `custom_${selectedAddedApiId}`;
    const fallbackGroupName = targetSrc?.serviceGroupName || 'General';

    const selectedList = sourceServices.filter((s) => Boolean(addedApiSelectedMap[s.id]));
    const existingPublished = services.filter((s) =>
      isPrimaryDhru
        ? !isCustomApiService(s) && (s.provider === 'dhru' || String(s.id).startsWith('dhru_'))
        : s.provider === providerTag || String(s.id).startsWith(`capi_${selectedAddedApiId}_`)
    );

    if (selectedList.length === 0 && existingPublished.length === 0) {
      setCustomApiNotice({
        type: 'error',
        message: 'يرجى تحديد خدمة واحدة على الأقل من الجدول قبل الإضافة والنشر للمستخدمين.',
      });
      return;
    }

    const resolvedTargets = new Map<string, string>();
    for (const s of selectedList) {
      const grp = (s.groupName || fallbackGroupName).trim();
      const targetCat = (addedApiGroupTargetMap[grp] || grp || fallbackGroupName).trim().slice(0, 80);
      if (!targetCat) {
        setCustomApiNotice({
          type: 'error',
          message: `يرجى تحديد اسم البند لمجموعة "${grp}" قبل النشر.`,
        });
        return;
      }
      resolvedTargets.set(s.id, targetCat);
    }

    setPublishingAddedApiServices(true);
    setCustomApiNotice(null);
    try {
      if (!isPrimaryDhru && targetSrc && addedApiPublishMargin !== targetSrc.profitMargin) {
        const headers = await getAuthHeaders();
        await apiFetch(`/api/admin/custom-apis/${encodeURIComponent(targetSrc.id)}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify({ profitMargin: addedApiPublishMargin }),
        });
        setCustomApiSourcesList((prev) =>
          prev.map((item) => (item.id === targetSrc.id ? { ...item, profitMargin: addedApiPublishMargin } : item))
        );
      } else if (isPrimaryDhru && addedApiPublishMargin !== dhruProfitMargin) {
        setDhruProfitMargin(addedApiPublishMargin);
      }

      const localCreatedCats = new Set<string>();
      const uniqueTargetCategories = Array.from(new Set(resolvedTargets.values()));
      for (const catName of uniqueTargetCategories) {
        await ensureCustomerCategoryExists(catName, catName, 'orange', localCreatedCats);
      }

      const CHUNK_SIZE = 400;
      const multiplier = 1 + Math.max(0, addedApiPublishMargin) / 100;
      const selectedIdsSet = new Set(selectedList.map((s) => s.id));

      for (let i = 0; i < selectedList.length; i += CHUNK_SIZE) {
        const batch = writeBatch(db);
        const chunk = selectedList.slice(i, i + CHUNK_SIZE);
        for (const s of chunk) {
          const orig = Number(s.basePrice ?? s.price ?? 0);
          const sell = Math.max(0, Math.round(orig * multiplier * 100) / 100);
          const rawId = String(
            s.id || (isPrimaryDhru ? `dhru_imei_${s.apiId || i}` : `capi_${selectedAddedApiId}_${i}`)
          )
            .replace(/[^a-zA-Z0-9_-]/g, '_')
            .slice(0, 120);
          const docId = rawId || `api_svc_${i}`;
          const safeName = String(s.name || 'Service').trim().slice(0, 295) || 'Service';
          const grp = (s.groupName || fallbackGroupName).trim();
          const targetCat = resolvedTargets.get(s.id) || grp || fallbackGroupName;
          const rawGroupFields = sanitizeServiceOrderFields(addedApiGroupFieldsMap[grp]);
          const groupFields =
            rawGroupFields.length > 0
              ? rawGroupFields
              : inferDefaultOrderFieldsForGroup(grp, targetCat, safeName);

          batch.set(
            doc(db, 'services', docId),
            {
              name: safeName,
              description: String(s.description || '').slice(0, 950),
              price: sell,
              category: targetCat.slice(0, 80),
              status: 'active',
              apiId: String(s.apiId || '').slice(0, 95),
              groupName: String(s.groupName || targetCat).slice(0, 195),
              deliveryTime: String(s.deliveryTime || '').slice(0, 95),
              provider: providerTag.slice(0, 48),
              customFields: groupFields,
            },
            { merge: true }
          );
        }
        await batch.commit();
      }

      const toUnpublish = existingPublished.filter((s) => !selectedIdsSet.has(s.id));
      let unpublishedCount = 0;
      if (toUnpublish.length > 0) {
        unpublishedCount = await deleteFirestoreServicesAndEmptyCategories(toUnpublish);
      }

      setCustomApiNotice({
        type: 'success',
        message:
          selectedList.length > 0
            ? `تمت إضافة ونشر ${selectedList.length} خدمة مختارة للمستخدمين موزعة على ${uniqueTargetCategories.length} بند بالقوالب المحددة بنسبة ربح (+${addedApiPublishMargin}%)${
                unpublishedCount > 0 ? `، وتمت إزالة ${unpublishedCount} خدمة غير محددة` : ''
              }.`
            : `تم إلغاء نشر وإزالة ${unpublishedCount} خدمة من هذا الـ API من واجهة المستخدمين.`,
      });
    } catch (err: any) {
      setCustomApiNotice({
        type: 'error',
        message: err?.message || 'حدث خطأ أثناء نشر الخدمات المختارة للمستخدمين.',
      });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.WRITE, 'services');
      }
    } finally {
      setPublishingAddedApiServices(false);
    }
  };

  const unpublishAddedApiServices = async (targetServices: GsmService[]) => {
    if (!user || user.role !== 'admin' || targetServices.length === 0) return;
    const targetIds = new Set(targetServices.map((s) => s.id));
    const matchedSaved = services.filter((s) => targetIds.has(s.id));
    if (matchedSaved.length === 0) return;

    setUnpublishingAddedApiServices(true);
    setCustomApiNotice(null);
    try {
      const deletedCount = await deleteFirestoreServicesAndEmptyCategories(matchedSaved);
      setAddedApiSelectedMap((prev) => {
        const next = { ...prev };
        matchedSaved.forEach((s) => {
          delete next[s.id];
        });
        return next;
      });
      setCustomApiNotice({
        type: 'success',
        message:
          deletedCount === 1
            ? `تم حذف وإزالة خدمة "${matchedSaved[0].name}" من المتجر بحيث لم تعد تظهر للمستخدمين.`
            : `تم حذف وإزالة ${deletedCount} خدمة من المتجر بحيث لم تعد تظهر للمستخدمين.`,
      });
    } catch (err: any) {
      setCustomApiNotice({
        type: 'error',
        message: err?.message || 'حدث خطأ أثناء حذف الخدمة المنشورة من المتجر.',
      });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.DELETE, 'services');
      }
    } finally {
      setUnpublishingAddedApiServices(false);
    }
  };

  const previewCustomApiSourceServices = async (src: CustomApiSourceSummary, marginOverride?: number) => {
    if (!user || user.role !== 'admin') return;
    setLoadingCustomApiActionId(src.id);
    setCustomApiNotice(null);
    try {
      const headers = await getAuthHeaders();
      const margin = marginOverride ?? src.profitMargin;
      const res = await apiFetch(`/api/admin/custom-apis/${encodeURIComponent(src.id)}/services?margin=${margin}`, {
        headers,
      });
      const data = await parseJsonResponse(res);
      if (!res.ok || !data.success) {
        setCustomApiNotice({ type: 'error', message: data.error || 'تعذر جلب خدمات هذا الـ API.' });
        return;
      }
      const nextSource: CustomApiSourceSummary = data.source || src;
      const fetched: GsmService[] = data.services || [];
      openCustomApiWorkbench(nextSource, fetched);
    } catch (err: any) {
      setCustomApiNotice({ type: 'error', message: err?.message || 'خطأ في جلب معاينة الـ API.' });
    } finally {
      setLoadingCustomApiActionId(null);
    }
  };

  const toggleCustomApiServiceSelection = (serviceId: string) => {
    setSelectedCustomApiMap((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }));
  };

  const setCustomApiServicesBatchSelection = (serviceIds: string[], selected: boolean) => {
    setSelectedCustomApiMap((prev) => {
      const next = { ...prev };
      for (const id of serviceIds) {
        if (selected) {
          next[id] = true;
        } else {
          delete next[id];
        }
      }
      return next;
    });
  };

  const clearAllCustomApiSelection = () => {
    setSelectedCustomApiMap({});
  };

  const setGroupTargetCategory = (groupName: string, targetCategory: string) => {
    const clean = targetCategory.slice(0, 80);
    setCustomApiGroupTargetMap((prev) => ({
      ...prev,
      [groupName]: clean,
    }));
    if (!customApiEditedFieldGroupsRef.current.has(groupName)) {
      const sampleNames = previewCustomApiServices
        .filter((s) => (s.groupName || previewCustomApiSource?.serviceGroupName || 'General').trim() === groupName)
        .slice(0, 6)
        .map((s) => s.name)
        .join(' ');
      const inferred = inferDefaultOrderFieldsForGroup(groupName, clean, sampleNames);
      setCustomApiGroupFieldsMap((prev) => ({
        ...prev,
        [groupName]: inferred,
      }));
    }
  };

  const setGroupCustomFields = (groupName: string, fields: ServiceOrderField[]) => {
    customApiEditedFieldGroupsRef.current.add(groupName);
    setCustomApiGroupFieldsMap((prev) => ({
      ...prev,
      [groupName]: fields.slice(0, 12),
    }));
  };

  const applyCustomFieldsToAllGroups = (fields: ServiceOrderField[]) => {
    const cloned = fields.slice(0, 12).map((f) => ({ ...f }));
    setCustomApiGroupFieldsMap((prev) => {
      const next: Record<string, ServiceOrderField[]> = { ...prev };
      const groupKeys = new Set<string>(Object.keys(customApiGroupTargetMap));
      previewCustomApiServices.forEach((s) => {
        const grp = (s.groupName || previewCustomApiSource?.serviceGroupName || 'General').trim();
        if (grp) groupKeys.add(grp);
      });
      groupKeys.forEach((grp) => {
        customApiEditedFieldGroupsRef.current.add(grp);
        next[grp] = cloned.map((f) => ({ ...f }));
      });
      return next;
    });
  };

  const publishSelectedCustomApiServices = async () => {
    if (!user || user.role !== 'admin' || !previewCustomApiSource) return;
    const providerTag = `custom_${previewCustomApiSource.id}`;
    const selectedList = previewCustomApiServices.filter((s) => Boolean(selectedCustomApiMap[s.id]));
    const existingPublished = services.filter(
      (s) => s.provider === providerTag || String(s.id).startsWith(`capi_${previewCustomApiSource.id}_`)
    );

    if (selectedList.length === 0 && existingPublished.length === 0) {
      setCustomApiNotice({
        type: 'error',
        message: 'يرجى تحديد خدمة واحدة على الأقل قبل النشر للمستخدمين.',
      });
      return;
    }

    // Validate every selected item resolves to a non-empty category name
    const resolvedTargets = new Map<string, string>();
    for (const s of selectedList) {
      const grp = (s.groupName || previewCustomApiSource.serviceGroupName || 'General').trim();
      const targetCat = (customApiGroupTargetMap[grp] || previewCustomApiSource.serviceGroupName || grp)
        .trim()
        .slice(0, 80);
      if (!targetCat) {
        setCustomApiNotice({
          type: 'error',
          message: `يرجى تحديد اسم البند لمجموعة "${grp}" قبل النشر.`,
        });
        return;
      }
      resolvedTargets.set(s.id, targetCat);
    }

    setPublishingCustomApiServices(true);
    setCustomApiNotice(null);
    try {
      // 1. Persist updated margin on server source if changed
      if (customApiWorkbenchMargin !== previewCustomApiSource.profitMargin) {
        const headers = await getAuthHeaders();
        await apiFetch(`/api/admin/custom-apis/${encodeURIComponent(previewCustomApiSource.id)}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify({ profitMargin: customApiWorkbenchMargin }),
        });
        setCustomApiSourcesList((prev) =>
          prev.map((item) =>
            item.id === previewCustomApiSource.id
              ? { ...item, profitMargin: customApiWorkbenchMargin }
              : item
          )
        );
        setPreviewCustomApiSource((prev) =>
          prev ? { ...prev, profitMargin: customApiWorkbenchMargin } : prev
        );
      }

      // 2. Ensure all unique customer categories exist in Firestore (deduplicated)
      const localCreatedCats = new Set<string>();
      const uniqueTargetCategories = Array.from(new Set(resolvedTargets.values()));
      for (const catName of uniqueTargetCategories) {
        await ensureCustomerCategoryExists(
          catName,
          customApiForm.categoryDescription || catName,
          customApiForm.categoryColor,
          localCreatedCats
        );
      }

      // 3. Batch-write ONLY selected services under their respective group categories
      const CHUNK_SIZE = 400;
      const multiplier = 1 + Math.max(0, customApiWorkbenchMargin) / 100;
      const selectedIdsSet = new Set(selectedList.map((s) => s.id));

      for (let i = 0; i < selectedList.length; i += CHUNK_SIZE) {
        const batch = writeBatch(db);
        const chunk = selectedList.slice(i, i + CHUNK_SIZE);
        for (const s of chunk) {
          const orig = Number(s.basePrice ?? s.price ?? 0);
          const sell = Math.max(0, Math.round(orig * multiplier * 100) / 100);
          const rawId = String(s.id || s.apiId || `svc_${i}`).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
          const docId = rawId || `capi_item_${i}`;
          const safeName = String(s.name || 'Service').trim().slice(0, 295) || 'Service';
          const grp = (s.groupName || previewCustomApiSource.serviceGroupName || 'General').trim();
          const targetCat = resolvedTargets.get(s.id) || previewCustomApiSource.serviceGroupName || 'General';
          const rawGroupFields = sanitizeServiceOrderFields(customApiGroupFieldsMap[grp]);
          const groupFields =
            rawGroupFields.length > 0
              ? rawGroupFields
              : inferDefaultOrderFieldsForGroup(grp, targetCat, safeName);
          batch.set(
            doc(db, 'services', docId),
            {
              name: safeName,
              description: String(s.description || '').slice(0, 950),
              price: sell,
              category: targetCat.slice(0, 80),
              status: 'active',
              apiId: String(s.apiId || '').slice(0, 95),
              groupName: String(s.groupName || targetCat).slice(0, 195),
              deliveryTime: String(s.deliveryTime || '').slice(0, 95),
              provider: providerTag.slice(0, 48),
              customFields: groupFields,
            },
            { merge: true }
          );
        }
        await batch.commit();
      }

      // 4. Remove any previously published services from THIS source that admin unchecked
      const toUnpublish = existingPublished.filter((s) => !selectedIdsSet.has(s.id));
      let unpublishedCount = 0;
      if (toUnpublish.length > 0) {
        unpublishedCount = await deleteFirestoreServicesAndEmptyCategories(toUnpublish);
      }

      setCustomApiNotice({
        type: 'success',
        message:
          selectedList.length > 0
            ? `تم نشر ${selectedList.length} خدمة مختارة فقط للمستخدمين موزعة على ${uniqueTargetCategories.length} بند بنسبة ربح (+${customApiWorkbenchMargin}%)${
                unpublishedCount > 0 ? `، وتمت إزالة ${unpublishedCount} خدمة غير محددة` : ''
              }.`
            : `تم إلغاء نشر وإزالة ${unpublishedCount} خدمة من هذا المصدر من واجهة المستخدمين.`,
      });
    } catch (err: any) {
      setCustomApiNotice({
        type: 'error',
        message: err?.message || 'حدث خطأ أثناء نشر الخدمات المختارة.',
      });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.WRITE, 'services');
      }
    } finally {
      setPublishingCustomApiServices(false);
    }
  };

  const resyncCustomApiSource = async (src: CustomApiSourceSummary, marginOverride?: number) => {
    if (!user || user.role !== 'admin') return;
    setLoadingCustomApiActionId(src.id);
    setCustomApiNotice(null);
    try {
      const headers = await getAuthHeaders();
      const margin = marginOverride ?? src.profitMargin;
      const res = await apiFetch(`/api/admin/custom-apis/${encodeURIComponent(src.id)}/services?margin=${margin}`, {
        headers,
      });
      const data = await parseJsonResponse(res);
      if (!res.ok || !data.success) {
        setCustomApiNotice({ type: 'error', message: data.error || 'تعذر تحديث خدمات الـ API.' });
        return;
      }
      const fetched: GsmService[] = data.services || [];
      const providerTag = `custom_${src.id}`;
      const existingPublished = services.filter(
        (s) => s.provider === providerTag || String(s.id).startsWith(`capi_${src.id}_`)
      );

      // If nothing published yet from this source, open the selection workbench instead of dumping all!
      if (existingPublished.length === 0) {
        openCustomApiWorkbench(data.source || src, fetched);
        setCustomApiNotice({
          type: 'success',
          message: 'تم جلب خدمات المصدر — اختر الخدمات والمجموعات التي تريد نشرها للمستخدمين.',
        });
        return;
      }

      // Only update prices for ALREADY-PUBLISHED services, preserving their assigned category!
      const freshById = new Map<string, GsmService>();
      fetched.forEach((s) => freshById.set(s.id, s));
      const CHUNK_SIZE = 400;
      let updatedCount = 0;
      for (let i = 0; i < existingPublished.length; i += CHUNK_SIZE) {
        const batch = writeBatch(db);
        const chunk = existingPublished.slice(i, i + CHUNK_SIZE);
        for (const pub of chunk) {
          const fresh = freshById.get(pub.id);
          if (!fresh) continue;
          updatedCount += 1;
          batch.set(
            doc(db, 'services', pub.id),
            {
              price: Math.max(0, Number(fresh.price) || 0),
              deliveryTime: String(fresh.deliveryTime || pub.deliveryTime || '').slice(0, 95),
            },
            { merge: true }
          );
        }
        await batch.commit();
      }

      setCustomApiSourcesList((prev) =>
        prev.map((item) => (item.id === src.id ? { ...item, lastServiceCount: fetched.length } : item))
      );
      openCustomApiWorkbench(data.source || src, fetched);
      setCustomApiNotice({
        type: 'success',
        message: `تم تحديث أسعار ${updatedCount} خدمة منشورة من هذا المصدر بنجاح دون إضافة خدمات غير محددة.`,
      });
    } catch (err: any) {
      setCustomApiNotice({ type: 'error', message: err?.message || 'فشل إعادة المزامنة.' });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.WRITE, 'services');
      }
    } finally {
      setLoadingCustomApiActionId(null);
    }
  };

  const deleteCustomApiSource = async (src: CustomApiSourceSummary) => {
    if (!user || user.role !== 'admin') return;
    setLoadingCustomApiActionId(src.id);
    setCustomApiNotice(null);
    try {
      const headers = await getAuthHeaders();
      await apiFetch(`/api/admin/custom-apis/${encodeURIComponent(src.id)}`, {
        method: 'DELETE',
        headers,
      });

      const providerTag = `custom_${src.id}`;
      const snapshot = await getDocs(query(collection(db, 'services'), where('provider', '==', providerTag)));
      const matchedMap = new Map<string, GsmService>();
      snapshot.docs.forEach((d) => matchedMap.set(d.id, { id: d.id, ...(d.data() as any) }));
      services.forEach((s) => {
        if (s.provider === providerTag || String(s.id).startsWith(`capi_${src.id}_`)) {
          matchedMap.set(s.id, s);
        }
      });

      const deletedCount = await deleteFirestoreServicesAndEmptyCategories(Array.from(matchedMap.values()));

      setCustomApiSourcesList((prev) => prev.filter((item) => item.id !== src.id));
      setAddedApiServicesCache((prev) => {
        const next = { ...prev };
        delete next[src.id];
        return next;
      });
      if (selectedAddedApiId === src.id) {
        setSelectedAddedApiId(null);
      }
      if (previewCustomApiSource?.id === src.id) {
        setPreviewCustomApiSource(null);
        setPreviewCustomApiServices([]);
        setSelectedCustomApiMap({});
        setCustomApiGroupTargetMap({});
      }
      setCustomApiNotice({
        type: 'success',
        message: `تم حذف مصدر API "${src.serviceGroupName}" وإزالة ${deletedCount} خدمة مرتبطة به من واجهة المستخدمين بنجاح.`,
      });
    } catch (err: any) {
      setCustomApiNotice({ type: 'error', message: err?.message || 'تعذر حذف مصدر الـ API وخدماته.' });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.DELETE, 'services');
      }
    } finally {
      setLoadingCustomApiActionId(null);
    }
  };

  const purgeProviderServices = async (providerTag: string) => {
    if (!user || user.role !== 'admin') return;
    setBulkDeletingServices(true);
    setCustomApiNotice(null);
    try {
      const cleanId = providerTag.replace(/^custom_/, '');
      const snapshot = await getDocs(query(collection(db, 'services'), where('provider', '==', providerTag)));
      const matchedMap = new Map<string, GsmService>();
      snapshot.docs.forEach((d) => matchedMap.set(d.id, { id: d.id, ...(d.data() as any) }));
      services.forEach((s) => {
        if (s.provider === providerTag || (cleanId && String(s.id).startsWith(`capi_${cleanId}_`))) {
          matchedMap.set(s.id, s);
        }
      });
      const deletedCount = await deleteFirestoreServicesAndEmptyCategories(Array.from(matchedMap.values()));
      setCustomApiNotice({
        type: 'success',
        message: `تم حذف ${deletedCount} خدمة محفوظة من المصدر (${providerTag}) وإخفاؤها عن المستخدمين نهائياً.`,
      });
    } catch (err: any) {
      setCustomApiNotice({ type: 'error', message: err?.message || 'تعذر حذف خدمات المصدر.' });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.DELETE, 'services');
      }
    } finally {
      setBulkDeletingServices(false);
    }
  };

  const handleBulkDeleteServices = async (targetServices: GsmService[]) => {
    if (!user || user.role !== 'admin' || targetServices.length === 0) return;
    setBulkDeletingServices(true);
    try {
      const deletedCount = await deleteFirestoreServicesAndEmptyCategories(targetServices);
      setAdminServiceMsg(`تم حذف ${deletedCount} خدمة محددة من قاعدة البيانات بنجاح.`);
    } catch (err: any) {
      setAdminServiceMsg(`تعذر تنفيذ الحذف الجماعي: ${err?.message || 'خطأ غير معروف'}`);
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.DELETE, 'services');
      }
    } finally {
      setBulkDeletingServices(false);
    }
  };

  const formatAuthError = (err: any): string => {
    const code = String(err?.code || '');
    const msg = String(err?.message || '');
    if (code === 'auth/network-request-failed' || msg.includes('auth/network-request-failed')) {
      return lang === 'ar'
        ? 'تعذر الاتصال بخادم المصادقة. يرجى التحقق من اتصال الإنترنت أو إيقاف VPN / مانع الإعلانات مؤقتاً والمحاولة مرة أخرى.'
        : lang === 'fr'
        ? 'Erreur réseau lors de la connexion au serveur d’authentification. Vérifiez votre connexion ou désactivez votre VPN/bloqueur et réessayez.'
        : lang === 'es'
        ? 'Error de red al conectar con el servidor de autenticación. Verifica tu conexión o desactiva VPN/bloqueador e inténtalo de nuevo.'
        : 'Unable to reach the authentication server. Please check your internet connection or temporarily disable VPN/ad-blockers and try again.';
    }
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return lang === 'ar'
        ? 'تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.'
        : lang === 'fr'
        ? 'La fenêtre de connexion a été fermée avant la fin.'
        : lang === 'es'
        ? 'La ventana de inicio de sesión se cerró antes de completar.'
        : 'Sign-in popup was closed before completing.';
    }
    if (code === 'auth/popup-blocked') {
      return lang === 'ar'
        ? 'قام المتصفح بحظر النافذة المنبثقة. يرجى السماح بالنوافذ المنبثقة لهذا الموقع ثم المحاولة مجدداً.'
        : lang === 'fr'
        ? 'Le navigateur a bloqué la fenêtre contextuelle. Autorisez les pop-ups pour ce site et réessayez.'
        : lang === 'es'
        ? 'El navegador bloqueó la ventana emergente. Permite las ventanas emergentes para este sitio e inténtalo de nuevo.'
        : 'Popup blocked by browser. Please allow popups for this site and try again.';
    }
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return lang === 'ar'
        ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
        : lang === 'fr'
        ? 'E-mail ou mot de passe incorrect.'
        : lang === 'es'
        ? 'Correo electrónico o contraseña incorrectos.'
        : 'Invalid email address or password.';
    }
    if (code === 'auth/email-already-in-use') {
      return lang === 'ar'
        ? 'هذا البريد الإلكتروني مستخدم بالفعل لحساب آخر.'
        : lang === 'fr'
        ? 'Cette adresse e-mail est déjà utilisée.'
        : lang === 'es'
        ? 'Este correo electrónico ya está registrado.'
        : 'This email address is already registered.';
    }
    if (code === 'auth/weak-password') {
      return lang === 'ar'
        ? 'كلمة المرور ضعيفة، يجب أن تحتوي على 6 أحرف على الأقل.'
        : lang === 'fr'
        ? 'Mot de passe trop faible (6 caractères minimum).'
        : lang === 'es'
        ? 'Contraseña débil (mínimo 6 caracteres).'
        : 'Password is too weak (minimum 6 characters).';
    }
    if (code === 'auth/invalid-email' || code === 'auth/missing-email') {
      return t.auth.invalidEmailError;
    }
    if (code === 'auth/too-many-requests') {
      return lang === 'ar'
        ? 'محاولات كثيرة متتالية. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.'
        : lang === 'fr'
        ? 'Trop de tentatives. Veuillez patienter avant de réessayer.'
        : lang === 'es'
        ? 'Demasiados intentos. Espera un momento antes de volver a intentarlo.'
        : 'Too many attempts. Please wait a moment and try again.';
    }
    return msg || 'Authentication failed';
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authBusy) return;
    setAuthError('');
    setVerifyStatusNotice('');
    setVerifyErrorNotice('');
    setAuthBusy(true);
    registeringRef.current = true;
    try {
      const cleanEmail = regForm.email.trim();
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, cleanEmail, regForm.password);
      const displayName = `${regForm.firstName} ${regForm.lastName}`.trim().slice(0, 120) || 'User';
      await updateProfile(firebaseUser, { displayName });

      const rawPhone = regForm.phone.trim();
      const formattedPhone = rawPhone.startsWith('+')
        ? rawPhone
        : `${regForm.countryCode}${rawPhone.replace(/^0+/, '')}`;

      // Create profile in Firestore, but withhold dashboard access until email verification completes
      const profile: UserProfile = {
        uid: firebaseUser.uid,
        email: (firebaseUser.email || cleanEmail).trim().slice(0, 254),
        displayName,
        firstName: regForm.firstName.trim().slice(0, 80),
        lastName: regForm.lastName.trim().slice(0, 80),
        phoneNumber: formattedPhone.slice(0, 40),
        role: 'user',
        credits: 0,
        createdAt: serverTimestamp()
      };
      await setDoc(doc(db, 'users', firebaseUser.uid), profile);

      try {
        auth.languageCode = lang;
        await sendEmailVerification(firebaseUser);
        setVerifyStatusNotice(t.auth.verifyEmailSubtitle);
      } catch (verifyErr: any) {
        setVerifyErrorNotice(formatAuthError(verifyErr));
      }

      setPendingVerifyEmail((firebaseUser.email || cleanEmail).trim());
    } catch (err: any) {
      setAuthError(formatAuthError(err));
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.CREATE, `users/${auth.currentUser?.uid || 'unknown'}`);
      }
    } finally {
      registeringRef.current = false;
      setAuthBusy(false);
    }
  };

  const handleCheckEmailVerification = async () => {
    if (checkingVerifyEmail || !auth.currentUser) return;
    setVerifyErrorNotice('');
    setVerifyStatusNotice('');
    setCheckingVerifyEmail(true);
    try {
      await auth.currentUser.reload();
      const freshUser = auth.currentUser;
      if (!freshUser || !isFirebaseUserVerified(freshUser)) {
        setVerifyErrorNotice(t.auth.verificationNotDoneError);
        return;
      }

      await freshUser.getIdToken(true);
      let profile = await getUserProfile(freshUser.uid);
      if (!profile) {
        profile = await createUserProfile(freshUser);
      }

      if (
        profile &&
        freshUser.email === 'okwerokteltel@gmail.com' &&
        freshUser.emailVerified &&
        profile.role !== 'admin'
      ) {
        try {
          await updateDoc(doc(db, 'users', freshUser.uid), { role: 'admin' });
          profile = { ...profile, role: 'admin' };
        } catch (err) {
          if (isFirestorePermissionError(err)) {
            handleFirestoreError(err, OperationType.UPDATE, `users/${freshUser.uid}`);
          }
        }
      }

      setPendingVerifyEmail(null);
      setVerifyStatusNotice('');
      setVerifyErrorNotice('');
      if (profile) {
        if (profile.role === 'admin' && !isAdminRoute) {
          await auth.signOut();
          setUser(null);
          setView('login');
          setAuthError(t.auth.publicAdminLoginBlocked);
        } else if (profile.role === 'admin' && isAdminRoute) {
          setUser(profile);
          navigateToAdmin();
        } else {
          setUser(profile);
          setView('dashboard');
        }
      }
    } catch (err: any) {
      setVerifyErrorNotice(formatAuthError(err));
    } finally {
      setCheckingVerifyEmail(false);
    }
  };

  const handleResendVerificationEmail = async () => {
    if (resendingVerifyEmail || !auth.currentUser) return;
    setVerifyErrorNotice('');
    setVerifyStatusNotice('');
    setResendingVerifyEmail(true);
    try {
      auth.languageCode = lang;
      await sendEmailVerification(auth.currentUser);
      setVerifyStatusNotice(t.auth.verificationResentSuccess);
    } catch (err: any) {
      setVerifyErrorNotice(formatAuthError(err));
    } finally {
      setResendingVerifyEmail(false);
    }
  };

  const handleLoginEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authBusy) return;
    setAuthError('');
    setResetPasswordSuccess('');
    setVerifyStatusNotice('');
    setVerifyErrorNotice('');
    setAuthBusy(true);
    if (!isAdminRoute) {
      blockingPublicAdminLoginRef.current = true;
    }
    try {
      const cred = await signInWithEmailAndPassword(auth, regForm.email.trim(), regForm.password);
      if (cred.user && !isFirebaseUserVerified(cred.user)) {
        if (!isAdminRoute) {
          blockingPublicAdminLoginRef.current = false;
        }
        setPendingVerifyEmail((cred.user.email || regForm.email).trim());
        return;
      }

      if (!isAdminRoute && cred.user) {
        let profile: UserProfile | null = null;
        try {
          profile = await getUserProfile(cred.user.uid);
        } catch {
          profile = null;
        }
        const isAdminAccount =
          profile?.role === 'admin' ||
          (cred.user.email === 'okwerokteltel@gmail.com' && cred.user.emailVerified);

        if (isAdminAccount) {
          await auth.signOut();
          setUser(null);
          setAuthError(t.auth.publicAdminLoginBlocked);
          return;
        }

        blockingPublicAdminLoginRef.current = false;
        if (!profile) {
          try {
            profile = await createUserProfile(cred.user);
          } catch (syncErr) {
            if (isFirestoreOfflineError(syncErr)) {
              profile = {
                uid: cred.user.uid,
                email: (cred.user.email || '').slice(0, 254),
                displayName: (cred.user.displayName || 'User').slice(0, 120),
                role: 'user',
                credits: 0,
              };
            } else {
              throw syncErr;
            }
          }
        }
        if (profile) {
          setUser(profile);
        }
      }
    } catch (err: any) {
      setAuthError(formatAuthError(err));
    } finally {
      blockingPublicAdminLoginRef.current = false;
      setAuthBusy(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authBusy) return;
    const cleanEmail = regForm.email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setAuthError(t.auth.invalidEmailError);
      setResetPasswordSuccess('');
      return;
    }
    setAuthError('');
    setResetPasswordSuccess('');
    setAuthBusy(true);
    try {
      auth.languageCode = lang;
      await sendPasswordResetEmail(auth, cleanEmail);
      setResetPasswordSuccess(t.auth.resetEmailSent);
    } catch (err: any) {
      setAuthError(formatAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (authBusy) return;
    setAuthError('');
    setResetPasswordSuccess('');
    setAuthBusy(true);
    if (!isAdminRoute) {
      blockingPublicAdminLoginRef.current = true;
    }
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (!isAdminRoute && cred.user) {
        let profile: UserProfile | null = null;
        try {
          profile = await getUserProfile(cred.user.uid);
        } catch {
          profile = null;
        }
        const isAdminAccount =
          profile?.role === 'admin' ||
          (cred.user.email === 'okwerokteltel@gmail.com' && cred.user.emailVerified);

        if (isAdminAccount) {
          await auth.signOut();
          setUser(null);
          setAuthError(t.auth.publicAdminLoginBlocked);
          return;
        }

        blockingPublicAdminLoginRef.current = false;
        if (!profile) {
          try {
            profile = await createUserProfile(cred.user);
          } catch (syncErr) {
            if (isFirestoreOfflineError(syncErr)) {
              profile = {
                uid: cred.user.uid,
                email: (cred.user.email || '').slice(0, 254),
                displayName: (cred.user.displayName || 'User').slice(0, 120),
                role: 'user',
                credits: 0,
              };
            } else {
              throw syncErr;
            }
          }
        }
        if (profile) {
          setUser(profile);
        }
      }
    } catch (err: any) {
      setAuthError(formatAuthError(err));
    } finally {
      blockingPublicAdminLoginRef.current = false;
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    setUser(null);
    setAllUsers([]);
    setAdminOrders([]);
    setOrders([]);
    setDeposits([]);
    if (!isAdminRoute) {
      setView('hero');
    }
    setPendingVerifyEmail(null);
    setVerifyStatusNotice('');
    setVerifyErrorNotice('');
    setForgotPasswordOpen(false);
    setResetPasswordSuccess('');
    setAuthError('');
    try {
      await auth.signOut();
    } catch (err) {
      console.error('Sign-out error:', err);
    }
  };

  const handleDepositRequest = async (amount: number, method: 'crypto' | 'local') => {
    if (!user || submittingDeposit) return;
    const cleanAmount = Math.round(Number(amount) * 100) / 100;
    if (!Number.isFinite(cleanAmount) || cleanAmount <= 0) return;
    setSubmittingDeposit(true);
    try {
      await addDoc(collection(db, 'deposits'), {
        userId: user.uid,
        userEmail: user.email.slice(0, 254),
        amount: cleanAmount,
        method: method === 'crypto' ? 'crypto' : 'local_transfer',
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setLastDepositSummary({ amount: cleanAmount, method });
      setDepositSubmitted(true);
    } catch (err: any) {
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.CREATE, 'deposits');
      }
      console.error('Deposit request error:', err);
    } finally {
      setSubmittingDeposit(false);
    }
  };

  const processDeposit = async (deposit: any, action: 'approved' | 'rejected') => {
    if (!user || user.role !== 'admin') return;
    try {
      if (action === 'approved') {
        await updateDoc(doc(db, 'users', deposit.userId), {
          credits: increment(deposit.amount)
        });
        
        await addDoc(collection(db, 'transactions'), {
          userId: deposit.userId,
          amount: Number(deposit.amount),
          type: 'deposit',
          description: `Credit Deposit Approval (${deposit.method})`.slice(0, 490),
          adminEmail: user.email,
          createdAt: serverTimestamp()
        });
      }

      await updateDoc(doc(db, 'deposits', deposit.id), {
        status: action,
        processedAt: serverTimestamp()
      });

      setAdminNotice({
        type: 'success',
        message: `تم ${action === 'approved' ? 'اعتماد وإضافة رصيد' : 'رفض'} طلب الإيداع الخاص بـ ${deposit.userEmail} بنجاح.`
      });
    } catch (err: any) {
      setAdminNotice({
        type: 'error',
        message: `فشل معالجة طلب الإيداع: ${err?.message || 'خطأ غير معروف'}`
      });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `deposits/${deposit.id}`);
      }
    }
  };

  const openTopUpModal = (target?: UserProfile | null, mode: 'deposit' | 'deduction' = 'deposit') => {
    setTopUpTargetUser(target || allUsers[0] || null);
    setTopUpMode(mode);
    setTopUpAmount(10);
    setTopUpNote('');
    setTopUpModalOpen(true);
  };

  const handleAdminTopUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'admin' || !topUpTargetUser) return;

    const amount = Number(topUpAmount);
    if (!Number.isFinite(amount) || amount <= 0) {
      setAdminNotice({ type: 'error', message: 'يرجى إدخال مبلغ صحيح أكبر من صفر.' });
      return;
    }

    const currentCredits = Number(topUpTargetUser.credits || 0);
    if (topUpMode === 'deduction' && amount > currentCredits) {
      setAdminNotice({
        type: 'error',
        message: `لا يمكن خصم ${amount} CR لأن رصيد المستخدم الحالي هو ${currentCredits} CR فقط.`
      });
      return;
    }

    const delta = topUpMode === 'deposit' ? amount : -amount;
    const balanceAfter = Number((currentCredits + delta).toFixed(2));

    setTopUpSubmitting(true);
    try {
      await updateDoc(doc(db, 'users', topUpTargetUser.uid), {
        credits: increment(delta)
      });

      await addDoc(collection(db, 'transactions'), {
        userId: topUpTargetUser.uid,
        amount,
        type: topUpMode,
        description: (
          topUpNote.trim() ||
          (topUpMode === 'deposit' ? 'شحن رصيد يدوي من الإدارة' : 'خصم رصيد يدوي من الإدارة')
        ).slice(0, 490),
        adminEmail: user.email,
        balanceAfter,
        createdAt: serverTimestamp()
      });

      setAdminNotice({
        type: 'success',
        message:
          topUpMode === 'deposit'
            ? `تم شحن ${amount} CR لحساب ${topUpTargetUser.email} بنجاح (الرصيد الجديد: ${balanceAfter} CR).`
            : `تم خصم ${amount} CR من حساب ${topUpTargetUser.email} (الرصيد الجديد: ${balanceAfter} CR).`
      });
      setTopUpModalOpen(false);
    } catch (err: any) {
      setAdminNotice({
        type: 'error',
        message: `تعذر تحديث رصيد المستخدم: ${err?.message || 'خطأ في الصلاحيات أو الاتصال'}`
      });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${topUpTargetUser.uid}`);
      }
    } finally {
      setTopUpSubmitting(false);
    }
  };

  const openOrderEditModal = (order: Order) => {
    setEditingOrder(order);
    setEditOrderStatus(order.status);
    setEditOrderResult(order.result || '');
    setRefundOnFail(order.status !== 'failed');
  };

  const handleAdminUpdateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'admin' || !editingOrder) return;

    setUpdatingOrder(true);
    try {
      let trimmedResult = editOrderResult.trim().slice(0, 1950);
      if (editOrderStatus === 'completed' && !trimmedResult) {
        trimmedResult = 'تم تنفيذ الطلب بنجاح';
      } else if (editOrderStatus === 'failed' && !trimmedResult) {
        trimmedResult = 'لم يكتمل تنفيذ الطلب';
      }

      await updateDoc(doc(db, 'orders', editingOrder.id), {
        status: editOrderStatus,
        result: trimmedResult
      });

      let refundedNotice = '';
      if (
        refundOnFail &&
        editOrderStatus === 'failed' &&
        editingOrder.status !== 'failed' &&
        Number(editingOrder.cost) > 0
      ) {
        const refundAmount = Number(editingOrder.cost);
        await updateDoc(doc(db, 'users', editingOrder.userId), {
          credits: increment(refundAmount)
        });
        await addDoc(collection(db, 'transactions'), {
          userId: editingOrder.userId,
          amount: refundAmount,
          type: 'deposit',
          description: `استرداد تلقائي لطلب مرفوض (${editingOrder.serviceName})`.slice(0, 490),
          adminEmail: user.email,
          createdAt: serverTimestamp()
        });
        refundedNotice = ` وتم إرجاع $${refundAmount.toFixed(2)} إلى رصيد المستخدم تلقائياً.`;
      }

      setAdminNotice({
        type: 'success',
        message: `تم تحديث حالة الطلب #${editingOrder.id.slice(0, 8)} إلى "${editOrderStatus}" بنجاح.${refundedNotice}`
      });
      setEditingOrder(null);
    } catch (err: any) {
      setAdminNotice({
        type: 'error',
        message: `فشل تحديث حالة الطلب: ${err?.message || 'خطأ غير معروف'}`
      });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `orders/${editingOrder.id}`);
      }
    } finally {
      setUpdatingOrder(false);
    }
  };

  const handleToggleUserRole = async (targetUser: UserProfile) => {
    if (!user || user.role !== 'admin') return;
    if (targetUser.uid === user.uid) {
      setAdminNotice({ type: 'error', message: 'لا يمكنك تغيير صلاحية حسابك الحالي.' });
      return;
    }
    const nextRole: UserProfile['role'] = targetUser.role === 'admin' ? 'user' : 'admin';
    try {
      await updateDoc(doc(db, 'users', targetUser.uid), { role: nextRole });
      setAdminNotice({
        type: 'success',
        message: `تم تغيير صلاحية ${targetUser.email} إلى ${nextRole === 'admin' ? 'مدير (Admin)' : 'مستخدم (User)'}.`
      });
    } catch (err: any) {
      setAdminNotice({
        type: 'error',
        message: `تعذر تحديث الصلاحية: ${err?.message || 'خطأ غير معروف'}`
      });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${targetUser.uid}`);
      }
    }
  };

  const placeOrder = async (service: GsmService, imei: string, customInputs?: OrderCustomInput[]) => {
    if (!user) return;
    if (user.credits < service.price) {
      return;
    }

    const sanitizedInputs: OrderCustomInput[] = Array.isArray(customInputs)
      ? customInputs
          .slice(0, 12)
          .map((item, idx) => ({
            key: String(item.key || `field_${idx + 1}`).trim().slice(0, 48),
            label: String(item.label || `Field ${idx + 1}`).trim().slice(0, 120),
            value: String(item.value || '').trim().slice(0, 400),
          }))
          .filter((item) => item.key && item.label && item.value)
      : [];

    const summaryIdentifier = String(
      imei || sanitizedInputs.map((i) => i.value).join(' · ') || ''
    )
      .trim()
      .slice(0, 395);

    const emailEntry = sanitizedInputs.find(
      (c) =>
        c.key.toLowerCase().includes('email') ||
        c.key.toLowerCase().includes('mail') ||
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value)
    );

    let orderRef: ReturnType<typeof doc> | null = null;
    let creditsDeducted = false;

    const refundCreditsIfDeducted = async (reason: string) => {
      if (!creditsDeducted || !(Number(service.price) > 0)) return;
      creditsDeducted = false;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          credits: increment(Number(service.price))
        });
        setUser(prev => prev ? { ...prev, credits: prev.credits + Number(service.price) } : null);
        await addDoc(collection(db, 'transactions'), {
          userId: user.uid,
          amount: Number(service.price) || 0,
          type: 'deposit',
          description: `Refund (${service.name}): ${reason}`.slice(0, 490),
          createdAt: serverTimestamp()
        });
      } catch (refundErr) {
        console.error('Failed to refund credits after order error:', refundErr);
      }
    };

    try {
      // 1. Deduct credits
      await updateDoc(doc(db, 'users', user.uid), {
        credits: increment(-service.price)
      });
      creditsDeducted = true;
      setUser(prev => prev ? { ...prev, credits: prev.credits - service.price } : null);

      // 2. Create order
      const orderData: Record<string, any> = {
        userId: user.uid,
        userEmail: user.email.slice(0, 254),
        serviceId: String(service.id).slice(0, 128),
        serviceName: String(service.name).slice(0, 295),
        imei: summaryIdentifier,
        status: 'pending',
        cost: Number(service.price) || 0,
        createdAt: serverTimestamp()
      };
      if (sanitizedInputs.length > 0) {
        orderData.customInputs = sanitizedInputs;
      }
      orderRef = await addDoc(collection(db, 'orders'), orderData);

      // 3. Log transaction
      await addDoc(collection(db, 'transactions'), {
        userId: user.uid,
        amount: Number(service.price) || 0,
        type: 'deduction',
        description: `Order for ${service.name} (${summaryIdentifier})`.slice(0, 490),
        createdAt: serverTimestamp()
      });

      // 4. Local/support-team services enter processing directly; external API services go through /api/gsm/process
      const isExternalApi =
        isCustomApiService(service) ||
        service.provider === 'dhru' ||
        String(service.id).startsWith('dhru_') ||
        (Boolean(service.apiId) && service.provider !== 'manual');

      if (!isExternalApi) {
        await updateDoc(orderRef, {
          status: 'processing',
          result: 'تم استلام الطلب وهو تحت المعالجة من قبل فريق الدعم'
        });
        return;
      }

      const authHeaders = await getAuthHeaders();
      const response = await apiFetch('/api/gsm/process', {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          serviceId: service.id,
          apiId: service.apiId,
          provider: service.provider,
          imei: summaryIdentifier,
          email: emailEntry?.value || user.email,
          customInputs: sanitizedInputs,
        })
      });
      const result = await parseJsonResponse(response);

      if (result.success) {
        await updateDoc(orderRef, {
          status: result.status === 'processing' ? 'processing' : 'completed',
          result: String(result.resultCode || result.message || 'SUBMITTED').slice(0, 1950)
        });
      } else {
        const failureReason = String(
          result.message || result.error || `Server rejected order (HTTP ${response.status})`
        ).slice(0, 1950);
        await refundCreditsIfDeducted(failureReason);
        await updateDoc(orderRef, {
          status: 'failed',
          result: failureReason
        });
      }
    } catch (err: any) {
      console.error('Place order failed:', err);
      const errMessage = String(err?.message || 'تعذر الاتصال بخادم معالجة الطلبات').slice(0, 1950);
      if (orderRef) {
        const isExternal =
          isCustomApiService(service) ||
          service.provider === 'dhru' ||
          String(service.id).startsWith('dhru_') ||
          Boolean(service.apiId);
        if (isExternal) {
          await refundCreditsIfDeducted(errMessage);
          try {
            await updateDoc(orderRef, {
              status: 'failed',
              result: errMessage
            });
          } catch {
            // Ignore secondary update failure
          }
        }
      }
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.WRITE, 'orders');
      }
    }
  };

  const addCredits = async (amount: number) => {
    if (!user) return;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        credits: increment(amount)
      });
      setUser(prev => prev ? { ...prev, credits: prev.credits + amount } : null);
      
      await addDoc(collection(db, 'transactions'), {
        userId: user.uid,
        amount: Number(amount),
        type: 'deposit',
        description: `Credit Purchase ($${amount})`,
        createdAt: serverTimestamp()
      });
    } catch (err: any) {
      console.error(err);
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
      }
    }
  };

  const activeCustomCategories = categories.filter(c => c.status === 'active');
  const inactiveCustomCategoryNames = new Set(
    categories.filter(c => c.status === 'inactive').map(c => c.name.trim().toLowerCase())
  );

  const firestoreServiceIds = new Set(services.map(s => s.id));
  const unstoredLiveDhru = liveDhruServices.filter(
    s => !firestoreServiceIds.has(s.id)
  );
  const rawCatalogServices = [
    ...services.filter(s => !isLegacyUnlockBaseService(s)),
    ...unstoredLiveDhru,
  ];
  const catalogServices = rawCatalogServices.filter(
    s => s.status !== 'inactive' && !inactiveCustomCategoryNames.has((s.category || '').trim().toLowerCase())
  );

  const knownCategoryNamesLower = new Set([
    ...BUILT_IN_CATEGORIES.map(c => c.toLowerCase()),
    ...categories.map(c => c.name.trim().toLowerCase()),
  ]);

  const discoveredCustomCategories: ServiceCategoryDoc[] = Array.from(
    new Set<string>(
      catalogServices
        .map(s => (s.category || '').trim())
        .filter((cat): cat is string => Boolean(cat) && !knownCategoryNamesLower.has(cat.toLowerCase()))
    )
  ).map((name): ServiceCategoryDoc => ({
    id: `discovered_${name}`,
    name,
    status: 'active',
    color: 'blue',
  }));

  const publicCustomCategories = [...activeCustomCategories, ...discoveredCustomCategories];

  const getCustomCategoryMeta = (catName: string) =>
    categories.find(c => c.name.trim().toLowerCase() === (catName || '').trim().toLowerCase());

  const getCategoryCount = (catId: string) => {
    if (catId === 'ALL') return catalogServices.length;
    if (catId === 'IMEI_ALL') {
      return catalogServices.filter(s => ['IMEI', 'Unlock', 'FRP', 'iCloud', 'MDM'].includes(s.category)).length;
    }
    return catalogServices.filter(s => s.category === catId).length;
  };

  const filteredServices = catalogServices.filter(s => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.groupName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'ALL' ||
      (selectedCategory === 'IMEI_ALL'
        ? ['IMEI', 'Unlock', 'FRP', 'iCloud', 'MDM'].includes(s.category)
        : s.category === selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const openServicesView = (category = 'ALL') => {
    setSelectedCategory(category);
    setSearchQuery('');
    setView('services');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMatchingSpecialty = (keywords: RegExp) => {
    const matched = publicCustomCategories.find(
      c => keywords.test(c.name) || (c.description && keywords.test(c.description))
    );
    openServicesView(matched ? matched.name : 'ALL');
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'admin') return;
    const trimmedName = newCategory.name.trim().slice(0, 80);
    if (!trimmedName) return;

    const duplicate =
      BUILT_IN_CATEGORIES.some(c => c.toLowerCase() === trimmedName.toLowerCase()) ||
      categories.some(c => c.name.trim().toLowerCase() === trimmedName.toLowerCase());
    if (duplicate) {
      setAdminCategoryMsg({ type: 'error', message: t.admin.catExistsError });
      return;
    }

    setAddingCategory(true);
    setAdminCategoryMsg(null);
    try {
      await addDoc(collection(db, 'categories'), {
        name: trimmedName,
        description: newCategory.description.trim().slice(0, 295),
        color: newCategory.color,
        status: 'active',
        createdAt: serverTimestamp(),
      });
      setAdminCategoryMsg({ type: 'success', message: t.admin.catAddedMsg(trimmedName) });
      setNewCategory({ name: '', description: '', color: 'blue' });
      setNewService(prev => ({ ...prev, category: trimmedName }));
    } catch (err: any) {
      setAdminCategoryMsg({ type: 'error', message: err?.message || 'Error' });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.CREATE, 'categories');
      }
    } finally {
      setAddingCategory(false);
    }
  };

  const handleToggleCategoryStatus = async (cat: ServiceCategoryDoc) => {
    if (!user || user.role !== 'admin') return;
    const nextStatus = cat.status === 'active' ? 'inactive' : 'active';
    try {
      await updateDoc(doc(db, 'categories', cat.id), { status: nextStatus });
    } catch (err: any) {
      setAdminCategoryMsg({ type: 'error', message: err?.message || 'Error' });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `categories/${cat.id}`);
      }
    }
  };

  const handleDeleteCategory = async (cat: ServiceCategoryDoc) => {
    if (!user || user.role !== 'admin') return;
    try {
      await deleteDoc(doc(db, 'categories', cat.id));
      setConfirmDeleteCatId(null);
      setAdminCategoryMsg({ type: 'success', message: t.admin.catDeletedMsg(cat.name) });
    } catch (err: any) {
      setAdminCategoryMsg({ type: 'error', message: err?.message || 'Error' });
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.DELETE, `categories/${cat.id}`);
      }
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'admin' || !newService.name.trim()) return;
    setAddingService(true);
    setAdminServiceMsg(null);
    const trimmedName = newService.name.trim().slice(0, 295);
    const trimmedCategory = (newService.category || 'Remote').trim().slice(0, 80);
    const cleanedCustomFields = sanitizeServiceOrderFields(newService.customFields);
    const payload: Record<string, any> = {
      name: trimmedName,
      price: Math.max(0, Number(newService.price) || 0),
      category: trimmedCategory,
      groupName: newService.groupName.trim().slice(0, 195),
      deliveryTime: newService.deliveryTime.trim().slice(0, 95),
      description: (newService.description.trim() || `${trimmedCategory} service`).slice(0, 950),
      status: newService.status || 'active',
      customFields: cleanedCustomFields,
    };
    try {
      if (editingServiceId) {
        const existingTarget = services.find((s) => s.id === editingServiceId);
        const existingIsExternal =
          existingTarget &&
          (isCustomApiService(existingTarget) ||
            existingTarget.provider === 'dhru' ||
            String(existingTarget.id).startsWith('dhru_'));
        if (!existingIsExternal) {
          payload.provider = 'manual';
        }
        await updateDoc(doc(db, 'services', editingServiceId), payload);
        setAdminServiceMsg(t.admin.serviceUpdatedMsg(trimmedName));
        setEditingServiceId(null);
      } else {
        payload.provider = 'manual';
        await addDoc(collection(db, 'services'), payload);
        setAdminServiceMsg(`تمت إضافة "${trimmedName}" كخدمة محلية (فريق الدعم) في قسم ${trimmedCategory} بنجاح.`);
      }
      setNewService(prev => ({
        ...prev,
        name: '',
        groupName: '',
        description: '',
        status: 'active',
        customFields: [],
      }));
    } catch (err: any) {
      setAdminServiceMsg(`تعذر حفظ الخدمة: ${err?.message || 'خطأ غير معروف'}`);
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(
          err,
          editingServiceId ? OperationType.UPDATE : OperationType.CREATE,
          editingServiceId ? `services/${editingServiceId}` : 'services'
        );
      }
    } finally {
      setAddingService(false);
    }
  };

  const startEditService = (service: GsmService) => {
    setEditingServiceId(service.id);
    setNewService({
      name: service.name || '',
      price: Number(service.price) || 0,
      category: service.category || 'Remote',
      groupName: service.groupName || '',
      deliveryTime: service.deliveryTime || '',
      description: service.description || '',
      status: service.status || 'active',
      customFields: resolveEffectiveOrderFields(service),
    });
    setAdminServiceMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditService = () => {
    setEditingServiceId(null);
    setNewService({
      name: '',
      price: 5,
      category: 'Remote',
      groupName: '',
      deliveryTime: '15-30 Mins',
      description: '',
      status: 'active',
      customFields: [],
    });
  };

  const handleToggleServiceStatus = async (service: GsmService) => {
    if (!user || user.role !== 'admin') return;
    const nextStatus = service.status === 'inactive' ? 'active' : 'inactive';
    try {
      await updateDoc(doc(db, 'services', service.id), { status: nextStatus });
    } catch (err: any) {
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `services/${service.id}`);
      }
    }
  };

  const handleDeleteService = async (service: GsmService) => {
    if (!user || user.role !== 'admin') return;
    try {
      await deleteDoc(doc(db, 'services', service.id));
      setConfirmDeleteServiceId(null);
      if (editingServiceId === service.id) {
        cancelEditService();
      }
    } catch (err: any) {
      if (isFirestorePermissionError(err)) {
        handleFirestoreError(err, OperationType.DELETE, `services/${service.id}`);
      }
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[var(--gsm-bg)] flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-14 h-14 rounded-2xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] flex items-center justify-center shadow-2xl"
      >
        <Smartphone className="w-7 h-7 text-[var(--gsm-coral)]" />
      </motion.div>
    </div>
  );

  if (isAdminRoute) {
    return (
      <AdminPortal
        adminPortalPath={ADMIN_PORTAL_PATH}
        lang={lang}
        setLang={setLang}
        t={t}
        isRtl={isRtl}
        theme={theme}
        toggleTheme={toggleTheme}
        user={user}
        regForm={regForm}
        setRegForm={setRegForm}
        authError={authError}
        authBusy={authBusy}
        handleLoginEmail={handleLoginEmail}
        handleGoogleSignIn={handleGoogleSignIn}
        forgotPasswordOpen={forgotPasswordOpen}
        setForgotPasswordOpen={setForgotPasswordOpen}
        resetPasswordSuccess={resetPasswordSuccess}
        setResetPasswordSuccess={setResetPasswordSuccess}
        handlePasswordReset={handlePasswordReset}
        setAuthError={setAuthError}
        handleLogout={handleLogout}
        navigateToStorefront={(target) => navigateToStorefront(target || 'hero')}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        desktopSidebarOpen={desktopSidebarOpen}
        setDesktopSidebarOpen={setDesktopSidebarOpen}
        adminTab={adminTab}
        setAdminTab={setAdminTab}
        adminNotice={adminNotice}
        setAdminNotice={setAdminNotice}
        allUsers={allUsers}
        adminOrders={adminOrders}
        deposits={deposits}
        services={services}
        categories={categories}
        builtInCategories={BUILT_IN_CATEGORIES}
        categoryColorMap={CATEGORY_COLOR_MAP}
        loadingAdminUsers={loadingAdminUsers}
        loadingAdminOrders={loadingAdminOrders}
        userSearch={userSearch}
        setUserSearch={setUserSearch}
        userRoleFilter={userRoleFilter}
        setUserRoleFilter={setUserRoleFilter}
        orderSearch={orderSearch}
        setOrderSearch={setOrderSearch}
        orderStatusFilter={orderStatusFilter}
        setOrderStatusFilter={setOrderStatusFilter}
        openTopUpModal={openTopUpModal}
        handleToggleUserRole={handleToggleUserRole}
        openOrderEditModal={openOrderEditModal}
        processDeposit={processDeposit}
        newCategory={newCategory}
        setNewCategory={setNewCategory}
        addingCategory={addingCategory}
        adminCategoryMsg={adminCategoryMsg}
        handleAddCategory={handleAddCategory}
        handleToggleCategoryStatus={handleToggleCategoryStatus}
        confirmDeleteCatId={confirmDeleteCatId}
        setConfirmDeleteCatId={setConfirmDeleteCatId}
        handleDeleteCategory={handleDeleteCategory}
        newService={newService}
        setNewService={setNewService}
        editingServiceId={editingServiceId}
        addingService={addingService}
        adminServiceMsg={adminServiceMsg}
        handleAddService={handleAddService}
        startEditService={startEditService}
        cancelEditService={cancelEditService}
        handleToggleServiceStatus={handleToggleServiceStatus}
        confirmDeleteServiceId={confirmDeleteServiceId}
        setConfirmDeleteServiceId={setConfirmDeleteServiceId}
        handleDeleteService={handleDeleteService}
        customApiSourcesList={customApiSourcesList}
        customApiForm={customApiForm}
        setCustomApiForm={setCustomApiForm}
        handleCustomApiConnStrChange={handleCustomApiConnStrChange}
        showCustomApiKey={showCustomApiKey}
        setShowCustomApiKey={setShowCustomApiKey}
        savingCustomApi={savingCustomApi}
        saveAndSyncCustomApiSource={saveAndSyncCustomApiSource}
        loadingCustomApiActionId={loadingCustomApiActionId}
        customApiNotice={customApiNotice}
        setCustomApiNotice={setCustomApiNotice}
        previewCustomApiSourceServices={previewCustomApiSourceServices}
        resyncCustomApiSource={resyncCustomApiSource}
        deleteCustomApiSource={deleteCustomApiSource}
        previewCustomApiSource={previewCustomApiSource}
        setPreviewCustomApiSource={setPreviewCustomApiSource}
        previewCustomApiServices={previewCustomApiServices}
        previewCustomApiSearch={previewCustomApiSearch}
        setPreviewCustomApiSearch={setPreviewCustomApiSearch}
        previewCustomApiLimit={previewCustomApiLimit}
        setPreviewCustomApiLimit={setPreviewCustomApiLimit}
        selectedCustomApiMap={selectedCustomApiMap}
        toggleCustomApiServiceSelection={toggleCustomApiServiceSelection}
        setCustomApiServicesBatchSelection={setCustomApiServicesBatchSelection}
        clearAllCustomApiSelection={clearAllCustomApiSelection}
        customApiGroupTargetMap={customApiGroupTargetMap}
        setGroupTargetCategory={setGroupTargetCategory}
        customApiGroupFieldsMap={customApiGroupFieldsMap}
        setGroupCustomFields={setGroupCustomFields}
        applyCustomFieldsToAllGroups={applyCustomFieldsToAllGroups}
        customApiPreviewGroup={customApiPreviewGroup}
        setCustomApiPreviewGroup={setCustomApiPreviewGroup}
        customApiSelectionFilter={customApiSelectionFilter}
        setCustomApiSelectionFilter={setCustomApiSelectionFilter}
        customApiWorkbenchMargin={customApiWorkbenchMargin}
        setCustomApiWorkbenchMargin={setCustomApiWorkbenchMargin}
        publishingCustomApiServices={publishingCustomApiServices}
        publishSelectedCustomApiServices={publishSelectedCustomApiServices}
        purgeProviderServices={purgeProviderServices}
        handleBulkDeleteServices={handleBulkDeleteServices}
        bulkDeletingServices={bulkDeletingServices}
        selectedAddedApiId={selectedAddedApiId}
        setSelectedAddedApiId={setSelectedAddedApiId}
        addedApiServicesCache={addedApiServicesCache}
        loadingAddedApiId={loadingAddedApiId}
        addedApiError={addedApiError}
        selectAddedApiSource={selectAddedApiSource}
        addNewApiModalOpen={addNewApiModalOpen}
        setAddNewApiModalOpen={setAddNewApiModalOpen}
        addNewApiModalError={addNewApiModalError}
        setAddNewApiModalError={setAddNewApiModalError}
        saveNewApiFromModal={saveNewApiFromModal}
        addedApiSelectedMap={addedApiSelectedMap}
        toggleAddedApiServiceSelection={toggleAddedApiServiceSelection}
        setAddedApiServicesBatchSelection={setAddedApiServicesBatchSelection}
        clearAllAddedApiSelection={clearAllAddedApiSelection}
        addedApiGroupTargetMap={addedApiGroupTargetMap}
        setAddedApiGroupTarget={setAddedApiGroupTarget}
        addedApiGroupFieldsMap={addedApiGroupFieldsMap}
        setAddedApiGroupFields={setAddedApiGroupFields}
        applyAddedApiFieldsToAllGroups={applyAddedApiFieldsToAllGroups}
        addedApiPublishMargin={addedApiPublishMargin}
        setAddedApiPublishMargin={setAddedApiPublishMargin}
        publishingAddedApiServices={publishingAddedApiServices}
        publishSelectedAddedApiServices={publishSelectedAddedApiServices}
        unpublishingAddedApiServices={unpublishingAddedApiServices}
        unpublishAddedApiServices={unpublishAddedApiServices}
        liveDhruServices={liveDhruServices}
        loadingDhru={loadingDhru}
        dhruStatus={dhruStatus}
        dhruForm={dhruForm}
        setDhruForm={setDhruForm}
        handleDhruConnectionStringChange={handleDhruConnectionStringChange}
        showDhruKey={showDhruKey}
        setShowDhruKey={setShowDhruKey}
        savingDhruConfig={savingDhruConfig}
        saveAndTestDhruConfig={saveAndTestDhruConfig}
        disconnectDhruServer={disconnectDhruServer}
        syncingDhruServices={syncingDhruServices}
        applyingDhruMargin={applyingDhruMargin}
        dhruSyncResult={dhruSyncResult}
        dhruProfitMargin={dhruProfitMargin}
        setDhruProfitMargin={setDhruProfitMargin}
        hasSavedDhru={hasSavedDhru}
        fetchDhruLive={fetchDhruLive}
        applyDhruProfitMarginToSavedServices={applyDhruProfitMarginToSavedServices}
        syncServicesFromDhru={syncServicesFromDhru}
        showLiveDhruCatalog={showLiveDhruCatalog}
        setShowLiveDhruCatalog={setShowLiveDhruCatalog}
        dhruSearch={dhruSearch}
        setDhruSearch={setDhruSearch}
        dhruLimit={dhruLimit}
        setDhruLimit={setDhruLimit}
        isCustomApiService={isCustomApiService}
        adminServiceFilter={adminServiceFilter}
        setAdminServiceFilter={setAdminServiceFilter}
        adminServiceCategoryFilter={adminServiceCategoryFilter}
        setAdminServiceCategoryFilter={setAdminServiceCategoryFilter}
        adminServiceSearch={adminServiceSearch}
        setAdminServiceSearch={setAdminServiceSearch}
        adminServiceLimit={adminServiceLimit}
        setAdminServiceLimit={setAdminServiceLimit}
        topUpModalOpen={topUpModalOpen}
        setTopUpModalOpen={setTopUpModalOpen}
        topUpTargetUser={topUpTargetUser}
        setTopUpTargetUser={setTopUpTargetUser}
        topUpMode={topUpMode}
        setTopUpMode={setTopUpMode}
        topUpAmount={topUpAmount}
        setTopUpAmount={setTopUpAmount}
        topUpNote={topUpNote}
        setTopUpNote={setTopUpNote}
        topUpSubmitting={topUpSubmitting}
        handleAdminTopUp={handleAdminTopUp}
        editingOrder={editingOrder}
        setEditingOrder={setEditingOrder}
        editOrderStatus={editOrderStatus}
        setEditOrderStatus={setEditOrderStatus}
        editOrderResult={editOrderResult}
        setEditOrderResult={setEditOrderResult}
        refundOnFail={refundOnFail}
        setRefundOnFail={setRefundOnFail}
        updatingOrder={updatingOrder}
        handleAdminUpdateOrder={handleAdminUpdateOrder}
      />
    );
  }

  if (isAndroidAppRoute) {
    return (
      <AndroidAppShell
        lang={lang}
        setLang={setLang}
        t={t}
        isRtl={isRtl}
        theme={theme}
        toggleTheme={toggleTheme}
        user={user}
        orders={orders}
        deposits={deposits}
        catalogServices={catalogServices}
        publicCustomCategories={publicCustomCategories}
        resolveEffectiveOrderFields={resolveEffectiveOrderFields}
        placeOrder={placeOrder}
        handleDepositRequest={handleDepositRequest}
        depositAmount={depositAmount}
        setDepositAmount={setDepositAmount}
        activeDepositMethod={activeDepositMethod}
        setActiveDepositMethod={setActiveDepositMethod}
        submittingDeposit={submittingDeposit}
        depositSubmitted={depositSubmitted}
        setDepositSubmitted={setDepositSubmitted}
        lastDepositSummary={lastDepositSummary}
        regForm={regForm}
        setRegForm={setRegForm}
        countryDialCodes={COUNTRY_DIAL_CODES}
        authError={authError}
        setAuthError={setAuthError}
        authBusy={authBusy}
        handleLoginEmail={handleLoginEmail}
        handleRegister={handleRegister}
        handleGoogleSignIn={handleGoogleSignIn}
        handlePasswordReset={handlePasswordReset}
        forgotPasswordOpen={forgotPasswordOpen}
        setForgotPasswordOpen={setForgotPasswordOpen}
        resetPasswordSuccess={resetPasswordSuccess}
        setResetPasswordSuccess={setResetPasswordSuccess}
        pendingVerifyEmail={pendingVerifyEmail}
        checkingVerifyEmail={checkingVerifyEmail}
        resendingVerifyEmail={resendingVerifyEmail}
        verifyStatusNotice={verifyStatusNotice}
        verifyErrorNotice={verifyErrorNotice}
        handleCheckEmailVerification={handleCheckEmailVerification}
        handleResendVerificationEmail={handleResendVerificationEmail}
        handleLogout={handleLogout}
        onNavigateToWebsite={() => navigateToStorefront(user ? 'dashboard' : 'hero')}
      />
    );
  }

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen w-full max-w-full overflow-x-clip bg-[var(--gsm-bg)] text-[var(--gsm-ink)] font-sans selection:bg-[#F27457]/30 selection:text-[var(--gsm-ink)] flex">
      <KafillScrollProgress />
      <KafillBackToTop isRtl={isRtl} />

      {/* Sidebar for Logged In Users */}
      {user && desktopSidebarOpen && (
        <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-[var(--gsm-surface)] border-e border-[var(--gsm-border)] sticky top-0 h-screen overflow-y-auto shadow-[8px_0_32px_-12px_rgba(15,23,42,0.10)] dark:shadow-[8px_0_32px_-12px_rgba(0,0,0,0.6)]">
          <div className="p-6 border-b border-[var(--gsm-border)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('dashboard')}>
              <div className="bg-[#F27457] p-2 rounded-xl shadow-lg shadow-[#F27457]/20 group-hover:scale-105 transition-transform">
                <Smartphone className="w-5 h-5 text-[#1B1717]" />
              </div>
              <span className="text-lg font-extrabold text-[var(--gsm-ink)] tracking-tight whitespace-nowrap">
                GSM <span className="text-[var(--gsm-coral)]">ELITE</span>
              </span>
            </div>
          </div>

          <div className="p-4 flex flex-col gap-6 flex-1">
            {/* Kafill Deep Teal Featured User Summary Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-t from-[#224D50] to-[#1C6360] border border-[#A0CDCD]/20 text-[#F2FAFA] shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#1B1717]/30 border border-[#F2FAFA]/15 flex items-center justify-center text-[#F2FAFA] font-black">
                  {(user.displayName?.[0] || 'U').toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#F2FAFA] truncate">{user.displayName}</div>
                  <div className="text-[11px] text-[#A0CDCD] font-mono">{user.role === 'admin' ? t.nav.adminAccount : t.nav.clientAccount}</div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#F2FAFA]/15">
                <div className="text-xs text-[#A0CDCD] font-bold">{t.nav.availableBalance}</div>
                <div className="text-sm font-black text-[#F2FAFA] font-mono tabular-nums">{user.credits} {t.common.credits}</div>
              </div>
            </div>

            {/* Navigation Groups */}
            <div className="space-y-5">
              <div>
                <div className="text-[11px] font-bold text-[var(--gsm-ink-muted)] mb-2 px-2">{t.nav.mainMenu}</div>
                <div className="space-y-1">
                  <SidebarLink icon={<Activity className="w-4 h-4"/>} label={t.nav.dashboard} active={view === 'dashboard'} onClick={() => setView('dashboard')} />
                  <SidebarLink icon={<PlusCircle className="w-4 h-4"/>} label={t.nav.orderNewService} active={view === 'services' && selectedCategory === 'ALL'} onClick={() => openServicesView('ALL')} />
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-[var(--gsm-ink-muted)] mb-2 px-2">{t.nav.serviceCategories}</div>
                <div className="space-y-1">
                  <SidebarLink icon={<Smartphone className="w-4 h-4"/>} label={t.nav.imeiService} active={view === 'services' && selectedCategory === 'IMEI_ALL'} onClick={() => openServicesView('IMEI_ALL')} />
                  <SidebarLink icon={<Server className="w-4 h-4"/>} label={t.nav.serverServices} active={view === 'services' && selectedCategory === 'Server'} onClick={() => openServicesView('Server')} />
                  <SidebarLink icon={<Monitor className="w-4 h-4"/>} label={t.nav.remoteService} active={view === 'services' && selectedCategory === 'Remote'} onClick={() => openServicesView('Remote')} />
                  <SidebarLink icon={<FileCode className="w-4 h-4"/>} label={t.nav.fileServices} active={view === 'services' && selectedCategory === 'File'} onClick={() => openServicesView('File')} />
                  {publicCustomCategories.map(cat => (
                    <SidebarLink
                      key={cat.id}
                      icon={<Tag className="w-4 h-4"/>}
                      label={cat.name}
                      active={view === 'services' && selectedCategory === cat.name}
                      onClick={() => openServicesView(cat.name)}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-[var(--gsm-ink-muted)] mb-2 px-2">{t.nav.ordersWallet}</div>
                <div className="space-y-1">
                  <SidebarLink icon={<History className="w-4 h-4"/>} label={t.nav.orderHistory} active={view === 'orders'} onClick={() => setView('orders')} />
                  <SidebarLink icon={<Coins className="w-4 h-4"/>} label={t.nav.depositCredits} active={view === 'deposit'} onClick={() => setView('deposit')} />
                  <SidebarLink icon={<UserIcon className="w-4 h-4"/>} label={t.nav.myProfile} active={view === 'profile'} onClick={() => setView('profile')} />
                  <SidebarLink icon={<Smartphone className="w-4 h-4"/>} label={t.appMode.openAppBtn} onClick={navigateToAndroidApp} />
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[var(--gsm-border)] bg-[var(--gsm-surface-alt)]">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
            >
              <LogOut className="w-4 h-4" />
              {t.nav.logout}
            </button>
          </div>
        </aside>
      )}

      {/* Slide-out Sidebar Drawer (Mobile / Tablet / Compact Desktop) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[60]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: isRtl ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '100%' : '-100%' }}
              transition={{ duration: 0.25, ease: [0, 0, 0.3642, 1] }}
              className={`absolute ${isRtl ? 'right-0 border-l' : 'left-0 border-r'} top-0 bottom-0 w-[min(285px,88vw)] bg-[var(--gsm-surface)] border-[var(--gsm-border)] shadow-2xl p-6 overflow-y-auto`}
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-extrabold text-[var(--gsm-ink)]">{t.nav.menu}</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t.common.close}
                  className="p-2 rounded-xl text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)] hover:bg-[var(--gsm-bg)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Language Switcher inside Drawer */}
              <div className="mb-4 p-3 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl">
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
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        lang === item.code
                          ? 'bg-[#F27457] text-[#1B1717]'
                          : 'bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:border-[#F27457]/50 hover:text-[var(--gsm-ink)]'
                      }`}
                    >
                      {item.nativeName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Switcher inside Drawer */}
              <div className="mb-5 p-3 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl">
                <div className="text-[11px] font-bold text-[var(--gsm-ink-muted)] mb-2 flex items-center gap-1.5">
                  {theme === 'dark' ? (
                    <Moon className="w-3.5 h-3.5 text-[var(--gsm-teal)]" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-[var(--gsm-coral)]" />
                  )}
                  {t.nav.themeLabel}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                      theme === 'dark'
                        ? 'bg-[#F27457] text-[#1B1717]'
                        : 'bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:border-[#F27457]/50 hover:text-[var(--gsm-ink)]'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>{t.nav.themeDefault}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                      theme === 'light'
                        ? 'bg-[#F27457] text-[#1B1717]'
                        : 'bg-[var(--gsm-surface)] border border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:border-[#F27457]/50 hover:text-[var(--gsm-ink)]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>{t.nav.themeLight}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                {user ? (
                  <>
                    <div className="p-4 bg-gradient-to-t from-[#224D50] to-[#1C6360] border border-[#A0CDCD]/20 rounded-2xl text-[#F2FAFA] mb-4">
                      <div className="font-bold text-sm mb-1">{user.displayName}</div>
                      <div className="text-sm font-black font-mono tabular-nums text-[#A0CDCD]">{user.credits} {t.common.credits}</div>
                    </div>
                    <div className="space-y-1">
                      <SidebarLink icon={<Activity className="w-4 h-4"/>} label={t.nav.dashboard} active={view === 'dashboard'} onClick={() => { setView('dashboard'); setMobileMenuOpen(false); }} />
                      <SidebarLink icon={<PlusCircle className="w-4 h-4"/>} label={t.nav.orderNewService} active={view === 'services' && selectedCategory === 'ALL'} onClick={() => openServicesView('ALL')} />
                      <SidebarLink icon={<Smartphone className="w-4 h-4"/>} label={t.nav.imeiService} active={view === 'services' && selectedCategory === 'IMEI_ALL'} onClick={() => openServicesView('IMEI_ALL')} />
                      <SidebarLink icon={<Server className="w-4 h-4"/>} label={t.nav.serverServices} active={view === 'services' && selectedCategory === 'Server'} onClick={() => openServicesView('Server')} />
                      <SidebarLink icon={<Monitor className="w-4 h-4"/>} label={t.nav.remoteService} active={view === 'services' && selectedCategory === 'Remote'} onClick={() => openServicesView('Remote')} />
                      <SidebarLink icon={<FileCode className="w-4 h-4"/>} label={t.nav.fileServices} active={view === 'services' && selectedCategory === 'File'} onClick={() => openServicesView('File')} />
                      {publicCustomCategories.map(cat => (
                        <SidebarLink
                          key={cat.id}
                          icon={<Tag className="w-4 h-4"/>}
                          label={cat.name}
                          active={view === 'services' && selectedCategory === cat.name}
                          onClick={() => openServicesView(cat.name)}
                        />
                      ))}
                      <SidebarLink icon={<History className="w-4 h-4"/>} label={t.nav.orderHistory} active={view === 'orders'} onClick={() => { setView('orders'); setMobileMenuOpen(false); }} />
                      <SidebarLink icon={<UserIcon className="w-4 h-4"/>} label={t.nav.myProfile} active={view === 'profile'} onClick={() => { setView('profile'); setMobileMenuOpen(false); }} />
                      <SidebarLink icon={<Coins className="w-4 h-4"/>} label={t.nav.depositCredits} active={view === 'deposit'} onClick={() => { setView('deposit'); setMobileMenuOpen(false); }} />
                      <SidebarLink icon={<Smartphone className="w-4 h-4"/>} label={t.appMode.openAppBtn} onClick={navigateToAndroidApp} />
                    </div>
                    <div className="pt-4 border-t border-[var(--gsm-border)]">
                      <button
                        onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 rounded-xl"
                      >
                        <LogOut className="w-4 h-4" />
                        {t.nav.logout}
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <SidebarLink icon={<Tag className="w-4 h-4"/>} label={t.nav.allServices} onClick={() => openServicesView('ALL')} />
                      <SidebarLink icon={<Smartphone className="w-4 h-4"/>} label={t.nav.imeiService} onClick={() => openServicesView('IMEI_ALL')} />
                      <SidebarLink icon={<Server className="w-4 h-4"/>} label={t.nav.serverServices} onClick={() => openServicesView('Server')} />
                      <SidebarLink icon={<Monitor className="w-4 h-4"/>} label={t.nav.remoteService} onClick={() => openServicesView('Remote')} />
                      <SidebarLink icon={<FileCode className="w-4 h-4"/>} label={t.nav.fileServices} onClick={() => openServicesView('File')} />
                      {publicCustomCategories.map(cat => (
                        <SidebarLink
                          key={cat.id}
                          icon={<Tag className="w-4 h-4"/>}
                          label={cat.name}
                          onClick={() => openServicesView(cat.name)}
                        />
                      ))}
                      <SidebarLink icon={<Smartphone className="w-4 h-4"/>} label={t.appMode.openAppBtn} onClick={navigateToAndroidApp} />
                    </div>
                    <div className="pt-4 border-t border-[var(--gsm-border)] space-y-2.5">
                      <button
                        onClick={() => { setView('login'); setMobileMenuOpen(false); }}
                        className="w-full py-3 kafill-btn-ghost text-sm"
                      >
                        {t.nav.login}
                      </button>
                      <button
                        onClick={() => { setView('register'); setMobileMenuOpen(false); }}
                        className="w-full py-3 kafill-btn-coral text-sm"
                      >
                        {t.nav.register}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-h-screen min-w-0 w-full overflow-x-clip">
        <OfflineIndicatorBanner text={t.appMode.offlineBanner} />
        {/* Scroll-Reactive Top Bar (matches kafill.com .mil-top-panel) */}
        <nav
          className={`sticky top-0 z-50 w-full overflow-x-clip transition-all duration-300 border-b ${
            isScrolled
              ? 'bg-[var(--gsm-surface)]/95 backdrop-blur-md border-[var(--gsm-border)] shadow-sm dark:shadow-[0_12px_36px_-14px_rgba(0,0,0,0.75)]'
              : 'bg-[var(--gsm-bg)]/85 backdrop-blur-md border-[var(--gsm-border-soft)]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center gap-2 sm:gap-4 lg:gap-6">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    if (user && typeof window !== 'undefined' && window.innerWidth >= 1024) {
                      setDesktopSidebarOpen(prev => !prev);
                    } else {
                      setMobileMenuOpen(prev => !prev);
                    }
                  }}
                  aria-label={t.nav.menu}
                  className={`shrink-0 inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-[var(--gsm-border)] bg-[var(--gsm-surface)] text-[var(--gsm-ink)] hover:border-[#F27457] hover:text-[var(--gsm-coral)] transition-colors ${!user ? 'xl:hidden' : ''}`}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

                <div
                  className={`flex items-center gap-1.5 sm:gap-2.5 cursor-pointer min-w-0 group ${user && desktopSidebarOpen ? 'lg:hidden' : ''}`}
                  onClick={() => setView(user ? 'dashboard' : 'hero')}
                >
                  <div className="bg-[#F27457] p-1.5 sm:p-2 rounded-xl shadow-md shadow-[#F27457]/20 group-hover:scale-105 transition-transform shrink-0">
                    <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 text-[#1B1717]" />
                  </div>
                  <span className="text-base sm:text-xl font-extrabold tracking-tight text-[var(--gsm-ink)] whitespace-nowrap truncate">
                    GSM <span className="text-[var(--gsm-coral)]">ELITE</span>
                  </span>
                </div>
              </div>

              <div className="hidden xl:flex flex-1 justify-center items-center gap-4 2xl:gap-5 text-sm font-bold text-[var(--gsm-ink-sec)] min-w-0 overflow-hidden px-2">
                {user ? (
                  <div className="flex items-center gap-4 2xl:gap-5 min-w-0">
                    <button onClick={() => setView('dashboard')} className={`whitespace-nowrap shrink-0 hover:text-[var(--gsm-coral)] transition-colors ${view === 'dashboard' ? 'text-[var(--gsm-coral)]' : ''}`}>{t.nav.dashboard}</button>
                    <button onClick={() => openServicesView('ALL')} className={`whitespace-nowrap shrink-0 hover:text-[var(--gsm-coral)] transition-colors ${view === 'services' ? 'text-[var(--gsm-coral)]' : ''}`}>{t.nav.services}</button>
                    <button onClick={() => setView('orders')} className={`whitespace-nowrap shrink-0 hover:text-[var(--gsm-coral)] transition-colors ${view === 'orders' ? 'text-[var(--gsm-coral)]' : ''}`}>{t.nav.orders}</button>
                    <button onClick={() => setView('deposit')} className={`whitespace-nowrap shrink-0 hover:text-[var(--gsm-coral)] transition-colors ${view === 'deposit' ? 'text-[var(--gsm-coral)]' : ''}`}>{t.nav.depositCredits}</button>
                  </div>
                ) : (
                  <>
                    <button onClick={() => openServicesView('ALL')} className="whitespace-nowrap shrink-0 hover:text-[var(--gsm-coral)] transition-colors">{t.nav.services}</button>
                    <button onClick={() => openServicesView('IMEI_ALL')} className="whitespace-nowrap shrink-0 hover:text-[var(--gsm-teal)] transition-colors">{t.nav.imeiService}</button>
                    <button onClick={() => openServicesView('Server')} className="whitespace-nowrap shrink-0 hover:text-[var(--gsm-coral)] transition-colors">{t.nav.serverServices}</button>
                    <button onClick={() => openServicesView('Remote')} className="whitespace-nowrap shrink-0 hover:text-[var(--gsm-coral)] transition-colors">{t.nav.remoteService}</button>
                    <button onClick={() => openServicesView('File')} className="whitespace-nowrap shrink-0 hover:text-[var(--gsm-teal)] transition-colors">{t.nav.fileServices}</button>
                    {publicCustomCategories.slice(0, 2).map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => openServicesView(cat.name)}
                        title={cat.name}
                        className="hidden 2xl:inline-block max-w-[140px] truncate whitespace-nowrap hover:text-[var(--gsm-coral)] transition-colors"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </>
                )}
              </div>

              <div className="relative z-10 flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={navigateToAndroidApp}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#1C6360]/15 dark:bg-[#1C6360]/30 border border-[#1C6360]/35 dark:border-[#A0CDCD]/30 hover:border-[#F27457]/60 text-xs font-bold text-[var(--gsm-teal)] transition-colors whitespace-nowrap"
                >
                  <Smartphone className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden md:inline">{t.appMode.openAppBtn}</span>
                  <span className="md:hidden">{t.appMode.openAppShort}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  title={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDefault}
                  aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDefault}
                  className="inline-flex items-center justify-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#F27457]/50 text-xs font-bold text-[var(--gsm-ink)] transition-colors whitespace-nowrap"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-[var(--gsm-coral)] shrink-0" />
                      <span className="hidden md:inline">{t.nav.themeLight}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-[var(--gsm-teal)] shrink-0" />
                      <span className="hidden md:inline">{t.nav.themeDefault}</span>
                    </>
                  )}
                </button>

                <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#F27457]/50 transition-colors">
                  <Globe className="w-3.5 h-3.5 text-[var(--gsm-teal)] shrink-0" />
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

                {user ? (
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    <button
                      onClick={() => setView('deposit')}
                      className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 bg-[#1C6360]/15 dark:bg-[#1C6360]/30 border border-[#1C6360]/30 dark:border-[#A0CDCD]/30 rounded-xl hover:bg-[#1C6360]/25 dark:hover:bg-[#1C6360]/50 transition-colors whitespace-nowrap"
                    >
                      <Wallet className="w-4 h-4 text-[var(--gsm-teal)] shrink-0" />
                      <span className="font-bold text-[var(--gsm-ink)] font-mono tabular-nums text-xs sm:text-sm">{user.credits}</span>
                      <span className="text-[11px] sm:text-xs text-[var(--gsm-teal)] font-bold">{t.common.credits}</span>
                    </button>
                    <button
                      onClick={() => setView('profile')}
                      className="p-2 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] hover:border-[#F27457]/50 text-[var(--gsm-ink)] transition-colors hidden sm:inline-flex"
                      aria-label={t.nav.myProfile}
                    >
                      <UserIcon className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {pendingVerifyEmail && (
                      <button
                        type="button"
                        onClick={() => setView('register')}
                        className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#F27457]/15 border border-[#F27457]/35 text-[var(--gsm-coral)] text-xs font-bold whitespace-nowrap"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.nav.verifyEmailAlert}</span>
                      </button>
                    )}
                    <button
                      onClick={() => setView('login')}
                      className="hidden sm:inline-flex items-center text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)] px-3 py-2 text-sm font-bold transition-colors whitespace-nowrap"
                    >
                      {t.nav.login}
                    </button>
                    <button
                      onClick={() => setView('register')}
                      className="inline-flex items-center gap-1.5 sm:gap-2 kafill-btn-coral px-2.5 sm:px-5 py-2 text-xs sm:text-sm whitespace-nowrap"
                    >
                      <UserPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>{t.nav.register}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full min-w-0 flex-1 overflow-x-clip">
        <AnimatePresence mode="wait">
          {view === 'hero' && (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0, 0, 0.3642, 1] }}
              className="space-y-16 lg:space-y-20 py-4 lg:py-8"
            >
              {/* Kafill-style Unboxed Atmospheric Hero Stage */}
              <section className="relative -mx-4 sm:-mx-6 lg:-mx-8 -mt-6 sm:-mt-8 px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-4 lg:pb-8 kafill-hero-stage overflow-hidden">
                {/* Soft radial coral & warm amber atmosphere fading seamlessly into #1B1717 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[min(92vw,760px)] h-[360px] rounded-full bg-[#F27457]/[0.11] blur-[120px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[min(90vw,680px)] h-[260px] rounded-full bg-[#C48A22]/[0.10] blur-[110px]"
                />

                <div className="relative z-10 max-w-4xl mx-auto w-full min-w-0 flex flex-col items-center text-center">
                  <div className="text-xs sm:text-sm font-bold text-[var(--gsm-ink-eyebrow)] tracking-wide flex items-center justify-center gap-2">
                    <Monitor className="w-3.5 h-3.5 text-[var(--gsm-coral)] shrink-0" />
                    <span>{t.hero.eyebrow}</span>
                  </div>

                  <h1 className="mt-4 text-[1.85rem] sm:text-5xl lg:text-[3.5rem] font-black text-[var(--gsm-ink)] leading-[1.16] tracking-tight text-balance max-w-3xl break-words w-full">
                    {t.hero.titleBefore}
                    <span className="kafill-text-gradient">
                      {t.hero.titleHighlight}
                    </span>
                    {t.hero.titleAfter}
                  </h1>

                  <p className="mt-5 text-[var(--gsm-ink-sec)] text-base sm:text-lg leading-relaxed max-w-2xl">
                    {t.hero.subtitle}
                  </p>

                  <div className="mt-7 flex flex-col items-center gap-3.5">
                    <button
                      onClick={() => setView('register')}
                      className="group kafill-btn-coral px-7 py-3.5 text-base inline-flex items-center gap-2.5 whitespace-nowrap"
                    >
                      <span>{t.hero.ctaStart}</span>
                      <ChevronRight className="w-5 h-5 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </button>

                    <div className="flex flex-wrap items-center justify-center gap-5 pt-0.5">
                      <button
                        onClick={() => openServicesView('ALL')}
                        className="text-[var(--gsm-ink)]/90 hover:text-[var(--gsm-coral)] font-bold text-sm transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Server className="w-4 h-4 text-[var(--gsm-teal)]" />
                        <span>{t.hero.ctaBrowse}</span>
                      </button>
                      <button
                        type="button"
                        onClick={navigateToAndroidApp}
                        className="text-[var(--gsm-teal)] hover:text-[var(--gsm-coral)] font-bold text-sm transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>{t.appMode.openAppBtn}</span>
                      </button>
                      {!user && (
                        <button
                          onClick={() => setView('login')}
                          className="text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-coral)] font-bold text-sm transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <LogIn className="w-3.5 h-3.5" />
                          <span>{t.hero.ctaLogin}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Interactive 3-Slide Services Showcase Slider */}
                  <HeroShowcaseSlider
                    t={t}
                    isRtl={isRtl}
                    onOpenImei={() => openServicesView('IMEI_ALL')}
                    onOpenFrp={() =>
                      openMatchingSpecialty(/frp|google|bypass|تخطي|قوقل|جوجل/i)
                    }
                    onOpenRentals={() =>
                      openMatchingSpecialty(
                        /rent|rental|tool|unlocktool|chimera|cheetah|dft|تاجير|تأجير|استئجار|استيجار|اداه|أداة|أدوات/i
                      )
                    }
                  />
                </div>
              </section>

              {/* About Us Section ("من نحن") directly below Hero */}
              <KafillReveal>
                <section
                  id="about-us"
                  className="kafill-out-frame p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start text-start"
                >
                  <div className="lg:col-span-7 min-w-0 space-y-4">
                    <div className="text-xs sm:text-sm font-bold text-[var(--gsm-coral)] flex items-center gap-2">
                      <Info className="w-4 h-4 text-[var(--gsm-coral)] shrink-0" />
                      <span>{t.hero.about.kicker}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-black text-[var(--gsm-ink)] leading-tight text-balance">
                      {t.hero.about.title}
                    </h2>

                    <p className="text-sm sm:text-base text-[var(--gsm-ink-sec)] leading-relaxed">
                      {t.hero.about.p1}
                    </p>
                    <p className="text-sm sm:text-base text-[var(--gsm-ink-sec)] leading-relaxed">
                      {t.hero.about.p2}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => openServicesView('ALL')}
                        className="group kafill-btn-coral px-5 py-2.5 text-sm inline-flex items-center gap-2 whitespace-nowrap"
                      >
                        <span>{t.hero.about.ctaServices}</span>
                        <ChevronRight className="w-4 h-4 shrink-0 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </button>
                      <a
                        href="#support-footer"
                        className="kafill-btn-ghost px-5 py-2.5 text-sm inline-flex items-center gap-2 whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[var(--gsm-teal)] shrink-0" />
                        <span>{t.hero.about.ctaSupport}</span>
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-5 min-w-0 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-2xl p-5 sm:p-6 divide-y divide-[var(--gsm-border)]">
                    {t.hero.about.pillars.map((pillar, idx) => (
                      <div
                        key={pillar.title}
                        className={`${idx === 0 ? 'pb-4' : idx === t.hero.about.pillars.length - 1 ? 'pt-4' : 'py-4'} flex items-start gap-3.5`}
                      >
                        <span className="font-mono tabular-nums text-xs font-black text-[var(--gsm-coral)] mt-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0 space-y-1">
                          <h3 className="text-sm sm:text-base font-extrabold text-[var(--gsm-ink)]">
                            {pillar.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[var(--gsm-ink-sec)] leading-relaxed">
                            {pillar.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </KafillReveal>

              {/* Animated Key Numbers Strip (kafill.com .mil-counter pattern) */}
              <KafillReveal>
                <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div className="bento-card flex flex-col justify-between gap-2 min-w-0">
                    <div className="text-xs font-bold text-[var(--gsm-ink-muted)] truncate">{t.nav.allServices}</div>
                    <div className="text-2xl sm:text-4xl font-black text-[var(--gsm-ink)] font-mono">
                      <KafillCounter target={Math.max(catalogServices.length, 348)} suffix="+" />
                    </div>
                    <div className="text-xs font-bold text-[var(--gsm-teal)]">{t.common.available}</div>
                  </div>
                  <div className="bento-card flex flex-col justify-between gap-2 min-w-0">
                    <div className="text-xs font-bold text-[var(--gsm-ink-muted)] truncate">{t.nav.serviceCategories}</div>
                    <div className="text-2xl sm:text-4xl font-black text-[var(--gsm-coral)] font-mono">
                      <KafillCounter target={4 + publicCustomCategories.length} suffix="+" />
                    </div>
                    <div className="text-xs font-bold text-[var(--gsm-ink-sec)]">{t.hero.categories.remoteTitle}</div>
                  </div>
                  <div className="bento-card flex flex-col justify-between gap-2 min-w-0">
                    <div className="text-xs font-bold text-[var(--gsm-ink-muted)] truncate">{t.hero.fullPrivacy}</div>
                    <div className="text-2xl sm:text-4xl font-black text-[var(--gsm-ink)] font-mono">
                      <KafillCounter target={100} suffix="%" />
                    </div>
                    <div className="text-xs font-bold text-[var(--gsm-teal)]">{t.hero.rateBadge}</div>
                  </div>
                  <div className="kafill-featured-frame p-4 sm:p-6 flex flex-col justify-between gap-2 min-w-0">
                    <div className="text-xs font-bold text-[#A0CDCD] truncate">{t.hero.howTitle}</div>
                    <div className="text-2xl sm:text-4xl font-black text-[#F2FAFA] font-mono">
                      <KafillCounter target={24} suffix="/7" />
                    </div>
                    <div className="text-xs font-bold text-[#F2FAFA]/80">{t.hero.downloadTool}</div>
                  </div>
                </section>
              </KafillReveal>

              {/* Category Showcase Strip inside Kafill Rounded Out-Frame */}
              <KafillReveal>
                <section className="kafill-out-frame p-5 sm:p-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      {
                        id: 'Remote',
                        title: t.hero.categories.remoteTitle,
                        desc: t.hero.categories.remoteDesc,
                        icon: <Monitor className="w-5 h-5 text-[var(--gsm-coral)]" />,
                        iconBg: 'bg-[#F27457]/15 border-[#F27457]/30',
                        hoverBorder: 'hover:border-[#F27457]/60'
                      },
                      {
                        id: 'IMEI_ALL',
                        title: t.hero.categories.imeiTitle,
                        desc: t.hero.categories.imeiDesc,
                        icon: <Smartphone className="w-5 h-5 text-[var(--gsm-teal)]" />,
                        iconBg: 'bg-[#1C6360]/12 dark:bg-[#1C6360]/25 border-[#1C6360]/30 dark:border-[#A0CDCD]/30',
                        hoverBorder: 'hover:border-[#1C6360]/55 dark:hover:border-[#A0CDCD]/55'
                      },
                      {
                        id: 'Server',
                        title: t.hero.categories.serverTitle,
                        desc: t.hero.categories.serverDesc,
                        icon: <Server className="w-5 h-5 text-[var(--gsm-coral)]" />,
                        iconBg: 'bg-[#F27457]/15 border-[#F27457]/30',
                        hoverBorder: 'hover:border-[#F27457]/60'
                      },
                      {
                        id: 'File',
                        title: t.hero.categories.fileTitle,
                        desc: t.hero.categories.fileDesc,
                        icon: <FileCode className="w-5 h-5 text-[var(--gsm-teal)]" />,
                        iconBg: 'bg-[#1C6360]/12 dark:bg-[#1C6360]/25 border-[#1C6360]/30 dark:border-[#A0CDCD]/30',
                        hoverBorder: 'hover:border-[#1C6360]/55 dark:hover:border-[#A0CDCD]/55'
                      },
                      ...publicCustomCategories.map(cat => {
                        const colorTheme = CATEGORY_COLOR_MAP[cat.color || 'blue'] || CATEGORY_COLOR_MAP.blue;
                        return {
                          id: cat.name,
                          title: cat.name,
                          desc: cat.description || `${t.services.customSectionTag} · ${t.services.servicesAvailableCount(getCategoryCount(cat.name))}`,
                          icon: <Tag className={`w-5 h-5 ${colorTheme.text}`} />,
                          iconBg: `${colorTheme.bg} border-[var(--gsm-border)]`,
                          hoverBorder: colorTheme.border,
                        };
                      })
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openServicesView(item.id)}
                        className={`bg-[var(--gsm-bg)]/85 border border-[var(--gsm-border)] rounded-2xl p-5 text-start group ${item.hoverBorder} hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4`}
                      >
                        <div className={`w-11 h-11 rounded-xl border ${item.iconBg} flex items-center justify-center`}>
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-extrabold text-[var(--gsm-ink)] group-hover:text-[var(--gsm-coral)] transition-colors mb-1">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[var(--gsm-ink-sec)] leading-relaxed">{item.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              </KafillReveal>

              {/* Specialized Digital Solutions & Account Recovery Showcase */}
              <section className="space-y-6">
                <KafillReveal>
                  <div className="text-start space-y-2 max-w-3xl">
                    <h2 className="text-2xl sm:text-4xl font-black text-[var(--gsm-ink)] tracking-tight">
                      {t.hero.specialties.sectionTitle}
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--gsm-ink-sec)] leading-relaxed">
                      {t.hero.specialties.sectionSubtitle}
                    </p>
                  </div>
                </KafillReveal>

                <div className="space-y-6">
                  {/* Specialty 1: Web & Mobile App Development (Android & iOS) */}
                  <KafillReveal>
                    <div className="kafill-out-frame p-5 sm:p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                      <div className="lg:col-span-7 min-w-0 space-y-5 text-start">
                        <div className="text-sm font-bold text-[var(--gsm-coral)] flex items-center gap-2">
                          <Code2 className="w-4 h-4 text-[var(--gsm-coral)] shrink-0" />
                          <span>{t.hero.specialties.devKicker}</span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-black text-[var(--gsm-ink)] leading-tight">
                          {t.hero.specialties.devTitle}
                        </h3>

                        <p className="text-sm sm:text-base text-[var(--gsm-ink-sec)] leading-relaxed max-w-xl">
                          {t.hero.specialties.devDesc}
                        </p>

                        <div className="pt-3 border-t border-[var(--gsm-border)] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-bold text-[var(--gsm-teal)]">
                          {t.hero.specialties.devFeatures.map((feat, idx) => (
                            <React.Fragment key={feat}>
                              {idx > 0 && (
                                <span className="text-[var(--gsm-ink-muted)] select-none" aria-hidden="true">·</span>
                              )}
                              <span>{feat}</span>
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => openMatchingSpecialty(/web|app|dev|android|ios|iphone|تطوير|برمجة|مواقع|تطبيقات|اندرويد|ايفون/i)}
                            className="group kafill-btn-coral px-5 sm:px-6 py-3 text-sm inline-flex items-center justify-center gap-2 max-w-full whitespace-normal sm:whitespace-nowrap text-center"
                          >
                            <span>{t.hero.specialties.devCta}</span>
                            <ChevronRight className="w-4 h-4 shrink-0 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setView('register')}
                            className="kafill-btn-ghost px-5 py-3 text-sm inline-flex items-center justify-center gap-2 max-w-full whitespace-normal sm:whitespace-nowrap"
                          >
                            <UserPlus className="w-4 h-4 text-[var(--gsm-teal)] shrink-0" />
                            <span>{t.hero.specialties.secondaryCta}</span>
                          </button>
                        </div>
                      </div>

                      <div className="lg:col-span-5 min-w-0">
                        <div className="rounded-2xl border border-[var(--gsm-border)] bg-[var(--gsm-bg)] p-5 sm:p-6 divide-y divide-[var(--gsm-border)] text-start">
                          {t.hero.specialties.devStatements.map((stmt, idx) => (
                            <div
                              key={stmt.title}
                              className={`${idx === 0 ? 'pb-4' : idx === t.hero.specialties.devStatements.length - 1 ? 'pt-4' : 'py-4'} flex items-start gap-3.5`}
                            >
                              <span className="font-mono tabular-nums text-xs font-black text-[var(--gsm-coral)] mt-1 shrink-0">
                                0{idx + 1}
                              </span>
                              <div className="min-w-0 space-y-1">
                                <h4 className="text-sm sm:text-base font-extrabold text-[var(--gsm-ink)]">
                                  {stmt.title}
                                </h4>
                                <p className="text-xs sm:text-sm text-[var(--gsm-ink-sec)] leading-relaxed">
                                  {stmt.text}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </KafillReveal>

                  {/* Specialty 2: Featured Deep Teal Out-Frame (matches kafill.com .mil-bg-3) */}
                  <KafillReveal>
                    <div className="kafill-featured-frame p-5 sm:p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                      <div className="lg:col-span-5 min-w-0 order-2 lg:order-1">
                        <div className="rounded-2xl border border-[#A0CDCD]/25 bg-[#154A48]/55 p-5 sm:p-6 divide-y divide-[#F2FAFA]/15 text-start">
                          {t.hero.specialties.socialStatements.map((stmt, idx) => (
                            <div
                              key={stmt.title}
                              className={`${idx === 0 ? 'pb-4' : idx === t.hero.specialties.socialStatements.length - 1 ? 'pt-4' : 'py-4'} flex items-start gap-3.5`}
                            >
                              <span className="font-mono tabular-nums text-xs font-black text-[#F27457] mt-1 shrink-0">
                                0{idx + 1}
                              </span>
                              <div className="min-w-0 space-y-1">
                                <h4 className="text-sm sm:text-base font-extrabold text-[#F2FAFA]">
                                  {stmt.title}
                                </h4>
                                <p className="text-xs sm:text-sm text-[#F2FAFA]/80 leading-relaxed">
                                  {stmt.text}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-7 min-w-0 order-1 lg:order-2 space-y-5 text-start">
                        <div className="text-sm font-bold text-[#A0CDCD] flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#F27457] shrink-0" />
                          <span>{t.hero.specialties.socialKicker}</span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-black text-[#F2FAFA] leading-tight">
                          {t.hero.specialties.socialTitle}
                        </h3>

                        <p className="text-sm sm:text-base text-[#F2FAFA]/85 leading-relaxed max-w-xl">
                          {t.hero.specialties.socialDesc}
                        </p>

                        <div className="pt-3 border-t border-[#F2FAFA]/15 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-bold text-[#F2FAFA]">
                          {t.hero.specialties.socialPlatforms.map((platform, idx) => (
                            <React.Fragment key={platform}>
                              {idx > 0 && (
                                <span className="text-[#A0CDCD]/60 select-none" aria-hidden="true">·</span>
                              )}
                              <span>{platform}</span>
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => openMatchingSpecialty(/social|recover|appeal|instagram|facebook|tiktok|snapchat|whatsapp|استرجاع|حسابات|تواصل|حظر|تقييد/i)}
                            className="group kafill-btn-coral px-5 sm:px-6 py-3 text-sm inline-flex items-center justify-center gap-2 max-w-full whitespace-normal sm:whitespace-nowrap text-center"
                          >
                            <span>{t.hero.specialties.socialCta}</span>
                            <ChevronRight className="w-4 h-4 shrink-0 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setView('register')}
                            className="kafill-btn-ghost px-5 py-3 text-sm inline-flex items-center justify-center gap-2 max-w-full whitespace-normal sm:whitespace-nowrap"
                          >
                            <UserPlus className="w-4 h-4 text-[#A0CDCD] shrink-0" />
                            <span>{t.hero.specialties.secondaryCta}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </KafillReveal>
                </div>
              </section>

              {/* How USB Redirector Works Section with Kafill Numbered Connector Timeline */}
              <KafillReveal>
                <section className="kafill-out-frame p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  <div className="lg:col-span-5 min-w-0 rounded-2xl overflow-hidden border border-[#F2FAFA]/10 bg-[#1B1717] aspect-[4/3] shadow-xl">
                    <KafillParallaxImage
                      src="/src/assets/images/kafill_usb_bridge_dark_1794928369861.jpg"
                      alt={t.hero.howImgAlt}
                      className="w-full h-full"
                    />
                  </div>

                  <div className="lg:col-span-7 min-w-0 space-y-6 text-start">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-black text-[var(--gsm-ink)] mb-2">
                        {t.hero.howTitle}
                      </h2>
                      <p className="text-sm sm:text-base text-[var(--gsm-ink-sec)]">
                        {t.hero.howSubtitle}
                      </p>
                    </div>

                    <div className="space-y-5 kafill-list-connector">
                      <div className="flex items-start gap-4 relative z-10">
                        <span className="font-mono font-black text-xs w-9 h-9 rounded-full bg-[#F27457] text-[#1B1717] flex items-center justify-center shrink-0 shadow-lg shadow-[#F27457]/25">
                          01
                        </span>
                        <div>
                          <div className="font-bold text-[var(--gsm-ink)]">{t.hero.step1Title}</div>
                          <p className="text-sm text-[var(--gsm-ink-sec)]">{t.hero.step1Desc}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 relative z-10">
                        <span className="font-mono font-black text-xs w-9 h-9 rounded-full bg-[#1C6360] border border-[#A0CDCD]/40 text-[#F2FAFA] flex items-center justify-center shrink-0">
                          02
                        </span>
                        <div>
                          <div className="font-bold text-[var(--gsm-ink)]">{t.hero.step2Title}</div>
                          <p className="text-sm text-[var(--gsm-ink-sec)]">{t.hero.step2Desc}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 relative z-10">
                        <span className="font-mono font-black text-xs w-9 h-9 rounded-full bg-[var(--gsm-bg)] border border-[var(--gsm-border-strong)] text-[var(--gsm-teal)] flex items-center justify-center shrink-0">
                          03
                        </span>
                        <div>
                          <div className="font-bold text-[var(--gsm-ink)]">{t.hero.step3Title}</div>
                          <p className="text-sm text-[var(--gsm-ink-sec)]">{t.hero.step3Desc}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <a
                        href="https://www.incentivespro.com/downloads.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="kafill-btn-coral inline-flex items-center gap-2 px-5 py-3 text-sm"
                      >
                        <Download className="w-4 h-4" />
                        {t.hero.downloadTool}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <div className="text-xs font-bold text-[var(--gsm-ink-sec)] flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5 text-[var(--gsm-teal)]">
                          <ShieldCheck className="w-4 h-4 text-[var(--gsm-teal)]" />
                          {t.hero.fullPrivacy}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[var(--gsm-coral)]">
                          <Wallet className="w-4 h-4 text-[var(--gsm-coral)]" />
                          {t.hero.rateBadge}
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              </KafillReveal>
            </motion.div>
          )}

          {(view === 'register' || view === 'login') && pendingVerifyEmail && !user && (
            <motion.div
              key="verify-email-gate"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.3642, 1] }}
              className="max-w-md mx-auto py-8"
            >
              <div className="bento-card space-y-5 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#F27457]/15 border border-[#F27457]/35 flex items-center justify-center mx-auto">
                  <Mail className="w-7 h-7 text-[var(--gsm-coral)]" />
                </div>

                <div>
                  <h2 className="text-2xl font-black text-[var(--gsm-ink)] mb-2">{t.auth.verifyEmailTitle}</h2>
                  <p className="text-sm text-[var(--gsm-ink-sec)] leading-relaxed">{t.auth.verifyEmailSubtitle}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)]">
                  <div className="text-xs font-bold text-[var(--gsm-ink-muted)] mb-1">{t.auth.verifyEmailSentTo}</div>
                  <div dir="ltr" className="text-sm font-black font-mono text-[var(--gsm-teal)] break-all">
                    {pendingVerifyEmail}
                  </div>
                </div>

                {verifyErrorNotice && (
                  <div className="p-3.5 rounded-xl bg-rose-500/12 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-bold leading-relaxed text-start flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{verifyErrorNotice}</span>
                  </div>
                )}

                {verifyStatusNotice && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold leading-relaxed text-start flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{verifyStatusNotice}</span>
                  </div>
                )}

                <div className="space-y-3 pt-1">
                  <button
                    type="button"
                    onClick={handleCheckEmailVerification}
                    disabled={checkingVerifyEmail}
                    className="w-full kafill-btn-coral py-3.5 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{checkingVerifyEmail ? t.auth.checkingVerificationBtn : t.auth.checkVerificationBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResendVerificationEmail}
                    disabled={resendingVerifyEmail}
                    className="w-full kafill-btn-ghost py-3 flex items-center justify-center gap-2 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <RefreshCw className={`w-4 h-4 text-[var(--gsm-teal)] ${resendingVerifyEmail ? 'animate-spin' : ''}`} />
                    <span>{resendingVerifyEmail ? t.auth.resendingVerificationBtn : t.auth.resendVerificationBtn}</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-[var(--gsm-border)]">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="text-xs font-bold text-[var(--gsm-ink-muted)] hover:text-[var(--gsm-coral)] transition-colors inline-flex items-center gap-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t.auth.useAnotherEmailBtn}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'register' && !pendingVerifyEmail && (
            <motion.div
              key="register"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.3642, 1] }}
              className="max-w-md mx-auto py-8"
            >
              <div className="bento-card">
                <h2 className="text-2xl font-black mb-2 text-center text-[var(--gsm-ink)]">{t.auth.registerTitle}</h2>
                <p className="text-sm text-[var(--gsm-ink-sec)] text-center mb-6">{t.auth.registerSubtitle}</p>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.auth.firstName}</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] focus:border-[#F27457] outline-none transition-colors"
                        value={regForm.firstName}
                        onChange={e => setRegForm({...regForm, firstName: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.auth.lastName}</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] focus:border-[#F27457] outline-none transition-colors"
                        value={regForm.lastName}
                        onChange={e => setRegForm({...regForm, lastName: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.auth.email}</label>
                    <input
                      type="email"
                      required
                      className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] focus:border-[#F27457] outline-none transition-colors"
                      value={regForm.email}
                      onChange={e => setRegForm({...regForm, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.auth.phone}</label>
                    <div className="flex gap-2 w-full min-w-0" dir="ltr">
                      <select
                        aria-label={t.auth.countryCode}
                        value={regForm.countryCode}
                        onChange={e => setRegForm({...regForm, countryCode: e.target.value})}
                        className="w-[116px] sm:w-[148px] shrink-0 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-2 sm:px-2.5 py-3 text-xs sm:text-sm font-mono text-[var(--gsm-ink)] focus:border-[#F27457] outline-none transition-colors cursor-pointer"
                      >
                        {COUNTRY_DIAL_CODES.map((c) => (
                          <option key={c.code} value={c.code} className="bg-[var(--gsm-surface)] text-[var(--gsm-ink)]">
                            {c.code} · {lang === 'ar' ? c.nameAr : c.nameEn}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        required
                        placeholder={t.auth.phonePlaceholder}
                        className="flex-1 min-w-0 w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-3 sm:px-4 py-3 text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] focus:border-[#F27457] outline-none font-mono transition-colors"
                        value={regForm.phone}
                        onChange={e => setRegForm({...regForm, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.auth.password}</label>
                    <input
                      type="password"
                      required
                      className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] focus:border-[#F27457] outline-none transition-colors"
                      value={regForm.password}
                      onChange={e => setRegForm({...regForm, password: e.target.value})}
                    />
                  </div>

                  {authError && <p className="text-rose-600 dark:text-rose-400 text-xs font-bold text-center">{authError}</p>}

                  <button
                    type="submit"
                    disabled={authBusy}
                    className="w-full kafill-btn-coral py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {t.auth.registerBtn}
                  </button>
                </form>
                <div className="mt-6 pt-5 border-t border-[var(--gsm-border)] text-center">
                  <span className="text-[var(--gsm-ink-sec)] text-sm">{t.auth.alreadyAccount}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthError('');
                      setResetPasswordSuccess('');
                      setForgotPasswordOpen(false);
                      setView('login');
                    }}
                    className="ms-2 text-[var(--gsm-coral)] font-bold hover:underline"
                  >
                    {t.auth.loginLink}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'login' && !pendingVerifyEmail && (
            <motion.div
              key="login"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.3642, 1] }}
              className="max-w-md mx-auto py-8"
            >
              <div className="bento-card">
                {forgotPasswordOpen ? (
                  <>
                    <div className="w-12 h-12 rounded-2xl bg-[#F27457]/15 border border-[#F27457]/30 flex items-center justify-center mx-auto mb-4">
                      <Mail className="w-6 h-6 text-[var(--gsm-coral)]" />
                    </div>
                    <h2 className="text-2xl font-black mb-2 text-center text-[var(--gsm-ink)]">{t.auth.forgotTitle}</h2>
                    <p className="text-sm text-[var(--gsm-ink-sec)] text-center mb-6 leading-relaxed">{t.auth.forgotSubtitle}</p>

                    <form onSubmit={handlePasswordReset} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.auth.email}</label>
                        <input
                          type="email"
                          required
                          autoComplete="email"
                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] focus:border-[#F27457] outline-none transition-colors"
                          value={regForm.email}
                          onChange={e => setRegForm({...regForm, email: e.target.value})}
                        />
                      </div>

                      {authError && (
                        <div className="p-3 rounded-xl bg-rose-500/12 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-bold text-center">
                          {authError}
                        </div>
                      )}

                      {resetPasswordSuccess && (
                        <div className="p-3.5 rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-start gap-2.5 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{resetPasswordSuccess}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={authBusy}
                        className="w-full kafill-btn-coral py-3.5 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                        <span>{authBusy ? t.auth.sendingResetBtn : t.auth.sendResetBtn}</span>
                      </button>
                    </form>

                    <div className="mt-6 pt-5 border-t border-[var(--gsm-border)] text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setForgotPasswordOpen(false);
                          setAuthError('');
                          setResetPasswordSuccess('');
                        }}
                        className="text-sm font-bold text-[var(--gsm-teal)] hover:text-[var(--gsm-coral)] transition-colors"
                      >
                        {t.auth.backToLogin}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-black mb-2 text-center text-[var(--gsm-ink)]">{t.auth.loginTitle}</h2>
                    <p className="text-sm text-[var(--gsm-ink-sec)] text-center mb-6">{t.auth.loginSubtitle}</p>
                    <form onSubmit={handleLoginEmail} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-1.5">{t.auth.email}</label>
                        <input
                          type="email"
                          required
                          autoComplete="email"
                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] focus:border-[#F27457] outline-none transition-colors"
                          value={regForm.email}
                          onChange={e => setRegForm({...regForm, email: e.target.value})}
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
                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl px-4 py-3 text-[var(--gsm-ink)] placeholder:text-[var(--gsm-ink-muted)] focus:border-[#F27457] outline-none transition-colors"
                          value={regForm.password}
                          onChange={e => setRegForm({...regForm, password: e.target.value})}
                        />
                      </div>

                      {authError && <p className="text-rose-600 dark:text-rose-400 text-xs font-bold text-center">{authError}</p>}

                      <button
                        type="submit"
                        disabled={authBusy}
                        className="w-full kafill-btn-coral py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {t.auth.loginBtn}
                      </button>
                    </form>

                    <div className="mt-6 relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-[var(--gsm-border)]"></div>
                      </div>
                      <div className="relative flex justify-center text-xs font-bold">
                        <span className="bg-[var(--gsm-surface)] px-3 text-[var(--gsm-ink-muted)]">{t.auth.orVia}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 mt-5">
                      <button
                        type="button"
                        disabled={authBusy}
                        onClick={handleGoogleSignIn}
                        className="flex items-center justify-center gap-3 kafill-btn-ghost py-3 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
                        <span>{t.auth.googleBtn}</span>
                      </button>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[var(--gsm-border)] text-center">
                      <span className="text-[var(--gsm-ink-sec)] text-sm">{t.auth.noAccount}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setAuthError('');
                          setResetPasswordSuccess('');
                          setForgotPasswordOpen(false);
                          setView('register');
                        }}
                        className="ms-2 text-[var(--gsm-coral)] font-bold hover:underline"
                      >
                        {t.auth.registerLink}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}

          {view === 'dashboard' && user && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.3642, 1] }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-black mb-1 text-[var(--gsm-ink)]">{t.dashboard.title}</h2>
                  <p className="text-[var(--gsm-ink-sec)]">{t.dashboard.welcome} {user.displayName}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => setView('deposit')} className="kafill-btn-ghost px-5 py-2.5 flex items-center gap-2 text-sm">
                    <Coins className="w-4 h-4 text-[var(--gsm-teal)]" />
                    {t.dashboard.depositBtn}
                  </button>
                  <button onClick={() => openServicesView('ALL')} className="kafill-btn-coral px-6 py-2.5 flex items-center gap-2 text-sm">
                    <PlusCircle className="w-4 h-4" />
                    {t.dashboard.newOrderBtn}
                  </button>
                </div>
              </div>

              {/* Kafill Dashboard Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Kafill Deep Teal Featured Balance Card */}
                <div className="kafill-featured-frame p-6 text-[#F2FAFA] flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-[#1B1717]/35 border border-[#F2FAFA]/15 rounded-2xl text-[#A0CDCD]">
                      <Wallet className="w-6 h-6" />
                    </div>
                    <button
                      onClick={() => setView('deposit')}
                      className="text-xs font-extrabold bg-[#F27457] text-[#1B1717] px-3.5 py-1.5 rounded-lg hover:brightness-110 transition-all"
                    >
                      {t.dashboard.addCreditsShort}
                    </button>
                  </div>
                  <div>
                    <div className="text-4xl font-black text-[#F2FAFA] mb-1 font-mono tabular-nums">{user.credits} {t.common.credits}</div>
                    <div className="text-sm text-[#A0CDCD]">{t.dashboard.availableBalance}</div>
                  </div>
                </div>

                {/* 4 Clean Order Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bento-card flex flex-col justify-between p-4 hover:border-[#1C6360]/40 dark:hover:border-[#A0CDCD]/40">
                    <History className="w-5 h-5 text-[var(--gsm-teal)] mb-3" />
                    <div>
                      <div className="text-2xl font-black text-[var(--gsm-ink)] font-mono tabular-nums">
                        <KafillCounter target={orders.length} />
                      </div>
                      <div className="text-xs font-bold text-[var(--gsm-ink-muted)]">{t.dashboard.totalOrders}</div>
                    </div>
                  </div>
                  <div className="bento-card flex flex-col justify-between p-4 hover:border-[#F27457]/40">
                    <Clock className="w-5 h-5 text-[var(--gsm-coral)] mb-3" />
                    <div>
                      <div className="text-2xl font-black text-[var(--gsm-ink)] font-mono tabular-nums">
                        <KafillCounter target={orders.filter(o => o.status === 'pending' || o.status === 'processing').length} />
                      </div>
                      <div className="text-xs font-bold text-[var(--gsm-ink-muted)]">{t.dashboard.inProgress}</div>
                    </div>
                  </div>
                  <div className="bento-card flex flex-col justify-between p-4 hover:border-emerald-400/40">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mb-3" />
                    <div>
                      <div className="text-2xl font-black text-[var(--gsm-ink)] font-mono tabular-nums">
                        <KafillCounter target={orders.filter(o => o.status === 'completed').length} />
                      </div>
                      <div className="text-xs font-bold text-[var(--gsm-ink-muted)]">{t.dashboard.completedOrders}</div>
                    </div>
                  </div>
                  <div className="bento-card flex flex-col justify-between p-4 hover:border-rose-400/40">
                    <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 mb-3" />
                    <div>
                      <div className="text-2xl font-black text-[var(--gsm-ink)] font-mono tabular-nums">
                        <KafillCounter target={orders.filter(o => o.status === 'failed').length} />
                      </div>
                      <div className="text-xs font-bold text-[var(--gsm-ink-muted)]">{t.dashboard.rejectedOrders}</div>
                    </div>
                  </div>
                </div>

                {/* Remote USB Quick Start Card */}
                <div className="bento-card flex flex-col justify-between border-[#F27457]/25 bg-gradient-to-br from-[var(--gsm-surface)] via-[var(--gsm-surface)] to-[#F27457]/[0.09]">
                  <div>
                    <div className="flex items-center gap-2 text-[var(--gsm-coral)] font-bold text-sm mb-2">
                      <Monitor className="w-4 h-4" />
                      <span>{t.dashboard.remoteCardTitle}</span>
                    </div>
                    <p className="text-sm text-[var(--gsm-ink-sec)] leading-relaxed mb-4">
                      {t.dashboard.remoteCardDesc}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="https://www.incentivespro.com/downloads.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 kafill-btn-coral text-xs whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {t.dashboard.downloadTool}
                    </a>
                    <button
                      onClick={() => openServicesView('Remote')}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 kafill-btn-ghost text-xs whitespace-nowrap"
                    >
                      {t.dashboard.remoteServicesBtn}
                    </button>
                  </div>
                </div>

                {/* Recent Orders Table */}
                <div className="md:col-span-3 min-w-0 bento-card overflow-hidden !p-0">
                  <div className="p-5 border-b border-[var(--gsm-border)] flex justify-between items-center bg-[var(--gsm-surface-alt)]">
                    <h3 className="font-bold flex items-center gap-2 text-[var(--gsm-ink)]">
                      <History className="w-4 h-4 text-[var(--gsm-coral)]" />
                      {t.dashboard.recentOrders}
                    </h3>
                    <button onClick={() => setView('orders')} className="text-xs font-bold text-[var(--gsm-coral)] hover:underline">
                      {t.dashboard.viewAll}
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    {orders.length === 0 ? (
                      <div className="py-12 text-center text-sm text-[var(--gsm-ink-muted)]">
                        {t.dashboard.noOrdersYet}
                      </div>
                    ) : (
                      <table className="w-full text-start">
                        <thead>
                          <tr className="text-xs text-[var(--gsm-ink-muted)] border-b border-[var(--gsm-border)] bg-[var(--gsm-surface-alt)]">
                            <th className="px-6 py-3.5 font-bold text-start">{t.dashboard.colService}</th>
                            <th className="px-6 py-3.5 font-bold text-start">{t.dashboard.colImei}</th>
                            <th className="px-6 py-3.5 font-bold text-start">{t.dashboard.colDate}</th>
                            <th className="px-6 py-3.5 font-bold text-start">{t.dashboard.colStatus}</th>
                            <th className="px-6 py-3.5 font-bold text-end">{t.dashboard.colCost}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--gsm-border-soft)] text-sm">
                          {orders.slice(0, 5).map(o => (
                            <tr key={o.id} className="hover:bg-black/[0.03] dark:hover:bg-[#F2FAFA]/[0.03] transition-colors">
                              <td className="px-6 py-3.5 font-bold text-[var(--gsm-ink)]">{o.serviceName}</td>
                              <td className="px-6 py-3.5 text-xs font-mono tabular-nums text-[var(--gsm-ink-sec)]">
                                {o.customInputs && o.customInputs.length > 0 ? (
                                  <div className="space-y-0.5 max-w-[260px]">
                                    {o.customInputs.map((ci, idx) => (
                                      <div key={`${ci.key}-${idx}`} className="truncate font-sans">
                                        <span className="font-bold text-[var(--gsm-ink-muted)]">{ci.label}:</span>{' '}
                                        <span className="font-mono text-[var(--gsm-ink)]">{ci.value}</span>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  o.imei
                                )}
                              </td>
                              <td className="px-6 py-3.5 text-xs font-mono tabular-nums text-[var(--gsm-ink-muted)]">
                                {o.createdAt?.toDate ? o.createdAt.toDate().toLocaleDateString() : t.common.noData}
                              </td>
                              <td className="px-6 py-3.5">
                                <span className={`text-xs font-bold inline-flex items-center gap-1 ${
                                  o.status === 'completed' ? 'text-emerald-600 dark:text-emerald-400' :
                                  o.status === 'failed' ? 'text-rose-600 dark:text-rose-400' :
                                  o.status === 'processing' ? 'text-[var(--gsm-teal)]' : 'text-[var(--gsm-coral)]'
                                }`}>
                                  {t.common.status[o.status] || t.common.status.pending}
                                </span>
                              </td>
                              <td className="px-6 py-3.5 text-end font-black font-mono tabular-nums text-[var(--gsm-ink)]">-{o.cost} {t.common.credits}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.3642, 1] }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-black mb-1 text-[var(--gsm-ink)]">{t.services.title}</h2>
                  <p className="text-[var(--gsm-ink-sec)] text-sm">
                    {catalogServices.length > 0
                      ? t.services.subtitleWithCount(catalogServices.length)
                      : t.services.subtitleEmpty}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto min-w-0">
                  <div className="relative flex-1 min-w-0 sm:w-80">
                    <Search className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--gsm-ink-muted)]" />
                    <input
                      type="text"
                      placeholder={t.services.searchPlaceholder}
                      className="w-full bg-[var(--gsm-surface)] border border-[var(--gsm-border)] rounded-xl py-3 ps-11 pe-4 focus:border-[#F27457] outline-none transition-colors placeholder:text-[var(--gsm-ink-muted)] text-[var(--gsm-ink)] text-sm"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'ALL', label: t.services.catAll },
                  { id: 'IMEI_ALL', label: t.services.catImeiAll },
                  { id: 'Unlock', label: 'Unlock' },
                  { id: 'IMEI', label: 'IMEI Check' },
                  { id: 'FRP', label: 'FRP' },
                  { id: 'iCloud', label: 'iCloud' },
                  { id: 'MDM', label: 'MDM' },
                  { id: 'Remote', label: t.services.catRemote },
                  { id: 'Server', label: 'Server' },
                  { id: 'File', label: 'File' },
                  ...publicCustomCategories.map(cat => ({ id: cat.name, label: cat.name, isCustom: true }))
                ].map(cat => {
                  const count = getCategoryCount(cat.id);
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 whitespace-nowrap ${
                        active
                          ? 'bg-[#F27457] text-[#1B1717] border-[#F27457] shadow-md shadow-[#F27457]/20'
                          : 'bg-[var(--gsm-surface)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)] hover:text-[var(--gsm-ink)] hover:border-[#F27457]/50'
                      }`}
                    >
                      {'isCustom' in cat && cat.isCustom && <Tag className="w-3 h-3" />}
                      <span>{cat.label}</span>
                      <span className={`text-[11px] font-mono tabular-nums ${active ? 'text-[#1B1717]/75' : 'text-[var(--gsm-ink-muted)]'}`}>
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Custom Category Info Banner */}
              {(() => {
                const activeMeta = getCustomCategoryMeta(selectedCategory);
                if (!activeMeta) return null;
                const colorTheme = CATEGORY_COLOR_MAP[activeMeta.color || 'blue'] || CATEGORY_COLOR_MAP.blue;
                return (
                  <div className={`bento-card !p-4 ${colorTheme.bg} border-[var(--gsm-border)] flex flex-wrap items-center justify-between gap-3`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorTheme.gradient} flex items-center justify-center text-[#F2FAFA] shadow-sm`}>
                        <Tag className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-extrabold text-[var(--gsm-ink)] text-sm">{activeMeta.name}</div>
                        {activeMeta.description && (
                          <div className="text-xs text-[var(--gsm-ink-sec)]">{activeMeta.description}</div>
                        )}
                      </div>
                    </div>
                    <span className={`text-xs font-bold font-mono ${colorTheme.text}`}>
                      {t.services.servicesAvailableCount(getCategoryCount(activeMeta.name))}
                    </span>
                  </div>
                );
              })()}

              {/* Diagnostic Empty State when no services retrieved */}
              {catalogServices.length === 0 && (
                <div className="bento-card text-center py-12 space-y-4">
                  <div className="w-14 h-14 bg-[#F27457]/15 text-[var(--gsm-coral)] border border-[#F27457]/30 rounded-2xl flex items-center justify-center mx-auto">
                    {loadingDhru ? <RefreshCw className="w-7 h-7 animate-spin" /> : <AlertCircle className="w-7 h-7" />}
                  </div>
                  <h3 className="text-xl font-bold text-[var(--gsm-ink)]">
                    {loadingDhru ? t.common.loading : t.services.noCatalogYet}
                  </h3>
                  {!loadingDhru && (
                    <div className="max-w-xl mx-auto space-y-3 text-sm text-[var(--gsm-ink-sec)]">
                      {dhruStatus?.error ? (
                        <p className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-700 dark:text-rose-300 font-mono text-xs" dir="ltr">
                          {dhruStatus.error}
                        </p>
                      ) : null}
                      <p>{t.services.catalogHelp}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Empty Filtered Category State */}
              {catalogServices.length > 0 && filteredServices.length === 0 && (
                <div className="bento-card text-center py-12 space-y-4">
                  <div className="w-12 h-12 bg-[#1C6360]/12 dark:bg-[#1C6360]/25 text-[var(--gsm-teal)] border border-[#1C6360]/25 dark:border-[#A0CDCD]/25 rounded-2xl flex items-center justify-center mx-auto">
                    <Search className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--gsm-ink)]">
                    {t.services.emptyCategoryTitle(selectedCategory)}
                  </h3>
                  <p className="text-sm text-[var(--gsm-ink-sec)]">
                    {t.services.emptyCategoryDesc(catalogServices.length)}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => { setSelectedCategory('ALL'); setSearchQuery(''); }}
                      className="kafill-btn-coral inline-flex items-center gap-2 px-6 py-2.5 text-xs"
                    >
                      {t.services.showAllServices(catalogServices.length)}
                    </button>
                  </div>
                </div>
              )}

              <motion.div
                key={`${selectedCategory}-${searchQuery}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0, 0, 0.3642, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {filteredServices.map(service => {
                  const customCatMeta = getCustomCategoryMeta(service.category);
                  const catAccent =
                    customCatMeta?.color ? (CATEGORY_COLOR_MAP[customCatMeta.color]?.text || 'text-[var(--gsm-teal)]') :
                    service.category === 'Remote' ? 'text-[var(--gsm-coral)]' :
                    service.category === 'Server' ? 'text-violet-700 dark:text-violet-300' :
                    service.category === 'File' ? 'text-emerald-700 dark:text-emerald-300' :
                    service.category === 'iCloud' || service.category === 'MDM' ? 'text-cyan-700 dark:text-cyan-300' :
                    'text-[var(--gsm-teal)]';
                  return (
                    <div key={service.id} className="group bento-card hover:border-[#F27457]/45 hover:-translate-y-0.5 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[var(--gsm-ink-muted)] mb-3">
                          <div className="flex items-center gap-1.5 font-bold">
                            <span className={catAccent}>{service.category}</span>
                            {service.deliveryTime && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono text-[var(--gsm-ink-sec)]">{service.deliveryTime}</span>
                              </>
                            )}
                          </div>
                          <Cpu className={`w-4 h-4 ${catAccent} shrink-0`} />
                        </div>

                        {service.groupName && (
                          <div className="text-xs font-semibold text-[var(--gsm-ink-muted)] mb-1 truncate">{service.groupName}</div>
                        )}
                        <h3 className="text-lg font-extrabold mb-2 text-[var(--gsm-ink)] group-hover:text-[var(--gsm-coral)] transition-colors leading-snug">{service.name}</h3>
                        <p className="text-sm text-[var(--gsm-ink-sec)] mb-6 line-clamp-2 leading-relaxed">
                          {service.description || t.services.defaultDesc}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-t border-[var(--gsm-border)] pt-4">
                          <div className="text-2xl font-black text-[var(--gsm-ink)] font-mono tabular-nums">
                            {service.price} <span className="text-xs text-[var(--gsm-ink-muted)] font-bold">{t.common.credits}</span>
                          </div>
                          <div className="text-xs font-bold text-[var(--gsm-teal)] flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {t.common.available}
                          </div>
                        </div>
                        <OrderModal service={service} user={user} onOrder={placeOrder} t={t} isRtl={isRtl} />
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </motion.div>
          )}

          {view === 'orders' && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.3642, 1] }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-black text-[var(--gsm-ink)]">{t.orders.title}</h2>
              {orders.length === 0 ? (
                <div className="bento-card text-center py-14 space-y-3">
                  <History className="w-10 h-10 text-[var(--gsm-ink-muted)] mx-auto" />
                  <div className="text-base font-bold text-[var(--gsm-ink)]">{t.orders.emptyTitle}</div>
                  <button
                    onClick={() => openServicesView('ALL')}
                    className="kafill-btn-coral px-5 py-2.5 text-sm"
                  >
                    {t.orders.browseBtn}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {orders.map(o => (
                    <div key={o.id} className="bento-card flex flex-wrap items-center justify-between gap-4 sm:gap-6 !p-4 sm:!p-5 hover:border-[#F27457]/35">
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <div className={`p-3 rounded-2xl border shrink-0 ${
                          o.status === 'completed' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' :
                          o.status === 'failed' ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30' :
                          o.status === 'processing' ? 'bg-[#1C6360]/12 dark:bg-[#1C6360]/25 text-[var(--gsm-teal)] border-[#1C6360]/30 dark:border-[#A0CDCD]/30' :
                          'bg-[#F27457]/15 text-[var(--gsm-coral)] border-[#F27457]/30'
                        }`}>
                          {o.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : o.status === 'failed' ? <AlertCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-[var(--gsm-ink)] break-words">{o.serviceName}</h4>
                          {o.customInputs && o.customInputs.length > 0 ? (
                            <div className="mt-1 space-y-0.5 text-xs text-[var(--gsm-ink-sec)]">
                              {o.customInputs.map((ci, idx) => (
                                <div key={`${ci.key}-${idx}`} className="flex flex-wrap items-center gap-1.5 break-all">
                                  <span className="font-bold text-[var(--gsm-ink-muted)]">{ci.label}:</span>
                                  <span className="font-mono text-[var(--gsm-ink)]">{ci.value}</span>
                                </div>
                              ))}
                              <div className="text-[11px] font-mono text-[var(--gsm-ink-muted)] pt-0.5">
                                {o.createdAt?.toDate ? o.createdAt.toDate().toLocaleString() : t.common.noData}
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--gsm-ink-muted)] font-mono tabular-nums break-all">
                              <span>{o.imei}</span>
                              <span>·</span>
                              <span>{o.createdAt?.toDate ? o.createdAt.toDate().toLocaleString() : t.common.noData}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 sm:gap-6 min-w-0 max-w-full">
                        <div className="text-start min-w-0 max-w-full">
                          <div className="text-xs text-[var(--gsm-ink-muted)] mb-1 font-bold">{t.orders.resultLabel}</div>
                          <div className="font-mono text-xs bg-[var(--gsm-bg)] px-3 py-1.5 rounded-lg border border-[var(--gsm-border)] text-[var(--gsm-ink)] break-all">
                            {o.result || "---------"}
                          </div>
                        </div>
                        <div className="text-start w-24 sm:w-28 shrink-0">
                          <div className="text-xs text-[var(--gsm-ink-muted)] mb-1 font-bold">{t.orders.statusLabel}</div>
                          <span className={`text-xs font-bold ${
                            o.status === 'completed' ? 'text-emerald-600 dark:text-emerald-400' :
                            o.status === 'failed' ? 'text-rose-600 dark:text-rose-400' :
                            o.status === 'processing' ? 'text-[var(--gsm-teal)]' : 'text-[var(--gsm-coral)]'
                          }`}>
                            {t.common.status[o.status] || t.common.status.pending}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {view === 'profile' && user && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.3642, 1] }}
              className="max-w-xl mx-auto space-y-6"
            >
              <div className="bento-card text-center !p-6 sm:!p-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-t from-[#224D50] to-[#1C6360] border border-[#A0CDCD]/30 mx-auto mb-5 flex items-center justify-center text-3xl font-black text-[#F2FAFA] shadow-xl">
                   {user.displayName[0].toUpperCase()}
                </div>
                <h2 className="text-2xl font-black text-[var(--gsm-ink)] mb-1">{user.displayName}</h2>
                <p className="text-[var(--gsm-ink-muted)] text-sm mb-8 font-mono break-all">{user.email}</p>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl p-4">
                    <div className="text-xs text-[var(--gsm-ink-muted)] mb-1 font-bold">{t.profile.membership}</div>
                    <div className="font-bold text-[var(--gsm-coral)]">{user.role === 'admin' ? t.common.adminRole : t.common.userRole}</div>
                  </div>
                  <div className="bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl p-4">
                    <div className="text-xs text-[var(--gsm-ink-muted)] mb-1 font-bold">{t.profile.balance}</div>
                    <div className="font-black text-[var(--gsm-teal)] font-mono tabular-nums">{user.credits} {t.common.credits}</div>
                  </div>
                </div>
              </div>

              <div className="bento-card">
                <h3 className="text-lg font-bold mb-4 text-[var(--gsm-ink)] flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[var(--gsm-coral)]" />
                  {t.profile.extraDepositTitle}
                </h3>
                <button
                  onClick={() => setView('deposit')}
                  className="w-full p-5 rounded-2xl bg-gradient-to-t from-[#224D50] to-[#1C6360] border border-[#A0CDCD]/25 hover:border-[#F27457]/60 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 bg-[#F27457] rounded-2xl text-[#1B1717] shadow-lg shadow-[#F27457]/25">
                      <Coins className="w-7 h-7" />
                    </div>
                    <div className="text-start">
                      <div className="text-lg font-black text-[#F2FAFA]">{t.profile.depositNowTitle}</div>
                      <div className="text-sm text-[#A0CDCD]">{t.profile.depositNowDesc}</div>
                    </div>
                  </div>
                  <ChevronRight className={`w-6 h-6 text-[#A0CDCD] group-hover:text-[#F27457] transition-colors ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </motion.div>
          )}

          {view === 'deposit' && user && (
            <motion.div
              key="deposit"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.3642, 1] }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="bento-card">
                <h2 className="text-2xl font-black text-[var(--gsm-ink)] mb-1">{t.deposit.title}</h2>
                <p className="text-[var(--gsm-ink-sec)] text-sm mb-6">{t.deposit.rate}</p>

                <div className="flex gap-1.5 sm:gap-2 p-1.5 bg-[var(--gsm-bg)] rounded-xl border border-[var(--gsm-border)] mb-6 sm:mb-8">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDepositMethod('crypto');
                      setDepositSubmitted(false);
                    }}
                    className={`flex-1 min-w-0 py-2.5 px-2.5 sm:px-3 rounded-lg font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 sm:gap-2 ${activeDepositMethod === 'crypto' ? 'bg-[#F27457] text-[#1B1717] shadow-sm' : 'text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]'}`}
                  >
                    <Coins className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.deposit.cryptoTab}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDepositMethod('local');
                      setDepositSubmitted(false);
                    }}
                    className={`flex-1 min-w-0 py-2.5 px-2.5 sm:px-3 rounded-lg font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 sm:gap-2 ${activeDepositMethod === 'local' ? 'bg-[#F27457] text-[#1B1717] shadow-sm' : 'text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)]'}`}
                  >
                    <Wallet className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.deposit.localTab}</span>
                  </button>
                </div>

                {depositSubmitted && (
                  <div className="mb-6 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/35 space-y-4">
                    <div className="text-emerald-700 dark:text-emerald-300 text-sm font-bold flex items-start gap-2.5 leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>{t.deposit.submittedSuccess}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={`https://wa.me/967773266532?text=${encodeURIComponent(
                          `طلب إيداع رصيد\nالبريد: ${user.email}\nالمبلغ: $${lastDepositSummary?.amount ?? depositAmount}\nالطريقة: ${
                            (lastDepositSummary?.method ?? activeDepositMethod) === 'crypto'
                              ? 'Binance BNB'
                              : 'محفظة جيب'
                          }`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 px-4 bg-[#1C6360] hover:bg-[#224D50] border border-[#A0CDCD]/35 rounded-xl font-bold text-[#F2FAFA] transition-colors text-xs sm:text-sm"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>{t.deposit.whatsappBtn}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                      <a
                        href="https://t.me/+967773266532"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 px-4 bg-[var(--gsm-surface)] hover:border-[#F27457]/60 border border-[var(--gsm-border)] rounded-xl font-bold text-[var(--gsm-ink)] transition-colors text-xs sm:text-sm"
                      >
                        <Send className="w-4 h-4 text-[var(--gsm-teal)] shrink-0" />
                        <span>{t.deposit.telegramBtn}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                  <div className="lg:col-span-5 min-w-0 space-y-5">
                    <div>
                      <label className="block text-xs font-bold text-[var(--gsm-ink-sec)] mb-2">{t.deposit.amountLabel}</label>
                      <div className="relative" dir="ltr">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-black text-[var(--gsm-coral)]">$</div>
                        <input
                          type="number"
                          min="1"
                          step="0.5"
                          className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl pl-10 pr-4 py-3.5 text-2xl font-black font-mono tabular-nums text-[var(--gsm-ink)] focus:border-[#F27457] outline-none"
                          value={depositAmount}
                          onChange={e => setDepositAmount(Number(e.target.value))}
                        />
                      </div>
                      <p className="mt-2 text-xs text-[var(--gsm-teal)] font-bold">
                        {t.deposit.receiveHint(Number.isFinite(depositAmount) && depositAmount > 0 ? depositAmount : 0)}
                      </p>
                    </div>

                    <div>
                      <div className="text-xs font-bold text-[var(--gsm-ink-muted)] mb-2">{t.deposit.quickAmountsLabel}</div>
                      <div className="grid grid-cols-4 gap-2" dir="ltr">
                        {[10, 25, 50, 100].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setDepositAmount(preset)}
                            className={`py-2 rounded-xl border text-xs font-black font-mono transition-colors ${
                              depositAmount === preset
                                ? 'bg-[#F27457]/18 border-[#F27457] text-[var(--gsm-coral)]'
                                : 'bg-[var(--gsm-bg)] border-[var(--gsm-border)] text-[var(--gsm-ink-sec)] hover:border-[#F27457]/45'
                            }`}
                          >
                            ${preset}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] text-xs text-[var(--gsm-ink-sec)] leading-relaxed flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-[var(--gsm-teal)] shrink-0 mt-0.5" />
                      <span>{t.deposit.postSubmitHint}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDepositRequest(depositAmount, activeDepositMethod)}
                      disabled={submittingDeposit || !Number.isFinite(depositAmount) || depositAmount <= 0}
                      className="w-full kafill-btn-coral disabled:opacity-50 disabled:cursor-not-allowed py-4 flex items-center justify-center gap-2"
                    >
                      <span>{submittingDeposit ? t.deposit.submittingBtn : t.deposit.submitBtn}</span>
                      <Check className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="lg:col-span-7 min-w-0 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-2xl p-4 sm:p-6 space-y-4">
                    <h3 className="font-bold text-[var(--gsm-ink)] text-base">{t.deposit.instructionsTitle}</h3>

                    {/* Payment Method 1: Binance BNB */}
                    <div
                      onClick={() => setActiveDepositMethod('crypto')}
                      className={`p-4 rounded-xl border transition-all cursor-pointer space-y-3 ${
                        activeDepositMethod === 'crypto'
                          ? 'bg-[#1C6360]/12 dark:bg-[#1C6360]/20 border-[#1C6360]/50 dark:border-[#A0CDCD]/50'
                          : 'bg-[var(--gsm-surface)]/85 border-[var(--gsm-border)] hover:border-[var(--gsm-border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black font-mono text-[var(--gsm-coral)]">01</span>
                          <span className="text-sm font-black text-[var(--gsm-ink)]">{t.deposit.cryptoTab}</span>
                        </div>
                        <span className="text-[11px] font-bold font-mono text-[var(--gsm-teal)]">BNB Network</span>
                      </div>
                      <div className="p-3 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl">
                        <p className="text-[11px] text-[var(--gsm-ink-muted)] font-bold mb-1.5">{t.deposit.walletAddress}</p>
                        <div className="flex items-center gap-2 min-w-0">
                          <input
                            readOnly
                            dir="ltr"
                            value="14aq7vKqEqsbixvqhFT4moMNuQHsPwLPDo"
                            className="flex-1 min-w-0 w-full bg-transparent text-xs font-mono text-[var(--gsm-ink)] outline-none select-all"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigator.clipboard.writeText('14aq7vKqEqsbixvqhFT4moMNuQHsPwLPDo');
                              setCopiedWallet('binance');
                              setTimeout(() => setCopiedWallet(null), 2000);
                            }}
                            className="px-2.5 py-1.5 hover:bg-[#F27457]/15 rounded-lg text-[var(--gsm-coral)] text-xs font-bold inline-flex items-center gap-1 transition-colors shrink-0"
                          >
                            {copiedWallet === 'binance' ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                            {copiedWallet === 'binance' && <span className="text-emerald-600 dark:text-emerald-400">{t.common.copied}</span>}
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-[var(--gsm-ink-sec)] leading-relaxed">{t.deposit.cryptoNote}</p>
                    </div>

                    {/* Payment Method 2: Jeeb Wallet (Yemen) */}
                    <div
                      onClick={() => setActiveDepositMethod('local')}
                      className={`p-4 rounded-xl border transition-all cursor-pointer space-y-3 ${
                        activeDepositMethod === 'local'
                          ? 'bg-[#F27457]/12 border-[#F27457]/55'
                          : 'bg-[var(--gsm-surface)]/85 border-[var(--gsm-border)] hover:border-[var(--gsm-border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black font-mono text-[var(--gsm-coral)]">02</span>
                          <span className="text-sm font-black text-[var(--gsm-ink)]">{t.deposit.localMethodName}</span>
                        </div>
                        <span className="text-[11px] font-bold text-[var(--gsm-coral)]">Jeeb</span>
                      </div>
                      <div className="p-3 bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl">
                        <p className="text-[11px] text-[var(--gsm-ink-muted)] font-bold mb-1.5">{t.deposit.jeebAccountLabel}</p>
                        <div className="flex items-center justify-between gap-2">
                          <div dir="ltr" className="text-base font-black font-mono tabular-nums text-[var(--gsm-ink)] tracking-wider select-all">
                            773266532
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigator.clipboard.writeText('773266532');
                              setCopiedWallet('jeeb');
                              setTimeout(() => setCopiedWallet(null), 2000);
                            }}
                            className="px-2.5 py-1.5 hover:bg-[#F27457]/15 rounded-lg text-[var(--gsm-coral)] text-xs font-bold inline-flex items-center gap-1 transition-colors shrink-0"
                          >
                            {copiedWallet === 'jeeb' ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                            {copiedWallet === 'jeeb' && <span className="text-emerald-600 dark:text-emerald-400">{t.common.copied}</span>}
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-[var(--gsm-ink-sec)] leading-relaxed">{t.deposit.localNote}</p>
                    </div>

                    {/* Support Proof Submission (WhatsApp & Telegram) */}
                    <div className="p-4 rounded-xl bg-[var(--gsm-surface)] border border-[var(--gsm-border)] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--gsm-teal)]">{t.deposit.supportContactLabel}</span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText('+967773266532');
                            setCopiedWallet('support');
                            setTimeout(() => setCopiedWallet(null), 2000);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--gsm-ink)] hover:text-[var(--gsm-coral)] transition-colors"
                          dir="ltr"
                        >
                          <span>+967773266532</span>
                          {copiedWallet === 'support' ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[var(--gsm-ink-muted)]" />}
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <a
                          href={`https://wa.me/967773266532?text=${encodeURIComponent(
                            `طلب إيداع رصيد\nالبريد: ${user.email}\nالمبلغ: $${depositAmount}\nالطريقة: ${
                              activeDepositMethod === 'crypto' ? 'Binance BNB' : 'محفظة جيب'
                            }`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#1C6360] hover:bg-[#224D50] border border-[#A0CDCD]/30 rounded-xl font-bold text-[#F2FAFA] transition-colors text-xs sm:text-sm"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" />
                          <span>{t.deposit.whatsappBtn}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                        <a
                          href="https://t.me/+967773266532"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[var(--gsm-bg)] hover:border-[#F27457]/60 border border-[var(--gsm-border)] rounded-xl font-bold text-[var(--gsm-ink)] transition-colors text-xs sm:text-sm"
                        >
                          <Send className="w-4 h-4 text-[var(--gsm-teal)] shrink-0" />
                          <span>{t.deposit.telegramBtn}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4-Step Deposit Instructions Card */}
              <div className="bento-card">
                <h3 className="text-lg font-black text-[var(--gsm-ink)] mb-5 flex items-center gap-2.5">
                  <Info className="w-5 h-5 text-[var(--gsm-coral)]" />
                  <span>{t.deposit.stepsTitle}</span>
                </h3>
                <div className="kafill-list-connector space-y-4">
                  {[
                    t.deposit.step1,
                    t.deposit.step2,
                    t.deposit.step3,
                    t.deposit.step4,
                  ].map((stepText, idx) => (
                    <div key={idx} className="relative flex items-start gap-4 ps-1">
                      <div className="relative z-10 w-8 h-8 rounded-full bg-[var(--gsm-bg)] border border-[#F27457]/55 text-[var(--gsm-coral)] font-mono font-black text-xs flex items-center justify-center shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <p className="text-sm text-[var(--gsm-ink)]/90 leading-relaxed pt-1">{stepText}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* User's Recent Deposit Requests */}
              {deposits.length > 0 && (
                <div className="bento-card space-y-4">
                  <h3 className="text-lg font-black text-[var(--gsm-ink)] flex items-center gap-2.5">
                    <History className="w-5 h-5 text-[var(--gsm-teal)]" />
                    <span>{t.deposit.recentDepositsTitle}</span>
                  </h3>
                  <div className="space-y-2.5">
                    {deposits.slice(0, 8).map((d) => (
                      <div
                        key={d.id}
                        className="p-3.5 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-base font-black font-mono tabular-nums text-[var(--gsm-ink)]">
                            ${d.amount}
                          </div>
                          <span className="text-xs font-bold text-[var(--gsm-ink-sec)]">
                            {d.method === 'crypto' ? t.deposit.cryptoTab : t.deposit.localTab}
                          </span>
                          <span className="text-xs font-mono text-[var(--gsm-ink-muted)]">
                            {d.createdAt?.toDate ? d.createdAt.toDate().toLocaleDateString() : ''}
                          </span>
                        </div>
                        <span
                          className={`text-xs font-bold ${
                            d.status === 'approved'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : d.status === 'rejected'
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-[var(--gsm-coral)]'
                          }`}
                        >
                          {d.status === 'approved'
                            ? t.deposit.statusApproved
                            : d.status === 'rejected'
                            ? t.deposit.statusRejected
                            : t.deposit.statusPending}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer with Direct WhatsApp & Telegram Support Contact */}
      <footer id="support-footer" className="mt-20 border-t border-[var(--gsm-border)] bg-[var(--gsm-surface)] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-start">
            {/* Brand Summary */}
            <div className="md:col-span-5 space-y-3 min-w-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#F27457]/15 border border-[#F27457]/35 flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4 text-[var(--gsm-coral)]" />
                </div>
                <span className="text-lg font-black tracking-tight text-[var(--gsm-ink)]">
                  GSM Elite Hub
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--gsm-ink-sec)] leading-relaxed max-w-md">
                {t.footer.aboutText}
              </p>
            </div>

            {/* Quick Navigation Links */}
            <div className="md:col-span-3 space-y-3 min-w-0">
              <h3 className="text-sm font-black text-[var(--gsm-ink)]">
                {t.footer.quickLinksTitle}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[var(--gsm-ink-sec)]">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setView('hero');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[var(--gsm-coral)] transition-colors"
                  >
                    {t.footer.linkHome}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setView('hero');
                      setTimeout(() => {
                        document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' });
                      }, 80);
                    }}
                    className="hover:text-[var(--gsm-coral)] transition-colors"
                  >
                    {t.footer.linkAbout}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openServicesView('ALL')}
                    className="hover:text-[var(--gsm-coral)] transition-colors"
                  >
                    {t.footer.linkServices}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setView(user ? 'dashboard' : 'register');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[var(--gsm-coral)] transition-colors"
                  >
                    {user ? t.footer.linkDashboard : t.footer.linkRegister}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={navigateToAndroidApp}
                    className="inline-flex items-center gap-1.5 text-[var(--gsm-teal)] hover:text-[var(--gsm-coral)] transition-colors"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>{t.appMode.openAppBtn}</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Support Contact (WhatsApp & Telegram +967773266532 & +967772654542) */}
            <div className="md:col-span-4 space-y-3 min-w-0">
              <h3 className="text-sm font-black text-[var(--gsm-ink)]">
                {t.footer.supportTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--gsm-ink-sec)] leading-relaxed">
                {t.footer.supportDesc}
              </p>

              <div className="space-y-2.5">
                {[
                  {
                    id: 'footer-support' as const,
                    display: '+967773266532',
                    wa: 'https://wa.me/967773266532',
                    tg: 'https://t.me/+967773266532',
                  },
                  {
                    id: 'footer-support-2' as const,
                    display: '+967772654542',
                    wa: 'https://wa.me/967772654542',
                    tg: 'https://t.me/+967772654542',
                  },
                ].map((contact) => (
                  <div
                    key={contact.id}
                    className="p-3 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold text-[var(--gsm-ink-muted)] shrink-0">
                        {t.footer.supportPhoneLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(contact.display);
                          setCopiedWallet(contact.id);
                          setTimeout(() => setCopiedWallet(null), 2000);
                        }}
                        dir="ltr"
                        className="inline-flex items-center gap-1.5 text-sm font-black font-mono tabular-nums text-[var(--gsm-ink)] hover:text-[var(--gsm-coral)] transition-colors"
                      >
                        <span>{contact.display}</span>
                        {copiedWallet === contact.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-[var(--gsm-ink-muted)]" />
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={contact.wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[#1C6360] hover:bg-[#224D50] border border-[#A0CDCD]/30 text-[#F2FAFA] font-bold text-xs transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{t.footer.whatsappSupport}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                      <a
                        href={contact.tg}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[var(--gsm-surface)] hover:border-[#F27457]/60 border border-[var(--gsm-border)] text-[var(--gsm-ink)] font-bold text-xs transition-colors whitespace-nowrap"
                      >
                        <Send className="w-3.5 h-3.5 text-[var(--gsm-teal)] shrink-0" />
                        <span className="truncate">{t.footer.telegramSupport}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--gsm-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
            <div className="flex justify-center gap-6 items-center flex-wrap text-[var(--gsm-ink-muted)]">
              {['SAMSUNG', 'APPLE', 'XIAOMI', 'HUAWEI', 'GOOGLE'].map((b) => (
                <span key={b} className="font-black text-xs tracking-[0.2em] hover:text-[var(--gsm-ink)] transition-colors">
                  {b}
                </span>
              ))}
            </div>
            <div className="text-[var(--gsm-ink-muted)] text-xs font-bold tracking-wider">
              {t.footer.copyright}
            </div>
          </div>
        </div>
      </footer>
    </div>
  </div>
  );
}

const SidebarLink: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all group border ${
        active
          ? 'bg-[#F27457]/15 text-[var(--gsm-coral)] border-[#F27457]/35 shadow-sm'
          : 'text-[var(--gsm-ink-sec)] hover:text-[var(--gsm-ink)] hover:bg-[var(--gsm-bg)]/80 border-transparent'
      }`}
    >
      <span className={active ? 'text-[var(--gsm-coral)]' : 'text-[var(--gsm-ink-muted)] group-hover:text-[var(--gsm-coral)] transition-colors'}>
        {icon}
      </span>
      <span className="truncate">{label}</span>
    </button>
  );
}

function OrderModal({
  service,
  user,
  onOrder,
  t,
  isRtl,
}: {
  service: GsmService;
  user: UserProfile | null;
  onOrder: (s: GsmService, imei: string, customInputs?: OrderCustomInput[]) => void;
  t: TranslationDict;
  isRtl: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [imei, setImei] = useState('');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [validationError, setValidationError] = useState('');

  const dynamicFields = resolveEffectiveOrderFields(service);
  const hasCustomFields = dynamicFields.length > 0;

  if (!user) {
    return (
      <button
        type="button"
        disabled
        className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] py-3 rounded-xl font-bold text-[var(--gsm-ink-muted)] text-xs cursor-not-allowed"
      >
        {t.orderModal.loginToContinue}
      </button>
    );
  }

  const handleOpen = () => {
    setValidationError('');
    if (hasCustomFields) {
      const init: Record<string, string> = {};
      dynamicFields.forEach((f) => {
        init[f.key] = '';
      });
      setFieldValues(init);
    } else {
      setImei('');
    }
    setIsOpen(true);
  };

  const handleConfirmSubmit = () => {
    if (!hasCustomFields) {
      if (!imei.trim()) {
        setValidationError(t.orderModal.imeiRequired);
        return;
      }
      onOrder(service, imei.trim());
      setImei('');
      setIsOpen(false);
      return;
    }

    for (const field of dynamicFields) {
      const val = (fieldValues[field.key] || '').trim();
      if (field.required && !val) {
        setValidationError(t.orderModal.fieldRequired(field.label));
        return;
      }
      if (val && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setValidationError(t.orderModal.invalidEmailField(field.label));
        return;
      }
    }

    const collectedInputs: OrderCustomInput[] = dynamicFields
      .map((f) => ({
        key: f.key,
        label: f.label,
        value: (fieldValues[f.key] || '').trim(),
      }))
      .filter((item) => item.value.length > 0);

    if (collectedInputs.length === 0) {
      setValidationError(t.orderModal.atLeastOneFieldRequired);
      return;
    }

    const primaryField = collectedInputs.find(
      (c) =>
        c.key.toLowerCase().includes('imei') ||
        c.key.toLowerCase().includes('serial') ||
        c.key === 'sn'
    );
    const summaryString =
      primaryField?.value || collectedInputs.map((c) => `${c.label}: ${c.value}`).join(' | ');

    onOrder(service, summaryString.slice(0, 395), collectedInputs);
    setFieldValues({});
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={handleOpen}
        className="w-full py-3 kafill-btn-coral flex items-center justify-center gap-2 group text-sm"
      >
        <span>{t.orderModal.confirmOrderBtn}</span>
        <ChevronRight className={`w-4 h-4 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 10 }}
              transition={{ duration: 0.22, ease: [0, 0, 0.3642, 1] }}
              className="relative w-full max-w-md bento-card !p-6 sm:!p-7 shadow-2xl overflow-hidden my-auto"
            >
              <div className="absolute top-0 end-0 p-4 opacity-[0.06] text-[var(--gsm-coral)] pointer-events-none">
                <Smartphone className="w-32 h-32 rotate-12" />
              </div>

              <h3 className="text-2xl font-extrabold mb-1 text-[var(--gsm-ink)]">{t.orderModal.title}</h3>
              <p className="text-[var(--gsm-ink-sec)] text-sm mb-5 leading-snug">{service.name}</p>

              <div className="space-y-4 relative z-10">
                {hasCustomFields ? (
                  <div className="space-y-3.5 max-h-[45vh] overflow-y-auto pe-1">
                    <p className="text-xs text-[var(--gsm-teal)] font-bold">{t.orderModal.customFieldsNote}</p>
                    {dynamicFields.map((field, idx) => {
                      const val = fieldValues[field.key] ?? '';
                      const isLtrInput =
                        field.type === 'email' || field.type === 'tel' || field.type === 'number';
                      return (
                        <div key={`${field.key}-${idx}`}>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <label className="block text-xs text-[var(--gsm-ink-sec)] font-bold">
                              {field.label}{' '}
                              {field.required && <span className="text-[var(--gsm-coral)]">*</span>}
                            </label>
                            <span
                              className={`text-[10px] font-bold ${
                                field.required ? 'text-[var(--gsm-coral)]' : 'text-[var(--gsm-ink-muted)]'
                              }`}
                            >
                              {field.required ? t.orderModal.requiredBadge : t.orderModal.optionalBadge}
                            </span>
                          </div>
                          {field.type === 'textarea' ? (
                            <textarea
                              rows={3}
                              autoFocus={idx === 0}
                              maxLength={400}
                              placeholder={field.placeholder || ''}
                              className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-2.5 px-3.5 focus:border-[#F27457] outline-none text-[var(--gsm-ink)] text-sm placeholder:text-[var(--gsm-ink-muted)] transition-colors"
                              value={val}
                              onChange={(e) => {
                                setFieldValues((prev) => ({ ...prev, [field.key]: e.target.value }));
                                if (validationError) setValidationError('');
                              }}
                            />
                          ) : (
                            <input
                              autoFocus={idx === 0}
                              type={field.type === 'number' ? 'text' : field.type}
                              inputMode={field.type === 'number' || field.type === 'tel' ? 'tel' : undefined}
                              dir={isLtrInput ? 'ltr' : undefined}
                              maxLength={400}
                              placeholder={field.placeholder || ''}
                              className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-3 px-4 focus:border-[#F27457] outline-none text-[var(--gsm-ink)] text-sm font-mono placeholder:font-sans placeholder:text-[var(--gsm-ink-muted)] transition-colors"
                              value={val}
                              onChange={(e) => {
                                setFieldValues((prev) => ({ ...prev, [field.key]: e.target.value }));
                                if (validationError) setValidationError('');
                              }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs text-[var(--gsm-ink-sec)] font-bold mb-2">
                      {t.orderModal.imeiLabel}
                    </label>
                    <input
                      autoFocus
                      type="text"
                      placeholder={t.orderModal.imeiPlaceholder}
                      className="w-full bg-[var(--gsm-bg)] border border-[var(--gsm-border)] rounded-xl py-3.5 px-4 focus:border-[#F27457] outline-none text-[var(--gsm-ink)] font-mono placeholder:text-[var(--gsm-ink-muted)] transition-colors"
                      value={imei}
                      onChange={(e) => {
                        setImei(e.target.value);
                        if (validationError) setValidationError('');
                      }}
                    />
                  </div>
                )}

                {validationError && (
                  <p className="text-xs font-bold text-rose-600 dark:text-rose-400">{validationError}</p>
                )}

                <div className="p-4 rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] space-y-2.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--gsm-ink-muted)] font-bold">{t.orderModal.serviceCost}</span>
                    <span className="font-bold font-mono tabular-nums text-[var(--gsm-ink)]">{service.price} {t.common.credits}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--gsm-ink-muted)] font-bold">{t.orderModal.yourBalance}</span>
                    <span className="font-bold font-mono tabular-nums text-[var(--gsm-ink)]">{user.credits} {t.common.credits}</span>
                  </div>
                  <div className="h-px bg-[var(--gsm-border)] my-2" />
                  <div className="flex justify-between font-bold text-sm">
                    <span className="text-[var(--gsm-ink)]">{t.orderModal.finalBalance}</span>
                    <span className={`font-mono tabular-nums ${user.credits < service.price ? 'text-rose-600 dark:text-rose-400' : 'text-[var(--gsm-teal)]'}`}>
                      {(user.credits - service.price).toFixed(2)} {t.common.credits}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 py-3.5 kafill-btn-ghost text-sm"
                  >
                    {t.common.cancel}
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmSubmit}
                    disabled={user.credits < service.price}
                    className="flex-1 py-3.5 kafill-btn-coral disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    {t.orderModal.submitBtn}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function HeroShowcaseSlider({
  t,
  isRtl,
  onOpenImei,
  onOpenFrp,
  onOpenRentals,
}: {
  t: TranslationDict;
  isRtl: boolean;
  onOpenImei: () => void;
  onOpenFrp: () => void;
  onOpenRentals: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = 3;

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % slideCount);

  const tabMeta = [
    {
      index: 0,
      label: t.hero.slider.imeiUnlock.tabLabel,
      icon: <Unlock className="w-3.5 h-3.5 shrink-0" />,
    },
    {
      index: 1,
      label: t.hero.slider.frpBypass.tabLabel,
      icon: <ShieldCheck className="w-3.5 h-3.5 shrink-0" />,
    },
    {
      index: 2,
      label: t.hero.slider.toolRental.tabLabel,
      icon: <Wrench className="w-3.5 h-3.5 shrink-0" />,
    },
  ];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="w-full max-w-5xl mx-auto mt-8 sm:mt-10 min-w-0"
    >
      {/* Top Segmented Slide Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
        {tabMeta.map((tab) => {
          const isActive = activeIndex === tab.index;
          return (
            <button
              key={tab.index}
              type="button"
              onClick={() => setActiveIndex(tab.index)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all border whitespace-nowrap ${
                isActive
                  ? 'bg-[#F27457] text-[#1B1717] border-[#F27457] shadow-md shadow-[#F27457]/20'
                  : 'bg-[var(--gsm-surface)] text-[var(--gsm-ink-sec)] border-[var(--gsm-border)] hover:text-[var(--gsm-ink)] hover:border-[var(--gsm-border-strong)]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Slider Stage */}
      <div className="kafill-out-frame p-5 sm:p-8 lg:p-9 text-start relative overflow-hidden">
        <AnimatePresence mode="wait">
          {activeIndex === 0 && (
            <motion.div
              key="slide-imei"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0, 0, 0.3642, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-7 space-y-4 min-w-0">
                <div className="text-xs sm:text-sm font-bold text-[var(--gsm-coral)] flex items-center gap-2">
                  <Unlock className="w-4 h-4 shrink-0" />
                  <span>{t.hero.slider.imeiUnlock.kicker}</span>
                </div>
                <h2 className="text-xl sm:text-3xl font-black text-[var(--gsm-ink)] leading-snug text-balance">
                  {t.hero.slider.imeiUnlock.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--gsm-ink-sec)] leading-relaxed">
                  {t.hero.slider.imeiUnlock.desc}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenImei}
                    className="group kafill-btn-coral px-5 py-2.5 text-sm inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>{t.hero.slider.imeiUnlock.cta}</span>
                    <ChevronRight className="w-4 h-4 shrink-0 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 min-w-0 rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] p-5 space-y-4">
                <div className="divide-y divide-[var(--gsm-border)]">
                  {t.hero.slider.imeiUnlock.highlights.map((hl, idx) => (
                    <div
                      key={hl}
                      className={`${idx === 0 ? 'pb-3' : idx === t.hero.slider.imeiUnlock.highlights.length - 1 ? 'pt-3' : 'py-3'} flex items-start gap-3`}
                    >
                      <span className="font-mono tabular-nums text-xs font-black text-[var(--gsm-teal)] mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[var(--gsm-ink)] leading-relaxed">
                        {hl}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-[var(--gsm-border)] text-xs font-bold text-[var(--gsm-ink-muted)] font-mono">
                  {t.hero.slider.imeiUnlock.brandsLabel}
                </div>
              </div>
            </motion.div>
          )}

          {activeIndex === 1 && (
            <motion.div
              key="slide-frp"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0, 0, 0.3642, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-7 space-y-4 min-w-0">
                <div className="text-xs sm:text-sm font-bold text-[var(--gsm-teal)] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{t.hero.slider.frpBypass.kicker}</span>
                </div>
                <h2 className="text-xl sm:text-3xl font-black text-[var(--gsm-ink)] leading-snug text-balance">
                  {t.hero.slider.frpBypass.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--gsm-ink-sec)] leading-relaxed">
                  {t.hero.slider.frpBypass.desc}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenFrp}
                    className="group kafill-btn-coral px-5 py-2.5 text-sm inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>{t.hero.slider.frpBypass.cta}</span>
                    <ChevronRight className="w-4 h-4 shrink-0 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 min-w-0 rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] p-5 space-y-4">
                <div className="divide-y divide-[var(--gsm-border)]">
                  {t.hero.slider.frpBypass.highlights.map((hl, idx) => (
                    <div
                      key={hl}
                      className={`${idx === 0 ? 'pb-3' : idx === t.hero.slider.frpBypass.highlights.length - 1 ? 'pt-3' : 'py-3'} flex items-start gap-3`}
                    >
                      <span className="font-mono tabular-nums text-xs font-black text-[var(--gsm-coral)] mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[var(--gsm-ink)] leading-relaxed">
                        {hl}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-[var(--gsm-border)] text-xs font-bold text-[var(--gsm-ink-muted)] font-mono">
                  {t.hero.slider.frpBypass.brandsLabel}
                </div>
              </div>
            </motion.div>
          )}

          {activeIndex === 2 && (
            <motion.div
              key="slide-rentals"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0, 0, 0.3642, 1] }}
              className="space-y-5"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-[var(--gsm-coral)] flex items-center gap-2">
                    <Wrench className="w-4 h-4 shrink-0" />
                    <span>{t.hero.slider.toolRental.kicker}</span>
                  </div>
                  <h2 className="text-xl sm:text-3xl font-black text-[var(--gsm-ink)] leading-snug text-balance">
                    {t.hero.slider.toolRental.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--gsm-ink-sec)] leading-relaxed">
                    {t.hero.slider.toolRental.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenRentals}
                  className="group kafill-btn-coral px-5 py-2.5 text-sm inline-flex items-center gap-2 whitespace-nowrap self-start lg:self-end shrink-0"
                >
                  <span>{t.hero.slider.toolRental.cta}</span>
                  <ChevronRight className="w-4 h-4 shrink-0 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </button>
              </div>

              {/* 3 Featured Popular GSM Tools */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {t.hero.slider.toolRental.tools.map((tool, idx) => (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={onOpenRentals}
                    className="rounded-2xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] hover:border-[#F27457]/60 p-4 text-start transition-colors flex flex-col justify-between gap-2.5 min-w-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-black text-[var(--gsm-ink)] truncate">
                        {tool.name}
                      </span>
                      <span className="font-mono tabular-nums text-xs font-bold text-[var(--gsm-coral)] shrink-0">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--gsm-ink-sec)] leading-relaxed">
                      {tool.desc}
                    </p>
                    <div className="pt-2 border-t border-[var(--gsm-border)] text-xs font-bold text-[var(--gsm-teal)]">
                      {tool.duration}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Slider Controls & Progress Indicators */}
        <div className="mt-6 pt-4 border-t border-[var(--gsm-border)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`${idx + 1} / ${slideCount}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  activeIndex === idx
                    ? 'w-8 bg-[#F27457]'
                    : 'w-2.5 bg-[var(--gsm-border-strong)] hover:bg-[var(--gsm-ink-muted)]'
                }`}
              />
            ))}
            <span className="ms-2 text-xs font-mono tabular-nums font-bold text-[var(--gsm-ink-muted)]">
              0{activeIndex + 1} / 0{slideCount}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label={t.hero.slider.prevAria}
              onClick={handlePrev}
              className="w-10 h-10 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] hover:border-[#F27457]/60 text-[var(--gsm-ink)] flex items-center justify-center transition-colors"
            >
              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              type="button"
              aria-label={t.hero.slider.nextAria}
              onClick={handleNext}
              className="w-10 h-10 rounded-xl bg-[var(--gsm-bg)] border border-[var(--gsm-border)] hover:border-[#F27457]/60 text-[var(--gsm-ink)] flex items-center justify-center transition-colors"
            >
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}



