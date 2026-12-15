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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {isAr ? 'دليل استخدام مورد (Mawred Guide SS)' : 'Mawred Self-Service Guide'}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {isAr
            ? 'الشروحات التفاعلية للأقسام الأربعة الرسمية بالإضافة لمقارنة التطويرات بين مورد القديم ومورد 2.0'
            : 'Interactive documentation for all 4 official Mawred guides plus Legacy Oracle EBS vs. Mawrid 2.0 comparison'}
        </p>
      </div>

      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('guides')}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-bold transition ${
            activeTab === 'guides'
              ? 'border-teal-700 text-teal-800 dark:border-teal-400 dark:text-teal-300'
              : 'border-transparent text-slate-500'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          {isAr ? 'أدلة الخدمة الذاتية (4 أدلة)' : 'Self-Service Guides (4)'}
        </button>
        <button
          onClick={() => setActiveTab('comparison')}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-bold transition ${
            activeTab === 'comparison'
              ? 'border-teal-700 text-teal-800 dark:border-teal-400 dark:text-teal-300'
              : 'border-transparent text-slate-500'
          }`}
        >
          <Sparkles className="h-4 w-4 text-amber-500" />
          {isAr ? 'مقارنة: النظام القديم vs مورد 2.0' : 'Legacy Oracle EBS vs. Mawrid 2.0'}
        </button>
      </div>

      {activeTab === 'guides' ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {MAWRED_GUIDES.map((g) => {
            const Icon = guideIcons[g.icon] ?? BookOpen;
            const steps = isAr ? g.stepsAr : g.stepsEn;
            return (
              <div
                key={g.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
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
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-700 text-[10px] font-bold text-white">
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
              <h3 className="mb-3 text-sm font-extrabold text-teal-800 dark:text-teal-300">
                {isAr ? row.areaAr : row.areaEn}
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-rose-200/70 bg-rose-50/50 p-3.5 text-xs text-rose-950 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-200">
                  <div className="mb-1.5 flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-400">
                    <XCircle className="h-4 w-4" />
                    {isAr ? 'النظام القديم (Oracle EBS R12)' : 'Legacy Oracle EBS R12'}
                  </div>
                  <p className="leading-relaxed">{isAr ? row.legacyAr : row.legacyEn}</p>
                </div>

                <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/50 p-3.5 text-xs text-emerald-950 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-200">
                  <div className="mb-1.5 flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400">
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
