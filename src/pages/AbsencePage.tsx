import React, { useMemo, useState } from 'react';
import {
  CalendarPlus,
  Search,
  Filter,
  RotateCcw,
  Paperclip,
  Eye,
  Trash2,
  CheckCircle2,
  X,
  Upload,
  Info,
  CalendarDays,
  Layers,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import { OMAN_LEAVE_TYPES } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';
import type { AbsenceRecord, ApprovalStatus } from '../types/hrss';

export const AbsencePage: React.FC = () => {
  const { absences, balances, preferences, submitAbsence, confirmAbsence, deleteAbsence } =
    useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';

  const [tab, setTab] = useState<'summary' | 'balances'>('summary');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [approvalFilter, setApprovalFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [createOpen, setCreateOpen] = useState(false);
  const [detailRecord, setDetailRecord] = useState<AbsenceRecord | null>(null);

  const [newType, setNewType] = useState('ANNUAL');
  const [startDate, setStartDate] = useState('2027-02-07');
  const [endDate, setEndDate] = useState('2027-02-11');
  const [actingEmployee, setActingEmployee] = useState('أحمد بن سعيد البلوشي');
  const [notes, setNotes] = useState('');
  const [docName, setDocName] = useState('');

  const selectedLeaveDef = OMAN_LEAVE_TYPES.find((l) => l.code === newType) ?? OMAN_LEAVE_TYPES[0];
  const matchingBalance = balances.find((b) => b.typeCode === newType);

  const calculatedDays = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const s = new Date(startDate);
    const e = new Date(endDate);
    const diff = Math.floor((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return diff > 0 ? diff : 0;
  }, [startDate, endDate]);

  const validationError = useMemo(() => {
    if (calculatedDays <= 0) {
      return isAr ? 'يجب أن يكون تاريخ النهاية مساوياً أو بعد تاريخ البداية.' : 'End date must be on or after start date.';
    }
    if (matchingBalance && calculatedDays > matchingBalance.remainingDays) {
      return isAr
        ? `تجاوزت الرصيد المتبقي المتاح (${matchingBalance.remainingDays} يوماً فقط متبقية لهذا النوع).`
        : `Requested days exceed your remaining balance (${matchingBalance.remainingDays} days available).`;
    }
    if (selectedLeaveDef.maxDaysPerYear && calculatedDays > selectedLeaveDef.maxDaysPerYear) {
      return isAr
        ? `الحد الأقصى الرسمي لهذا النوع هو ${selectedLeaveDef.maxDaysPerYear} يوماً (${selectedLeaveDef.legalRefAr}).`
        : `Statutory maximum for this leave type is ${selectedLeaveDef.maxDaysPerYear} days (${selectedLeaveDef.legalRefEn}).`;
    }
    return '';
  }, [calculatedDays, matchingBalance, selectedLeaveDef, isAr]);

  const filteredAbsences = useMemo(() => {
    return absences.filter((a) => {
      const def = OMAN_LEAVE_TYPES.find((l) => l.code === a.typeCode);
      const text = `${def?.nameAr ?? ''} ${def?.nameEn ?? ''} ${a.notes ?? ''} ${a.startDate}`.toLowerCase();
      if (search && !text.includes(search.toLowerCase())) return false;
      if (typeFilter && a.typeCode !== typeFilter) return false;
      if (approvalFilter && a.approvalStatus !== approvalFilter) return false;
      if (statusFilter && a.absenceStatus !== statusFilter) return false;
      return true;
    });
  }, [absences, search, typeFilter, approvalFilter, statusFilter]);

  const handleCreate = (asDraft: boolean) => {
    if (calculatedDays <= 0 || (!asDraft && validationError)) return;
    submitAbsence(
      {
        typeCode: newType,
        startDate,
        endDate,
        days: calculatedDays,
        hours: calculatedDays * 7,
        supportingDocument: docName || undefined,
        notes: notes || undefined,
        actingEmployee: actingEmployee || undefined,
      },
      asDraft
    );
    setCreateOpen(false);
    setNotes('');
    setDocName('');
  };

  const approvalStatuses: ApprovalStatus[] = [
    'Approved',
    'Pending Approval',
    'Return For Correction',
    'Saved For Later',
    'Work in Progress',
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
            {isAr ? 'إدارة الإجازات وأرصدة الاستحقاق' : 'Absence Management'}
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {isAr
              ? 'جميع أنواع الإجازات الـ 19 الرسمية مع حساب تلقائي للأيام والتحقق من الرصيد'
              : 'All 19 official Oman Mawrid leave types with live day calculation & balance checks'}
          </p>
        </div>

        <button
          onClick={() => setCreateOpen(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4A6D] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#153A57] sm:w-auto sm:py-2.5"
        >
          <CalendarPlus className="h-4 w-4" />
          <span>{isAr ? 'تقديم طلب إجازة جديد' : 'Create Absence'}</span>
        </button>
      </div>

      {/* Clean Segmented Tabs — Zero Broken Line Wrapping on Mobile */}
      <div className="grid grid-cols-2 rounded-2xl bg-slate-200/75 p-1 dark:bg-slate-800/80 sm:inline-grid sm:w-auto">
        <button
          onClick={() => setTab('summary')}
          className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
            tab === 'summary'
              ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
          }`}
        >
          <CalendarDays className="h-4 w-4 shrink-0" />
          <span>{isAr ? 'ملخص الإجازات' : 'Absence Summary'}</span>
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-[#1D4A6D] dark:bg-sky-500/20 dark:text-sky-300">
            {absences.length}
          </span>
        </button>
        <button
          onClick={() => setTab('balances')}
          className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
            tab === 'balances'
              ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
          }`}
        >
          <Layers className="h-4 w-4 shrink-0" />
          <span>{isAr ? 'أرصدة الاستحقاق' : 'Entitlement Balances'}</span>
        </button>
      </div>

      {tab === 'summary' ? (
        <>
          {/* Filter Bar */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
              <div className="relative sm:col-span-2 lg:col-span-4">
                <Search className="pointer-events-none absolute top-2.5 h-4 w-4 text-slate-400 ltr:left-3 rtl:right-3" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث في الإجازات والملاحظات...' : 'Search leaves or notes...'}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs outline-none focus:border-[#1D4A6D] focus:bg-white dark:border-slate-700 dark:bg-slate-800 ltr:pl-9 ltr:pr-3 rtl:pl-3 rtl:pr-9"
                />
              </div>

              <div className="lg:col-span-3">
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-[#1D4A6D] dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="">{isAr ? 'كل أنواع الإجازات (19)' : 'All Leave Types (19)'}</option>
                  {OMAN_LEAVE_TYPES.map((lt) => (
                    <option key={lt.code} value={lt.code}>
                      {isAr ? lt.nameAr : lt.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:col-span-1 lg:col-span-4">
                <select
                  value={approvalFilter}
                  onChange={(e) => setApprovalFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs outline-none focus:border-[#1D4A6D] dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="">{isAr ? 'الاعتماد' : 'Approval'}</option>
                  {approvalStatuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs outline-none focus:border-[#1D4A6D] dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="">{isAr ? 'الحالة' : 'Status'}</option>
                  <option value="Confirmed">{isAr ? 'مؤكدة' : 'Confirmed'}</option>
                  <option value="Planned">{isAr ? 'مخططة' : 'Planned'}</option>
                </select>
              </div>

              <div className="flex items-center justify-end lg:col-span-1">
                <button
                  onClick={() => {
                    setSearch('');
                    setTypeFilter('');
                    setApprovalFilter('');
                    setStatusFilter('');
                  }}
                  title={isAr ? 'مسح الفلاتر' : 'Clear'}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="lg:hidden">{isAr ? 'إعادة ضبط' : 'Reset'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Card List (md:hidden) — Native App Experience */}
          <div className="space-y-3 md:hidden">
            {filteredAbsences.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white py-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
                <Filter className="mx-auto mb-2 h-6 w-6 text-slate-300" />
                {isAr ? 'لا توجد إجازات مطابقة' : 'No matching absences'}
              </div>
            ) : (
              filteredAbsences.map((row) => {
                const def = OMAN_LEAVE_TYPES.find((l) => l.code === row.typeCode);
                return (
                  <div
                    key={row.id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {isAr ? def?.nameAr : def?.nameEn}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {isAr ? def?.categoryAr : def?.categoryEn}
                        </p>
                      </div>
                      <StatusBadge status={row.approvalStatus} lang={lang} />
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 text-xs dark:bg-slate-800/60">
                      <div>
                        <span className="block text-[10px] text-slate-400">
                          {isAr ? 'الفترة' : 'Period'}
                        </span>
                        <span className="font-mono text-[11px] font-bold">
                          {row.startDate} → {row.endDate}
                        </span>
                      </div>
                      <div className="text-end">
                        <span className="block text-[10px] text-slate-400">
                          {isAr ? 'المدة' : 'Duration'}
                        </span>
                        <span className="font-bold text-[#1D4A6D] dark:text-sky-300">
                          {row.days} {isAr ? 'أيام' : 'd'} ({row.hours} {isAr ? 'س' : 'h'})
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={row.absenceStatus} lang={lang} />
                        {row.supportingDocument && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-bold text-[#1D4A6D] dark:bg-sky-500/15 dark:text-sky-300">
                            <Paperclip className="h-3 w-3" /> PDF
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setDetailRecord(row)}
                          className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {isAr ? 'تفاصيل' : 'View'}
                        </button>
                        {row.approvalStatus === 'Saved For Later' && (
                          <button
                            onClick={() => confirmAbsence(row.id)}
                            className="rounded-lg bg-emerald-50 p-1.5 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                        )}
                        {row.approvalStatus !== 'Approved' && (
                          <button
                            onClick={() => deleteAbsence(row.id)}
                            className="rounded-lg bg-rose-50 p-1.5 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop Table (hidden md:block) */}
          <div className="hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3.5 text-start">{isAr ? 'نوع الإجازة' : 'Absence Type'}</th>
                    <th className="px-4 py-3.5 text-start">{isAr ? 'الفترة' : 'Date Range'}</th>
                    <th className="px-4 py-3.5 text-start">{isAr ? 'المدة' : 'Duration'}</th>
                    <th className="px-4 py-3.5 text-start">{isAr ? 'حالة الاعتماد' : 'Approval'}</th>
                    <th className="px-4 py-3.5 text-start">{isAr ? 'الحالة' : 'Status'}</th>
                    <th className="px-4 py-3.5 text-start">{isAr ? 'المرفق' : 'Docs'}</th>
                    <th className="px-4 py-3.5 text-end">{isAr ? 'الإجراءات' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredAbsences.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-sm text-slate-500">
                        <Filter className="mx-auto mb-2 h-6 w-6 text-slate-300" />
                        {isAr ? 'لا توجد إجازات مطابقة لمعايير التصفية' : 'No absences match your filters'}
                      </td>
                    </tr>
                  ) : (
                    filteredAbsences.map((row) => {
                      const def = OMAN_LEAVE_TYPES.find((l) => l.code === row.typeCode);
                      return (
                        <tr
                          key={row.id}
                          className="transition hover:bg-blue-50/40 dark:hover:bg-slate-800/40"
                        >
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-slate-900 dark:text-white">
                              {isAr ? def?.nameAr : def?.nameEn}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {isAr ? def?.categoryAr : def?.categoryEn}
                            </p>
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                            <div>{row.startDate}</div>
                            <div className="text-slate-400">→ {row.endDate}</div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="font-bold text-slate-900 dark:text-white">
                              {row.days} {isAr ? 'أيام' : 'd'}
                            </span>
                            <span className="block text-[11px] text-slate-400">
                              ({row.hours} {isAr ? 'ساعة' : 'hrs'})
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge status={row.approvalStatus} lang={lang} />
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge status={row.absenceStatus} lang={lang} />
                          </td>
                          <td className="px-4 py-3.5">
                            {row.supportingDocument ? (
                              <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2 py-1 font-mono text-[11px] font-semibold text-[#1D4A6D] dark:bg-slate-800 dark:text-sky-300">
                                <Paperclip className="h-3 w-3" />
                                PDF
                              </span>
                            ) : (
                              <span className="text-xs text-slate-400">—</span>
                            )}
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => setDetailRecord(row)}
                                title={isAr ? 'التفاصيل' : 'Details'}
                                className="rounded-lg p-1.5 text-slate-500 hover:bg-blue-50 hover:text-[#1D4A6D] dark:hover:bg-slate-800"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              {row.approvalStatus === 'Saved For Later' && (
                                <button
                                  onClick={() => confirmAbsence(row.id)}
                                  title={isAr ? 'تأكيد وإرسال' : 'Confirm & Submit'}
                                  className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/15"
                                >
                                  <CheckCircle2 className="h-4 w-4" />
                                </button>
                              )}
                              {row.approvalStatus !== 'Approved' && (
                                <button
                                  onClick={() => deleteAbsence(row.id)}
                                  title={isAr ? 'حذف' : 'Delete'}
                                  className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/15"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Entitlement Balances Tab */
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {balances.map((bal) => {
              const totalPool = bal.accruedDays + bal.carryOverDays;
              const pct = totalPool > 0 ? Math.round((bal.remainingDays / totalPool) * 100) : 0;
              return (
                <div
                  key={bal.id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                        {isAr ? bal.planNameAr : bal.planNameEn}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {isAr ? `الرصيد حتى تاريخ ${bal.asOfDate}` : `Balance as of ${bal.asOfDate}`}
                      </p>
                    </div>
                    <div className="shrink-0 text-end">
                      <span className="text-3xl font-extrabold text-[#1D4A6D] dark:text-sky-400">
                        {bal.remainingDays}
                      </span>
                      <span className="block text-[11px] text-slate-400">
                        {isAr ? 'يوم متاح' : 'days left'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#1D4A6D] to-sky-500"
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
                    <div className="rounded-xl bg-slate-50 p-2 dark:bg-slate-800/60">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'المكتسب' : 'Accrued'}
                      </span>
                      <span className="font-bold">{bal.accruedDays}</span>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2 dark:bg-slate-800/60">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'المرحّل' : 'Carry'}
                      </span>
                      <span className="font-bold">{bal.carryOverDays}</span>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2 dark:bg-slate-800/60">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'المستخدم' : 'Used'}
                      </span>
                      <span className="font-bold text-amber-600">{bal.usedDays}</span>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2 dark:bg-slate-800/60">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'المعلّق' : 'Pending'}
                      </span>
                      <span className="font-bold text-sky-600">{bal.pendingDays}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Official Oman Statutory Reference Directory */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {isAr
                  ? 'دليل الاستحقاقات الرسمية (قانون الخدمة المدنية العُماني 120/2004 والحماية الاجتماعية 52/2023)'
                  : 'Official Oman Statutory Leave Directory (Civil Service Law 120/2004 & Social Protection 52/2023)'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                {isAr
                  ? 'الضوابط والمدد الرسمية المعتمدة لأنواع الإجازات الـ 19 في نظام مورد'
                  : 'Official rules and maximum durations across all 19 Mawrid leave types'}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {OMAN_LEAVE_TYPES.filter((l) => l.code !== 'UNAUTHORIZED').map((lt) => (
                <div
                  key={lt.code}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {isAr ? lt.nameAr : lt.nameEn}
                    </p>
                    {lt.maxDaysPerYear && (
                      <span className="shrink-0 rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#1D4A6D] dark:bg-sky-500/20 dark:text-sky-300">
                        {lt.maxDaysPerYear} {isAr ? 'يوم' : 'd'}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {isAr ? lt.ruleHintAr : lt.ruleHintEn}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold text-[#1D4A6D]/80 dark:text-sky-400/80">
                    {isAr ? lt.legalRefAr : lt.legalRefEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Create Absence Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-xs sm:items-center sm:p-4">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:rounded-3xl sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {isAr ? 'تقديم طلب إجازة جديدة' : 'Create New Absence Request'}
                </h3>
                <p className="text-xs text-slate-500">
                  {isAr ? 'جميع الـ 19 نوع إجازة رسمية متوفرة مع التحقق الفوري' : 'All 19 statutory Omani leave types with instant validation'}
                </p>
              </div>
              <button
                onClick={() => setCreateOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  {isAr ? 'نوع الإجازة' : 'Absence Type'}
                </label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold dark:border-slate-700 dark:bg-slate-800"
                >
                  {OMAN_LEAVE_TYPES.map((lt) => (
                    <option key={lt.code} value={lt.code}>
                      {isAr ? lt.nameAr : lt.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs text-blue-950 dark:border-sky-800/60 dark:bg-sky-900/20 dark:text-sky-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-white/80 px-2 py-0.5 text-[10px] font-bold text-[#1D4A6D] dark:bg-slate-800 dark:text-sky-300">
                      {isAr ? selectedLeaveDef.legalRefAr : selectedLeaveDef.legalRefEn}
                    </span>
                    {selectedLeaveDef.maxDaysPerYear && (
                      <span className="rounded-md bg-[#1D4A6D] px-2 py-0.5 text-[10px] font-bold text-white">
                        {isAr
                          ? `الحد الرسمي: ${selectedLeaveDef.maxDaysPerYear} يوماً`
                          : `Statutory Cap: ${selectedLeaveDef.maxDaysPerYear} days`}
                      </span>
                    )}
                  </div>
                  <p className="font-semibold leading-relaxed">
                    {isAr ? selectedLeaveDef.ruleHintAr : selectedLeaveDef.ruleHintEn}
                  </p>
                  {matchingBalance && (
                    <p className="text-[11px] opacity-90">
                      {isAr
                        ? `رصيدك المتبقي الحالي لهذا النوع: ${matchingBalance.remainingDays} يوماً (من أصل ${matchingBalance.accruedDays + matchingBalance.carryOverDays})`
                        : `Your available balance: ${matchingBalance.remainingDays} days (of ${matchingBalance.accruedDays + matchingBalance.carryOverDays})`}
                    </p>
                  )}
                </div>
              </div>

              {validationError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
                  {validationError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    {isAr ? 'تاريخ البداية' : 'Start Date'}
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    {isAr ? 'تاريخ النهاية' : 'End Date'}
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div className="flex flex-col justify-center rounded-xl bg-blue-50/70 px-4 py-2 text-center dark:bg-slate-800">
                  <span className="text-[11px] text-slate-500">
                    {isAr ? 'المدة المحسوبة' : 'Duration'}
                  </span>
                  <span className="text-base font-extrabold text-[#1D4A6D] dark:text-sky-400">
                    {calculatedDays} {isAr ? 'أيام' : 'days'} ({calculatedDays * 7}{' '}
                    {isAr ? 'ساعة' : 'h'})
                  </span>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">
                  {isAr ? 'الموظف القائم بالأعمال' : 'Acting / Substitute Employee'}
                </label>
                <input
                  value={actingEmployee}
                  onChange={(e) => setActingEmployee(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">
                  {isAr ? 'المستندات الداعمة (تجريبي)' : 'Supporting Documents (Demo)'}
                  {selectedLeaveDef.requiresDocument && (
                    <span className="ms-1 text-rose-600">*</span>
                  )}
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs font-semibold text-slate-600 transition hover:border-[#1D4A6D] hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                  <Upload className="h-4 w-4 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
                  <span>
                    {docName
                      ? `${isAr ? 'تم إرفاق:' : 'Attached:'} ${docName}`
                      : isAr
                        ? 'اضغط لاختيار ملف PDF أو صورة (محاكاة محلية)'
                        : 'Click to attach PDF or image (local demo only)'}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => setDocName(e.target.files?.[0]?.name ?? '')}
                  />
                </label>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">
                  {isAr ? 'ملاحظات إضافية' : 'Additional Notes'}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={isAr ? 'اختياري...' : 'Optional comments...'}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  disabled={calculatedDays <= 0}
                  onClick={() => handleCreate(true)}
                  className="rounded-xl border border-[#1D4A6D]/30 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#1D4A6D] hover:bg-blue-100 disabled:opacity-40 dark:bg-sky-900/30 dark:text-sky-300"
                >
                  {isAr ? 'حفظ كمسودة' : 'Save Draft'}
                </button>
                <button
                  type="button"
                  disabled={calculatedDays <= 0 || Boolean(validationError)}
                  onClick={() => handleCreate(false)}
                  className="rounded-xl bg-[#1D4A6D] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#153A57] disabled:opacity-40"
                >
                  {isAr ? 'تقديم الطلب للاعتماد' : 'Submit For Approval'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Absence Details Modal */}
      {detailRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setDetailRecord(null)}
        >
          <div
            className="w-full max-w-lg space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                {isAr ? 'تفاصيل سجل الإجازة' : 'Absence Record Details'}
              </h4>
              <button onClick={() => setDetailRecord(null)}>
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <span className="text-slate-400">{isAr ? 'نوع الإجازة' : 'Type'}</span>
                <p className="mt-1 font-bold">
                  {
                    OMAN_LEAVE_TYPES.find((l) => l.code === detailRecord.typeCode)?.[
                      isAr ? 'nameAr' : 'nameEn'
                    ]
                  }
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <span className="text-slate-400">{isAr ? 'المدة' : 'Duration'}</span>
                <p className="mt-1 font-bold">
                  {detailRecord.days} {isAr ? 'أيام' : 'days'} ({detailRecord.hours}{' '}
                  {isAr ? 'ساعة' : 'hrs'})
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <span className="text-slate-400">{isAr ? 'من تاريخ' : 'Start Date'}</span>
                <p className="mt-1 font-mono font-bold">{detailRecord.startDate}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <span className="text-slate-400">{isAr ? 'إلى تاريخ' : 'End Date'}</span>
                <p className="mt-1 font-mono font-bold">{detailRecord.endDate}</p>
              </div>
            </div>
            {detailRecord.actingEmployee && (
              <p className="text-xs text-slate-600 dark:text-slate-300">
                <strong>{isAr ? 'القائم بالأعمال:' : 'Acting Employee:'}</strong>{' '}
                {detailRecord.actingEmployee}
              </p>
            )}
            {detailRecord.notes && (
              <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {detailRecord.notes}
              </p>
            )}
            <div className="flex items-center justify-between pt-2">
              <StatusBadge status={detailRecord.approvalStatus} lang={lang} />
              <button
                onClick={() => setDetailRecord(null)}
                className="rounded-xl bg-[#1D4A6D] px-4 py-2 text-xs font-semibold text-white"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
