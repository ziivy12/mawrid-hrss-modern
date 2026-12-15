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
import { formatOMR } from '../i18n/translations';

export const PayslipPage: React.FC = () => {
  const { payslips, profile, preferences, updatePreferences, pushToast } = useMawrid();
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
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="no-print flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {isAr ? 'قسيمة الراتب وتحليلات الرواتب' : 'Payslip & Payroll Analytics'}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {isAr
              ? 'بديل تفاعلي حديث لإطار AOLDataStreaming.jsp القديم — مع طباعة PDF فورية وإخفاء للخصوصية'
              : 'Modern interactive replacement for legacy AOLDataStreaming.jsp iframe with instant print & CSV export'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => updatePreferences({ hideSalaryAmounts: !masked })}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {masked ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            {masked ? (isAr ? 'إظهار الأرقام' : 'Reveal') : isAr ? 'إخفاء الأرقام' : 'Mask'}
          </button>
          <button
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Download className="h-4 w-4 text-teal-600" />
            {isAr ? 'تصدير CSV' : 'Export CSV'}
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-teal-800"
          >
            <Printer className="h-4 w-4" />
            {isAr ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}
          </button>
        </div>
      </div>

      {/* Period Selector Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <Calendar className="h-5 w-5 text-teal-600" />
          <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
            {isAr ? 'اختر فترة الراتب (Choose Payslip):' : 'Choose Payslip Period:'}
          </label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            {payslips.map((p) => (
              <option key={p.id} value={p.id}>
                {isAr ? `${p.monthAr} (${p.periodLabel})` : `${p.monthEn} (${p.periodLabel})`}
              </option>
            ))}
          </select>
        </div>

        {previous && !masked && (
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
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
              {isAr ? 'مقارنة بالشهر السابق:' : 'vs. previous month:'}{' '}
              {netDelta >= 0 ? '+' : ''}
              {netDelta.toFixed(3)} {isAr ? 'ر.ع' : 'OMR'}
            </span>
          </div>
        )}
      </div>

      {/* Printable Official-Style Payslip Card */}
      <div className="print-card relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Watermark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.03] dark:opacity-[0.04]">
          <span className="-rotate-12 text-7xl font-black tracking-widest">MAWRID DEMO</span>
        </div>

        {/* Payslip Header */}
        <div className="border-b border-slate-200 bg-gradient-to-r from-[#083D39] to-[#0E6962] p-6 text-white dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-amber-300">
                {isAr ? 'سلطنة عُمان — وزارة العمل (نموذج تجريبي)' : 'Sultanate of Oman — Ministry of Labour (Demo)'}
              </p>
              <h2 className="mt-1 text-xl font-extrabold">
                {isAr ? `قسيمة راتب شهر ${current.monthAr}` : `Salary Payslip — ${current.monthEn}`}
              </h2>
              <p className="mt-0.5 font-mono text-xs text-teal-100/80">{current.periodLabel}</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-5 py-3 text-end backdrop-blur-xs">
              <p className="text-[11px] text-teal-100/85">
                {isAr ? 'صافي الراتب المحوّل (Net Pay)' : 'Net Pay Disbursed'}
              </p>
              <p className="mt-0.5 text-2xl font-extrabold text-amber-300">
                {formatOMR(current.netPay, lang, masked)}
              </p>
            </div>
          </div>
        </div>

        {/* Employee Metadata Bar */}
        <div className="grid grid-cols-1 gap-4 border-b border-slate-100 bg-slate-50/70 px-6 py-4 text-xs dark:border-slate-800 dark:bg-slate-800/40 sm:grid-cols-4">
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
          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                {isAr ? 'المستحقات والبدلات (Earnings)' : 'Earnings & Allowances'}
              </h3>
              <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                {formatOMR(current.grossPay, lang, masked)}
              </span>
            </div>
            <ul className="space-y-2.5">
              {current.earnings.map((item) => (
                <li
                  key={item.code}
                  className="flex items-center justify-between rounded-xl bg-slate-50/80 px-3.5 py-2.5 text-sm dark:bg-slate-800/50"
                >
                  <span className="text-slate-700 dark:text-slate-200">
                    {isAr ? item.labelAr : item.labelEn}
                  </span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">
                    {formatOMR(item.amount, lang, masked)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Deductions & Net Summary */}
          <div className="flex flex-col justify-between p-6">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold text-rose-700 dark:text-rose-400">
                  {isAr ? 'الاستقطاعات (Deductions)' : 'Deductions'}
                </h3>
                <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-400">
                  - {formatOMR(current.totalDeductions, lang, masked)}
                </span>
              </div>
              <ul className="space-y-2.5">
                {current.deductions.map((item) => (
                  <li
                    key={item.code}
                    className="flex items-center justify-between rounded-xl bg-rose-50/40 px-3.5 py-2.5 text-sm dark:bg-rose-500/10"
                  >
                    <span className="text-slate-700 dark:text-slate-200">
                      {isAr ? item.labelAr : item.labelEn}
                    </span>
                    <span className="font-mono font-semibold text-rose-700 dark:text-rose-300">
                      - {formatOMR(item.amount, lang, masked)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-2 rounded-2xl border border-teal-200 bg-teal-50/60 p-4 dark:border-teal-800/60 dark:bg-teal-900/20">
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
              <div className="flex items-center justify-between border-t border-teal-200/80 pt-2 text-base font-extrabold text-teal-900 dark:border-teal-800 dark:text-teal-200">
                <span className="flex items-center gap-1.5">
                  <Wallet className="h-4 w-4" />
                  {isAr ? 'صافي الراتب المستلم' : 'Net Pay'}
                </span>
                <span className="font-mono">{formatOMR(current.netPay, lang, masked)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bank Transfer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300">
          <div className="flex items-center gap-2">
            <Building className="h-4 w-4 text-teal-600" />
            <span>{isAr ? current.paymentMethodAr : current.paymentMethodEn}</span>
          </div>
          <span className="text-[11px] text-slate-400">
            {isAr ? 'نموذج تطويري تجريبي — لا يُعد مستنداً رسمياً' : 'Synthetic Development Demo — Non-Official Document'}
          </span>
        </div>
      </div>

      {/* Annual Chart */}
      <div className="no-print rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-1 text-base font-bold text-slate-900 dark:text-white">
          {isAr ? 'ملخص الرواتب السنوي (12 شهراً)' : '12-Month Earnings vs. Net Pay Comparison'}
        </h3>
        <p className="mb-4 text-xs text-slate-500">
          {isAr ? 'تحليل بصري لمتابعة العلاوة الدورية والمكافآت والاستقطاعات' : 'Visual tracking of increments, allowances, and deductions'}
        </p>
        <div className="h-64 w-full" dir="ltr">
          {masked ? (
            <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-xs text-slate-500 dark:bg-slate-800/50">
              {isAr ? 'أظهر المبالغ لعرض الرسم البياني السنوي' : 'Unmask amounts to view annual chart'}
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={annualChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(v: unknown) => formatOMR(Number(v), lang, false)}
                />
                <Legend />
                <Bar
                  dataKey="gross"
                  name={isAr ? 'إجمالي الراتب' : 'Gross Pay'}
                  fill="#94a3b8"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="net"
                  name={isAr ? 'صافي الراتب' : 'Net Pay'}
                  fill="#0F766E"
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
