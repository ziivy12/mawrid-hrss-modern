import React, { useState } from 'react';
import {
  BookOpen,
  CalendarClock,
  UserCircle,
  Bell,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import { LEGACY_VS_MODERN, MAWRED_GUIDES } from '../data/mockData';

const guideIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  calendar: CalendarClock,
  user: UserCircle,
  bell: Bell,
  shield: ShieldCheck,
};

export const GuidePage: React.FC = () => {
  const { preferences } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';

  const [activeTab, setActiveTab] = useState<'guides' | 'comparison'>('guides');

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
          {isAr ? 'دليل استخدام مورد' : 'Mawred Self-Service Guide'}
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          {isAr
            ? 'الشروحات التفاعلية للأقسام الأربعة الرسمية بالإضافة لمقارنة النظام المطور بالقديم'
            : 'Interactive documentation for all 4 official Mawred guides plus Legacy vs. Mawrid 2.0 comparison'}
        </p>
      </div>

      {/* Clean Segmented Tabs */}
      <div className="grid grid-cols-2 rounded-2xl bg-slate-200/75 p-1 dark:bg-slate-800/80 sm:inline-grid sm:w-auto">
        <button
          onClick={() => setActiveTab('guides')}
          className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
            activeTab === 'guides'
              ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>{isAr ? 'أدلة الخدمة الذاتية' : 'Self-Service Guides'}</span>
        </button>
        <button
          onClick={() => setActiveTab('comparison')}
          className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
            activeTab === 'comparison'
              ? 'bg-white text-[#1D4A6D] shadow-xs dark:bg-slate-900 dark:text-sky-300'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Sparkles className="h-4 w-4 shrink-0 text-sky-500" />
          <span>{isAr ? 'القديم مقابل المطوّر' : 'Legacy vs. Modern'}</span>
        </button>
      </div>

      {activeTab === 'guides' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MAWRED_GUIDES.map((g) => {
            const Icon = guideIcons[g.icon] ?? BookOpen;
            const steps = isAr ? g.stepsAr : g.stepsEn;
            return (
              <div
                key={g.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1D4A6D] dark:bg-sky-500/15 dark:text-sky-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                      {isAr ? g.titleAr : g.titleEn}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {isAr ? g.summaryAr : g.summaryEn}
                    </p>
                  </div>
                </div>
                <ol className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  {steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1D4A6D] text-[10px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {LEGACY_VS_MODERN.map((row, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="mb-3 text-sm font-extrabold text-[#1D4A6D] dark:text-sky-300">
                {isAr ? row.areaAr : row.areaEn}
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-rose-200/70 bg-rose-50/50 p-3.5 text-xs text-rose-950 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-200">
                  <div className="mb-1.5 flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-400">
                    <XCircle className="h-4 w-4" />
                    {isAr ? 'النظام القديم (Oracle EBS)' : 'Legacy Oracle EBS R12'}
                  </div>
                  <p className="leading-relaxed">{isAr ? row.legacyAr : row.legacyEn}</p>
                </div>

                <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3.5 text-xs text-blue-950 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-100">
                  <div className="mb-1.5 flex items-center gap-1.5 font-bold text-[#1D4A6D] dark:text-sky-300">
                    <CheckCircle2 className="h-4 w-4" />
                    {isAr ? 'مورد 2.0 (النسخة المطوّرة)' : 'Mawrid 2.0 (Modernized)'}
                  </div>
                  <p className="leading-relaxed">{isAr ? row.modernAr : row.modernEn}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
