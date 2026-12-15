import React, { useState } from 'react';
import {
  ShieldCheck,
  Smartphone,
  KeyRound,
  Globe,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  User,
  AlertCircle,
  CopyCheck,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import type { AccessibilityMode } from '../types/hrss';

export const LoginScreen: React.FC = () => {
  const { preferences, updatePreferences, loginDemo } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';

  const [authTab, setAuthTab] = useState<'credentials' | 'pki'>('credentials');
  const [username, setUsername] = useState('12345678');
  const [password, setPassword] = useState('12345678');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginDemo(username, password);
    if (!ok) {
      setErrorMsg(
        isAr
          ? 'بيانات الدخول غير صحيحة. استخدم 12345678 لاسم المستخدم و12345678 لكلمة المرور.'
          : 'Invalid demo credentials. Please use 12345678 for both username and password.'
      );
    } else {
      setErrorMsg('');
    }
  };

  const fillDefaults = () => {
    setUsername('12345678');
    setPassword('12345678');
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 dark:bg-slate-950 lg:grid lg:grid-cols-12">
      {/* Compact Mobile Header / Full Desktop Brand Panel */}
      <div className="mawrid-hero-bg flex flex-col justify-between overflow-hidden px-5 py-6 text-white sm:p-10 lg:col-span-6 lg:p-14">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-300/40 bg-white/10 shadow-lg backdrop-blur-md">
              <span className="text-xl font-extrabold tracking-tight text-sky-200">M</span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-extrabold tracking-tight sm:text-xl">
                  {isAr ? 'مورد 2.0' : 'Mawrid 2.0'}
                </h1>
                <span className="rounded-full bg-sky-400/20 px-2 py-0.5 text-[10px] font-semibold text-sky-100 ring-1 ring-sky-300/35">
                  {isAr ? 'نسخة مطوّرة' : 'Modernized'}
                </span>
              </div>
              <p className="truncate text-[11px] text-blue-100/85 sm:text-xs">
                {isAr
                  ? 'الموارد البشرية والرواتب — وزارة العمل (عُمان)'
                  : 'Human Resources & Payroll — Ministry of Labour (Oman)'}
              </p>
            </div>
          </div>

          <button
            onClick={() => updatePreferences({ language: isAr ? 'en' : 'ar' })}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
          >
            <Globe className="h-4 w-4 text-sky-200" />
            {isAr ? 'EN' : 'عربي'}
          </button>
        </div>

        {/* Rich Marketing Copy — Full on Desktop, Concise on Mobile so Login Form sits above the fold */}
        <div className="relative z-10 mt-5 space-y-4 lg:my-0 lg:space-y-6">
          <div className="hidden items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-sky-100 ring-1 ring-white/15 lg:inline-flex">
            <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            {isAr
              ? 'النسخة المطورة لبوابة الخدمة الذاتية للموظف'
              : 'Modernized Oman Employee Self-Service Portal'}
          </div>
          <h2 className="text-xl font-extrabold leading-snug sm:text-2xl lg:text-4xl">
            {isAr
              ? 'بوابة مورد الحديثة للخدمة الذاتية للموظف'
              : 'Modern Mawrid Employee Self-Service Portal'}
          </h2>
          <p className="hidden max-w-lg text-sm leading-relaxed text-blue-100/90 lg:block">
            {isAr
              ? 'إعادة بناء شاملة لواجهة نظام مورد القديم بالهوية الزرقاء الرسمية مع دعم كامل للهواتف: الإجازات، قسيمة الراتب، خطابات الموارد البشرية، تحديث البطاقة المدنية، ومتابعة المعاملات.'
              : 'A complete modernization of legacy Oracle EBS Mawrid HRSS in official Mawrid Blue — covering Leaves, Payslips, HR Letters, National ID updates, Worklist, and live Transaction Monitoring.'}
          </p>

          <div className="hidden grid-cols-2 gap-2.5 pt-1 lg:grid">
            {[
              isAr ? '19 نوع إجازة رسمية مع حساب تلقائي' : 'All 19 Official Omani Leave Types',
              isAr ? 'كشوفات رواتب تفاعلية بالريال العُماني' : 'Interactive OMR Payslips & Charts',
              isAr ? 'توافق كامل مع الجوال والعربية RTL' : 'Mobile-First Bilingual RTL & LTR',
              isAr ? 'بيانات وهمية 100% للتطوير فقط' : '100% Synthetic Sandbox Data Only',
            ].map((feat, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 rounded-xl bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white ring-1 ring-white/15"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-300" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 hidden border-t border-white/15 pt-4 text-xs text-blue-100/80 lg:block">
          {isAr
            ? 'بيئة تطوير مفتوحة المصدر — جميع البيانات وهمية بالكامل ولا تتصل بأي خادم حكومي.'
            : 'Open-source showcase — 100% synthetic mock data; not connected to any live government server.'}
        </div>
      </div>

      {/* Login Form Panel */}
      <div className="flex flex-col justify-center px-4 py-6 sm:p-10 lg:col-span-6 lg:p-16">
        <div className="mx-auto w-full max-w-md space-y-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none dark:lg:bg-transparent">
          {/* Demo Credentials Helper Card */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/90 p-3.5 text-xs text-[#102A43] dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
                <div>
                  <p className="font-bold">
                    {isAr ? 'بيانات الدخول الافتراضية للتجربة:' : 'Default Demo Credentials:'}
                  </p>
                  <p className="mt-1 font-mono text-[12px]">
                    {isAr ? 'المستخدم:' : 'User:'} <strong>12345678</strong> •{' '}
                    {isAr ? 'المرور:' : 'Pass:'} <strong>12345678</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={fillDefaults}
                title={isAr ? 'تعبئة تلقائية' : 'Auto-fill'}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#1D4A6D] shadow-xs hover:bg-blue-100 dark:bg-slate-800 dark:text-sky-300"
              >
                <CopyCheck className="h-3.5 w-3.5" />
                <span>{isAr ? 'تعبئة' : 'Fill'}</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
              {isAr ? 'تسجيل الدخول إلى مورد' : 'Sign in to Mawrid'}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              {isAr
                ? 'أدخل الرقم الوظيفي وكلمة المرور للدخول إلى النسخة التجريبية'
                : 'Enter your demo employee credentials to access the portal'}
            </p>
          </div>

          {/* Auth Tabs */}
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setAuthTab('credentials')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-bold transition ${
                authTab === 'credentials'
                  ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              {isAr ? 'الرقم الوظيفي' : 'Employee ID'}
            </button>
            <button
              type="button"
              onClick={() => setAuthTab('pki')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-bold transition ${
                authTab === 'pki'
                  ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              {isAr ? 'التصديق الإلكتروني' : 'Mobile PKI'}
            </button>
          </div>

          {authTab === 'credentials' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {isAr ? 'اسم المستخدم / الرقم الوظيفي' : 'User Name / Employee ID'}
                </label>
                <div className="relative">
                  <input
                    required
                    type="text"
                    dir="ltr"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="12345678"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm text-slate-900 outline-none transition focus:border-[#1D4A6D] focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <User className="pointer-events-none absolute top-3 h-4 w-4 text-slate-400 right-3.5" />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {isAr ? 'كلمة المرور' : 'Password'}
                </label>
                <div className="relative">
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    dir="ltr"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="12345678"
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-4 pr-11 font-mono text-sm text-slate-900 outline-none transition focus:border-[#1D4A6D] focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Eye className="h-3.5 w-3.5 text-[#1D4A6D] dark:text-sky-400" />
                  {isAr ? 'خيارات إمكانية الوصول' : 'Accessibility Preference'}
                </label>
                <select
                  value={preferences.accessibility}
                  onChange={(e) => updatePreferences({ accessibility: e.target.value as AccessibilityMode })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#1D4A6D] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="standard">{isAr ? 'الوضع القياسي' : 'Standard'}</option>
                  <option value="large-text">{isAr ? 'خط كبير لقراءة أوضح' : 'Large Text Optimized'}</option>
                  <option value="high-contrast">{isAr ? 'تباين عالٍ' : 'High Contrast'}</option>
                </select>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4A6D] px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-950/15 transition hover:bg-[#153A57] active:scale-[0.99]"
              >
                <span>{isAr ? 'تسجيل الدخول' : 'Sign In'}</span>
                {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </button>
            </form>
          ) : (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-center dark:border-slate-800 dark:bg-slate-800/50">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100/80 text-[#1D4A6D] dark:bg-sky-900/40 dark:text-sky-300">
                <Smartphone className="h-7 w-7" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {isAr ? 'التصديق الإلكتروني عبر الهاتف (PKI)' : 'Oman Mobile PKI Authentication'}
              </h4>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'محاكاة لتسجيل الدخول الآمن بالبطاقة المدنية أو شريحة الهاتف المدعومة بالتصديق الإلكتروني.'
                  : 'Simulated secure login using Omani Civil ID / Mobile PKI digital certificate.'}
              </p>
              <button
                type="button"
                onClick={() => loginDemo()}
                className="w-full rounded-xl bg-[#1D4A6D] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#153A57]"
              >
                {isAr ? 'محاكاة التحقق والدخول الفوري' : 'Simulate PKI Verification & Enter'}
              </button>
            </div>
          )}

          <p className="text-center text-[11px] text-slate-400">
            {isAr
              ? 'نسخة تطويرية تجريبية ببيانات وهمية 100% — لا تدخل بياناتك الحقيقية'
              : '100% Synthetic Development Demo — Never enter real credentials'}
          </p>
        </div>
      </div>
    </div>
  );
};
