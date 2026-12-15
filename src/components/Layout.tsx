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
    <div className="flex h-full flex-col bg-[#083D39] text-white">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <button
          onClick={() => {
            setActivePage('dashboard');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-3 text-start"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300/40 bg-white/10 shadow-inner">
            <span className="text-lg font-extrabold text-amber-300">M</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold tracking-tight">{t.appName}</span>
              <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-200">
                DEMO
              </span>
            </div>
            <p className="text-[11px] text-teal-200/80">{t.responsibility}</p>
          </div>
        </button>

        <button
          onClick={() => setMobileMenuOpen(false)}
          className="rounded-lg p-1.5 text-teal-200 hover:bg-white/10 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Favorites Strip */}
      {preferences.favorites.length > 0 && (
        <div className="border-b border-white/10 px-4 py-3">
          <div className="mb-2 flex items-center gap-1.5 px-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300/90">
            <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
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
                className={`rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                  activePage === favId
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/8 text-teal-100 hover:bg-white/15'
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
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-wider text-teal-200/60">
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
                            ? 'bg-white text-[#083D39] shadow-sm'
                            : 'text-teal-50/85 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-teal-700' : 'text-teal-200/75 group-hover:text-amber-300'
                          }`}
                        />
                        <span className="flex-1 truncate">
                          {isAr ? navMeta[id].ar : navMeta[id].en}
                        </span>
                        {badge !== null && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              active
                                ? 'bg-teal-700 text-white'
                                : 'bg-amber-400 text-slate-950'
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
        <div className="flex items-center gap-3 rounded-xl bg-white/8 p-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-xs font-bold text-amber-200 ring-1 ring-amber-300/40">
            {isAr ? 'س ح' : 'SA'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              {isAr ? profile.fullNameAr : profile.fullNameEn}
            </p>
            <p className="truncate text-[11px] text-teal-200/75">{profile.employeeNumber}</p>
          </div>
          <button
            onClick={logoutDemo}
            title={t.logout}
            className="rounded-lg p-1.5 text-teal-200 transition hover:bg-white/15 hover:text-amber-200"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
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
          <aside className="fixed inset-y-0 w-72 shadow-2xl ltr:left-0 rtl:right-0">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:ltr:pl-72 lg:rtl:pr-72">
        {/* Sandbox Banner */}
        <div className="no-print flex items-center justify-center gap-2 bg-amber-500/15 px-4 py-1.5 text-center text-[11px] font-medium text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>{t.sandboxBanner}</span>
        </div>

        {/* Sticky Top Header */}
        <header className="no-print sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <button
                onClick={() => setSearchOpen(true)}
                className="flex w-44 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500 transition hover:border-teal-500/60 hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-400 sm:w-72 md:w-80"
              >
                <Search className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                <span className="truncate">{t.searchPlaceholder}</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Privacy Salary Mask Toggle */}
              <button
                onClick={() =>
                  updatePreferences({ hideSalaryAmounts: !preferences.hideSalaryAmounts })
                }
                title={preferences.hideSalaryAmounts ? t.privacyShow : t.privacyHide}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-medium transition ${
                  preferences.hideSalaryAmounts
                    ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300'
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Globe className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span>{isAr ? 'EN' : 'عربي'}</span>
              </button>

              {/* Theme Switcher */}
              <button
                onClick={() =>
                  updatePreferences({ theme: preferences.theme === 'dark' ? 'light' : 'dark' })
                }
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300"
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
                className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white ltr:-right-1 rtl:-left-1">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Preview Modern Login */}
              <button
                onClick={logoutDemo}
                className="hidden items-center gap-1.5 rounded-xl bg-teal-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-800 sm:inline-flex"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.loginPreview}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Container */}
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">{children}</main>

        {/* Footer */}
        <footer className="no-print border-t border-slate-200/80 bg-white px-6 py-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <span>
              {isAr
                ? 'مورد 2.0 — نسخة مطورة ومفتوحة المصدر ببيانات وهمية بالكامل لأغراض التطوير والعرض.'
                : 'Mawrid 2.0 — Open-source modernized HRSS showcase powered by 100% synthetic demo data.'}
            </span>
            <button
              onClick={() => setActivePage('guide')}
              className="font-medium text-teal-700 hover:underline dark:text-teal-400"
            >
              {isAr ? 'مقارنة مع النظام القديم (Oracle EBS)' : 'Compare with Legacy Oracle EBS'}
            </button>
          </div>
        </footer>
      </div>

      {/* Command Search Palette */}
      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Toast Notifications */}
      <div className="no-print fixed bottom-5 z-50 flex flex-col gap-2 ltr:right-5 rtl:left-5">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="flex min-w-72 max-w-sm items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900"
          >
            {toast.variant === 'success' && (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            )}
            {toast.variant === 'info' && (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
            )}
            {toast.variant === 'warning' && (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            )}
            <div className="flex-1">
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
