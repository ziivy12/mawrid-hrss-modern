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
      accent: 'bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300',
    },
    {
      id: 'payslip',
      titleAr: 'تحميل قسيمة الراتب',
      titleEn: 'Download Payslip',
      descAr: latestPayslip.monthAr,
      descEn: latestPayslip.monthEn,
      icon: Wallet,
      accent: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    },
    {
      id: 'hr-letter',
      titleAr: 'إصدار شهادة راتب / عمل',
      titleEn: 'Issue HR Letter',
      descAr: 'إصدار فوري للبنوك والسفارات',
      descEn: 'Instant bank & embassy letters',
      icon: FileBadge2,
      accent: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    },
    {
      id: 'national-id',
      titleAr: 'تحديث البطاقة المدنية',
      titleEn: 'Update National ID',
      descAr: `متبقي ${daysUntilIdExpiry} يوماً`,
      descEn: `${daysUntilIdExpiry} days remaining`,
      icon: CreditCard,
      accent: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    },
  ];

  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="space-y-6">
      {/* Executive Welcome Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#073B37] via-[#0B4F4A] to-[#0E6962] p-6 text-white shadow-lg oman-pattern sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-amber-200 ring-1 ring-white/15">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{isAr ? profile.businessGroupAr : profile.businessGroupEn}</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {isAr ? `مرحباً، ${profile.fullNameAr}` : `Welcome back, ${profile.fullNameEn}`}
            </h1>
            <p className="text-sm text-teal-100/85">
              {isAr ? profile.jobTitleAr : profile.jobTitleEn} •{' '}
              {isAr ? profile.departmentAr : profile.departmentEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-xs">
              <p className="text-[11px] text-teal-100/80">
                {isAr ? 'الرقم الوظيفي (تجريبي)' : 'Employee No. (Demo)'}
              </p>
              <p className="font-mono text-base font-bold text-amber-300">{profile.employeeNumber}</p>
            </div>
            <button
              onClick={() => setActivePage('absence')}
              className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-amber-300"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>{isAr ? 'طلب إجازة جديد' : 'New Leave Request'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4 KPI Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Annual Leave Balance */}
        <button
          onClick={() => setActivePage('absence')}
          className="group rounded-2xl border border-slate-200/80 bg-white p-5 text-start shadow-xs transition hover:border-teal-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {isAr ? 'رصيد الإجازة الاعتيادية' : 'Annual Leave Balance'}
            </span>
            <div className="rounded-xl bg-teal-50 p-2 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300">
              <CalendarPlus className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {annualBalance.remainingDays}
            </span>
            <span className="text-xs font-medium text-slate-500">
              {isAr ? 'يوم متبقي' : 'days remaining'}
            </span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-teal-600 transition-all"
              style={{
                width: `${Math.min(100, Math.round((annualBalance.remainingDays / 52) * 100))}%`,
              }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            {isAr
              ? `مستخدم: ${annualBalance.usedDays} يوم • قيد الاعتماد: ${annualBalance.pendingDays} أيام`
              : `Used: ${annualBalance.usedDays}d • Pending: ${annualBalance.pendingDays}d`}
          </p>
        </button>

        {/* Latest Net Salary */}
        <button
          onClick={() => setActivePage('payslip')}
          className="group rounded-2xl border border-slate-200/80 bg-white p-5 text-start shadow-xs transition hover:border-emerald-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {isAr ? 'صافي آخر راتب' : 'Latest Net Salary'}
            </span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              <Wallet className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {formatOMR(latestPayslip.netPay, lang, preferences.hideSalaryAmounts)}
            </span>
          </div>
          <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {isAr ? latestPayslip.monthAr : latestPayslip.monthEn} •{' '}
            {isAr ? 'تم التحويل' : 'Disbursed'}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {isAr
              ? `الإجمالي: ${formatOMR(latestPayslip.grossPay, lang, preferences.hideSalaryAmounts)}`
              : `Gross: ${formatOMR(latestPayslip.grossPay, lang, preferences.hideSalaryAmounts)}`}
          </p>
        </button>

        {/* Pending Transactions */}
        <button
          onClick={() => setActivePage('transaction-monitor')}
          className="group rounded-2xl border border-slate-200/80 bg-white p-5 text-start shadow-xs transition hover:border-amber-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {isAr ? 'المعاملات قيد المتابعة' : 'Active Transactions'}
            </span>
            <div className="rounded-xl bg-amber-50 p-2 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {pendingCount}
            </span>
            <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
              {isAr ? 'بانتظار الاعتماد' : 'pending approval'}
            </span>
          </div>
          <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
            {isAr
              ? `إجمالي السجل: ${transactions.length} معاملات متتبعة`
              : `Total tracked history: ${transactions.length} transactions`}
          </p>
        </button>

        {/* National ID Expiry Status */}
        <button
          onClick={() => setActivePage('national-id')}
          className="group rounded-2xl border border-slate-200/80 bg-white p-5 text-start shadow-xs transition hover:border-rose-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {isAr ? 'حالة البطاقة المدنية' : 'National ID Status'}
            </span>
            <div
              className={`rounded-xl p-2 ${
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
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {daysUntilIdExpiry}
            </span>
            <span className="text-xs font-medium text-slate-500">
              {isAr ? 'يوماً حتى الانتهاء' : 'days to expiry'}
            </span>
          </div>
          <p className="mt-3 text-[11px] font-medium text-slate-600 dark:text-slate-400">
            {isAr ? 'تاريخ الانتهاء:' : 'Expires:'}{' '}
            <span className="font-mono">{profile.nationalIdExpiryDate}</span>
          </p>
        </button>
      </section>

      {/* Quick Actions Grid */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((qa) => {
          const Icon = qa.icon;
          return (
            <button
              key={qa.id}
              onClick={() => setActivePage(qa.id)}
              className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 text-start transition hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${qa.accent}`}>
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
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Payroll Trend */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'تطور صافي الراتب (آخر 6 أشهر)' : 'Net Salary Trend (Last 6 Months)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'المبالغ بالريال العُماني (ر.ع)' : 'Amounts in Omani Rial (OMR)'}
              </p>
            </div>
            <button
              onClick={() => setActivePage('payslip')}
              className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
            >
              {isAr ? 'عرض الكشوفات' : 'View Payslips'}
            </button>
          </div>
          <div className="h-60 w-full" dir="ltr">
            {preferences.hideSalaryAmounts ? (
              <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-xs text-slate-500 dark:bg-slate-800/60">
                {isAr
                  ? 'تم إخفاء قيم الرواتب بوضع الخصوصية — أظهر المبالغ لعرض الرسم البياني'
                  : 'Salary values masked by Privacy Mode — unmask to view chart'}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={payrollChartData}>
                  <defs>
                    <linearGradient id="netSalaryGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0F766E" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#0F766E" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis domain={['dataMin - 60', 'dataMax + 40']} tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(value: unknown) => [
                      formatOMR(Number(value), lang, false),
                      isAr ? 'صافي الراتب' : 'Net Pay',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="net"
                    stroke="#0F766E"
                    strokeWidth={2.5}
                    fill="url(#netSalaryGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Leave Balances Bar Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'ملخص أرصدة الإجازات' : 'Leave Balances Overview'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'المتبقي مقابل المستخدم (أيام)' : 'Remaining vs. Used (days)'}
              </p>
            </div>
            <button
              onClick={() => setActivePage('absence')}
              className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
            >
              {isAr ? 'التفاصيل' : 'Details'}
            </button>
          </div>
          <div className="h-60 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leaveChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar
                  dataKey="remaining"
                  name={isAr ? 'المتبقي' : 'Remaining'}
                  fill="#0F766E"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="used"
                  name={isAr ? 'المستخدم' : 'Used'}
                  fill="#C49A45"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Bottom Split: Worklist Notifications + Transaction Monitor */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Worklist Preview */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'أحدث الإشعارات والمهام (Worklist)' : 'Recent Worklist & Notifications'}
              </h2>
            </div>
            <button
              onClick={() => setActivePage('worklist')}
              className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
            >
              {isAr ? 'عرض الكل' : 'View All'}
            </button>
          </div>

          <div className="space-y-2.5">
            {worklist.slice(0, 4).map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage('worklist')}
                className={`flex w-full items-start gap-3 rounded-xl border p-3 text-start transition hover:border-teal-500/40 ${
                  !item.read
                    ? 'border-teal-200/80 bg-teal-50/40 dark:border-teal-800/50 dark:bg-teal-900/15'
                    : 'border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/40'
                }`}
              >
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    item.priority === 'high'
                      ? 'bg-rose-500'
                      : !item.read
                        ? 'bg-teal-600'
                        : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {isAr ? item.subjectAr : item.subjectEn}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {item.from} • {item.sentDate}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Transaction Monitor Preview */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitPullRequestDraft className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'آخر المعاملات والطلبات' : 'Recent Self-Service Transactions'}
              </h2>
            </div>
            <button
              onClick={() => setActivePage('transaction-monitor')}
              className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
            >
              {isAr ? 'تتبع الكل' : 'Track All'}
            </button>
          </div>

          <div className="space-y-3">
            {transactions.slice(0, 4).map((trx) => (
              <button
                key={trx.id}
                onClick={() => setActivePage('transaction-monitor')}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-start transition hover:border-teal-500/40 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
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
