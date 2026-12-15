import React from 'react';
import {
  CalendarPlus,
  FileBadge2,
  Wallet,
  CreditCard,
  Clock,
  ArrowUpLeft,
  ArrowUpRight,
  Bell,
  GitPullRequestDraft,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
} from 'recharts';
import { useMawrid } from '../context/MawridContext';
import { formatOMR } from '../i18n/translations';
import { StatusBadge } from '../components/StatusBadge';
import type { NavPageId } from '../types/hrss';

export const DashboardPage: React.FC = () => {
  const {
    profile,
    payslips,
    balances,
    transactions,
    worklist,
    preferences,
    setActivePage,
  } = useMawrid();

  const lang = preferences.language;
  const isAr = lang === 'ar';
  const latestPayslip = payslips[0];
  const annualBalance = balances.find((b) => b.typeCode === 'ANNUAL') ?? balances[0];
  const pendingCount = transactions.filter(
    (t) => t.status === 'Pending Approval' || t.status === 'Work in Progress'
  ).length;

  const daysUntilIdExpiry = Math.max(
    0,
    Math.ceil(
      (new Date(profile.nationalIdExpiryDate).getTime() - new Date('2026-12-15').getTime()) /
        (1000 * 60 * 60 * 24)
    )
  );

  const payrollChartData = [...payslips]
    .slice(0, 6)
    .reverse()
    .map((p) => ({
      name: isAr ? p.monthAr.split(' ')[0] : p.monthEn.slice(0, 3),
      net: p.netPay,
      gross: p.grossPay,
    }));

  const leaveChartData = balances.map((b) => ({
    name: isAr
      ? b.typeCode === 'ANNUAL'
        ? 'اعتيادية'
        : b.typeCode === 'SICK'
          ? 'مرضية'
          : b.typeCode === 'EMERGENCY'
            ? 'طارئة'
            : 'تعويضية'
      : b.typeCode,
    remaining: b.remainingDays,
    used: b.usedDays,
  }));

  const quickActions: {
    id: NavPageId;
    titleAr: string;
    titleEn: string;
    descAr: string;
    descEn: string;
    icon: React.ComponentType<{ className?: string }>;
    accent: string;
  }[] = [
    {
      id: 'absence',
      titleAr: 'تقديم طلب إجازة',
      titleEn: 'Request Leave',
      descAr: '19 نوع إجازة معتمدة',
      descEn: '19 statutory types',
      icon: CalendarPlus,
      accent: 'bg-blue-50 text-[#1D4A6D] dark:bg-sky-500/15 dark:text-sky-300',
    },
    {
      id: 'payslip',
      titleAr: 'قسيمة الراتب',
      titleEn: 'Download Payslip',
      descAr: latestPayslip.monthAr,
      descEn: latestPayslip.monthEn,
      icon: Wallet,
      accent: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
    },
    {
      id: 'hr-letter',
      titleAr: 'شهادة راتب / عمل',
      titleEn: 'Issue HR Letter',
      descAr: 'إصدار فوري للبنوك',
      descEn: 'Instant bank letters',
      icon: FileBadge2,
      accent: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
    },
    {
      id: 'national-id',
      titleAr: 'البطاقة المدنية',
      titleEn: 'Update National ID',
      descAr: `متبقي ${daysUntilIdExpiry} يوماً`,
      descEn: `${daysUntilIdExpiry} days left`,
      icon: CreditCard,
      accent: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    },
  ];

  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Executive Welcome Hero — Guaranteed Crisp Mawrid Royal Blue Background */}
      <section className="mawrid-hero-bg overflow-hidden rounded-2xl p-5 text-white shadow-lg sm:rounded-3xl sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-sky-100 ring-1 ring-white/20">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-300" />
              <span className="truncate">
                {isAr ? profile.businessGroupAr : profile.businessGroupEn}
              </span>
            </div>
            <h1 className="text-xl font-extrabold leading-snug tracking-tight text-white sm:text-3xl">
              {isAr ? `مرحباً، ${profile.fullNameAr}` : `Welcome back, ${profile.fullNameEn}`}
            </h1>
            <p className="text-xs leading-relaxed text-blue-100/90 sm:text-sm">
              {isAr ? profile.jobTitleAr : profile.jobTitleEn} •{' '}
              {isAr ? profile.departmentAr : profile.departmentEn}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-xs sm:block">
              <p className="text-[11px] text-blue-100/85">
                {isAr ? 'الرقم الوظيفي' : 'Employee No.'}
              </p>
              <p className="font-mono text-sm font-bold text-sky-200 sm:text-base">
                {profile.employeeNumber}
              </p>
            </div>
            <button
              onClick={() => setActivePage('absence')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#102A43] shadow-md transition hover:bg-blue-50 active:scale-[0.99]"
            >
              <CalendarPlus className="h-4 w-4 text-[#1D4A6D]" />
              <span>{isAr ? 'طلب إجازة جديد' : 'New Leave Request'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4 KPI Summary Cards — Clean 2-column grid on mobile, 4-column on xl */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {/* Annual Leave Balance */}
        <button
          onClick={() => setActivePage('absence')}
          className="group rounded-2xl border border-slate-200/80 bg-white p-4 text-start shadow-xs transition hover:border-[#1D4A6D]/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400 sm:text-xs">
              {isAr ? 'رصيد الإجازة' : 'Annual Leave'}
            </span>
            <div className="shrink-0 rounded-xl bg-blue-50 p-1.5 text-[#1D4A6D] dark:bg-sky-500/15 dark:text-sky-300 sm:p-2">
              <CalendarPlus className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1 sm:mt-3">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              {annualBalance.remainingDays}
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              {isAr ? 'يوم متبقي' : 'days left'}
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-[#1D4A6D] transition-all dark:bg-sky-400"
              style={{
                width: `${Math.min(100, Math.round((annualBalance.remainingDays / Math.max(1, annualBalance.accruedDays + annualBalance.carryOverDays)) * 100))}%`,
              }}
            />
          </div>
          <p className="mt-2 truncate text-[10px] text-slate-500 dark:text-slate-400 sm:text-[11px]">
            {isAr
              ? `مستخدم ${annualBalance.usedDays} • معلق ${annualBalance.pendingDays}`
              : `Used ${annualBalance.usedDays}d • Pending ${annualBalance.pendingDays}d`}
          </p>
        </button>

        {/* Latest Net Salary */}
        <button
          onClick={() => setActivePage('payslip')}
          className="group rounded-2xl border border-slate-200/80 bg-white p-4 text-start shadow-xs transition hover:border-[#1D4A6D]/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400 sm:text-xs">
              {isAr ? 'صافي آخر راتب' : 'Net Salary'}
            </span>
            <div className="shrink-0 rounded-xl bg-sky-50 p-1.5 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300 sm:p-2">
              <Wallet className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2.5 sm:mt-3">
            <span className="block truncate text-lg font-extrabold text-slate-900 dark:text-white sm:text-2xl">
              {formatOMR(latestPayslip.netPay, lang, preferences.hideSalaryAmounts)}
            </span>
          </div>
          <p className="mt-2.5 truncate text-[11px] font-semibold text-[#1D4A6D] dark:text-sky-400">
            {isAr ? latestPayslip.monthAr : latestPayslip.monthEn}
          </p>
          <p className="mt-0.5 truncate text-[10px] text-slate-500 dark:text-slate-400 sm:text-[11px]">
            {isAr ? 'تم التحويل البنكي' : 'Bank Disbursed'}
          </p>
        </button>

        {/* Pending Transactions */}
        <button
          onClick={() => setActivePage('transaction-monitor')}
          className="group rounded-2xl border border-slate-200/80 bg-white p-4 text-start shadow-xs transition hover:border-[#1D4A6D]/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400 sm:text-xs">
              {isAr ? 'معاملات نشطة' : 'Pending'}
            </span>
            <div className="shrink-0 rounded-xl bg-amber-50 p-1.5 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300 sm:p-2">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5 sm:mt-3">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              {pendingCount}
            </span>
            <span className="truncate text-[11px] font-medium text-amber-700 dark:text-amber-400">
              {isAr ? 'بانتظار الاعتماد' : 'pending'}
            </span>
          </div>
          <p className="mt-2.5 truncate text-[10px] text-slate-500 dark:text-slate-400 sm:text-[11px]">
            {isAr
              ? `إجمالي السجل: ${transactions.length} معاملات`
              : `Total tracked: ${transactions.length}`}
          </p>
        </button>

        {/* National ID Expiry Status */}
        <button
          onClick={() => setActivePage('national-id')}
          className="group rounded-2xl border border-slate-200/80 bg-white p-4 text-start shadow-xs transition hover:border-[#1D4A6D]/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400 sm:text-xs">
              {isAr ? 'البطاقة المدنية' : 'National ID'}
            </span>
            <div
              className={`shrink-0 rounded-xl p-1.5 sm:p-2 ${
                daysUntilIdExpiry <= 60
                  ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                  : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
              }`}
            >
              {daysUntilIdExpiry <= 60 ? (
                <AlertTriangle className="h-4 w-4" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1 sm:mt-3">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              {daysUntilIdExpiry}
            </span>
            <span className="truncate text-[11px] font-medium text-slate-500">
              {isAr ? 'يوماً للانتهاء' : 'days left'}
            </span>
          </div>
          <p className="mt-2.5 truncate font-mono text-[10px] font-semibold text-slate-600 dark:text-slate-400 sm:text-[11px]">
            {profile.nationalIdExpiryDate}
          </p>
        </button>
      </section>

      {/* Quick Actions Grid */}
      <section className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((qa) => {
          const Icon = qa.icon;
          return (
            <button
              key={qa.id}
              onClick={() => setActivePage(qa.id)}
              className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 text-start transition hover:border-[#1D4A6D]/40 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-4"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${qa.accent}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                  {isAr ? qa.titleAr : qa.titleEn}
                </p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {isAr ? qa.descAr : qa.descEn}
                </p>
              </div>
              <ArrowIcon className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          );
        })}
      </section>

      {/* Interactive Analytics Charts */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Payroll Trend */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {isAr ? 'تطور صافي الراتب (آخر 6 أشهر)' : 'Net Salary Trend (Last 6 Months)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'المبالغ بالريال العُماني' : 'Amounts in Omani Rial (OMR)'}
              </p>
            </div>
            <button
              onClick={() => setActivePage('payslip')}
              className="shrink-0 text-xs font-bold text-[#1D4A6D] hover:underline dark:text-sky-400"
            >
              {isAr ? 'عرض الكشوفات' : 'View Payslips'}
            </button>
          </div>
          <div className="h-56 w-full sm:h-60" dir="ltr">
            {preferences.hideSalaryAmounts ? (
              <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 px-4 text-center text-xs text-slate-500 dark:bg-slate-800/60">
                {isAr
                  ? 'تم إخفاء قيم الرواتب بوضع الخصوصية — أظهر المبالغ لعرض الرسم البياني'
                  : 'Salary values masked by Privacy Mode — unmask to view chart'}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={payrollChartData}>
                  <defs>
                    <linearGradient id="netSalaryBlue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1D4A6D" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#1D4A6D" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.45} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={['dataMin - 60', 'dataMax + 40']} tick={{ fontSize: 11 }} width={45} />
                  <Tooltip
                    formatter={(value: unknown) => [
                      formatOMR(Number(value), lang, false),
                      isAr ? 'صافي الراتب' : 'Net Pay',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="net"
                    stroke="#1D4A6D"
                    strokeWidth={2.5}
                    fill="url(#netSalaryBlue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Leave Balances Bar Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {isAr ? 'ملخص أرصدة الإجازات' : 'Leave Balances Overview'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'المتبقي مقابل المستخدم (أيام)' : 'Remaining vs. Used (days)'}
              </p>
            </div>
            <button
              onClick={() => setActivePage('absence')}
              className="shrink-0 text-xs font-bold text-[#1D4A6D] hover:underline dark:text-sky-400"
            >
              {isAr ? 'التفاصيل' : 'Details'}
            </button>
          </div>
          <div className="h-56 w-full sm:h-60" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leaveChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.45} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} width={32} />
                <Tooltip />
                <Bar
                  dataKey="remaining"
                  name={isAr ? 'المتبقي' : 'Remaining'}
                  fill="#1D4A6D"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="used"
                  name={isAr ? 'المستخدم' : 'Used'}
                  fill="#60A5FA"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Bottom Split: Worklist Notifications + Transaction Monitor */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Worklist Preview */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {isAr ? 'أحدث الإشعارات والمهام' : 'Recent Worklist & Notifications'}
              </h2>
            </div>
            <button
              onClick={() => setActivePage('worklist')}
              className="shrink-0 text-xs font-bold text-[#1D4A6D] hover:underline dark:text-sky-400"
            >
              {isAr ? 'عرض الكل' : 'View All'}
            </button>
          </div>

          <div className="space-y-2.5">
            {worklist.slice(0, 4).map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage('worklist')}
                className={`flex w-full items-start gap-3 rounded-xl border p-3 text-start transition hover:border-[#1D4A6D]/40 ${
                  !item.read
                    ? 'border-blue-200/80 bg-blue-50/45 dark:border-sky-800/50 dark:bg-sky-900/15'
                    : 'border-slate-100 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'
                }`}
              >
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    item.priority === 'high'
                      ? 'bg-rose-500'
                      : !item.read
                        ? 'bg-[#1D4A6D] dark:bg-sky-400'
                        : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                    {isAr ? item.subjectAr : item.subjectEn}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {item.from} • {item.sentDate}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Transaction Monitor Preview */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GitPullRequestDraft className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {isAr ? 'آخر المعاملات والطلبات' : 'Recent Self-Service Transactions'}
              </h2>
            </div>
            <button
              onClick={() => setActivePage('transaction-monitor')}
              className="shrink-0 text-xs font-bold text-[#1D4A6D] hover:underline dark:text-sky-400"
            >
              {isAr ? 'تتبع الكل' : 'Track All'}
            </button>
          </div>

          <div className="space-y-2.5">
            {transactions.slice(0, 4).map((trx) => (
              <button
                key={trx.id}
                onClick={() => setActivePage('transaction-monitor')}
                className="flex w-full flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-start transition hover:border-[#1D4A6D]/40 dark:border-slate-800 dark:bg-slate-800/40 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                    {isAr ? trx.titleAr : trx.titleEn}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="font-mono">{trx.referenceNo}</span> • {trx.submittedAt}
                  </p>
                </div>
                <StatusBadge status={trx.status} lang={lang} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
