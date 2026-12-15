export type Language = 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';
export type AccessibilityMode = 'standard' | 'large-text' | 'high-contrast';

export type NavPageId =
  | 'dashboard'
  | 'personal-info'
  | 'payslip'
  | 'absence'
  | 'hr-letter'
  | 'national-id'
  | 'transaction-monitor'
  | 'worklist'
  | 'voluntary-termination'
  | 'reports'
  | 'guide'
  | 'preferences';

export interface OmanAddress {
  id: string;
  type: 'main' | 'other';
  addressLine1: string;
  addressLine2: string;
  streetNo: string;
  wayNo: string;
  houseNo: string;
  poBox: string;
  postalCode: string;
  governorate: string;
  wilayat: string;
  city: string;
  country: string;
}

export interface PhoneRecord {
  id: string;
  type: 'mobile' | 'home' | 'work' | 'fax';
  number: string;
  isPrimary: boolean;
}

export interface EmergencyContact {
  id: string;
  nameAr: string;
  nameEn: string;
  relationAr: string;
  relationEn: string;
  phone: string;
}

export interface OmanSalaryGrade {
  code: number; // e.g., 7..15
  nameAr: string;
  nameEn: string;
  basic: number;
  periodicIncrement: number;
  housing: number;
  electricity: number;
  water: number;
  telephone: number;
  transport: number;
  costOfLiving: number;
  annualLeaveDays: number;
}

export interface EmployeeProfile {
  employeeNumber: string;
  fullNameAr: string;
  fullNameEn: string;
  organizationEmail: string;
  businessGroupAr: string;
  businessGroupEn: string;
  departmentAr: string;
  departmentEn: string;
  jobTitleAr: string;
  jobTitleEn: string;
  gradeCode: number;
  grade: string;
  natureOfWorkAllowance: number;
  maritalStatus: 'married' | 'single' | 'divorced' | 'widowed';
  dateOfBirth: string;
  hireDate: string;
  nationalityAr: string;
  nationalityEn: string;
  nationalId: string;
  nationalIdIssueDate: string;
  nationalIdExpiryDate: string;
  managerNameAr: string;
  managerNameEn: string;
  workLocationAr: string;
  workLocationEn: string;
  bankNameAr: string;
  bankNameEn: string;
  ibanMasked: string;
  phones: PhoneRecord[];
  addresses: OmanAddress[];
  emergencyContacts: EmergencyContact[];
}

export interface PayslipLineItem {
  code: string;
  labelAr: string;
  labelEn: string;
  amount: number; // in OMR (3 decimals)
}

export interface PayslipRecord {
  id: string;
  periodLabel: string; // e.g. "25-NOV-2026 - 904210"
  monthAr: string;
  monthEn: string;
  year: number;
  payDate: string;
  earnings: PayslipLineItem[];
  deductions: PayslipLineItem[];
  grossPay: number;
  totalDeductions: number;
  netPay: number;
  paymentMethodAr: string;
  paymentMethodEn: string;
}

export type ApprovalStatus =
  | 'Approved'
  | 'Pending Approval'
  | 'Return For Correction'
  | 'Saved For Later'
  | 'Work in Progress';

export type AbsenceStatus = 'Confirmed' | 'Planned';

export interface LeaveTypeDefinition {
  code: string;
  nameEn: string;
  nameAr: string;
  categoryEn: string;
  categoryAr: string;
  maxDaysPerYear?: number;
  requiresDocument?: boolean;
  paidStatus: 'full' | 'partial' | 'unpaid';
  legalRefAr: string;
  legalRefEn: string;
  ruleHintAr: string;
  ruleHintEn: string;
}

export interface AbsenceRecord {
  id: string;
  typeCode: string;
  startDate: string;
  endDate: string;
  days: number;
  hours: number;
  approvalStatus: ApprovalStatus;
  absenceStatus: AbsenceStatus;
  supportingDocument?: string;
  notes?: string;
  actingEmployee?: string;
  submittedAt: string;
}

export interface EntitlementBalance {
  id: string;
  typeCode: string;
  planNameAr: string;
  planNameEn: string;
  accruedDays: number;
  carryOverDays: number;
  usedDays: number;
  pendingDays: number;
  remainingDays: number;
  asOfDate: string;
}

export type HRLetterType =
  | 'salary_certificate'
  | 'employment_verification'
  | 'bank_transfer'
  | 'to_whom_it_may_concern'
  | 'embassy_letter';

export interface HRLetterRequest {
  id: string;
  referenceNo: string;
  type: HRLetterType;
  addressedToAr: string;
  addressedToEn: string;
  language: 'ar' | 'en' | 'bilingual';
  includeSalary: boolean;
  createdAt: string;
  status: 'Issued' | 'Pending Approval';
}

export interface TransactionStep {
  stageAr: string;
  stageEn: string;
  actorAr: string;
  actorEn: string;
  status: 'completed' | 'current' | 'pending' | 'returned';
  timestamp?: string;
  comment?: string;
}

export interface TransactionRecord {
  id: string;
  referenceNo: string;
  module:
    | 'absence'
    | 'personal-info'
    | 'national-id'
    | 'hr-letter'
    | 'voluntary-termination';
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  submittedAt: string;
  lastUpdatedAt: string;
  status: ApprovalStatus | 'Completed';
  steps: TransactionStep[];
}

export interface WorklistItem {
  id: string;
  from: string;
  type: 'HR' | 'Payroll' | 'Security' | 'System';
  subjectAr: string;
  subjectEn: string;
  bodyAr: string;
  bodyEn: string;
  sentDate: string;
  dueDate?: string;
  priority: 'normal' | 'high';
  category: 'fyi' | 'action-required';
  read: boolean;
  resolved?: boolean;
}

export interface VacationRule {
  id: string;
  nameAr: string;
  nameEn: string;
  delegateToAr: string;
  delegateToEn: string;
  itemType: 'All' | 'HR' | 'Absence Approvals';
  action: 'delegate' | 'auto-reply';
  startDate: string;
  endDate: string;
  active: boolean;
  message?: string;
}

export interface SickLeaveReportRow {
  id: string;
  year: number;
  startDate: string;
  endDate: string;
  days: number;
  hospitalAr: string;
  hospitalEn: string;
  payBracket: 'full-pay' | 'three-quarter' | 'half-pay';
  certificateRef: string;
  approvalStatus: ApprovalStatus;
}

export interface ScheduledRequest {
  id: string;
  requestId: string;
  nameAr: string;
  nameEn: string;
  parametersAr: string;
  parametersEn: string;
  phase: 'Completed' | 'Running' | 'Pending';
  status: 'Normal' | 'Warning';
  submittedAt: string;
  completedAt?: string;
  outputFormat: 'PDF' | 'CSV' | 'XLSX';
}

export interface VoluntaryTerminationDraft {
  reason: string;
  proposedLastDay: string;
  noticeDays: number;
  handoverNotes: string;
  status: 'none' | 'draft' | 'submitted';
  submittedAt?: string;
}

export interface PreferencesState {
  language: Language;
  theme: ThemeMode;
  accessibility: AccessibilityMode;
  hideSalaryAmounts: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  favorites: NavPageId[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning';
}
