import React from 'react';
import {
  Globe,
  Moon,
  Sun,
  Eye,
  RotateCcw,
  BellRing,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import type { AccessibilityMode } from '../types/hrss';

export const PreferencesPage: React.FC = () => {
  const { preferences, updatePreferences, resetDemoData } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
          {isAr ? 'التفضيلات وإمكانية الوصول' : 'Preferences & Accessibility'}
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          {isAr
            ? 'تخصيص اللغة، الوضع الليلي، خيارات إمكانية الوصول، وقنوات التنبيهات'
            : 'Customize language, dark mode, accessibility options & notification channels'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Appearance & Language */}
        <section className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {isAr ? 'اللغة والمظهر' : 'Language & Appearance'}
          </h2>

          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
              <Globe className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
              {isAr ? 'لغة الواجهة واتجاه النص' : 'Interface Language & Direction'}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => updatePreferences({ language: 'ar' })}
                className={`rounded-xl border p-3 text-sm font-bold transition ${
                  preferences.language === 'ar'
                    ? 'border-[#1D4A6D] bg-blue-50 text-[#102A43] dark:border-sky-400 dark:bg-sky-900/30 dark:text-sky-200'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                العربية (RTL)
              </button>
              <button
                onClick={() => updatePreferences({ language: 'en' })}
                className={`rounded-xl border p-3 text-sm font-bold transition ${
                  preferences.language === 'en'
                    ? 'border-[#1D4A6D] bg-blue-50 text-[#102A43] dark:border-sky-400 dark:bg-sky-900/30 dark:text-sky-200'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                English (LTR)
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
              {preferences.theme === 'dark' ? (
                <Moon className="h-4 w-4 text-sky-400" />
              ) : (
                <Sun className="h-4 w-4 text-amber-500" />
              )}
              {isAr ? 'سمة الألوان' : 'Color Theme'}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => updatePreferences({ theme: 'light' })}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-bold transition ${
                  preferences.theme === 'light'
                    ? 'border-[#1D4A6D] bg-blue-50 text-[#102A43]'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <Sun className="h-4 w-4" />
                {isAr ? 'الوضع النهاري' : 'Light Mode'}
              </button>
              <button
                onClick={() => updatePreferences({ theme: 'dark' })}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-bold transition ${
                  preferences.theme === 'dark'
                    ? 'border-sky-400 bg-sky-900/40 text-sky-200'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <Moon className="h-4 w-4" />
                {isAr ? 'الوضع الليلي' : 'Dark Mode'}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
              <Eye className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
              {isAr ? 'وضع إمكانية الوصول' : 'Accessibility Mode'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'standard', ar: 'قياسي', en: 'Standard' },
                  { id: 'large-text', ar: 'خط كبير', en: 'Large Text' },
                  { id: 'high-contrast', ar: 'تباين عالٍ', en: 'High Contrast' },
                ] as { id: AccessibilityMode; ar: string; en: string }[]
              ).map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => updatePreferences({ accessibility: mode.id })}
                  className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                    preferences.accessibility === mode.id
                      ? 'border-[#1D4A6D] bg-blue-50 text-[#102A43] dark:border-sky-400 dark:bg-sky-900/30 dark:text-sky-200'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {isAr ? mode.ar : mode.en}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Notifications & Reset */}
        <section className="flex flex-col justify-between space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <BellRing className="h-4 w-4 text-[#1D4A6D] dark:text-sky-400" />
              {isAr ? 'قنوات التنبيهات' : 'Notification Channels'}
            </h2>
            <div className="space-y-2.5 text-xs">
              <label className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
                <span className="font-semibold">
                  {isAr ? 'إشعارات البريد الإلكتروني المؤسسي' : 'Organization Email Alerts'}
                </span>
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications}
                  onChange={(e) => updatePreferences({ emailNotifications: e.target.checked })}
                  className="rounded text-[#1D4A6D]"
                />
              </label>
              <label className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
                <span className="font-semibold">
                  {isAr ? 'الرسائل النصية القصيرة (SMS)' : 'SMS Alerts for Approvals & Payslips'}
                </span>
                <input
                  type="checkbox"
                  checked={preferences.smsNotifications}
                  onChange={(e) => updatePreferences({ smsNotifications: e.target.checked })}
                  className="rounded text-[#1D4A6D]"
                />
              </label>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              onClick={resetDemoData}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 sm:w-auto"
            >
              <RotateCcw className="h-4 w-4" />
              {isAr ? 'إعادة ضبط البيانات التجريبية' : 'Reset Demo Data'}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
