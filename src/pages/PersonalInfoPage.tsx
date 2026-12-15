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
    mobile: { ar: 'جوال (Mobile)', en: 'Mobile' },
    work: { ar: 'هاتف العمل (Work)', en: 'Work Telephone' },
    home: { ar: 'هاتف المنزل (Home)', en: 'Home Telephone' },
    fax: { ar: 'فاكس (Fax)', en: 'Fax' },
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
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {isAr ? 'البيانات الشخصية والملف الوظيفي' : 'Personal Information'}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {isAr
            ? 'استعراض وتحديث بياناتك الأساسية، أرقام التواصل، والعناوين وفق التقسيم الإداري لسلطنة عُمان'
            : 'View and update your basic details, phone numbers, and Oman-localized residential addresses'}
        </p>
      </div>

      {/* Employee Banner (upgraded Oracle header banner) */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-700 to-emerald-900 text-2xl font-extrabold text-amber-300 shadow-md">
            {isAr ? 'س ح' : 'SA'}
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isAr ? profile.fullNameAr : profile.fullNameEn}
              </h2>
              <span className="rounded-full bg-teal-50 px-3 py-0.5 font-mono text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20 dark:bg-teal-500/15 dark:text-teal-300">
                {profile.employeeNumber}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 text-xs text-slate-600 dark:text-slate-300 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-teal-600" />
                <span>{isAr ? profile.jobTitleAr : profile.jobTitleEn}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-teal-600" />
                <span>{isAr ? profile.businessGroupAr : profile.businessGroupEn}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-teal-600" />
                <span className="font-mono">{profile.organizationEmail}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Basic Details + Phone Numbers */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Basic Details */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="rounded-xl bg-teal-50 p-2 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300">
                <User className="h-4 w-4" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'البيانات الأساسية (Basic Details)' : 'Basic Details'}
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
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  <Check className="h-3.5 w-3.5" />
                  {isAr ? 'حفظ التعديلات' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              {[
                { labelAr: 'الاسم الكامل (عربي)', labelEn: 'Full Name (Arabic)', value: profile.fullNameAr },
                { labelAr: 'الاسم الكامل (إنجليزي)', labelEn: 'Full Name (English)', value: profile.fullNameEn },
                {
                  labelAr: 'الحالة الاجتماعية',
                  labelEn: 'Marital Status',
                  value: isAr ? maritalLabels[profile.maritalStatus].ar : maritalLabels[profile.maritalStatus].en,
                },
                { labelAr: 'تاريخ الميلاد', labelEn: 'Date of Birth', value: profile.dateOfBirth, mono: true },
                { labelAr: 'الرقم المدني (National Identifier)', labelEn: 'National Identifier', value: profile.nationalId, mono: true },
                { labelAr: 'تاريخ التعيين', labelEn: 'Hire Date', value: profile.hireDate, mono: true },
                { labelAr: 'الدرجة المالية', labelEn: 'Job Grade', value: profile.grade },
                {
                  labelAr: 'المدير المباشر',
                  labelEn: 'Direct Manager',
                  value: isAr ? profile.managerNameAr : profile.managerNameEn,
                },
              ].map((field, idx) => (
                <div key={idx} className="rounded-xl bg-slate-50/70 p-3 dark:bg-slate-800/50">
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
        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-emerald-50 p-2 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <Phone className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {isAr ? 'أرقام الهاتف (Phone Numbers)' : 'Phone Numbers'}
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
                className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
              >
                <Plus className="h-3.5 w-3.5" />
                {isAr ? 'إضافة' : 'Add'}
              </button>
            </div>

            <div className="space-y-2.5">
              {profile.phones.map((ph) => (
                <div
                  key={ph.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-3 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-slate-900 dark:text-white" dir="ltr">
                        {ph.number}
                      </span>
                      {ph.isPrimary && (
                        <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-800 dark:bg-teal-500/20 dark:text-teal-300">
                          {isAr ? 'رئيسي' : 'Primary'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isAr ? phoneTypeLabels[ph.type].ar : phoneTypeLabels[ph.type].en}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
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
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="rounded-xl bg-rose-50 p-2 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                <HeartPulse className="h-4 w-4" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'جهات الاتصال للطوارئ' : 'Emergency Contacts'}
              </h3>
            </div>
            <div className="space-y-2.5">
              {profile.emergencyContacts.map((ec) => (
                <div
                  key={ec.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {isAr ? ec.nameAr : ec.nameEn}
                    </p>
                    <p className="text-xs text-slate-500">
                      {isAr ? ec.relationAr : ec.relationEn}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-400" dir="ltr">
                    {ec.phone}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Oman-Localized Main & Other Addresses */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-amber-50 p-2 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'العناوين الرسمية (عُمان — العنوان الرئيسي والآخر)' : 'Oman Addresses (Main & Other)'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'متوافق مع حقول مورد: المحافظة، الولاية، رقم الشارع، رقم السكة، رقم المنزل، وصندوق البريد'
                  : 'Aligned with Mawrid schema: Governorate, Wilayat, Street No., Way No., House No., PO Box'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {profile.addresses.map((addr) => {
            const gov = OMAN_GOVERNORATES[addr.governorate];
            return (
              <div
                key={addr.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        addr.type === 'main'
                          ? 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {addr.type === 'main'
                        ? isAr
                          ? 'العنوان الرئيسي (Main Address)'
                          : 'Main Address'
                        : isAr
                          ? 'عنوان آخر (Other Address)'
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

                  <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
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
                        {isAr ? 'رقم السكة (Way)' : 'Way No'}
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

      {/* Bank Info Read-only Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-slate-100 p-2.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {isAr ? 'بيانات الحساب البنكي لتحويل الراتب' : 'Payroll Bank Account Details'}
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
                className="rounded border-slate-300 text-teal-600"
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
                className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                {isAr ? 'حفظ' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Oman Address Edit Modal */}
      {addressModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSaveAddress}
            className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr ? 'تحديث العنوان العُماني' : 'Update Oman Address'}
              </h4>
              <button type="button" onClick={() => setAddressModal(null)}>
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {isAr ? 'المحافظة (Governorate)' : 'Governorate'}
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
                  {isAr ? 'الولاية (Wilayat)' : 'Wilayat'}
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
                  {isAr ? 'سطر العنوان 1 (Address Line 1)' : 'Address Line 1'}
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
                  {isAr ? 'رقم الشارع (Street No)' : 'Street No'}
                </label>
                <input
                  value={addressModal.streetNo}
                  onChange={(e) => setAddressModal({ ...addressModal, streetNo: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {isAr ? 'رقم السكة (Way No)' : 'Way No'}
                </label>
                <input
                  value={addressModal.wayNo}
                  onChange={(e) => setAddressModal({ ...addressModal, wayNo: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {isAr ? 'رقم المنزل (House No)' : 'House No'}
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
                className="rounded-xl bg-teal-700 px-5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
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
