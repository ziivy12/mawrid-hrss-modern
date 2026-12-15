import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import {
  generatePayslipsForGrade,
  INITIAL_ABSENCES,
  INITIAL_BALANCES,
  INITIAL_HR_LETTERS,
  INITIAL_PREFERENCES,
  INITIAL_PROFILE,
  INITIAL_SCHEDULED_REQUESTS,
  INITIAL_SICK_REPORT,
  INITIAL_TERMINATION,
  INITIAL_TRANSACTIONS,
  INITIAL_VACATION_RULES,
  INITIAL_WORKLIST,
  OMAN_LEAVE_TYPES,
  OMAN_SALARY_GRADES,
} from '../data/mockData';
import type {
  AbsenceRecord,
  EmployeeProfile,
  EntitlementBalance,
  HRLetterRequest,
  HRLetterType,
  NavPageId,
  OmanAddress,
  PayslipRecord,
  PhoneRecord,
  PreferencesState,
  ScheduledRequest,
  SickLeaveReportRow,
  ToastMessage,
  TransactionRecord,
  VacationRule,
  VoluntaryTerminationDraft,
  WorklistItem,
} from '../types/hrss';

const STORAGE_KEY = 'mawrid_v2_demo_state_v5';

interface PersistedState {
  profile: EmployeeProfile;
  absences: AbsenceRecord[];
  balances: EntitlementBalance[];
  hrLetters: HRLetterRequest[];
  transactions: TransactionRecord[];
  worklist: WorklistItem[];
  vacationRules: VacationRule[];
  scheduledRequests: ScheduledRequest[];
  termination: VoluntaryTerminationDraft;
  preferences: PreferencesState;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        profile: parsed.profile ?? INITIAL_PROFILE,
        absences: parsed.absences ?? INITIAL_ABSENCES,
        balances: parsed.balances ?? INITIAL_BALANCES,
        hrLetters: parsed.hrLetters ?? INITIAL_HR_LETTERS,
        transactions: parsed.transactions ?? INITIAL_TRANSACTIONS,
        worklist: parsed.worklist ?? INITIAL_WORKLIST,
        vacationRules: parsed.vacationRules ?? INITIAL_VACATION_RULES,
        scheduledRequests: parsed.scheduledRequests ?? INITIAL_SCHEDULED_REQUESTS,
        termination: parsed.termination ?? INITIAL_TERMINATION,
        preferences: { ...INITIAL_PREFERENCES, ...(parsed.preferences ?? {}) },
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    profile: INITIAL_PROFILE,
    absences: INITIAL_ABSENCES,
    balances: INITIAL_BALANCES,
    hrLetters: INITIAL_HR_LETTERS,
    transactions: INITIAL_TRANSACTIONS,
    worklist: INITIAL_WORKLIST,
    vacationRules: INITIAL_VACATION_RULES,
    scheduledRequests: INITIAL_SCHEDULED_REQUESTS,
    termination: INITIAL_TERMINATION,
    preferences: INITIAL_PREFERENCES,
  };
}

interface MawridContextValue {
  isAuthenticated: boolean;
  loginDemo: (username?: string, password?: string) => boolean;
  logoutDemo: () => void;
  activePage: NavPageId;
  setActivePage: (page: NavPageId) => void;
  profile: EmployeeProfile;
  payslips: PayslipRecord[];
  absences: AbsenceRecord[];
  balances: EntitlementBalance[];
  hrLetters: HRLetterRequest[];
  transactions: TransactionRecord[];
  worklist: WorklistItem[];
  vacationRules: VacationRule[];
  sickLeaveReport: SickLeaveReportRow[];
  scheduledRequests: ScheduledRequest[];
  termination: VoluntaryTerminationDraft;
  preferences: PreferencesState;
  toasts: ToastMessage[];
  pushToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
  updatePreferences: (patch: Partial<PreferencesState>) => void;
  toggleFavorite: (page: NavPageId) => void;
  changeSalaryGrade: (gradeCode: number) => void;
  setNatureOfWorkAllowance: (amount: number) => void;
  updateBasicDetails: (patch: Partial<Pick<EmployeeProfile, 'maritalStatus' | 'organizationEmail'>>) => void;
  upsertPhone: (phone: PhoneRecord) => void;
  deletePhone: (id: string) => void;
  updateAddress: (address: OmanAddress) => void;
  submitAbsence: (
    payload: Omit<AbsenceRecord, 'id' | 'submittedAt' | 'approvalStatus' | 'absenceStatus'>,
    asDraft: boolean
  ) => void;
  confirmAbsence: (id: string) => void;
  deleteAbsence: (id: string) => void;
  createHRLetter: (payload: {
    type: HRLetterType;
    addressedToAr: string;
    addressedToEn: string;
    language: 'ar' | 'en' | 'bilingual';
    includeSalary: boolean;
  }) => HRLetterRequest;
  submitNationalIdRenewal: (issueDate: string, expiryDate: string, attachmentName: string) => void;
  markWorklistRead: (id: string, resolved?: boolean) => void;
  markAllWorklistRead: () => void;
  addVacationRule: (rule: Omit<VacationRule, 'id'>) => void;
  toggleVacationRule: (id: string) => void;
  deleteVacationRule: (id: string) => void;
  runScheduledReport: (nameAr: string, nameEn: string, parametersAr: string, parametersEn: string, format: 'PDF' | 'CSV' | 'XLSX') => void;
  saveTermination: (draft: VoluntaryTerminationDraft) => void;
  resetDemoData: () => void;
}

const MawridContext = createContext<MawridContextValue | null>(null);

export const MawridProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('mawrid_v2_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [activePage, setActivePage] = useState<NavPageId>('dashboard');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  // Apply lang, dir, theme, and accessibility classes to <html>
  useEffect(() => {
    const html = document.documentElement;
    html.lang = state.preferences.language;
    html.dir = state.preferences.language === 'ar' ? 'rtl' : 'ltr';
    html.classList.toggle('dark', state.preferences.theme === 'dark');
    html.classList.toggle('a11y-large', state.preferences.accessibility === 'large-text');
    html.classList.toggle('a11y-high-contrast', state.preferences.accessibility === 'high-contrast');
  }, [state.preferences.language, state.preferences.theme, state.preferences.accessibility]);

  const pushToast = useCallback(
    (title: string, description?: string, variant: ToastMessage['variant'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const nowStamp = () => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const todayISO = () => new Date().toISOString().slice(0, 10);

  const payslips = useMemo(
    () =>
      generatePayslipsForGrade(
        state.profile.gradeCode ?? 11,
        state.profile.natureOfWorkAllowance ?? 60
      ),
    [state.profile.gradeCode, state.profile.natureOfWorkAllowance]
  );

  const setNatureOfWorkAllowance = useCallback((amount: number) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        natureOfWorkAllowance: amount,
      },
    }));
  }, []);

  const changeSalaryGrade = useCallback(
    (gradeCode: number) => {
      const gradeObj = OMAN_SALARY_GRADES.find((g) => g.code === gradeCode);
      if (!gradeObj) return;
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          gradeCode: gradeObj.code,
          grade: `${gradeObj.nameAr} (${gradeObj.nameEn})`,
        },
        balances: prev.balances.map((b) => {
          if (b.typeCode !== 'ANNUAL') return b;
          const remaining = Math.max(0, gradeObj.annualLeaveDays + b.carryOverDays - b.usedDays - b.pendingDays);
          return {
            ...b,
            planNameAr: `الإجازة الاعتيادية السنوية (${gradeObj.annualLeaveDays} يوماً — ${gradeObj.nameAr})`,
            planNameEn: `Oman Annual Leave Plan (${gradeObj.annualLeaveDays} Days — ${gradeObj.nameEn})`,
            accruedDays: gradeObj.annualLeaveDays,
            remainingDays: remaining,
          };
        }),
      }));
      pushToast(
        state.preferences.language === 'ar'
          ? `تم التبديل إلى ${gradeObj.nameAr} (جدول 78/2013)`
          : `Switched to ${gradeObj.nameEn} (RD 78/2013)`,
        state.preferences.language === 'ar'
          ? `الراتب الأساسي ${gradeObj.basic} ر.ع • الإجازة الاعتيادية ${gradeObj.annualLeaveDays} يوماً`
          : `Basic OMR ${gradeObj.basic} • Annual Leave ${gradeObj.annualLeaveDays} days`,
        'info'
      );
    },
    [pushToast, state.preferences.language]
  );

  const updatePreferences = useCallback((patch: Partial<PreferencesState>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }));
  }, []);

  const toggleFavorite = useCallback((page: NavPageId) => {
    setState((prev) => {
      const exists = prev.preferences.favorites.includes(page);
      const favorites = exists
        ? prev.preferences.favorites.filter((p) => p !== page)
        : [...prev.preferences.favorites, page];
      return { ...prev, preferences: { ...prev.preferences, favorites } };
    });
  }, []);

  const updateBasicDetails = useCallback(
    (patch: Partial<Pick<EmployeeProfile, 'maritalStatus' | 'organizationEmail'>>) => {
      const stamp = nowStamp();
      setState((prev) => {
        const trx: TransactionRecord = {
          id: `trx-${Date.now()}`,
          referenceNo: `TRX-2026-${Math.floor(10000 + Math.random() * 89999)}`,
          module: 'personal-info',
          titleAr: 'تحديث البيانات الأساسية للموظف',
          titleEn: 'Employee Basic Details Update',
          summaryAr: 'تم تحديث الحالة الاجتماعية / البريد المؤسسي في الملف التجريبي',
          summaryEn: 'Updated marital status / organizational email in demo profile',
          submittedAt: stamp,
          lastUpdatedAt: stamp,
          status: 'Approved',
          steps: [
            {
              stageAr: 'تقديم التحديث بواسطة الموظف',
              stageEn: 'Submitted by Employee',
              actorAr: prev.profile.fullNameAr,
              actorEn: prev.profile.fullNameEn,
              status: 'completed',
              timestamp: stamp,
            },
            {
              stageAr: 'اعتماد وتحديث السجل الفوري',
              stageEn: 'Automated Record Sync',
              actorAr: 'شؤون الموظفين — مورد 2.0',
              actorEn: 'HR Records — Mawrid 2.0',
              status: 'completed',
              timestamp: stamp,
            },
          ],
        };
        return {
          ...prev,
          profile: { ...prev.profile, ...patch },
          transactions: [trx, ...prev.transactions],
        };
      });
      pushToast(
        state.preferences.language === 'ar' ? 'تم تحديث البيانات الأساسية' : 'Basic details updated',
        state.preferences.language === 'ar'
          ? 'تم تسجيل المعاملة في متابعة المعاملات بنجاح.'
          : 'Transaction logged in Transaction Monitor.'
      );
    },
    [pushToast, state.preferences.language]
  );

  const upsertPhone = useCallback(
    (phone: PhoneRecord) => {
      setState((prev) => {
        const exists = prev.profile.phones.some((p) => p.id === phone.id);
        let phones = exists
          ? prev.profile.phones.map((p) => (p.id === phone.id ? phone : p))
          : [...prev.profile.phones, phone];
        if (phone.isPrimary) {
          phones = phones.map((p) => ({ ...p, isPrimary: p.id === phone.id }));
        }
        return { ...prev, profile: { ...prev.profile, phones } };
      });
      pushToast(
        state.preferences.language === 'ar' ? 'تم حفظ رقم الهاتف' : 'Phone number saved'
      );
    },
    [pushToast, state.preferences.language]
  );

  const deletePhone = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          phones: prev.profile.phones.filter((p) => p.id !== id),
        },
      }));
      pushToast(
        state.preferences.language === 'ar' ? 'تم حذف رقم الهاتف' : 'Phone number removed',
        undefined,
        'info'
      );
    },
    [pushToast, state.preferences.language]
  );

  const updateAddress = useCallback(
    (address: OmanAddress) => {
      const stamp = nowStamp();
      setState((prev) => {
        const exists = prev.profile.addresses.some((a) => a.id === address.id);
        const addresses = exists
          ? prev.profile.addresses.map((a) => (a.id === address.id ? address : a))
          : [...prev.profile.addresses, address];
        const trx: TransactionRecord = {
          id: `trx-${Date.now()}`,
          referenceNo: `TRX-2026-${Math.floor(10000 + Math.random() * 89999)}`,
          module: 'personal-info',
          titleAr: `تحديث العنوان (${address.wilayat})`,
          titleEn: `Address Update (${address.wilayat})`,
          summaryAr: `شارع ${address.streetNo} — سكة ${address.wayNo} — منزل ${address.houseNo}`,
          summaryEn: `Street ${address.streetNo} — Way ${address.wayNo} — House ${address.houseNo}`,
          submittedAt: stamp,
          lastUpdatedAt: stamp,
          status: 'Approved',
          steps: [
            {
              stageAr: 'تقديم تعديل العنوان',
              stageEn: 'Address Update Submitted',
              actorAr: prev.profile.fullNameAr,
              actorEn: prev.profile.fullNameEn,
              status: 'completed',
              timestamp: stamp,
            },
            {
              stageAr: 'تحديث ملف الموظف',
              stageEn: 'Profile Synced',
              actorAr: 'شؤون الموظفين',
              actorEn: 'HR Records',
              status: 'completed',
              timestamp: stamp,
            },
          ],
        };
        return {
          ...prev,
          profile: { ...prev.profile, addresses },
          transactions: [trx, ...prev.transactions],
        };
      });
      pushToast(
        state.preferences.language === 'ar' ? 'تم حفظ العنوان بنجاح' : 'Oman address updated'
      );
    },
    [pushToast, state.preferences.language]
  );

  const submitAbsence = useCallback(
    (
      payload: Omit<AbsenceRecord, 'id' | 'submittedAt' | 'approvalStatus' | 'absenceStatus'>,
      asDraft: boolean
    ) => {
      const stamp = nowStamp();
      const today = todayISO();
      const leaveDef = OMAN_LEAVE_TYPES.find((l) => l.code === payload.typeCode);
      const newRecord: AbsenceRecord = {
        ...payload,
        id: `abs-${Date.now()}`,
        submittedAt: today,
        approvalStatus: asDraft ? 'Saved For Later' : 'Pending Approval',
        absenceStatus: 'Planned',
      };

      setState((prev) => {
        const balances = prev.balances.map((b) => {
          if (!asDraft && b.typeCode === payload.typeCode) {
            return {
              ...b,
              pendingDays: b.pendingDays + payload.days,
              remainingDays: Math.max(0, b.remainingDays - payload.days),
            };
          }
          return b;
        });

        const trx: TransactionRecord = {
          id: `trx-${Date.now()}`,
          referenceNo: `TRX-2026-${Math.floor(10000 + Math.random() * 89999)}`,
          module: 'absence',
          titleAr: `طلب ${leaveDef?.nameAr ?? payload.typeCode} (${payload.days} أيام)`,
          titleEn: `${leaveDef?.nameEn ?? payload.typeCode} Request (${payload.days} Days)`,
          summaryAr: `من ${payload.startDate} إلى ${payload.endDate}`,
          summaryEn: `${payload.startDate} to ${payload.endDate}`,
          submittedAt: stamp,
          lastUpdatedAt: stamp,
          status: asDraft ? 'Saved For Later' : 'Pending Approval',
          steps: [
            {
              stageAr: asDraft ? 'حفظ المسودة' : 'تقديم الطلب بواسطة الموظف',
              stageEn: asDraft ? 'Saved as Draft' : 'Submitted by Employee',
              actorAr: prev.profile.fullNameAr,
              actorEn: prev.profile.fullNameEn,
              status: 'completed',
              timestamp: stamp,
            },
            {
              stageAr: 'اعتماد المدير المباشر',
              stageEn: 'Direct Manager Review',
              actorAr: prev.profile.managerNameAr,
              actorEn: prev.profile.managerNameEn,
              status: asDraft ? 'pending' : 'current',
            },
            {
              stageAr: 'تدقيق شؤون الموظفين',
              stageEn: 'HR Operations Verification',
              actorAr: 'دائرة شؤون الموظفين',
              actorEn: 'HR Operations',
              status: 'pending',
            },
          ],
        };

        const ntf: WorklistItem = {
          id: `ntf-${Date.now()}`,
          from: 'HR_WORKFLOW',
          type: 'HR',
          subjectAr: asDraft
            ? `تم حفظ مسودة ${leaveDef?.nameAr ?? 'إجازة'}`
            : `تم إرسال طلب ${leaveDef?.nameAr ?? 'إجازة'} للاعتماد`,
          subjectEn: asDraft
            ? `Draft Saved: ${leaveDef?.nameEn ?? 'Leave Request'}`
            : `Leave Request Submitted for Approval: ${leaveDef?.nameEn ?? 'Leave'}`,
          bodyAr: `الفترة من ${payload.startDate} إلى ${payload.endDate} (${payload.days} أيام). رقم المعاملة: ${trx.referenceNo}.`,
          bodyEn: `Period ${payload.startDate} to ${payload.endDate} (${payload.days} days). Ref: ${trx.referenceNo}.`,
          sentDate: today,
          priority: 'normal',
          category: 'fyi',
          read: false,
        };

        return {
          ...prev,
          absences: [newRecord, ...prev.absences],
          balances,
          transactions: [trx, ...prev.transactions],
          worklist: [ntf, ...prev.worklist],
        };
      });

      pushToast(
        state.preferences.language === 'ar'
          ? asDraft
            ? 'تم حفظ مسودة الإجازة'
            : 'تم تقديم طلب الإجازة بنجاح'
          : asDraft
            ? 'Leave draft saved'
            : 'Leave request submitted',
        state.preferences.language === 'ar'
          ? 'يمكنك متابعة حالة الطلب من متابعة المعاملات.'
          : 'You can track approval progress in Transaction Monitor.'
      );
    },
    [pushToast, state.preferences.language]
  );

  const confirmAbsence = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        absences: prev.absences.map((a) =>
          a.id === id
            ? { ...a, approvalStatus: 'Pending Approval', absenceStatus: 'Confirmed' }
            : a
        ),
      }));
      pushToast(
        state.preferences.language === 'ar' ? 'تم تأكيد وإرسال الطلب للاعتماد' : 'Absence confirmed and sent for approval'
      );
    },
    [pushToast, state.preferences.language]
  );

  const deleteAbsence = useCallback(
    (id: string) => {
      setState((prev) => {
        const target = prev.absences.find((a) => a.id === id);
        const balances = prev.balances.map((b) => {
          if (target && target.approvalStatus === 'Pending Approval' && b.typeCode === target.typeCode) {
            return {
              ...b,
              pendingDays: Math.max(0, b.pendingDays - target.days),
              remainingDays: b.remainingDays + target.days,
            };
          }
          return b;
        });
        return {
          ...prev,
          absences: prev.absences.filter((a) => a.id !== id),
          balances,
        };
      });
      pushToast(
        state.preferences.language === 'ar' ? 'تم إلغاء / حذف سجل الإجازة' : 'Absence request removed',
        undefined,
        'info'
      );
    },
    [pushToast, state.preferences.language]
  );

  const createHRLetter = useCallback(
    (payload: {
      type: HRLetterType;
      addressedToAr: string;
      addressedToEn: string;
      language: 'ar' | 'en' | 'bilingual';
      includeSalary: boolean;
    }): HRLetterRequest => {
      const stamp = nowStamp();
      const newLetter: HRLetterRequest = {
        id: `ltr-${Date.now()}`,
        referenceNo: `MOL-HRL-2026-${Math.floor(1000 + Math.random() * 8999)}`,
        ...payload,
        createdAt: todayISO(),
        status: 'Issued',
      };

      setState((prev) => {
        const trx: TransactionRecord = {
          id: `trx-${Date.now()}`,
          referenceNo: newLetter.referenceNo,
          module: 'hr-letter',
          titleAr: `إصدار خطاب موارد بشرية (${payload.addressedToAr})`,
          titleEn: `HR Letter Issued (${payload.addressedToEn})`,
          summaryAr: `المرجع: ${newLetter.referenceNo}`,
          summaryEn: `Reference: ${newLetter.referenceNo}`,
          submittedAt: stamp,
          lastUpdatedAt: stamp,
          status: 'Completed',
          steps: [
            {
              stageAr: 'طلب الخطاب',
              stageEn: 'Letter Requested',
              actorAr: prev.profile.fullNameAr,
              actorEn: prev.profile.fullNameEn,
              status: 'completed',
              timestamp: stamp,
            },
            {
              stageAr: 'التصديق الرقمي الفوري',
              stageEn: 'Instant Digital Issuance',
              actorAr: 'بوابة مورد 2.0',
              actorEn: 'Mawrid 2.0 Engine',
              status: 'completed',
              timestamp: stamp,
            },
          ],
        };
        return {
          ...prev,
          hrLetters: [newLetter, ...prev.hrLetters],
          transactions: [trx, ...prev.transactions],
        };
      });

      pushToast(
        state.preferences.language === 'ar' ? 'تم إصدار الخطاب بنجاح' : 'HR Letter issued',
        `${newLetter.referenceNo}`
      );
      return newLetter;
    },
    [pushToast, state.preferences.language]
  );

  const submitNationalIdRenewal = useCallback(
    (issueDate: string, expiryDate: string, attachmentName: string) => {
      const stamp = nowStamp();
      setState((prev) => {
        const trx: TransactionRecord = {
          id: `trx-${Date.now()}`,
          referenceNo: `TRX-NID-${Math.floor(10000 + Math.random() * 89999)}`,
          module: 'national-id',
          titleAr: 'تحديث تاريخ انتهاء البطاقة المدنية',
          titleEn: 'Update National ID Expiry Date',
          summaryAr: `تاريخ الانتهاء الجديد: ${expiryDate} — المرفق: ${attachmentName}`,
          summaryEn: `New Expiry: ${expiryDate} — Attachment: ${attachmentName}`,
          submittedAt: stamp,
          lastUpdatedAt: stamp,
          status: 'Pending Approval',
          steps: [
            {
              stageAr: 'تقديم بيانات البطاقة الجديدة',
              stageEn: 'Submitted Renewed ID Details',
              actorAr: prev.profile.fullNameAr,
              actorEn: prev.profile.fullNameEn,
              status: 'completed',
              timestamp: stamp,
            },
            {
              stageAr: 'مطابقة المرفق مع السجل المدني',
              stageEn: 'HR Records Verification',
              actorAr: 'قسم السجلات الوظيفية',
              actorEn: 'HR Personnel Files',
              status: 'current',
            },
          ],
        };
        return {
          ...prev,
          profile: {
            ...prev.profile,
            nationalIdIssueDate: issueDate,
            nationalIdExpiryDate: expiryDate,
          },
          transactions: [trx, ...prev.transactions],
        };
      });
      pushToast(
        state.preferences.language === 'ar'
          ? 'تم إرسال تحديث البطاقة المدنية بنجاح'
          : 'National ID expiry update submitted'
      );
    },
    [pushToast, state.preferences.language]
  );

  const markWorklistRead = useCallback((id: string, resolved?: boolean) => {
    setState((prev) => ({
      ...prev,
      worklist: prev.worklist.map((w) =>
        w.id === id ? { ...w, read: true, resolved: resolved ?? w.resolved } : w
      ),
    }));
  }, []);

  const markAllWorklistRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      worklist: prev.worklist.map((w) => ({ ...w, read: true })),
    }));
    pushToast(
      state.preferences.language === 'ar' ? 'تم تحديد جميع الإشعارات كمقروءة' : 'All notifications marked as read',
      undefined,
      'info'
    );
  }, [pushToast, state.preferences.language]);

  const addVacationRule = useCallback(
    (rule: Omit<VacationRule, 'id'>) => {
      setState((prev) => ({
        ...prev,
        vacationRules: [{ ...rule, id: `vr-${Date.now()}` }, ...prev.vacationRules],
      }));
      pushToast(
        state.preferences.language === 'ar' ? 'تمت إضافة قاعدة التفويض' : 'Vacation rule created'
      );
    },
    [pushToast, state.preferences.language]
  );

  const toggleVacationRule = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      vacationRules: prev.vacationRules.map((r) => (r.id === id ? { ...r, active: !r.active } : r)),
    }));
  }, []);

  const deleteVacationRule = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      vacationRules: prev.vacationRules.filter((r) => r.id !== id),
    }));
  }, []);

  const runScheduledReport = useCallback(
    (nameAr: string, nameEn: string, parametersAr: string, parametersEn: string, format: 'PDF' | 'CSV' | 'XLSX') => {
      const stamp = nowStamp();
      const newReq: ScheduledRequest = {
        id: `req-${Date.now()}`,
        requestId: `CONC-${Math.floor(100000 + Math.random() * 899999)}`,
        nameAr,
        nameEn,
        parametersAr,
        parametersEn,
        phase: 'Completed',
        status: 'Normal',
        submittedAt: stamp,
        completedAt: stamp,
        outputFormat: format,
      };
      setState((prev) => ({
        ...prev,
        scheduledRequests: [newReq, ...prev.scheduledRequests],
      }));
      pushToast(
        state.preferences.language === 'ar' ? 'تم تشغيل وإصدار التقرير' : 'Report generated successfully',
        `${newReq.requestId} (${format})`
      );
    },
    [pushToast, state.preferences.language]
  );

  const saveTermination = useCallback(
    (draft: VoluntaryTerminationDraft) => {
      const stamp = nowStamp();
      setState((prev) => {
        const nextTransactions = [...prev.transactions];
        if (draft.status === 'submitted') {
          nextTransactions.unshift({
            id: `trx-${Date.now()}`,
            referenceNo: `TRX-TERM-${Math.floor(10000 + Math.random() * 89999)}`,
            module: 'voluntary-termination',
            titleAr: 'طلب إنهاء خدمة اختياري (استقالة)',
            titleEn: 'Voluntary Termination Request',
            summaryAr: `آخر يوم عمل مقترح: ${draft.proposedLastDay} (فترة إشعار ${draft.noticeDays} يوماً)`,
            summaryEn: `Proposed Last Day: ${draft.proposedLastDay} (${draft.noticeDays} days notice)`,
            submittedAt: stamp,
            lastUpdatedAt: stamp,
            status: 'Pending Approval',
            steps: [
              {
                stageAr: 'تقديم الطلب',
                stageEn: 'Submitted by Employee',
                actorAr: prev.profile.fullNameAr,
                actorEn: prev.profile.fullNameEn,
                status: 'completed',
                timestamp: stamp,
              },
              {
                stageAr: 'مراجعة المدير المباشر والمدير العام',
                stageEn: 'Directorate Management Review',
                actorAr: prev.profile.managerNameAr,
                actorEn: prev.profile.managerNameEn,
                status: 'current',
              },
              {
                stageAr: 'إجراءات إخلاء الطرف والمستحقات',
                stageEn: 'Clearance & End-of-Service Settlement',
                actorAr: 'الموارد البشرية والمالية',
                actorEn: 'HR & Finance',
                status: 'pending',
              },
            ],
          });
        }
        return {
          ...prev,
          termination: { ...draft, submittedAt: draft.status === 'submitted' ? stamp : draft.submittedAt },
          transactions: nextTransactions,
        };
      });
      pushToast(
        state.preferences.language === 'ar'
          ? draft.status === 'submitted'
            ? 'تم تسجيل طلب إنهاء الخدمة (بيئة تجريبية)'
            : 'تم حفظ المسودة'
          : draft.status === 'submitted'
            ? 'Voluntary termination submitted (Demo)'
            : 'Draft saved',
        undefined,
        draft.status === 'submitted' ? 'warning' : 'info'
      );
    },
    [pushToast, state.preferences.language]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      profile: INITIAL_PROFILE,
      absences: INITIAL_ABSENCES,
      balances: INITIAL_BALANCES,
      hrLetters: INITIAL_HR_LETTERS,
      transactions: INITIAL_TRANSACTIONS,
      worklist: INITIAL_WORKLIST,
      vacationRules: INITIAL_VACATION_RULES,
      scheduledRequests: INITIAL_SCHEDULED_REQUESTS,
      termination: INITIAL_TERMINATION,
      preferences: INITIAL_PREFERENCES,
    });
    pushToast('تمت إعادة ضبط البيانات التجريبية / Demo data reset', undefined, 'info');
  }, [pushToast]);

  const loginDemo = useCallback(
    (username?: string, password?: string): boolean => {
      if (username !== undefined || password !== undefined) {
        if ((username ?? '').trim() !== '12345678' || (password ?? '') !== '12345678') {
          return false;
        }
      }
      try {
        sessionStorage.setItem('mawrid_v2_auth', 'true');
      } catch {
        // ignore
      }
      setIsAuthenticated(true);
      setActivePage('dashboard');
      pushToast(
        state.preferences.language === 'ar'
          ? 'تم تسجيل الدخول بنجاح'
          : 'Signed in successfully',
        state.preferences.language === 'ar'
          ? 'مرحباً بك في بوابة مورد 2.0 التجريبية'
          : 'Welcome to Mawrid 2.0 Demo Portal'
      );
      return true;
    },
    [pushToast, state.preferences.language]
  );

  const logoutDemo = useCallback(() => {
    try {
      sessionStorage.removeItem('mawrid_v2_auth');
    } catch {
      // ignore
    }
    setIsAuthenticated(false);
  }, []);

  return (
    <MawridContext.Provider
      value={{
        isAuthenticated,
        loginDemo,
        logoutDemo,
        activePage,
        setActivePage,
        profile: state.profile,
        payslips,
        absences: state.absences,
        balances: state.balances,
        hrLetters: state.hrLetters,
        transactions: state.transactions,
        worklist: state.worklist,
        vacationRules: state.vacationRules,
        sickLeaveReport: INITIAL_SICK_REPORT,
        scheduledRequests: state.scheduledRequests,
        termination: state.termination,
        preferences: state.preferences,
        toasts,
        pushToast,
        dismissToast,
        updatePreferences,
        toggleFavorite,
        changeSalaryGrade,
        setNatureOfWorkAllowance,
        updateBasicDetails,
        upsertPhone,
        deletePhone,
        updateAddress,
        submitAbsence,
        confirmAbsence,
        deleteAbsence,
        createHRLetter,
        submitNationalIdRenewal,
        markWorklistRead,
        markAllWorklistRead,
        addVacationRule,
        toggleVacationRule,
        deleteVacationRule,
        runScheduledReport,
        saveTermination,
        resetDemoData,
      }}
    >
      {children}
    </MawridContext.Provider>
  );
};

export function useMawrid() {
  const ctx = useContext(MawridContext);
  if (!ctx) throw new Error('useMawrid must be used inside MawridProvider');
  return ctx;
}
