import React, { useState } from 'react';
import { CreditCard, Upload, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useMawrid } from '../context/MawridContext';

export const NationalIdPage: React.FC = () => {
  const { profile, preferences, submitNationalIdRenewal } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';

  const [newIssueDate, setNewIssueDate] = useState('2026-12-15');
  const [newExpiryDate, setNewExpiryDate] = useState('2031-12-14');
  const [attachment, setAttachment] = useState('oman-civil-id-demo-scan.pdf');

  const daysRemaining = Math.max(
    0,
    Math.ceil(
      (new Date(profile.nationalIdExpiryDate).getTime() - new Date('2026-12-15').getTime()) /
        (1000 * 60 * 60 * 24)
    )
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitNationalIdRenewal(newIssueDate, newExpiryDate, attachment || 'civil-id-scan.pdf');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {isAr
            ? 'تحديث تاريخ انتهاء البطاقة المدنية (Update National ID Expiry Date)'
            : 'Update National ID Expiry Date'}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {isAr
            ? 'نسخة مطوّرة من خدمة XX National ID Update مع بطاقة مرئية وتنبيه استباقي قبل الانتهاء'
            : 'Modernized XX National ID Update service with visual Civil ID preview & proactive expiry alerts'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Visual Omani Civil ID Mock Card */}
        <div className="space-y-4 lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B4F4A] via-[#0F6B64] to-[#062C29] p-6 text-white shadow-xl oman-pattern">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  {isAr ? 'سلطنة عُمان — البطاقة الشخصية (نموذج تجريبي)' : 'Sultanate of Oman — Civil ID (Demo)'}
                </p>
                <p className="mt-0.5 text-xs text-teal-100/80">
                  {isAr ? 'شرطة عُمان السلطانية (بيانات وهمية)' : 'Synthetic Development Card'}
                </p>
              </div>
              <CreditCard className="h-7 w-7 text-amber-300" />
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-lg font-extrabold text-amber-200">
                {isAr ? 'س ح' : 'SA'}
              </div>
              <div>
                <p className="text-base font-bold">{profile.fullNameAr}</p>
                <p className="text-xs text-teal-100/85">{profile.fullNameEn}</p>
                <p className="mt-1 font-mono text-sm font-bold tracking-wider text-amber-300">
                  {profile.nationalId}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/15 pt-4 text-xs">
              <div>
                <span className="block text-[10px] text-teal-200/70">
                  {isAr ? 'تاريخ الإصدار' : 'Issue Date'}
                </span>
                <span className="font-mono font-semibold">{profile.nationalIdIssueDate}</span>
              </div>
              <div>
                <span className="block text-[10px] text-teal-200/70">
                  {isAr ? 'تاريخ الانتهاء' : 'Expiry Date'}
                </span>
                <span className="font-mono font-bold text-amber-300">
                  {profile.nationalIdExpiryDate}
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-teal-200/70">
                  {isAr ? 'الجنسية' : 'Nationality'}
                </span>
                <span className="font-semibold">
                  {isAr ? profile.nationalityAr : profile.nationalityEn}
                </span>
              </div>
            </div>
          </div>

          {/* Countdown Status Banner */}
          <div
            className={`flex items-start gap-3 rounded-2xl border p-4 text-xs ${
              daysRemaining <= 60
                ? 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200'
                : 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200'
            }`}
          >
            {daysRemaining <= 60 ? (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            )}
            <div>
              <p className="font-bold">
                {daysRemaining <= 60
                  ? isAr
                    ? `تنبيه: متبقي ${daysRemaining} يوماً فقط على انتهاء البطاقة`
                    : `Warning: Only ${daysRemaining} days left until expiry`
                  : isAr
                    ? `البطاقة سارية المفعول (${daysRemaining} يوماً متبقياً)`
                    : `Civil ID is valid (${daysRemaining} days remaining)`}
              </p>
              <p className="mt-1 opacity-85">
                {isAr
                  ? 'بعد تجديد البطاقة، أدخل التاريخ الجديد وأرفق نسخة الوجهين لتحديث سجلك تلقائياً.'
                  : 'Once renewed, submit the new issue and expiry dates along with a clear scan.'}
              </p>
            </div>
          </div>
        </div>

        {/* Renewal Submission Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-teal-600" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {isAr ? 'نموذج تحديث بيانات البطاقة المجددة' : 'Submit Renewed National ID Details'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold">
                {isAr ? 'تاريخ الإصدار الجديد' : 'New Issue Date'}
              </label>
              <input
                required
                type="date"
                value={newIssueDate}
                onChange={(e) => setNewIssueDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold">
                {isAr ? 'تاريخ الانتهاء الجديد' : 'New Expiry Date'}
              </label>
              <input
                required
                type="date"
                value={newExpiryDate}
                onChange={(e) => setNewExpiryDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold">
              {isAr ? 'نسخة البطاقة المدنية (الوجه الأمامي والخلفي)' : 'Civil ID Scan (Front & Back)'}
            </label>
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-teal-500 hover:bg-teal-50/30 dark:border-slate-700 dark:bg-slate-800/50">
              <Upload className="h-6 w-6 text-teal-600" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {attachment
                  ? `${isAr ? 'الملف المختار:' : 'Selected:'} ${attachment}`
                  : isAr
                    ? 'اسحب الملف أو اضغط للاختيار (PDF / JPG)'
                    : 'Drop scan or click to browse (PDF / JPG)'}
              </span>
              <span className="text-[11px] text-slate-400">
                {isAr ? 'محاكاة محلية — لا يتم رفع أي ملف حقيقي' : 'Local demo simulation only'}
              </span>
              <input
                type="file"
                className="hidden"
                onChange={(e) => setAttachment(e.target.files?.[0]?.name ?? attachment)}
              />
            </label>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="rounded-xl bg-teal-700 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800"
            >
              {isAr ? 'تحديث التاريخ وإرسال للمراجعة' : 'Submit Expiry Date Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
