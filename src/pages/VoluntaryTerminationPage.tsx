import React, { useState } from 'react';
import {
  AlertTriangle,
  CalendarCheck,
  ClipboardCheck,
  FileWarning,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';

export const VoluntaryTerminationPage: React.FC = () => {
  const { termination, profile, balances, preferences, saveTermination } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';
  const annualRemaining = balances.find((b) => b.typeCode === 'ANNUAL')?.remainingDays ?? 42;

  const [reason, setReason] = useState(termination.reason || 'career_opportunity');
  const [noticeDays, setNoticeDays] = useState(termination.noticeDays || 30);
  const [handoverNotes, setHandoverNotes] = useState(termination.handoverNotes || '');
  const [confirmChecked, setConfirmChecked] = useState(false);

  const computedLastDay = (() => {
    const d = new Date('2026-12-15');
    d.setDate(d.getDate() + noticeDays);
    return d.toISOString().slice(0, 10);
  })();

  const [proposedLastDay, setProposedLastDay] = useState(
    termination.proposedLastDay || computedLastDay
  );

  const reasons = [
    { id: 'career_opportunity', ar: 'فرصة وظيفية / مهنية أخرى', en: 'External Career Opportunity' },
    { id: 'further_education', ar: 'استكمال الدراسة العليا', en: 'Pursuing Higher Education' },
    { id: 'personal_family', ar: 'أسباب شخصية أو عائلية', en: 'Personal / Family Reasons' },
    { id: 'early_retirement', ar: 'التقاعد المبكر', en: 'Early Retirement' },
    { id: 'relocation', ar: 'الانتقال خارج المنطقة / السلطنة', en: 'Relocation' },
  ];

  const clearanceSteps = [
    { ar: 'تسليم العهدة التقنية (الحاسب المحمول والبطاقة الذكية)', en: 'IT Assets & Smart Card Return' },
    { ar: 'تسوية المستحقات المالية والبدلات ورصيد الإجازات', en: 'Payroll & Leave Encashment Settlement' },
    { ar: 'تسليم المهام والوثائق للموظف البديل', en: 'Knowledge & Task Handover Sign-off' },
    { ar: 'إصدار شهادة الخبرة النهائية وإخلاء الطرف', en: 'Final Experience Certificate & Clearance' },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
          {isAr ? 'إنهاء الخدمة الاختياري' : 'Voluntary Termination'}
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          {isAr
            ? 'حاسبة فترة الإشعار وتقديم طلب الاستقالة ومعاينة خطوات إخلاء الطرف'
            : 'Guided notice period calculator, resignation workflow, and clearance checklist'}
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-xs text-[#102A43] dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
        <div>
          <p className="font-bold">
            {isAr
              ? 'القاعدة النظامية للاستقالة (قانون الخدمة المدنية العُماني 120/2004)'
              : 'Statutory Resignation Rule (Oman Civil Service Law 120/2004)'}
          </p>
          <p className="mt-1 leading-relaxed">
            {isAr
              ? 'تُقدم الاستقالة مكتوبة وغير مقيدة بشرط، ويجب البت فيها بالقبول أو الرفض خلال 30 يوماً من تاريخ تقديمها وإلا اعتُبرت مقبولة بحكم القانون، مع استمرار الموظف في عمله حتى الإبلاغ بالقرار أو انقضاء المدة. (جميع البيانات هنا تجريبية).'
              : 'Resignation must be submitted unconditionally in writing; management must decide within 30 days or it is deemed accepted by law. Employees remain on duty until notified or 30 days elapse. (Demo sandbox only).'}
          </p>
        </div>
      </div>

      {termination.status === 'submitted' && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            <span className="text-xs sm:text-sm">
              {isAr
                ? `تم تسجيل الطلب التجريبي بتاريخ ${termination.submittedAt} (آخر يوم عمل: ${termination.proposedLastDay})`
                : `Demo request submitted on ${termination.submittedAt} (Last Day: ${termination.proposedLastDay})`}
            </span>
          </div>
          <button
            onClick={() =>
              saveTermination({
                reason: '',
                proposedLastDay: '',
                noticeDays: 30,
                handoverNotes: '',
                status: 'none',
              })
            }
            className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-xs dark:bg-slate-800 dark:text-slate-200"
          >
            {isAr ? 'سحب الطلب التجريبي' : 'Withdraw Demo Request'}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <FileWarning className="h-5 w-5 text-rose-600" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {isAr ? 'تفاصيل طلب إنهاء الخدمة' : 'Termination Request Details'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">
                {isAr ? 'السبب الرئيسي' : 'Primary Reason'}
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                {reasons.map((r) => (
                  <option key={r.id} value={r.id}>
                    {isAr ? r.ar : r.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">
                {isAr ? 'فترة الإشعار النظامية' : 'Statutory Notice Period'}
              </label>
              <select
                value={noticeDays}
                onChange={(e) => {
                  const days = Number(e.target.value);
                  setNoticeDays(days);
                  const d = new Date('2026-12-15');
                  d.setDate(d.getDate() + days);
                  setProposedLastDay(d.toISOString().slice(0, 10));
                }}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value={30}>{isAr ? '30 يوماً (شهر واحد)' : '30 Days (1 Month)'}</option>
                <option value={60}>{isAr ? '60 يوماً (شهران)' : '60 Days (2 Months)'}</option>
                <option value={90}>{isAr ? '90 يوماً (3 أشهر)' : '90 Days (3 Months)'}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">
              {isAr ? 'آخر يوم عمل مقترح' : 'Proposed Last Working Day'}
            </label>
            <input
              type="date"
              value={proposedLastDay}
              onChange={(e) => setProposedLastDay(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">
              {isAr ? 'خطة تسليم المهام والملاحظات' : 'Handover Plan & Comments'}
            </label>
            <textarea
              rows={3}
              value={handoverNotes}
              onChange={(e) => setHandoverNotes(e.target.value)}
              placeholder={
                isAr
                  ? 'اذكر المهام الجارية واسم الموظف المقترح لاستلامها...'
                  : 'Outline active tasks and recommended handover colleague...'
              }
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <label className="flex items-start gap-2.5 rounded-xl bg-rose-50/70 p-3.5 text-xs text-rose-900 dark:bg-rose-500/10 dark:text-rose-200">
            <input
              type="checkbox"
              checked={confirmChecked}
              onChange={(e) => setConfirmChecked(e.target.checked)}
              className="mt-0.5 rounded border-rose-300 text-rose-600"
            />
            <span>
              {isAr
                ? 'أقرّ بأنني راجعت تاريخ آخر يوم عمل وفترة الإشعار وأرغب بتجربة إرسال الطلب في البيئة التجريبية.'
                : 'I confirm I have reviewed the proposed last working day and wish to submit this demo request.'}
            </span>
          </label>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() =>
                saveTermination({
                  reason,
                  proposedLastDay,
                  noticeDays,
                  handoverNotes,
                  status: 'draft',
                })
              }
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
            >
              {isAr ? 'حفظ كمسودة' : 'Save Draft'}
            </button>
            <button
              type="button"
              disabled={!confirmChecked}
              onClick={() =>
                saveTermination({
                  reason,
                  proposedLastDay,
                  noticeDays,
                  handoverNotes,
                  status: 'submitted',
                })
              }
              className="rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700 disabled:opacity-40"
            >
              {isAr ? 'تقديم الطلب (تجريبي)' : 'Submit Request (Demo)'}
            </button>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="mb-3 flex items-center gap-2 text-[#1D4A6D] dark:text-sky-400">
              <CalendarCheck className="h-5 w-5" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {isAr ? 'ملخص الخدمة الحالية' : 'Current Service Summary'}
              </h3>
            </div>
            <dl className="space-y-2.5 text-xs">
              <div className="flex justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
                <dt className="text-slate-500">{isAr ? 'تاريخ التعيين' : 'Hire Date'}</dt>
                <dd className="font-mono font-bold">{profile.hireDate}</dd>
              </div>
              <div className="flex justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
                <dt className="text-slate-500">{isAr ? 'مدة الخدمة التقريبية' : 'Tenure'}</dt>
                <dd className="font-bold text-[#1D4A6D] dark:text-sky-400">
                  {isAr ? '10 سنوات و3 أشهر' : '10 Years, 3 Months'}
                </dd>
              </div>
              <div className="flex justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
                <dt className="text-slate-500">{isAr ? 'رصيد الإجازات القابل للتعويض' : 'Encashable Leave'}</dt>
                <dd className="font-bold">
                  {annualRemaining} {isAr ? 'يوماً' : 'Days'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="mb-3 flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {isAr ? 'قائمة إخلاء الطرف المتوقعة' : 'Expected Clearance Checklist'}
              </h3>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              {clearanceSteps.map((st, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span>{isAr ? st.ar : st.en}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
