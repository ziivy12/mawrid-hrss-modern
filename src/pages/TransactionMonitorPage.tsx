import React, { useMemo, useState } from 'react';
import {
  GitPullRequestDraft,
  CheckCircle2,
  Clock,
  Circle,
  AlertCircle,
  Search,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import { StatusBadge } from '../components/StatusBadge';

export const TransactionMonitorPage: React.FC = () => {
  const { transactions, preferences } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';

  const [moduleFilter, setModuleFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(transactions[0]?.id ?? '');

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (moduleFilter !== 'all' && t.module !== moduleFilter) return false;
      if (query) {
        const hay = `${t.referenceNo} ${t.titleAr} ${t.titleEn} ${t.summaryAr}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
  }, [transactions, moduleFilter, query]);

  const active = filtered.find((t) => t.id === selectedId) ?? filtered[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {isAr ? 'متابعة المعاملات والطلبات (Transaction Monitor)' : 'Transaction Monitor'}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {isAr
            ? 'تتبع لحظي ومرئي لجميع طلباتك ومسار الموافقات في كل مرحلة'
            : 'Real-time visual workflow stepper tracking every self-service transaction'}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative min-w-60 flex-1">
          <Search className="pointer-events-none absolute top-2.5 h-4 w-4 text-slate-400 ltr:left-3 rtl:right-3" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? 'ابحث برقم المعاملة أو العنوان...' : 'Search by reference or title...'}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs outline-none focus:border-teal-600 focus:bg-white dark:border-slate-700 dark:bg-slate-800 ltr:pl-9 ltr:pr-3 rtl:pl-3 rtl:pr-9"
          />
        </div>
        <select
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="all">{isAr ? 'جميع الخدمات' : 'All Modules'}</option>
          <option value="absence">{isAr ? 'الإجازات' : 'Absence'}</option>
          <option value="hr-letter">{isAr ? 'خطابات الموارد البشرية' : 'HR Letters'}</option>
          <option value="personal-info">{isAr ? 'البيانات الشخصية' : 'Personal Info'}</option>
          <option value="national-id">{isAr ? 'البطاقة المدنية' : 'National ID'}</option>
          <option value="voluntary-termination">{isAr ? 'إنهاء الخدمة' : 'Termination'}</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Transactions List */}
        <div className="space-y-2.5 lg:col-span-5">
          {filtered.map((trx) => {
            const isSelected = active?.id === trx.id;
            return (
              <button
                key={trx.id}
                onClick={() => setSelectedId(trx.id)}
                className={`w-full rounded-2xl border p-4 text-start transition ${
                  isSelected
                    ? 'border-teal-600 bg-teal-50/50 shadow-sm dark:border-teal-500 dark:bg-teal-900/20'
                    : 'border-slate-200/80 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-400">
                    {trx.referenceNo}
                  </span>
                  <StatusBadge status={trx.status} lang={lang} />
                </div>
                <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  {isAr ? trx.titleAr : trx.titleEn}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {isAr ? trx.summaryAr : trx.summaryEn}
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-400">{trx.submittedAt}</p>
              </button>
            );
          })}
        </div>

        {/* Visual Stepper Detail */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          {active ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-400">
                    {active.referenceNo}
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
                    {isAr ? active.titleAr : active.titleEn}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {isAr ? active.summaryAr : active.summaryEn}
                  </p>
                </div>
                <StatusBadge status={active.status} lang={lang} />
              </div>

              <div>
                <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <GitPullRequestDraft className="h-4 w-4 text-teal-600" />
                  {isAr ? 'مسار الاعتماد (Approval Workflow)' : 'Approval Workflow Timeline'}
                </h3>

                <ol className="space-y-5">
                  {active.steps.map((step, i) => (
                    <li key={i} className="relative flex gap-4">
                      <div className="flex flex-col items-center">
                        {step.status === 'completed' && (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                            <CheckCircle2 className="h-4 w-4" />
                          </div>
                        )}
                        {step.status === 'current' && (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-700 ring-4 ring-amber-500/20 dark:bg-amber-500/20 dark:text-amber-300">
                            <Clock className="h-4 w-4" />
                          </div>
                        )}
                        {step.status === 'pending' && (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800">
                            <Circle className="h-4 w-4" />
                          </div>
                        )}
                        {step.status === 'returned' && (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                            <AlertCircle className="h-4 w-4" />
                          </div>
                        )}
                        {i < active.steps.length - 1 && (
                          <div className="mt-1 h-full w-0.5 bg-slate-200 dark:bg-slate-700" />
                        )}
                      </div>

                      <div className="flex-1 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {isAr ? step.stageAr : step.stageEn}
                          </p>
                          {step.timestamp && (
                            <span className="font-mono text-[11px] text-slate-400">
                              {step.timestamp}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                          {isAr ? 'المسؤول:' : 'Assignee:'}{' '}
                          <strong>{isAr ? step.actorAr : step.actorEn}</strong>
                        </p>
                        {step.comment && (
                          <p className="mt-2 rounded-lg bg-white px-3 py-1.5 text-xs text-slate-500 dark:bg-slate-900">
                            {step.comment}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ) : (
            <div className="py-16 text-center text-sm text-slate-400">
              {isAr ? 'اختر معاملة لعرض خط سيرها' : 'Select a transaction to view timeline'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
