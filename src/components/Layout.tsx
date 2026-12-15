import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  UserCircle,
  Wallet,
  CalendarClock,
  FileBadge2,
  CreditCard,
  GitPullRequestDraft,
  Bell,
  UserMinus,
  BarChart3,
  BookOpen,
  Settings,
  Search,
  Moon,
  Sun,
  Globe,
  Eye,
  EyeOff,
  LogOut,
  Menu,
  X,
  Star,
  CheckCircle2,
  Info,
  AlertTriangle,
  ShieldAlert,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import { navMeta, uiText } from '../i18n/translations';
import type { NavPageId } from '../types/hrss';
import { CommandSearch } from './CommandSearch';

const pageIcons: Record<NavPageId, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  'personal-info': UserCircle,
  payslip: Wallet,
  absence: CalendarClock,
  'hr-letter': FileBadge2,
  'national-id': CreditCard,
  'transaction-monitor': GitPullRequestDraft,
  worklist: Bell,
  'voluntary-termination': UserMinus,
  reports: BarChart3,
  guide: BookOpen,
  preferences: Settings,
};

const groupsOrder: Array<'core' | 'requests' | 'reports' | 'system'> = [
  'core',
  'requests',
  'reports',
  'system',
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    activePage,
    setActivePage,
    profile,
    preferences,
    updatePreferences,
    worklist,
    transactions,
    logoutDemo,
    toasts,
    dismissToast,
  } = useMawrid();

  const lang = preferences.language;
  const isAr = lang === 'ar';
  const t = uiText[lang];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const unreadCount = worklist.filter((w) => !w.read).length;
  const pendingTrxCount = transactions.filter(
    (tr) => tr.status === 'Pending Approval' || tr.status === 'Work in Progress'
  ).length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const SidebarContent = (
    <div className="mawrid-sidebar-bg flex h-full flex-col text-white">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <button
          onClick={() => {
            setActivePage('dashboard');
            setMobileMenuOpen(false);
          }}
          className="flex min-w-0 items-center gap-3 text-start"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/40 bg-white/10 shadow-inner">
            <span className="text-lg font-extrabold text-sky-200">M</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold tracking-tight">{t.appName}</span>
              <span className="rounded bg-sky-400/20 px-1.5 py-0.5 text-[10px] font-semibold text-sky-200">
                DEMO
              </span>
            </div>
            <p className="truncate text-[11px] text-blue-200/80">{t.responsibility}</p>
          </div>
        </button>

        <button
          onClick={() => setMobileMenuOpen(false)}
          className="rounded-lg p-1.5 text-blue-200 hover:bg-white/10 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Quick Mobile Controls inside Drawer */}
      <div className="grid grid-cols-2 gap-2 border-b border-white/10 px-4 py-3 lg:hidden">
        <button
          onClick={() => updatePreferences({ hideSalaryAmounts: !preferences.hideSalaryAmounts })}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-2 text-[11px] font-semibold text-blue-50 hover:bg-white/15"
        >
          {preferences.hideSalaryAmounts ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span className="truncate">
            {preferences.hideSalaryAmounts ? t.privacyShow : t.privacyHide}
          </span>
        </button>
        <button
          onClick={() => updatePreferences({ theme: preferences.theme === 'dark' ? 'light' : 'dark' })}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-2 text-[11px] font-semibold text-blue-50 hover:bg-white/15"
        >
          {preferences.theme === 'dark' ? (
            <Sun className="h-3.5 w-3.5 text-amber-300" />
          ) : (
            <Moon className="h-3.5 w-3.5 text-sky-200" />
          )}
          <span>{preferences.theme === 'dark' ? (isAr ? 'نهاري' : 'Light') : isAr ? 'ليلي' : 'Dark'}</span>
        </button>
      </div>

      {/* Favorites Strip */}
      {preferences.favorites.length > 0 && (
        <div className="border-b border-white/10 px-4 py-3">
          <div className="mb-2 flex items-center gap-1.5 px-1 text-[10px] font-semibold uppercase tracking-wider text-sky-300/90">
            <Star className="h-3 w-3 fill-sky-300 text-sky-300" />
            <span>{isAr ? 'المفضلة السريعة' : 'Favorites'}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {preferences.favorites.map((favId) => (
              <button
                key={favId}
                onClick={() => {
                  setActivePage(favId);
                  setMobileMenuOpen(false);
                }}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                  activePage === favId
                    ? 'bg-sky-400 font-bold text-slate-950'
                    : 'bg-white/10 text-blue-100 hover:bg-white/15'
                }`}
              >
                {isAr ? navMeta[favId].ar : navMeta[favId].en}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation Groups */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {groupsOrder.map((groupKey) => {
          const items = (Object.keys(navMeta) as NavPageId[]).filter(
            (id) => navMeta[id].group === groupKey
          );
          return (
            <div key={groupKey}>
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-wider text-blue-200/65">
                {t.groups[groupKey]}
              </p>
              <ul className="space-y-0.5">
                {items.map((id) => {
                  const Icon = pageIcons[id];
                  const active = activePage === id;
                  const badge =
                    id === 'worklist' && unreadCount > 0
                      ? unreadCount
                      : id === 'transaction-monitor' && pendingTrxCount > 0
                        ? pendingTrxCount
                        : null;

                  return (
                    <li key={id}>
                      <button
                        onClick={() => {
                          setActivePage(id);
                          setMobileMenuOpen(false);
                        }}
                        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm font-medium transition ${
                          active
                            ? 'bg-white font-bold text-[#102A43] shadow-sm'
                            : 'text-blue-50/85 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#1D4A6D]' : 'text-blue-200/75 group-hover:text-sky-300'
                          }`}
                        />
                        <span className="flex-1 truncate">
                          {isAr ? navMeta[id].ar : navMeta[id].en}
                        </span>
                        {badge !== null && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              active
                                ? 'bg-[#1D4A6D] text-white'
                                : 'bg-sky-400 text-slate-950'
                            }`}
                          >
                            {badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Bottom Profile Card */}
      <div className="border-t border-white/10 p-3.5">
        <div className="flex items-center gap-3 rounded-xl bg-white/10 p-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-400/20 text-xs font-bold text-sky-200 ring-1 ring-sky-300/40">
            {isAr ? 'س ح' : 'SA'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              {isAr ? profile.fullNameAr : profile.fullNameEn}
            </p>
            <p className="truncate font-mono text-[11px] text-blue-200/80">{profile.employeeNumber}</p>
          </div>
          <button
            onClick={logoutDemo}
            title={t.logout}
            className="rounded-lg p-1.5 text-blue-200 transition hover:bg-white/15 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  const mobileBottomItems: { id: NavPageId | 'menu'; labelAr: string; labelEn: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', labelAr: 'الرئيسية', labelEn: 'Home', icon: LayoutDashboard },
    { id: 'absence', labelAr: 'الإجازات', labelEn: 'Leaves', icon: CalendarClock },
    { id: 'payslip', labelAr: 'الراتب', labelEn: 'Payslip', icon: Wallet },
    { id: 'transaction-monitor', labelAr: 'المعاملات', labelEn: 'Requests', icon: GitPullRequestDraft },
    { id: 'menu', labelAr: 'القائمة', labelEn: 'Menu', icon: Menu },
  ];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="no-print fixed inset-y-0 z-30 hidden w-72 shadow-xl lg:block ltr:left-0 rtl:right-0">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed inset-y-0 w-[82vw] max-w-72 shadow-2xl ltr:left-0 rtl:right-0">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen w-full min-w-0 flex-col lg:ltr:pl-72 lg:rtl:pr-72">
        {/* Sandbox Banner */}
        <div className="no-print flex items-center justify-center gap-2 bg-[#1D4A6D]/10 px-3 py-1.5 text-center text-[11px] font-semibold text-[#102A43] dark:bg-sky-500/15 dark:text-sky-200">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
          <span className="leading-snug">{t.sandboxBanner}</span>
        </div>

        {/* Sticky Top Header — Zero Overflow on Mobile */}
        <header className="no-print sticky top-0 z-20 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
          <div className="flex h-14 w-full items-center justify-between gap-2 px-3 sm:h-16 sm:px-6 lg:px-8">
            {/* Start Side: Menu + Brand on mobile, Search bar on sm+ */}
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1D4A6D] hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Mobile Compact Brand */}
              <div className="flex min-w-0 items-center gap-2 sm:hidden">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1D4A6D] text-xs font-extrabold text-white">
                  M
                </div>
                <span className="truncate text-sm font-extrabold text-[#102A43] dark:text-white">
                  {isAr ? navMeta[activePage].ar : navMeta[activePage].en}
                </span>
              </div>

              {/* Tablet/Desktop Search Input */}
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden max-w-sm flex-1 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-500 transition hover:border-[#1D4A6D]/60 hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-400 sm:flex"
              >
                <Search className="h-4 w-4 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
                <span className="truncate">{t.searchPlaceholder}</span>
              </button>
            </div>

            {/* End Side: Compact Actions */}
            <div className="flex shrink-0 items-center gap-1.5">
              {/* Mobile Search Icon */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:hidden"
              >
                <Search className="h-4 w-4" />
              </button>

              {/* Privacy Salary Mask Toggle (sm+) */}
              <button
                onClick={() =>
                  updatePreferences({ hideSalaryAmounts: !preferences.hideSalaryAmounts })
                }
                title={preferences.hideSalaryAmounts ? t.privacyShow : t.privacyHide}
                className={`hidden h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition sm:inline-flex ${
                  preferences.hideSalaryAmounts
                    ? 'border-blue-300 bg-blue-50 text-[#1D4A6D] dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {preferences.hideSalaryAmounts ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
                <span className="hidden xl:inline">
                  {preferences.hideSalaryAmounts ? t.privacyShow : t.privacyHide}
                </span>
              </button>

              {/* Language Switcher */}
              <button
                onClick={() => updatePreferences({ language: isAr ? 'en' : 'ar' })}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Globe className="h-3.5 w-3.5 text-[#1D4A6D] dark:text-sky-400" />
                <span>{isAr ? 'EN' : 'عربي'}</span>
              </button>

              {/* Theme Switcher (sm+) */}
              <button
                onClick={() =>
                  updatePreferences({ theme: preferences.theme === 'dark' ? 'light' : 'dark' })
                }
                className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 sm:flex"
                title={preferences.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              >
                {preferences.theme === 'dark' ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>

              {/* Notifications Button */}
              <button
                onClick={() => setActivePage('worklist')}
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white ltr:-right-1 rtl:-left-1">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Preview Modern Login (md+) */}
              <button
                onClick={logoutDemo}
                className="hidden h-9 items-center gap-1.5 rounded-xl bg-[#1D4A6D] px-3 text-xs font-semibold text-white transition hover:bg-[#153A57] md:inline-flex"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.loginPreview}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Container — extra bottom padding on mobile for Bottom Nav */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-3.5 py-4 pb-24 sm:px-6 sm:py-6 lg:px-8 lg:pb-8">
          {children}
        </main>

        {/* Footer (Desktop) */}
        <footer className="no-print hidden border-t border-slate-200/80 bg-white px-6 py-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 lg:block">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <span>
              {isAr
                ? 'مورد 2.0 — نسخة مطورة ومفتوحة المصدر ببيانات وهمية بالكامل لأغراض التطوير والعرض.'
                : 'Mawrid 2.0 — Open-source modernized HRSS showcase powered by 100% synthetic demo data.'}
            </span>
            <button
              onClick={() => setActivePage('guide')}
              className="font-semibold text-[#1D4A6D] hover:underline dark:text-sky-400"
            >
              {isAr ? 'مقارنة مع النظام القديم (Oracle EBS)' : 'Compare with Legacy Oracle EBS'}
            </button>
          </div>
        </footer>
      </div>

      {/* Mobile Native-Style Bottom Navigation Bar */}
      <nav className="no-print pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 lg:hidden">
        <div className="grid grid-cols-5 px-1 pt-1.5">
          {mobileBottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.id !== 'menu' && activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'menu') {
                    setMobileMenuOpen(true);
                  } else {
                    setActivePage(item.id);
                  }
                }}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition ${
                  isActive
                    ? 'text-[#1D4A6D] dark:text-sky-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <div
                  className={`flex h-7 w-11 items-center justify-center rounded-full transition ${
                    isActive ? 'bg-blue-100/90 dark:bg-sky-500/20' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="truncate">{isAr ? item.labelAr : item.labelEn}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Command Search Palette */}
      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Toast Notifications */}
      <div className="no-print fixed bottom-20 z-50 flex flex-col gap-2 px-3 sm:bottom-5 sm:px-0 ltr:right-0 sm:ltr:right-5 rtl:left-0 sm:rtl:left-5">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="flex w-[calc(100vw-1.5rem)] max-w-sm items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl dark:border-slate-700 dark:bg-slate-900"
          >
            {toast.variant === 'success' && (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            )}
            {toast.variant === 'info' && (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
            )}
            {toast.variant === 'warning' && (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
