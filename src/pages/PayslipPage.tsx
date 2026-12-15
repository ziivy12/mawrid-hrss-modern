import React, { useState } from 'react';
import {
  Printer,
  Download,
  TrendingUp,
  TrendingDown,
  Wallet,
  Building,
  Eye,
  EyeOff,
  Calendar,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { useMawrid } from '../context/MawridContext';
import { OMAN_SALARY_GRADES } from '../data/mockData';
import { formatOMR } from '../i18n/translations';

export const PayslipPage: React.FC = () => {
  const {
    payslips,
    profile,
    preferences,
    updatePreferences,
    changeSalaryGrade,
    setNatureOfWorkAllowance,
    pushToast,
  } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';
  const masked = preferences.hideSalaryAmounts;

  const [selectedId, setSelectedId] = useState(payslips[0].id);
  const current = payslips.find((p) => p.id === selectedId) ?? payslips[0];
  const currentIndex = payslips.findIndex((p) => p.id === current.id);
  const previous = payslips[currentIndex + 1];
  const netDelta = previous ? Number((current.netPay - previous.netPay).toFixed(3)) : 0;

  const annualChart = [...payslips]
    .reverse()
    .map((p) => ({
      month: isAr ? p.monthAr.split(' ')[0] : p.monthEn.slice(0, 3),
      gross: p.grossPay,
      net: p.netPay,
      deductions: p.totalDeductions,
    }));

  const handleExportCsv = () => {
    const rows = [
      ['Period', current.periodLabel],
      ['Employee', profile.fullNameEn],
      ['Employee No', profile.employeeNumber],
      [''],
      ['Section', 'Code', 'Description', 'Amount (OMR)'],
      ...current.earnings.map((e) => ['Earnings', e.code, e.labelEn, e.amount.toFixed(3)]),
      ...current.deductions.map((d) => ['Deductions', d.code, d.labelEn, (-d.amount).toFixed(3)]),
      ['Summary', 'GROSS', 'Gross Pay', current.grossPay.toFixed(3)],
      ['Summary', 'DED', 'Total Deductions', current.totalDeductions.toFixed(3)],
      ['Summary', 'NET', 'Net Pay', current.netPay.toFixed(3)],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mawrid-demo-payslip-${current.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast(
      isAr ? 'تم تصدير كشف الراتب بصيغة CSV' : 'Payslip exported as CSV',
      `mawrid-demo-payslip-${current.id}.csv`
    );
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header & Controls */}
      <div className="no-print flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
            {isAr ? 'قسيمة الراتب وتحليلات الرواتب' : 'Payslip & Payroll Analytics'}
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {isAr
              ? 'كشف راتب تفاعلي بالريال العُماني مع إخفاء للخصوصية وتصدير فوري'
              : 'Interactive OMR payslip with privacy masking, instant print & CSV export'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
          <button
            onClick={() => updatePreferences({ hideSalaryAmounts: !masked })}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:px-3.5"
          >
            {masked ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span className="truncate">{masked ? (isAr ? 'إظهار' : 'Reveal') : isAr ? 'إخفاء' : 'Mask'}</span>
          </button>
          <button
            onClick={handleExportCsv}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:px-3.5"
          >
            <Download className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
            <span>CSV</span>
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1D4A6D] px-3 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#153A57] sm:px-4"
          >
            <Printer className="h-4 w-4" />
            <span>{isAr ? 'طباعة' : 'Print'}</span>
          </button>
        </div>
      </div>

      {/* Period & Official Grade Selector Bar */}
      <div className="no-print flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
              <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {isAr ? 'الشهر:' : 'Period:'}
              </label>
            </div>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-[#1D4A6D] dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:w-auto sm:text-sm"
            >
              {payslips.map((p) => (
                <option key={p.id} value={p.id}>
                  {isAr ? `${p.monthAr} — ${p.payDate}` : `${p.monthEn} — ${p.payDate}`}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {isAr ? 'الدرجة المالية (جدول 78/2013):' : 'Salary Grade (RD 78/2013):'}
            </label>
            <select
              value={profile.gradeCode ?? 11}
              onChange={(e) => changeSalaryGrade(Number(e.target.value))}
              className="w-full rounded-xl border border-blue-300 bg-blue-50/70 px-3 py-2 text-xs font-bold text-[#102A43] outline-none focus:border-[#1D4A6D] dark:border-sky-700 dark:bg-sky-900/30 dark:text-sky-200 sm:w-auto sm:text-sm"
            >
              {OMAN_SALARY_GRADES.map((g) => (
                <option key={g.code} value={g.code}>
                  {isAr
                    ? `${g.nameAr} (أساسي ${g.basic} ر.ع)`
                    : `${g.nameEn} (Basic OMR ${g.basic})`}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {isAr ? 'طبيعة العمل:' : 'Nature of Work:'}
            </label>
            <select
              value={profile.natureOfWorkAllowance ?? 60}
              onChange={(e) => setNatureOfWorkAllowance(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-[#1D4A6D] dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:w-auto sm:text-sm"
            >
              <option value={60}>{isAr ? '60 ر.ع (مفعّلة)' : 'OMR 60'}</option>
              <option value={0}>{isAr ? '0 ر.ع (بدون)' : 'OMR 0 (None)'}</option>
              <option value={90}>{isAr ? '90 ر.ع' : 'OMR 90'}</option>
              <option value={120}>{isAr ? '120 ر.ع' : 'OMR 120'}</option>
            </select>
          </div>
        </div>

        {previous && !masked && (
          <div
            className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-xs font-semibold sm:self-auto ${
              netDelta >= 0
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                : 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
            }`}
          >
            {netDelta >= 0 ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            <span>
              {isAr ? 'عن الشهر السابق:' : 'vs. prev:'} {netDelta >= 0 ? '+' : ''}
              {netDelta.toFixed(3)} {isAr ? 'ر.ع' : 'OMR'}
            </span>
          </div>
        )}
      </div>

      {/* Printable Official-Style Payslip Card */}
      <div className="print-card relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl">
        {/* Payslip Header — Mawrid Royal Blue */}
        <div className="mawrid-hero-bg p-5 text-white sm:p-6">
          <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium text-sky-200">
                {isAr ? 'سلطنة عُمان — وزارة العمل (نموذج تجريبي)' : 'Sultanate of Oman — Ministry of Labour (Demo)'}
              </p>
              <h2 className="mt-1 text-lg font-extrabold sm:text-xl">
                {isAr ? `قسيمة راتب شهر ${current.monthAr}` : `Salary Payslip — ${current.monthEn}`}
              </h2>
              <p className="mt-0.5 font-mono text-xs text-blue-100/80">{current.periodLabel}</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-xs sm:text-end">
              <p className="text-[11px] text-blue-100/85">
                {isAr ? 'صافي الراتب المحوّل' : 'Net Pay Disbursed'}
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-white sm:text-2xl">
                {formatOMR(current.netPay, lang, masked)}
              </p>
            </div>
          </div>
        </div>

        {/* Employee Metadata Bar */}
        <div className="grid grid-cols-2 gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 text-xs dark:border-slate-800 dark:bg-slate-800/40 sm:grid-cols-4 sm:px-6">
          <div>
            <span className="text-slate-400">{isAr ? 'اسم الموظف' : 'Employee Name'}</span>
            <p className="mt-0.5 font-bold text-slate-900 dark:text-white">
              {isAr ? profile.fullNameAr : profile.fullNameEn}
            </p>
          </div>
          <div>
            <span className="text-slate-400">{isAr ? 'الرقم الوظيفي' : 'Employee No.'}</span>
            <p className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white">
              {profile.employeeNumber}
            </p>
          </div>
          <div>
            <span className="text-slate-400">{isAr ? 'الدرجة الوظيفية' : 'Grade'}</span>
            <p className="mt-0.5 font-bold text-slate-900 dark:text-white">{profile.grade}</p>
          </div>
          <div>
            <span className="text-slate-400">{isAr ? 'تاريخ الصرف' : 'Pay Date'}</span>
            <p className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white">
              {current.payDate}
            </p>
          </div>
        </div>

        {/* Earnings & Deductions Split */}
        <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0 rtl:lg:divide-x-reverse">
          {/* Earnings */}
          <div className="p-5 sm:p-6">
            <div className="mb-3.5 flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#1D4A6D] dark:text-sky-400">
                {isAr ? 'المستحقات والبدلات' : 'Earnings & Allowances'}
              </h3>
              <span className="font-mono text-xs font-bold text-[#1D4A6D] dark:text-sky-400">
                {formatOMR(current.grossPay, lang, masked)}
              </span>
            </div>
            <ul className="space-y-2">
              {current.earnings.map((item) => (
                <li
                  key={item.code}
                  className="flex items-center justify-between gap-2 rounded-xl bg-slate-50/80 px-3.5 py-2.5 text-xs dark:bg-slate-800/50 sm:text-sm"
                >
                  <span className="text-slate-700 dark:text-slate-200">
                    {isAr ? item.labelAr : item.labelEn}
                  </span>
                  <span className="shrink-0 font-mono font-semibold text-slate-900 dark:text-white">
                    {formatOMR(item.amount, lang, masked)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Deductions & Net Summary */}
          <div className="flex flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="mb-3.5 flex items-center justify-between">
                <h3 className="text-sm font-bold text-rose-700 dark:text-rose-400">
                  {isAr ? 'الاستقطاعات' : 'Deductions'}
                </h3>
                <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-400">
                  - {formatOMR(current.totalDeductions, lang, masked)}
                </span>
              </div>
              <ul className="space-y-2">
                {current.deductions.map((item) => (
                  <li
                    key={item.code}
                    className="flex items-center justify-between gap-2 rounded-xl bg-rose-50/40 px-3.5 py-2.5 text-xs dark:bg-rose-500/10 sm:text-sm"
                  >
                    <span className="text-slate-700 dark:text-slate-200">
                      {isAr ? item.labelAr : item.labelEn}
                    </span>
                    <span className="shrink-0 font-mono font-semibold text-rose-700 dark:text-rose-300">
                      - {formatOMR(item.amount, lang, masked)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 space-y-2 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 dark:border-sky-800/60 dark:bg-sky-900/20">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>{isAr ? 'إجمالي المستحقات' : 'Gross Earnings'}</span>
                <span className="font-mono font-semibold">{formatOMR(current.grossPay, lang, masked)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>{isAr ? 'إجمالي الاستقطاعات' : 'Total Deductions'}</span>
                <span className="font-mono font-semibold text-rose-600">
                  - {formatOMR(current.totalDeductions, lang, masked)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-blue-200/80 pt-2 text-sm font-extrabold text-[#102A43] dark:border-sky-800 dark:text-sky-200 sm:text-base">
                <span className="flex items-center gap-1.5">
                  <Wallet className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
                  {isAr ? 'صافي الراتب المستلم' : 'Net Pay'}
                </span>
                <span className="font-mono">{formatOMR(current.netPay, lang, masked)}</span>
              </div>
              <p className="pt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'وفق قانون الحماية الاجتماعية (52/2023 والمرسوم 60/2025 — مفعّل بالكامل منذ 19 يوليو 2026): استقطاع الموظف 8% (7.5% تقاعد + 0.5% أمان وظيفي)، بينما تتحمل جهة العمل 14.5% إضافية (11% تقاعد + 0.5% أمان + 1% إصابات عمل + 1% أمومة + 1% إجازات مرضية وغير اعتيادية).'
                  : 'Per Oman Social Protection Law (52/2023 & RD 60/2025 — fully active since 19 Jul 2026): Employee pays 8% (7.5% Pension + 0.5% Job Security); Employer pays 14.5% (11% Pension + 0.5% Job Security + 1% Work Injury + 1% Maternity + 1% Sick Leave).'}
              </p>
            </div>
          </div>
        </div>

        {/* Bank Transfer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300 sm:px-6">
          <div className="flex items-center gap-2">
            <Building className="h-4 w-4 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
            <span>{isAr ? current.paymentMethodAr : current.paymentMethodEn}</span>
          </div>
          <span className="text-[11px] text-slate-400">
            {isAr ? 'نموذج تطويري تجريبي' : 'Synthetic Development Demo'}
          </span>
        </div>
      </div>

      {/* Annual Chart */}
      <div className="no-print rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-1 text-sm font-bold text-slate-900 dark:text-white sm:text-base">
          {isAr ? 'ملخص الرواتب السنوي (12 شهراً)' : '12-Month Earnings vs. Net Pay'}
        </h3>
        <p className="mb-4 text-xs text-slate-500">
          {isAr ? 'تحليل بصري لمتابعة العلاوة الدورية والمكافآت' : 'Visual tracking of increments & allowances'}
        </p>
        <div className="h-60 w-full" dir="ltr">
          {masked ? (
            <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-xs text-slate-500 dark:bg-slate-800/50">
              {isAr ? 'أظهر المبالغ لعرض الرسم البياني السنوي' : 'Unmask amounts to view annual chart'}
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={annualChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.45} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} width={42} />
                <Tooltip formatter={(v: unknown) => formatOMR(Number(v), lang, false)} />
                <Legend />
                <Bar
                  dataKey="gross"
                  name={isAr ? 'إجمالي الراتب' : 'Gross Pay'}
                  fill="#93C5FD"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="net"
                  name={isAr ? 'صافي الراتب' : 'Net Pay'}
                  fill="#1D4A6D"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
};
