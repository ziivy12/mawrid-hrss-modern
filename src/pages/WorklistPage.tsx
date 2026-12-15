import React, { useState } from 'react';
import {
  Bell,
  CheckCheck,
  PlaneTakeoff,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import type { WorklistItem } from '../types/hrss';

export const WorklistPage: React.FC = () => {
  const {
    worklist,
    vacationRules,
    preferences,
    markWorklistRead,
    markAllWorklistRead,
    addVacationRule,
    toggleVacationRule,
    deleteVacationRule,
    setActivePage,
  } = useMawrid();

  const lang = preferences.language;
  const isAr = lang === 'ar';

  const [tab, setTab] = useState<'notifications' | 'vacation-rules'>('notifications');
  const [filter, setFilter] = useState<'all' | 'unread' | 'action-required'>('all');
  const [selected, setSelected] = useState<WorklistItem | null>(worklist[0] ?? null);

  const [ruleName, setRuleName] = useState('');
  const [delegateTo, setDelegateTo] = useState('أحمد بن سعيد البلوشي');
  const [startDate, setStartDate] = useState('2027-02-07');
  const [endDate, setEndDate] = useState('2027-02-11');
  const [ruleMessage, setRuleMessage] = useState('');

  const filteredList = worklist.filter((w) => {
    if (filter === 'unread') return !w.read;
    if (filter === 'action-required') return w.category === 'action-required';
    return true;
  });

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleName.trim()) return;
    addVacationRule({
      nameAr: ruleName,
      nameEn: ruleName,
      delegateToAr: delegateTo,
      delegateToEn: delegateTo,
      itemType: 'HR',
      action: 'delegate',
      startDate,
      endDate,
      active: true,
      message: ruleMessage || undefined,
    });
    setRuleName('');
    setRuleMessage('');
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
            {isAr ? 'قائمة المهام والإشعارات' : 'Worklist & Vacation Rules'}
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {isAr
              ? 'إدارة إشعارات الموارد البشرية والرواتب وقواعد التفويض أثناء الإجازة'
              : 'Manage HR workflow notifications and automatic out-of-office delegation rules'}
          </p>
        </div>
        {tab === 'notifications' && (
          <button
            onClick={markAllWorklistRead}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:w-auto"
          >
            <CheckCheck className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
            {isAr ? 'تحديد الكل كمقروء' : 'Mark All Read'}
          </button>
        )}
      </div>

      {/* Clean Segmented Tabs */}
      <div className="grid grid-cols-2 rounded-2xl bg-slate-200/75 p-1 dark:bg-slate-800/80 sm:inline-grid sm:w-auto">
        <button
          onClick={() => setTab('notifications')}
          className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
            tab === 'notifications'
              ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Bell className="h-4 w-4 shrink-0" />
          <span>{isAr ? 'الإشعارات والمهام' : 'Notifications'}</span>
        </button>
        <button
          onClick={() => setTab('vacation-rules')}
          className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
            tab === 'vacation-rules'
              ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <PlaneTakeoff className="h-4 w-4 shrink-0" />
          <span>{isAr ? 'قواعد التفويض' : 'Vacation Rules'}</span>
        </button>
      </div>

      {tab === 'notifications' ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'unread', 'action-required'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    filter === f
                      ? 'bg-[#1D4A6D] text-white'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                  }`}
                >
                  {f === 'all'
                    ? isAr
                      ? 'الكل'
                      : 'All'
                    : f === 'unread'
                      ? isAr
                        ? 'غير مقروء'
                        : 'Unread'
                      : isAr
                        ? 'يتطلب إجراء'
                        : 'Action Required'}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {filteredList.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelected(item);
                    markWorklistRead(item.id);
                  }}
                  className={`w-full rounded-2xl border p-4 text-start transition ${
                    selected?.id === item.id
                      ? 'border-[#1D4A6D] bg-blue-50/55 dark:border-sky-500 dark:bg-sky-900/20'
                      : !item.read
                        ? 'border-blue-200 bg-white dark:border-sky-800/50 dark:bg-slate-900'
                        : 'border-slate-200/80 bg-white/80 dark:border-slate-800 dark:bg-slate-900/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-bold text-slate-500">{item.from}</span>
                    <span className="font-mono text-slate-400">{item.sentDate}</span>
                  </div>
                  <div className="mt-1.5 flex items-start gap-2">
                    {!item.read && (
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#1D4A6D] dark:bg-sky-400" />
                    )}
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? item.subjectAr : item.subjectEn}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {item.type}
                    </span>
                    {item.category === 'action-required' && (
                      <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                        {isAr ? 'يتطلب إجراء' : 'Action Required'}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Reader Pane */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-7">
            {selected ? (
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="flex items-start gap-2">
                    {selected.priority === 'high' ? (
                      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
                    )}
                    <h2 className="text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
                      {isAr ? selected.subjectAr : selected.subjectEn}
                    </h2>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                    <span>
                      {isAr ? 'المرسل:' : 'From:'} <strong className="font-mono">{selected.from}</strong>
                    </span>
                    <span>
                      {isAr ? 'تاريخ الإرسال:' : 'Sent:'}{' '}
                      <strong className="font-mono">{selected.sentDate}</strong>
                    </span>
                    {selected.dueDate && (
                      <span className="inline-flex items-center gap-1 text-rose-600">
                        <Clock className="h-3.5 w-3.5" />
                        {isAr ? 'الاستحقاق:' : 'Due:'} {selected.dueDate}
                      </span>
                    )}
                  </div>
                </div>

                <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-200 sm:p-5">
                  {isAr ? selected.bodyAr : selected.bodyEn}
                </p>

                <div className="flex flex-wrap gap-2">
                  {selected.type === 'Security' && (
                    <button
                      onClick={() => setActivePage('national-id')}
                      className="rounded-xl bg-[#1D4A6D] px-4 py-2 text-xs font-bold text-white hover:bg-[#153A57]"
                    >
                      {isAr ? 'الانتقال لتحديث البطاقة المدنية' : 'Go to Update National ID'}
                    </button>
                  )}
                  {selected.type === 'Payroll' && (
                    <button
                      onClick={() => setActivePage('payslip')}
                      className="rounded-xl bg-[#1D4A6D] px-4 py-2 text-xs font-bold text-white hover:bg-[#153A57]"
                    >
                      {isAr ? 'فتح قسيمة الراتب' : 'Open Payslip'}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-16 text-center text-sm text-slate-400">
                {isAr ? 'اختر إشعاراً لعرض تفاصيله' : 'Select a notification to read'}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Vacation Rules Tab */
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <form
            onSubmit={handleAddRule}
            className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-5"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {isAr ? 'إنشاء قاعدة تفويض جديدة' : 'Create New Vacation Rule'}
            </h3>
            <div>
              <label className="mb-1 block text-xs font-bold">
                {isAr ? 'اسم القاعدة' : 'Rule Name'}
              </label>
              <input
                required
                value={ruleName}
                onChange={(e) => setRuleName(e.target.value)}
                placeholder={isAr ? 'مثال: تفويض الإجازة السنوية' : 'e.g. Annual Leave Delegation'}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">
                {isAr ? 'تفويض إلى (الزميل البديل)' : 'Delegate Notifications To'}
              </label>
              <input
                required
                value={delegateTo}
                onChange={(e) => setDelegateTo(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold">{isAr ? 'من' : 'Start'}</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">{isAr ? 'إلى' : 'End'}</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">
                {isAr ? 'رسالة الرد التلقائي' : 'Auto-Response Note'}
              </label>
              <textarea
                rows={2}
                value={ruleMessage}
                onChange={(e) => setRuleMessage(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4A6D] py-2.5 text-xs font-bold text-white hover:bg-[#153A57]"
            >
              <Plus className="h-4 w-4" />
              {isAr ? 'إضافة قاعدة التفويض' : 'Create Rule'}
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {vacationRules.map((rule) => (
              <div
                key={rule.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? rule.nameAr : rule.nameEn}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      {isAr ? 'المفوّض:' : 'Delegate:'}{' '}
                      <strong className="text-slate-700 dark:text-slate-200">
                        {isAr ? rule.delegateToAr : rule.delegateToEn}
                      </strong>{' '}
                      • <span className="font-mono">{rule.startDate} → {rule.endDate}</span>
                    </p>
                    {rule.message && (
                      <p className="mt-2 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {rule.message}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      onClick={() => toggleVacationRule(rule.id)}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        rule.active
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                      }`}
                    >
                      {rule.active ? (isAr ? 'مفعّلة' : 'Active') : isAr ? 'متوقفة' : 'Paused'}
                    </button>
                    <button
                      onClick={() => deleteVacationRule(rule.id)}
                      className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/15"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
