import React, { useEffect, useMemo, useState } from 'react';
import { Search, ArrowUpLeft, ArrowUpRight, FileText, Bell, Calendar, Layers, X } from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import { navMeta } from '../i18n/translations';
import { MAWRED_GUIDES, OMAN_LEAVE_TYPES } from '../data/mockData';
import type { NavPageId } from '../types/hrss';

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
}

export const CommandSearch: React.FC<CommandSearchProps> = ({ open, onClose }) => {
  const { preferences, setActivePage, transactions, worklist } = useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setQuery('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = (Object.keys(navMeta) as NavPageId[])
      .map((id) => ({
        id: `page-${id}`,
        page: id,
        kind: isAr ? 'خدمة' : 'Module',
        title: isAr ? navMeta[id].ar : navMeta[id].en,
        subtitle: isAr ? navMeta[id].descAr : navMeta[id].descEn,
        icon: Layers,
      }))
      .filter((item) => !q || item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q));

    const leaves = q
      ? OMAN_LEAVE_TYPES.filter(
          (l) => l.nameAr.toLowerCase().includes(q) || l.nameEn.toLowerCase().includes(q)
        )
          .slice(0, 5)
          .map((l) => ({
            id: `leave-${l.code}`,
            page: 'absence' as NavPageId,
            kind: isAr ? 'نوع إجازة' : 'Leave Type',
            title: isAr ? l.nameAr : l.nameEn,
            subtitle: isAr ? l.ruleHintAr : l.ruleHintEn,
            icon: Calendar,
          }))
      : [];

    const trx = q
      ? transactions
          .filter(
            (t) =>
              t.referenceNo.toLowerCase().includes(q) ||
              t.titleAr.toLowerCase().includes(q) ||
              t.titleEn.toLowerCase().includes(q)
          )
          .slice(0, 4)
          .map((t) => ({
            id: `trx-${t.id}`,
            page: 'transaction-monitor' as NavPageId,
            kind: isAr ? 'معاملة' : 'Transaction',
            title: isAr ? t.titleAr : t.titleEn,
            subtitle: `${t.referenceNo} • ${isAr ? t.summaryAr : t.summaryEn}`,
            icon: FileText,
          }))
      : [];

    const ntfs = q
      ? worklist
          .filter(
            (w) =>
              w.subjectAr.toLowerCase().includes(q) ||
              w.subjectEn.toLowerCase().includes(q)
          )
          .slice(0, 3)
          .map((w) => ({
            id: `ntf-${w.id}`,
            page: 'worklist' as NavPageId,
            kind: isAr ? 'إشعار' : 'Notification',
            title: isAr ? w.subjectAr : w.subjectEn,
            subtitle: `${w.from} • ${w.sentDate}`,
            icon: Bell,
          }))
      : [];

    const guides = q
      ? MAWRED_GUIDES.filter(
          (g) =>
            g.titleAr.toLowerCase().includes(q) ||
            g.titleEn.toLowerCase().includes(q) ||
            g.summaryAr.toLowerCase().includes(q)
        ).map((g) => ({
          id: g.id,
          page: 'guide' as NavPageId,
          kind: isAr ? 'دليل' : 'Guide',
          title: isAr ? g.titleAr : g.titleEn,
          subtitle: isAr ? g.summaryAr : g.summaryEn,
          icon: FileText,
        }))
      : [];

    return [...pages.slice(0, 7), ...leaves, ...trx, ...ntfs, ...guides];
  }, [query, isAr, transactions, worklist]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-3 pt-14 backdrop-blur-xs sm:p-4 sm:pt-16"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Search className="h-5 w-5 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? 'ابحث عن خدمة، نوع إجازة، رقم معاملة، أو دليل...'
                : 'Search modules, leave types, transaction refs, or guides...'
            }
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white"
          />
          <button
            onClick={handleClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              {isAr ? 'لا توجد نتائج مطابقة' : 'No matching items found'}
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setActivePage(item.page);
                        handleClose();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition hover:bg-blue-50/80 dark:hover:bg-blue-900/25"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1D4A6D] dark:bg-slate-800 dark:text-sky-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {item.title}
                          </span>
                          <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {item.kind}
                          </span>
                        </div>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {item.subtitle}
                        </p>
                      </div>
                      {isAr ? (
                        <ArrowUpLeft className="h-4 w-4 shrink-0 text-slate-400" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900/70">
          <span>
            {isAr
              ? 'بحث شامل وفوري عبر جميع خدمات مورد'
              : 'Instant unified search across all Mawrid services'}
          </span>
          <span className="font-mono">ESC</span>
        </div>
      </div>
    </div>
  );
};
