import React, { useState } from 'react';
import {
  ShieldCheck,
  Smartphone,
  KeyRound,
  Globe,
  Eye,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import type { AccessibilityMode } from '../types/hrss';

export const LoginScreen: React.FC = () => {
  const { preferences, updatePreferences, loginDemo } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';
  const [authTab, setAuthTab] = useState<'credentials' | 'pki'>('credentials');
  const [username, setUsername] = useState('OM-2026-0842');
  const [password, setPassword] = useState('••••••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginDemo();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 lg:grid lg:grid-cols-12">
      {/* Brand Panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#073B37] via-[#0B4F4A] to-[#0F6B64] p-8 text-white oman-pattern lg:col-span-6 lg:p-14">
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/40 bg-white/10 shadow-lg backdrop-blur-md">
              <span className="text-xl font-extrabold tracking-tight text-amber-300">M</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight">{isAr ? 'مورد 2.0' : 'Mawrid 2.0'}</h1>
                <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200 ring-1 ring-amber-300/30">
                  {isAr ? 'نسخة مطوّرة' : 'Modernized'}
                </span>
              </div>
              <p className="text-xs text-teal-100/80">
                {isAr
                  ? 'الموارد البشرية والرواتب — وزارة العمل (سلطنة عُمان)'
                  : 'Human Resources & Payroll — Ministry of Labour (Oman)'}
              </p>
            </div>
          </div>

          <button
            onClick={() => updatePreferences({ language: isAr ? 'en' : 'ar' })}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-xs transition hover:bg-white/20"
          >
            <Globe className="h-4 w-4 text-amber-300" />
            {isAr ? 'English' : 'العربية'}
          </button>
        </div>

        <div className="relative z-10 my-10 space-y-6 lg:my-0">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-amber-200 ring-1 ring-white/15">
            <Sparkles className="h-3.5 w-3.5" />
            {isAr ? 'تصميم مستلهم من التحول الرقمي لرؤية عُمان 2040' : 'Inspired by Oman Vision 2040 Digital Transformation'}
          </div>
          <h2 className="text-3xl font-extrabold leading-tight lg:text-4xl">
            {isAr
              ? 'تجربة خدمة ذاتية حديثة، سريعة، وآمنة بالكامل للموظف'
              : 'A Modern, Fast & Accessible Employee Self-Service Experience'}
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-teal-100/85">
            {isAr
              ? 'إعادة بناء شاملة لواجهة نظام مورد القديم (Oracle EBS) بتصميم عصري متجاوب يغطي جميع الخدمات: الإجازات، قسيمة الراتب، خطابات الموارد البشرية، تحديث البطاقة المدنية، ومتابعة المعاملات.'
              : 'A complete ground-up modernization of legacy Oracle EBS Mawrid HRSS covering Leaves, Payslips, HR Letters, National ID updates, Worklist, and live Transaction Monitoring.'}
          </p>

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
            {[
              isAr ? '19 نوع إجازة رسمية مع حساب تلقائي' : 'All 19 Official Omani Leave Types',
              isAr ? 'كشوفات رواتب تفاعلية بالريال العُماني' : 'Interactive OMR Payslips & Charts',
              isAr ? 'دعم كامل للعربية RTL والإنجليزية LTR' : 'Native Bilingual Arabic RTL & English',
              isAr ? 'بيانات وهمية 100% للتطوير فقط' : '100% Synthetic Sandbox Data Only',
            ].map((feat, i) => (
              <div key={i} className="flex items-center gap-2.5 rounded-xl bg-white/8 px-3.5 py-2.5 text-xs font-medium text-teal-50 ring-1 ring-white/10">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-teal-100/75">
          <span>
            {isAr
              ? 'ملاحظة: هذه بيئة تطوير مفتوحة المصدر ولا تتصل بالخوادم الحكومية الحقيقية.'
              : 'Disclaimer: Independent open-source modernization demo; not connected to live government servers.'}
          </span>
        </div>
      </div>

      {/* Login Form Panel */}
      <div className="flex flex-col justify-center p-6 sm:p-12 lg:col-span-6 lg:p-16">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <p className="leading-relaxed">
                {isAr
                  ? 'بيئة تجريبية ببيانات وهمية بالكامل — لا تدخل أي بيانات دخول حقيقية. اضغط "دخول سريع للنسخة التجريبية" للاستعراض الفوري.'
                  : '100% Synthetic Sandbox — Do not enter real credentials. Click "Instant Demo Sign-In" below to explore.'}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {isAr ? 'تسجيل الدخول إلى مورد' : 'Sign in to Mawrid'}
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {isAr ? 'البديل الحديث لشاشة AppsLocalLogin.jsp القديمة' : 'Modern replacement for legacy AppsLocalLogin.jsp'}
            </p>
          </div>

          {/* Auth Tabs */}
          <div className="grid grid-cols-2 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800/80">
            <button
              type="button"
              onClick={() => setAuthTab('credentials')}
              className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition ${
                authTab === 'credentials'
                  ? 'bg-white text-teal-800 shadow-xs dark:bg-slate-900 dark:text-teal-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              {isAr ? 'الرقم الوظيفي' : 'Employee ID'}
            </button>
            <button
              type="button"
              onClick={() => setAuthTab('pki')}
              className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition ${
                authTab === 'pki'
                  ? 'bg-white text-teal-800 shadow-xs dark:bg-slate-900 dark:text-teal-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              {isAr ? 'التصديق الإلكتروني PKI' : 'Mobile PKI / Civil ID'}
            </button>
          </div>

          {authTab === 'credentials' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'اسم المستخدم / الرقم الوظيفي (وهمي)' : 'User Name / Demo Employee ID'}
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'كلمة المرور (تجريبية)' : 'Password (Demo)'}
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <Lock className="pointer-events-none absolute top-3 h-4 w-4 text-slate-400 ltr:right-3.5 rtl:left-3.5" />
                </div>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <Eye className="h-3.5 w-3.5 text-teal-600" />
                  {isAr ? 'خيارات إمكانية الوصول (Accessibility)' : 'Accessibility Preference'}
                </label>
                <select
                  value={preferences.accessibility}
                  onChange={(e) => updatePreferences({ accessibility: e.target.value as AccessibilityMode })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <option value="standard">{isAr ? 'الوضع القياسي (Standard)' : 'Standard'}</option>
                  <option value="large-text">{isAr ? 'خط كبير لقراءة أوضح (Large Text)' : 'Large Text Optimized'}</option>
                  <option value="high-contrast">{isAr ? 'تباين عالٍ (High Contrast)' : 'High Contrast'}</option>
                </select>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-md shadow-teal-900/15 transition hover:bg-teal-800 active:scale-[0.99]"
              >
                <span>{isAr ? 'دخول سريع للنسخة التجريبية' : 'Instant Demo Sign-In'}</span>
                {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </button>
            </form>
          ) : (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 text-center dark:border-slate-800 dark:bg-slate-900">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300">
                <Smartphone className="h-7 w-7" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {isAr ? 'التصديق الإلكتروني عبر الهاتف (Mobile PKI)' : 'Oman Mobile PKI Authentication'}
              </h4>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'محاكاة لتسجيل الدخول الآمن بالبطاقة المدنية أو شريحة الهاتف المدعومة بخدمة التصديق الإلكتروني.'
                  : 'Simulated secure login using Omani Civil ID / Mobile PKI digital certificate.'}
              </p>
              <button
                type="button"
                onClick={loginDemo}
                className="w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800"
              >
                {isAr ? 'محاكاة التحقق والدخول الفوري' : 'Simulate PKI Verification & Enter'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
