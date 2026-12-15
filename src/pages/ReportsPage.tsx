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
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {isAr ? 'التقارير وعرض الطلبات (Reports & View Requests)' : 'Reports & View Requests'}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {isAr
              ? 'تقرير تفاصيل الإجازات المرضية (عُمان) + مركز تشغيل ومتابعة التقارير المجدولة'
              : 'Oman Sick Leave Details Report & modernized Oracle Concurrent Requests viewer'}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="no-print flex gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setTab('sick-report')}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-bold transition ${
            tab === 'sick-report'
              ? 'border-teal-700 text-teal-800 dark:border-teal-400 dark:text-teal-300'
              : 'border-transparent text-slate-500'
          }`}
        >
          <BarChart3 className="h-4 w-4" />
          {isAr ? 'تقرير الإجازات المرضية — عُمان' : 'Oman Sick Leave Details Report'}
        </button>
        <button
          onClick={() => setTab('view-requests')}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-bold transition ${
            tab === 'view-requests'
              ? 'border-teal-700 text-teal-800 dark:border-teal-400 dark:text-teal-300'
              : 'border-transparent text-slate-500'
          }`}
        >
          <FileSpreadsheet className="h-4 w-4" />
          {isAr ? 'عرض الطلبات والتقارير (View Requests)' : 'View Requests'}
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">
            {scheduledRequests.length}
          </span>
        </button>
      </div>

      {tab === 'sick-report' ? (
        <div className="space-y-6">
          {/* Controls */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              {(['all', '2026', '2025', '2024'] as const).map((y) => (
                <button
                  key={y}
                  onClick={() => setYearFilter(y)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                    yearFilter === y
                      ? 'bg-teal-700 text-white'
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700"
              >
                <Download className="h-4 w-4 text-teal-600" />
                CSV
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                <Printer className="h-4 w-4" />
                {isAr ? 'طباعة' : 'Print'}
              </button>
            </div>
          </div>

          {/* Summary KPI + Chart */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-slate-500">
                  {isAr ? 'إجمالي أيام الإجازات المرضية (الفترة المحددة)' : 'Total Sick Leave Days (Filtered)'}
                </p>
                <p className="mt-2 text-3xl font-extrabold text-teal-700 dark:text-teal-400">
                  {totalDays} <span className="text-sm font-medium text-slate-500">{isAr ? 'أيام' : 'days'}</span>
                </p>
                <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-400">
                  {isAr
                    ? '100% ضمن شريحة الراتب الكامل (Full-Pay Bracket)'
                    : '100% within Full-Pay statutory bracket'}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-slate-500">
                  {isAr ? 'عدد الشهادات الطبية الموثّقة' : 'Verified Medical Certificates'}
                </p>
                <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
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
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                    <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar
                      dataKey="days"
                      name={isAr ? 'الأيام' : 'Days'}
                      fill="#0F766E"
                      radius={[8, 8, 0, 0]}
                      barSize={42}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="print-card overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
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
        /* View Requests (Concurrent Requests) */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {isAr
                ? 'تشغيل فوري للتقارير المجدولة بدلاً من شاشة Oracle View Requests البطيئة'
                : 'Instant report execution replacing legacy Oracle Concurrent View Requests'}
            </p>
            <div className="flex flex-wrap gap-2">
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
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-800"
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-600/40 bg-teal-50 px-3.5 py-2 text-xs font-bold text-teal-800 hover:bg-teal-100 dark:bg-teal-900/30 dark:text-teal-300"
              >
                <Play className="h-3.5 w-3.5" />
                {isAr ? 'تشغيل كشف الأرصدة' : 'Run Balances Export'}
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3 text-start">{isAr ? 'رقم الطلب' : 'Request ID'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'اسم التقرير' : 'Program Name'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'المعاملات' : 'Parameters'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'المرحلة / الحالة' : 'Phase / Status'}</th>
                    <th className="px-4 py-3 text-start">{isAr ? 'وقت التشغيل' : 'Submitted'}</th>
                    <th className="px-4 py-3 text-end">{isAr ? 'المخرجات' : 'Output'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {scheduledRequests.map((req) => (
                    <tr key={req.id}>
                      <td className="px-4 py-3 font-mono text-xs font-bold text-teal-700 dark:text-teal-400">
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
                          className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-bold text-teal-800 hover:bg-teal-100 dark:bg-slate-800 dark:text-teal-300"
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
