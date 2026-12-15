import React, { useMemo, useState } from 'react';
import {
  FileSpreadsheet,
  Play,
  Printer,
  Download,
  BarChart3,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useMawrid } from '../context/MawridContext';
import { StatusBadge } from '../components/StatusBadge';

export const ReportsPage: React.FC = () => {
  const { sickLeaveReport, scheduledRequests, preferences, runScheduledReport, pushToast } =
    useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';

  const [tab, setTab] = useState<'sick-report' | 'view-requests'>('sick-report');
  const [yearFilter, setYearFilter] = useState<'all' | '2026' | '2025' | '2024'>('all');

  const filteredRows = useMemo(() => {
    if (yearFilter === 'all') return sickLeaveReport;
    return sickLeaveReport.filter((r) => String(r.year) === yearFilter);
  }, [sickLeaveReport, yearFilter]);

  const totalDays = filteredRows.reduce((acc, r) => acc + r.days, 0);

  const byYearChart = [2024, 2025, 2026].map((y) => ({
    year: String(y),
    days: sickLeaveReport.filter((r) => r.year === y).reduce((s, r) => s + r.days, 0),
  }));

  const exportSickCsv = () => {
    const header = ['Year,StartDate,EndDate,Days,Facility,PayBracket,CertificateRef,Status'];
    const lines = filteredRows.map(
      (r) =>
        `${r.year},${r.startDate},${r.endDate},${r.days},"${r.hospitalEn}",${r.payBracket},${r.certificateRef},${r.approvalStatus}`
    );
    const blob = new Blob([[...header, ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `oman-sick-leave-report-${yearFilter}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast(isAr ? 'تم تصدير تقرير الإجازات المرضية' : 'Sick leave report exported (CSV)');
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="no-print">
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
          {isAr ? 'التقارير وعرض الطلبات' : 'Reports & View Requests'}
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          {isAr
            ? 'تقرير تفاصيل الإجازات المرضية ومركز تشغيل التقارير المجدولة'
            : 'Oman Sick Leave Details Report & scheduled concurrent requests'}
        </p>
      </div>

      {/* Clean Segmented Tabs */}
      <div className="no-print grid grid-cols-2 rounded-2xl bg-slate-200/75 p-1 dark:bg-slate-800/80 sm:inline-grid sm:w-auto">
        <button
          onClick={() => setTab('sick-report')}
          className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
            tab === 'sick-report'
              ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <BarChart3 className="h-4 w-4 shrink-0" />
          <span>{isAr ? 'الإجازات المرضية' : 'Sick Leave Report'}</span>
        </button>
        <button
          onClick={() => setTab('view-requests')}
          className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
            tab === 'view-requests'
              ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <FileSpreadsheet className="h-4 w-4 shrink-0" />
          <span>{isAr ? 'عرض الطلبات' : 'View Requests'}</span>
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-[#1D4A6D] dark:bg-sky-500/20 dark:text-sky-300">
            {scheduledRequests.length}
          </span>
        </button>
      </div>

      {tab === 'sick-report' ? (
        <div className="space-y-5">
          {/* Controls */}
          <div className="no-print flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', '2026', '2025', '2024'] as const).map((y) => (
                <button
                  key={y}
                  onClick={() => setYearFilter(y)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    yearFilter === y
                      ? 'bg-[#1D4A6D] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {y === 'all' ? (isAr ? 'كل السنوات' : 'All Years') : y}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={exportSickCsv}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700 sm:flex-none"
              >
                <Download className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
                CSV
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1D4A6D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153A57] sm:flex-none"
              >
                <Printer className="h-4 w-4" />
                {isAr ? 'طباعة' : 'Print'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
                <p className="text-[11px] font-semibold text-slate-500 sm:text-xs">
                  {isAr ? 'إجمالي الأيام المرضية' : 'Total Sick Days'}
                </p>
                <p className="mt-2 text-2xl font-extrabold text-[#1D4A6D] dark:text-sky-400 sm:text-3xl">
                  {totalDays}{' '}
                  <span className="text-xs font-medium text-slate-500">{isAr ? 'أيام' : 'days'}</span>
                </p>
                <p className="mt-1.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                  {isAr ? 'ضمن شريحة الراتب الكامل 100%' : '100% Full-Pay bracket'}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
                <p className="text-[11px] font-semibold text-slate-500 sm:text-xs">
                  {isAr ? 'الشهادات الموثّقة' : 'Verified Certificates'}
                </p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                  {filteredRows.length}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
              <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
                {isAr ? 'توزيع الإجازات المرضية حسب السنة' : 'Sick Leave Days by Year'}
              </h3>
              <div className="h-48 w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byYearChart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.45} />
                    <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} width={32} />
                    <Tooltip />
                    <Bar
                      dataKey="days"
                      name={isAr ? 'الأيام' : 'Days'}
                      fill="#1D4A6D"
                      radius={[8, 8, 0, 0]}
                      barSize={42}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Official SPF 52/2023 (182-Day) Sick Leave Pay Brackets */}
          <div className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-4 dark:border-sky-800/50 dark:bg-sky-900/15">
            <p className="text-xs font-extrabold text-[#102A43] dark:text-sky-200">
              {isAr
                ? 'شرائح الإجازة المرضية الرسمية — 182 يوماً سنوياً (قانون الحماية الاجتماعية 52/2023 والمرسوم 60/2025)'
                : 'Official Annual Sick Leave Brackets — 182 Days/Year (SPF Law 52/2023 & RD 60/2025)'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-center text-[11px] sm:grid-cols-5">
              {[
                { rangeAr: 'اليوم 1 – 7', rangeEn: 'Days 1–7', pct: '100%', payerAr: 'جهة العمل', payerEn: 'Employer' },
                { rangeAr: 'اليوم 8 – 21', rangeEn: 'Days 8–21', pct: '100%', payerAr: 'صندوق الحماية', payerEn: 'SPF' },
                { rangeAr: 'اليوم 22 – 35', rangeEn: 'Days 22–35', pct: '75%', payerAr: 'صندوق الحماية', payerEn: 'SPF' },
                { rangeAr: 'اليوم 36 – 70', rangeEn: 'Days 36–70', pct: '50%', payerAr: 'صندوق الحماية', payerEn: 'SPF' },
                { rangeAr: 'اليوم 71 – 182', rangeEn: 'Days 71–182', pct: '35%', payerAr: 'صندوق الحماية', payerEn: 'SPF' },
              ].map((b, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-blue-100 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="block font-bold text-[#1D4A6D] dark:text-sky-300">{b.pct}</span>
                  <span className="mt-0.5 block font-semibold text-slate-700 dark:text-slate-200">
                    {isAr ? b.rangeAr : b.rangeEn}
                  </span>
                  <span className="block text-[10px] text-slate-400">
                    {isAr ? b.payerAr : b.payerEn}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {filteredRows.map((row) => (
              <div
                key={row.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#1D4A6D] dark:text-sky-400">
                    {row.certificateRef}
                  </span>
                  <StatusBadge status={row.approvalStatus} lang={lang} />
                </div>
                <p className="mt-1.5 text-sm font-bold">{isAr ? row.hospitalAr : row.hospitalEn}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono">{row.startDate} → {row.endDate}</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {row.days} {isAr ? 'أيام' : 'days'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="print-card hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3 text-start">{isAr ? 'السنة' : 'Year'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'الفترة' : 'Period'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'الأيام' : 'Days'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'المؤسسة الصحية' : 'Medical Facility'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'شريحة الراتب' : 'Pay Bracket'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'مرجع الشهادة' : 'Cert Ref'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'الحالة' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredRows.map((row) => (
                    <tr key={row.id}>
                      <td className="px-4 py-3 font-mono font-bold">{row.year}</td>
                      <td className="px-4 py-3 font-mono text-xs">
                        {row.startDate} → {row.endDate}
                      </td>
                      <td className="px-4 py-3 font-bold">{row.days}</td>
                      <td className="px-4 py-3 text-xs">{isAr ? row.hospitalAr : row.hospitalEn}</td>
                      <td className="px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        {isAr ? 'راتب كامل (100%)' : 'Full Pay (100%)'}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">
                        {row.certificateRef}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={row.approvalStatus} lang={lang} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* View Requests */
        <div className="space-y-4">
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {isAr
                ? 'تشغيل فوري للتقارير المجدولة مع معاينة وتنزيل سريع'
                : 'Instant report execution replacing legacy Oracle Concurrent View Requests'}
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                onClick={() =>
                  runScheduledReport(
                    'تقرير تفاصيل الإجازات المرضية — عُمان',
                    'Oman Sick Leave Details Report',
                    'السنة: 2026 | كامل السجل',
                    'Year: 2026 | Full Detail',
                    'PDF'
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1D4A6D] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#153A57]"
              >
                <Play className="h-3.5 w-3.5" />
                {isAr ? 'تشغيل تقرير الإجازات المرضية' : 'Run Sick Leave Report'}
              </button>
              <button
                onClick={() =>
                  runScheduledReport(
                    'كشف أرصدة الاستحقاق السنوية',
                    'Annual Leave Entitlement Statement',
                    'حتى تاريخ 2026-12-15',
                    'As of 2026-12-15',
                    'XLSX'
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1D4A6D]/30 bg-blue-50 px-3.5 py-2 text-xs font-bold text-[#1D4A6D] hover:bg-blue-100 dark:bg-sky-900/30 dark:text-sky-300"
              >
                <Play className="h-3.5 w-3.5" />
                {isAr ? 'تشغيل كشف الأرصدة' : 'Run Balances Export'}
              </button>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {scheduledRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#1D4A6D] dark:text-sky-400">
                    {req.requestId}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    {req.phase}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold">{isAr ? req.nameAr : req.nameEn}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {isAr ? req.parametersAr : req.parametersEn}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-slate-800">
                  <span className="font-mono text-[11px] text-slate-400">{req.submittedAt}</span>
                  <button
                    onClick={() =>
                      pushToast(
                        isAr ? `تم فتح مخرجات ${req.requestId}` : `Opened output for ${req.requestId}`,
                        `${req.outputFormat}`,
                        'info'
                      )
                    }
                    className="rounded-lg bg-blue-50 px-3 py-1 font-mono text-xs font-bold text-[#1D4A6D] dark:bg-slate-800 dark:text-sky-300"
                  >
                    {req.outputFormat} ↓
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3 text-start">{isAr ? 'رقم الطلب' : 'Request ID'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'اسم التقرير' : 'Program Name'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'المعاملات' : 'Parameters'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'المرحلة' : 'Phase'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'وقت التشغيل' : 'Submitted'}</th>
                    <th className="px-4 py-3 text-end">{isAr ? 'المخرجات' : 'Output'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {scheduledRequests.map((req) => (
                    <tr key={req.id}>
                      <td className="px-4 py-3 font-mono text-xs font-bold text-[#1D4A6D] dark:text-sky-400">
                        {req.requestId}
                      </td>
                      <td className="px-4 py-3 font-bold">{isAr ? req.nameAr : req.nameEn}</td>
                      <td className="px-4 py-3 text-xs text-slate-500">
                        {isAr ? req.parametersAr : req.parametersEn}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {req.phase} ({req.status})
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {req.submittedAt}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-end">
                        <button
                          onClick={() =>
                            pushToast(
                              isAr ? `تم فتح مخرجات ${req.requestId}` : `Opened output for ${req.requestId}`,
                              `${req.outputFormat} — ${isAr ? req.nameAr : req.nameEn}`,
                              'info'
                            )
                          }
                          className="rounded-lg bg-blue-50 px-3 py-1 font-mono text-xs font-bold text-[#1D4A6D] hover:bg-blue-100 dark:bg-slate-800 dark:text-sky-300"
                        >
                          {req.outputFormat} ↓
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
