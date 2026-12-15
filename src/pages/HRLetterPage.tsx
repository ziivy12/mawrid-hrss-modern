import React, { useState } from 'react';
import { FileBadge2, Printer, CheckCircle2, QrCode, History, Sparkles } from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import { formatOMR } from '../i18n/translations';
import { StatusBadge } from '../components/StatusBadge';
import type { HRLetterType } from '../types/hrss';

const LETTER_TYPES: { id: HRLetterType; ar: string; en: string }[] = [
  { id: 'salary_certificate', ar: 'شهادة راتب مفصّلة', en: 'Detailed Salary Certificate' },
  { id: 'bank_transfer', ar: 'خطاب تحويل راتب للبنك', en: 'Bank Salary Transfer Letter' },
  { id: 'employment_verification', ar: 'شهادة إثبات عمل وخبرة', en: 'Employment Verification Letter' },
  { id: 'embassy_letter', ar: 'خطاب سفارة / تأشيرة سفر', en: 'Embassy / Visa Support Letter' },
  { id: 'to_whom_it_may_concern', ar: 'شهادة لمن يهمه الأمر', en: 'To Whom It May Concern' },
];

const RECIPIENT_PRESETS = [
  { ar: 'بنك مسقط — الإدارة الرئيسية', en: 'Bank Muscat — Head Office' },
  { ar: 'البنك الوطني العُماني', en: 'National Bank of Oman (NBO)' },
  { ar: 'بنك ظفار', en: 'Bank Dhofar' },
  { ar: 'من يهمه الأمر', en: 'To Whom It May Concern' },
  { ar: 'سفارة المملكة المتحدة — مسقط', en: 'Embassy of the United Kingdom — Muscat' },
];

export const HRLetterPage: React.FC = () => {
  const { profile, payslips, hrLetters, preferences, createHRLetter } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';
  const latestPay = payslips[0];

  const [type, setType] = useState<HRLetterType>('salary_certificate');
  const [addressedToAr, setAddressedToAr] = useState(RECIPIENT_PRESETS[0].ar);
  const [addressedToEn, setAddressedToEn] = useState(RECIPIENT_PRESETS[0].en);
  const [letterLang, setLetterLang] = useState<'ar' | 'en' | 'bilingual'>('bilingual');
  const [includeSalary, setIncludeSalary] = useState(true);
  const [activeRef, setActiveRef] = useState(hrLetters[0]?.referenceNo ?? 'MOL-HRL-2026-DEMO');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createHRLetter({
      type,
      addressedToAr,
      addressedToEn,
      language: letterLang,
      includeSalary,
    });
    setActiveRef(created.referenceNo);
  };

  const currentTypeObj = LETTER_TYPES.find((t) => t.id === type) ?? LETTER_TYPES[0];

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {isAr ? 'خطابات الموارد البشرية (Oman HR Letter)' : 'Oman HR Letter Studio'}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {isAr
              ? 'إصدار ومعاينة فورية لشهادات الراتب والخبرة وخطابات البنوك والسفارات مع رمز تحقق تجريبي'
              : 'Instant live preview and issuance for salary certificates, bank letters & embassy verification'}
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-teal-800"
        >
          <Printer className="h-4 w-4" />
          {isAr ? 'طباعة المعاينة الحالية (PDF)' : 'Print Current Letter (PDF)'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form Builder */}
        <form
          onSubmit={handleGenerate}
          className="no-print space-y-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-5"
        >
          <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
            <Sparkles className="h-4 w-4" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {isAr ? 'تخصيص الخطاب' : 'Configure Letter'}
            </h2>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">
              {isAr ? 'نوع الخطاب' : 'Letter Type'}
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as HRLetterType)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              {LETTER_TYPES.map((lt) => (
                <option key={lt.id} value={lt.id}>
                  {isAr ? lt.ar : lt.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold">
              {isAr ? 'اختيار سريع للجهة الموجه إليها' : 'Quick Recipient Presets'}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {RECIPIENT_PRESETS.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setAddressedToAr(p.ar);
                    setAddressedToEn(p.en);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-teal-500 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {isAr ? p.ar : p.en}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">
              {isAr ? 'موجه إلى (بالعربية)' : 'Addressed To (Arabic)'}
            </label>
            <input
              required
              value={addressedToAr}
              onChange={(e) => setAddressedToAr(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">
              {isAr ? 'موجه إلى (بالإنجليزية)' : 'Addressed To (English)'}
            </label>
            <input
              required
              dir="ltr"
              value={addressedToEn}
              onChange={(e) => setAddressedToEn(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">
              {isAr ? 'لغة المستند' : 'Document Language'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['ar', 'en', 'bilingual'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLetterLang(l)}
                  className={`rounded-xl border py-2 text-xs font-bold transition ${
                    letterLang === l
                      ? 'border-teal-600 bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300'
                      : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {l === 'ar'
                    ? isAr
                      ? 'العربية'
                      : 'Arabic'
                    : l === 'en'
                      ? isAr
                        ? 'الإنجليزية'
                        : 'English'
                      : isAr
                        ? 'ثنائي اللغة'
                        : 'Bilingual'}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <input
              type="checkbox"
              checked={includeSalary}
              onChange={(e) => setIncludeSalary(e.target.checked)}
              className="rounded border-slate-300 text-teal-600"
            />
            {isAr ? 'تضمين تفاصيل الراتب والبدلات في الخطاب' : 'Include monthly salary & allowance breakdown'}
          </label>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-800"
          >
            <FileBadge2 className="h-4 w-4" />
            {isAr ? 'إصدار وحفظ الخطاب في السجل' : 'Issue & Save Letter'}
          </button>
        </form>

        {/* Live Printable Letter Preview */}
        <div className="print-card relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 text-slate-900 shadow-sm dark:border-slate-700 lg:col-span-7">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045]">
            <span className="-rotate-12 text-5xl font-black tracking-widest text-teal-900">
              DEMO — نموذج تجريبي
            </span>
          </div>

          {/* Official-style Letterhead */}
          <div className="relative z-10 flex items-center justify-between border-b-2 border-teal-800 pb-4">
            <div className="text-start">
              <p className="text-xs font-bold text-teal-900">سلطنة عُمان</p>
              <p className="text-sm font-extrabold text-slate-900">وزارة العمل — نظام مورد 2.0</p>
              <p className="text-[11px] text-amber-700">نموذج تطويري ببيانات وهمية</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-900 text-lg font-extrabold text-amber-300">
              M
            </div>
            <div className="text-end" dir="ltr">
              <p className="text-xs font-bold text-teal-900">Sultanate of Oman</p>
              <p className="text-sm font-extrabold text-slate-900">Ministry of Labour — Mawrid 2.0</p>
              <p className="text-[11px] text-amber-700">Synthetic Development Demo</p>
            </div>
          </div>

          <div className="relative z-10 mt-4 flex items-center justify-between text-xs text-slate-500">
            <span>
              Ref: <strong className="font-mono text-slate-800">{activeRef}</strong>
            </span>
            <span>Date: 2026-12-15</span>
          </div>

          <div className="relative z-10 my-5 rounded-xl bg-teal-50/70 py-2.5 text-center">
            <h3 className="text-base font-extrabold text-teal-950">
              {letterLang === 'ar'
                ? currentTypeObj.ar
                : letterLang === 'en'
                  ? currentTypeObj.en
                  : `${currentTypeObj.ar} / ${currentTypeObj.en}`}
            </h3>
          </div>

          <div className="relative z-10 space-y-4 text-sm leading-relaxed">
            {(letterLang === 'ar' || letterLang === 'bilingual') && (
              <div dir="rtl" className="space-y-2">
                <p className="font-bold">
                  الفاضل / {addressedToAr} <span className="font-normal">المحترمين،،</span>
                </p>
                <p>
                  تشهد المديرية العامة للموارد البشرية (نموذج تجريبي) بأن الفاضل/{' '}
                  <strong>{profile.fullNameAr}</strong>، حامل الرقم الوظيفي{' '}
                  <span className="font-mono font-bold">{profile.employeeNumber}</span>، يعمل لدينا
                  بوظيفة <strong>{profile.jobTitleAr}</strong> منذ تاريخ{' '}
                  <span className="font-mono">{profile.hireDate}</span> وحتى تاريخه على{' '}
                  <strong>{profile.grade}</strong>.
                </p>
              </div>
            )}

            {(letterLang === 'en' || letterLang === 'bilingual') && (
              <div dir="ltr" className="space-y-2 border-t border-slate-100 pt-3">
                <p className="font-bold">To: {addressedToEn}</p>
                <p>
                  This is to certify (Development Demo) that <strong>{profile.fullNameEn}</strong>{' '}
                  (Employee No. <span className="font-mono font-bold">{profile.employeeNumber}</span>)
                  has been employed as <strong>{profile.jobTitleEn}</strong> since{' '}
                  <span className="font-mono">{profile.hireDate}</span> and remains in active service.
                </p>
              </div>
            )}

            {includeSalary && (
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100 font-bold text-slate-700">
                    <tr>
                      <th className="px-3 py-2 text-start">
                        {isAr ? 'البند (Component)' : 'Salary Component'}
                      </th>
                      <th className="px-3 py-2 text-end">{isAr ? 'المبلغ (ر.ع)' : 'Amount (OMR)'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {latestPay.earnings.map((e) => (
                      <tr key={e.code}>
                        <td className="px-3 py-2">
                          {letterLang === 'en' ? e.labelEn : `${e.labelAr} / ${e.labelEn}`}
                        </td>
                        <td className="px-3 py-2 text-end font-mono font-semibold">
                          {formatOMR(e.amount, lang, preferences.hideSalaryAmounts)}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-teal-50/70 font-bold text-teal-950">
                      <td className="px-3 py-2">
                        {isAr ? 'إجمالي الراتب الشهري (Gross)' : 'Total Gross Salary'}
                      </td>
                      <td className="px-3 py-2 text-end font-mono">
                        {formatOMR(latestPay.grossPay, lang, preferences.hideSalaryAmounts)}
                      </td>
                    </tr>
                    <tr className="bg-emerald-50/70 font-extrabold text-emerald-950">
                      <td className="px-3 py-2">
                        {isAr ? 'صافي الراتب بعد الاستقطاعات (Net)' : 'Net Monthly Salary'}
                      </td>
                      <td className="px-3 py-2 text-end font-mono">
                        {formatOMR(latestPay.netPay, lang, preferences.hideSalaryAmounts)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Digital Verification Footer */}
          <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-slate-300 bg-slate-50 text-teal-900">
                <QrCode className="h-9 w-9" />
              </div>
              <div className="text-[11px] text-slate-500">
                <p className="font-bold text-slate-800">
                  {isAr ? 'ختم التحقق الرقمي (تجريبي)' : 'Digital Verification QR (Demo)'}
                </p>
                <p>Ref: {activeRef}</p>
                <p className="text-amber-700">Non-official synthetic demo preview</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              <span>{isAr ? 'صادر إلكترونياً' : 'Digitally Issued'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* History */}
      <section className="no-print rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center gap-2">
          <History className="h-4 w-4 text-teal-600" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {isAr ? 'سجل الخطابات الصادرة' : 'Issued HR Letters History'}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3 text-start">{isAr ? 'الرقم المرجعي' : 'Reference'}</th>
                <th className="px-4 py-3 text-start">{isAr ? 'نوع الخطاب' : 'Type'}</th>
                <th className="px-4 py-3 text-start">{isAr ? 'الجهة' : 'Addressed To'}</th>
                <th className="px-4 py-3 text-start">{isAr ? 'تاريخ الإصدار' : 'Issued Date'}</th>
                <th className="px-4 py-3 text-start">{isAr ? 'الحالة' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {hrLetters.map((ltr) => {
                const lt = LETTER_TYPES.find((x) => x.id === ltr.type);
                return (
                  <tr
                    key={ltr.id}
                    onClick={() => {
                      setType(ltr.type);
                      setAddressedToAr(ltr.addressedToAr);
                      setAddressedToEn(ltr.addressedToEn);
                      setLetterLang(ltr.language);
                      setIncludeSalary(ltr.includeSalary);
                      setActiveRef(ltr.referenceNo);
                    }}
                    className="cursor-pointer transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-4 py-3 font-mono text-xs font-bold text-teal-700 dark:text-teal-400">
                      {ltr.referenceNo}
                    </td>
                    <td className="px-4 py-3 font-semibold">{isAr ? lt?.ar : lt?.en}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                      {isAr ? ltr.addressedToAr : ltr.addressedToEn}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{ltr.createdAt}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={ltr.status} lang={lang} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
