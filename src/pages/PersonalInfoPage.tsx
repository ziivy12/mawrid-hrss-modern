import React, { useState } from 'react';
import {
  User,
  Phone,
  MapPin,
  Shield,
  Plus,
  Pencil,
  Trash2,
  Building2,
  Mail,
  Briefcase,
  Check,
  X,
  HeartPulse,
} from 'lucide-react';
import { useMawrid } from '../context/MawridContext';
import { OMAN_GOVERNORATES } from '../data/mockData';
import type { EmployeeProfile, OmanAddress, PhoneRecord } from '../types/hrss';

export const PersonalInfoPage: React.FC = () => {
  const { profile, preferences, updateBasicDetails, upsertPhone, deletePhone, updateAddress } =
    useMawrid();
  const lang = preferences.language;
  const isAr = lang === 'ar';

  const [editingBasic, setEditingBasic] = useState(false);
  const [maritalStatus, setMaritalStatus] = useState<EmployeeProfile['maritalStatus']>(
    profile.maritalStatus
  );
  const [orgEmail, setOrgEmail] = useState(profile.organizationEmail);

  const [phoneModal, setPhoneModal] = useState<PhoneRecord | null>(null);
  const [addressModal, setAddressModal] = useState<OmanAddress | null>(null);

  const maritalLabels: Record<EmployeeProfile['maritalStatus'], { ar: string; en: string }> = {
    married: { ar: 'متزوج / متزوجة', en: 'Married' },
    single: { ar: 'أعزب / عزباء', en: 'Single' },
    divorced: { ar: 'مطلق / مطلقة', en: 'Divorced' },
    widowed: { ar: 'أرمل / أرملة', en: 'Widowed' },
  };

  const phoneTypeLabels: Record<PhoneRecord['type'], { ar: string; en: string }> = {
    mobile: { ar: 'هاتف جوال', en: 'Mobile' },
    work: { ar: 'هاتف العمل', en: 'Work Telephone' },
    home: { ar: 'هاتف المنزل', en: 'Home Telephone' },
    fax: { ar: 'فاكس', en: 'Fax' },
  };

  const handleSaveBasic = (e: React.FormEvent) => {
    e.preventDefault();
    updateBasicDetails({ maritalStatus, organizationEmail: orgEmail });
    setEditingBasic(false);
  };

  const handleSavePhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneModal || !phoneModal.number.trim()) return;
    upsertPhone(phoneModal);
    setPhoneModal(null);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressModal) return;
    updateAddress(addressModal);
    setAddressModal(null);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
          {isAr ? 'البيانات الشخصية والملف الوظيفي' : 'Personal Information'}
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          {isAr
            ? 'استعراض وتحديث بياناتك الأساسية، أرقام التواصل، والعناوين وفق التقسيم الإداري لسلطنة عُمان'
            : 'View and update your basic details, phone numbers, and Oman-localized residential addresses'}
        </p>
      </div>

      {/* Employee Banner */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="mawrid-card-blue flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-extrabold text-sky-200 shadow-md sm:h-20 sm:w-20 sm:text-2xl">
            <span className="relative z-10">{isAr ? 'س ح' : 'SA'}</span>
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                {isAr ? profile.fullNameAr : profile.fullNameEn}
              </h2>
              <span className="rounded-full bg-blue-50 px-3 py-0.5 font-mono text-xs font-bold text-[#1D4A6D] ring-1 ring-blue-600/20 dark:bg-sky-500/15 dark:text-sky-300">
                {profile.employeeNumber}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-600 dark:text-slate-300 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
                <span className="truncate">{isAr ? profile.jobTitleAr : profile.jobTitleEn}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
                <span className="truncate">{isAr ? profile.businessGroupAr : profile.businessGroupEn}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#1D4A6D] dark:text-sky-400" />
                <span className="truncate font-mono">{profile.organizationEmail}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Basic Details + Phone Numbers */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Basic Details */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="rounded-xl bg-blue-50 p-2 text-[#1D4A6D] dark:bg-sky-500/15 dark:text-sky-300">
                <User className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {isAr ? 'البيانات الأساسية' : 'Basic Details'}
              </h3>
            </div>
            {!editingBasic && (
              <button
                onClick={() => {
                  setMaritalStatus(profile.maritalStatus);
                  setOrgEmail(profile.organizationEmail);
                  setEditingBasic(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Pencil className="h-3.5 w-3.5" />
                {isAr ? 'تحديث' : 'Update'}
              </button>
            )}
          </div>

          {editingBasic ? (
            <form onSubmit={handleSaveBasic} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {isAr ? 'الحالة الاجتماعية' : 'Marital Status'}
                  </label>
                  <select
                    value={maritalStatus}
                    onChange={(e) =>
                      setMaritalStatus(e.target.value as EmployeeProfile['maritalStatus'])
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  >
                    {Object.entries(maritalLabels).map(([k, v]) => (
                      <option key={k} value={k}>
                        {isAr ? v.ar : v.en}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {isAr ? 'البريد الإلكتروني المؤسسي' : 'Organization Email Address'}
                  </label>
                  <input
                    type="email"
                    value={orgEmail}
                    onChange={(e) => setOrgEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingBasic(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D4A6D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153A57]"
                >
                  <Check className="h-3.5 w-3.5" />
                  {isAr ? 'حفظ التعديلات' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { labelAr: 'الاسم الكامل (عربي)', labelEn: 'Full Name (Arabic)', value: profile.fullNameAr },
                { labelAr: 'الاسم الكامل (إنجليزي)', labelEn: 'Full Name (English)', value: profile.fullNameEn },
                {
                  labelAr: 'الحالة الاجتماعية',
                  labelEn: 'Marital Status',
                  value: isAr ? maritalLabels[profile.maritalStatus].ar : maritalLabels[profile.maritalStatus].en,
                },
                { labelAr: 'تاريخ الميلاد', labelEn: 'Date of Birth', value: profile.dateOfBirth, mono: true },
                { labelAr: 'الرقم المدني', labelEn: 'National Identifier', value: profile.nationalId, mono: true },
                { labelAr: 'تاريخ التعيين', labelEn: 'Hire Date', value: profile.hireDate, mono: true },
                { labelAr: 'الدرجة المالية', labelEn: 'Job Grade', value: profile.grade },
                {
                  labelAr: 'المدير المباشر',
                  labelEn: 'Direct Manager',
                  value: isAr ? profile.managerNameAr : profile.managerNameEn,
                },
              ].map((field, idx) => (
                <div key={idx} className="rounded-xl bg-slate-50/80 p-3 dark:bg-slate-800/50">
                  <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {isAr ? field.labelAr : field.labelEn}
                  </dt>
                  <dd
                    className={`mt-1 text-sm font-semibold text-slate-900 dark:text-white ${
                      field.mono ? 'font-mono' : ''
                    }`}
                  >
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </section>

        {/* Phone Numbers + Emergency Contacts */}
        <div className="space-y-5 lg:col-span-5">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-sky-50 p-2 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                  <Phone className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  {isAr ? 'أرقام التواصل' : 'Phone Numbers'}
                </h3>
              </div>
              <button
                onClick={() =>
                  setPhoneModal({
                    id: `ph-${Date.now()}`,
                    type: 'mobile',
                    number: '+968 9',
                    isPrimary: false,
                  })
                }
                className="inline-flex items-center gap-1 rounded-xl bg-[#1D4A6D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#153A57]"
              >
                <Plus className="h-3.5 w-3.5" />
                {isAr ? 'إضافة' : 'Add'}
              </button>
            </div>

            <div className="space-y-2.5">
              {profile.phones.map((ph) => (
                <div
                  key={ph.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-3 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-slate-900 dark:text-white" dir="ltr">
                        {ph.number}
                      </span>
                      {ph.isPrimary && (
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#1D4A6D] dark:bg-sky-500/20 dark:text-sky-300">
                          {isAr ? 'رئيسي' : 'Primary'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isAr ? phoneTypeLabels[ph.type].ar : phoneTypeLabels[ph.type].en}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      onClick={() => setPhoneModal(ph)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-700"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    {!ph.isPrimary && (
                      <button
                        onClick={() => deletePhone(ph.id)}
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/15"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Emergency Contacts */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="rounded-xl bg-rose-50 p-2 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                <HeartPulse className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {isAr ? 'جهات الاتصال للطوارئ' : 'Emergency Contacts'}
              </h3>
            </div>
            <div className="space-y-2.5">
              {profile.emergencyContacts.map((ec) => (
                <div
                  key={ec.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {isAr ? ec.nameAr : ec.nameEn}
                    </p>
                    <p className="text-xs text-slate-500">
                      {isAr ? ec.relationAr : ec.relationEn}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-bold text-[#1D4A6D] dark:text-sky-400" dir="ltr">
                    {ec.phone}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Oman-Localized Main & Other Addresses */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="rounded-xl bg-blue-50 p-2 text-[#1D4A6D] dark:bg-sky-500/15 dark:text-sky-300">
            <MapPin className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
              {isAr ? 'العناوين الرسمية في سلطنة عُمان' : 'Oman Addresses (Main & Other)'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr
                ? 'المحافظة، الولاية، رقم الشارع، رقم السكة، رقم المنزل، وصندوق البريد'
                : 'Governorate, Wilayat, Street No., Way No., House No., PO Box'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {profile.addresses.map((addr) => {
            const gov = OMAN_GOVERNORATES[addr.governorate];
            return (
              <div
                key={addr.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40 sm:p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        addr.type === 'main'
                          ? 'bg-blue-100 text-[#1D4A6D] dark:bg-sky-500/20 dark:text-sky-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {addr.type === 'main'
                        ? isAr
                          ? 'العنوان الرئيسي'
                          : 'Main Address'
                        : isAr
                          ? 'عنوان آخر'
                          : 'Other Address'}
                    </span>
                    <button
                      onClick={() => setAddressModal(addr)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <Pencil className="h-3 w-3" />
                      {isAr ? 'تعديل' : 'Update'}
                    </button>
                  </div>

                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {addr.addressLine1}
                  </p>
                  {addr.addressLine2 && (
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {addr.addressLine2}
                    </p>
                  )}

                  <div className="mt-3.5 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                    <div className="rounded-lg bg-white p-2 dark:bg-slate-900/70">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'المحافظة' : 'Governorate'}
                      </span>
                      <span className="font-semibold">
                        {gov ? (isAr ? gov.ar : gov.en) : addr.governorate}
                      </span>
                    </div>
                    <div className="rounded-lg bg-white p-2 dark:bg-slate-900/70">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'الولاية' : 'Wilayat'}
                      </span>
                      <span className="font-semibold">{addr.wilayat}</span>
                    </div>
                    <div className="rounded-lg bg-white p-2 dark:bg-slate-900/70">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'رقم السكة' : 'Way No'}
                      </span>
                      <span className="font-mono font-semibold">{addr.wayNo}</span>
                    </div>
                    <div className="rounded-lg bg-white p-2 dark:bg-slate-900/70">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'رقم الشارع' : 'Street No'}
                      </span>
                      <span className="font-mono font-semibold">{addr.streetNo}</span>
                    </div>
                    <div className="rounded-lg bg-white p-2 dark:bg-slate-900/70">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'رقم المنزل' : 'House No'}
                      </span>
                      <span className="font-mono font-semibold">{addr.houseNo}</span>
                    </div>
                    <div className="rounded-lg bg-white p-2 dark:bg-slate-900/70">
                      <span className="block text-[10px] text-slate-400">
                        {isAr ? 'ص.ب / الرمز' : 'PO Box / Postal'}
                      </span>
                      <span className="font-mono font-semibold">
                        {addr.poBox} / {addr.postalCode}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bank Info Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2.5 text-[#1D4A6D] dark:bg-slate-800 dark:text-sky-400">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {isAr ? 'الحساب البنكي لتحويل الراتب' : 'Payroll Bank Account'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr ? profile.bankNameAr : profile.bankNameEn} •{' '}
              <span className="font-mono">{profile.ibanMasked}</span>
            </p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          {isAr ? 'موثّق لتحويل الراتب' : 'Verified for Payroll'}
        </span>
      </div>

      {/* Phone Modal */}
      {phoneModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSavePhone}
            className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'حفظ رقم هاتف' : 'Save Phone Number'}
              </h4>
              <button type="button" onClick={() => setPhoneModal(null)}>
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {isAr ? 'النوع' : 'Type'}
              </label>
              <select
                value={phoneModal.type}
                onChange={(e) =>
                  setPhoneModal({ ...phoneModal, type: e.target.value as PhoneRecord['type'] })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                {Object.entries(phoneTypeLabels).map(([k, v]) => (
                  <option key={k} value={k}>
                    {isAr ? v.ar : v.en}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {isAr ? 'رقم الهاتف' : 'Phone Number'}
              </label>
              <input
                required
                dir="ltr"
                value={phoneModal.number}
                onChange={(e) => setPhoneModal({ ...phoneModal, number: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={phoneModal.isPrimary}
                onChange={(e) => setPhoneModal({ ...phoneModal, isPrimary: e.target.checked })}
                className="rounded border-slate-300 text-[#1D4A6D]"
              />
              {isAr ? 'تعيين كرقم تواصل رئيسي' : 'Set as primary contact number'}
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPhoneModal(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#1D4A6D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153A57]"
              >
                {isAr ? 'حفظ' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Oman Address Edit Modal */}
      {addressModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-xs sm:items-center sm:p-4">
          <form
            onSubmit={handleSaveAddress}
            className="max-h-[92vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-t-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:rounded-2xl sm:p-6"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'تحديث العنوان العُماني' : 'Update Oman Address'}
              </h4>
              <button type="button" onClick={() => setAddressModal(null)}>
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {isAr ? 'المحافظة' : 'Governorate'}
                </label>
                <select
                  value={addressModal.governorate}
                  onChange={(e) => {
                    const nextGov = e.target.value;
                    const firstWilayat = OMAN_GOVERNORATES[nextGov]?.wilayats[0]?.ar ?? '';
                    setAddressModal({
                      ...addressModal,
                      governorate: nextGov,
                      wilayat: firstWilayat,
                    });
                  }}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  {Object.entries(OMAN_GOVERNORATES).map(([key, g]) => (
                    <option key={key} value={key}>
                      {isAr ? g.ar : g.en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {isAr ? 'الولاية' : 'Wilayat'}
                </label>
                <select
                  value={addressModal.wilayat}
                  onChange={(e) => setAddressModal({ ...addressModal, wilayat: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  {(OMAN_GOVERNORATES[addressModal.governorate]?.wilayats ?? []).map((w) => (
                    <option key={w.ar} value={w.ar}>
                      {isAr ? w.ar : `${w.en} (${w.ar})`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold">
                  {isAr ? 'سطر العنوان 1' : 'Address Line 1'}
                </label>
                <input
                  required
                  value={addressModal.addressLine1}
                  onChange={(e) => setAddressModal({ ...addressModal, addressLine1: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {isAr ? 'رقم الشارع' : 'Street No'}
                </label>
                <input
                  value={addressModal.streetNo}
                  onChange={(e) => setAddressModal({ ...addressModal, streetNo: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {isAr ? 'رقم السكة' : 'Way No'}
                </label>
                <input
                  value={addressModal.wayNo}
                  onChange={(e) => setAddressModal({ ...addressModal, wayNo: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {isAr ? 'رقم المنزل' : 'House No'}
                </label>
                <input
                  value={addressModal.houseNo}
                  onChange={(e) => setAddressModal({ ...addressModal, houseNo: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {isAr ? 'صندوق البريد' : 'PO Box'}
                  </label>
                  <input
                    value={addressModal.poBox}
                    onChange={(e) => setAddressModal({ ...addressModal, poBox: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    {isAr ? 'الرمز البريدي' : 'Postal Code'}
                  </label>
                  <input
                    value={addressModal.postalCode}
                    onChange={(e) =>
                      setAddressModal({ ...addressModal, postalCode: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setAddressModal(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#1D4A6D] px-5 py-2 text-xs font-semibold text-white hover:bg-[#153A57]"
              >
                {isAr ? 'حفظ وتحديث العنوان' : 'Save Address'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
