# مورد 2.0 | Mawrid HRSS — Modernized Employee Self-Service Portal

<div dir="rtl">

**مورد 2.0** هو إعادة تصميم وتطوير شاملة وعصرية لبوابة الخدمة الذاتية للموظف (**مورد — الموارد البشرية والرواتب**) لتعويض الواجهة القديمة المبنية على Oracle E-Business Suite R12 بتجربة استخدام حديثة وسريعة ومتجاوبة بالكامل مع الهواتف والأجهزة اللوحية، ومستلهمة من الهوية الرقمية لسلطنة عُمان.

> **تنبيه مهم (بيانات وهمية 100%):**  
> هذا المشروع **بيئة تطوير واستعراض مفتوحة المصدر** ولا يتصل بأي خوادم حكومية حقيقية. جميع الأسماء، الأرقام الوظيفية، الرواتب، التواريخ، والخطابات هي **بيانات افتراضية وهمية بالكامل** مُخزنة محلياً في المتصفح (`localStorage`) لأغراض التطوير فقط.  
> **بيانات الدخول التجريبية:** اسم المستخدم `12345678` • كلمة المرور `12345678`

</div>

---

## Key Upgrades Over Legacy Oracle EBS (`AppsLocalLogin` / OAF)

| Area | Legacy Oracle EBS R12 | Mawrid 2.0 (Modernized) |
| --- | --- | --- |
| **UI & Responsiveness** | 12px rigid OAF tables, non-responsive, broken placeholder links | **React 19 + TypeScript + Tailwind CSS v4**, responsive mobile/desktop layout, Dark Mode, High Contrast & Large Text accessibility |
| **Bilingual RTL / LTR** | Partial localization with mixed direction strings | Native **Arabic (RTL)** default + instant **English (LTR)** switching |
| **Payslip** | Rigid `AOLDataStreaming.jsp` iframe | Structured **OMR (3-decimal)** payslip card, Privacy Mask toggle, Recharts annual trend, **Print PDF** & **Export CSV** |
| **Absence Management** | Crowded 14-column table | All **19 official Omani statutory leave types**, live day calculation, entitlement balances, filters, draft/submit & mock document upload |
| **Enterprise Search** | Slow postback dropdown | Instant **`Ctrl+K` Command Palette** searching modules, leave types, transactions, notifications & guides |
| **HR Letters & National ID** | Basic static forms | Live **bilingual HR Letter Studio** with print-ready preview & QR mockup + visual **Omani Civil ID card** with expiry countdown |
| **Transaction Monitor** | Fragmented status tables | Visual **multi-stage approval stepper** synced live with every self-service action |

---

## Included Modules (12 Complete Screens)

1. **Modern Login Experience** (`Employee ID` + simulated `Mobile PKI / Civil ID` + Accessibility & Language selector)
2. **Executive Dashboard** (KPI cards, salary trend chart, leave utilization chart, quick actions, recent worklist & transactions)
3. **Personal Information** (Basic Details, Phone Numbers CRUD, Oman-localized Main & Other Addresses with cascading **Governorate → Wilayat**, Street/Way/House No., Emergency Contacts)
4. **Payslip & Payroll Analytics** (12 months of synthetic OMR payslips, month-over-month diff, Privacy Mask, Print PDF & CSV)
5. **Absence Management** (Absence Summary + Entitlement Balances across all 19 Omani leave types)
6. **Oman HR Letter Studio** (Salary Certificate, Bank Transfer, Employment Verification, Embassy Letter, To Whom It May Concern with live print preview)
7. **Update National ID Expiry Date** (Visual Omani Civil ID preview, expiry countdown alert, renewal form)
8. **Transaction Monitor** (Live visual approval stepper tracking every request)
9. **Worklist & Vacation Rules** (Actionable notifications inbox + automatic out-of-office delegation rules)
10. **Voluntary Termination** (Notice period calculator, clearance checklist preview, guarded demo submission)
11. **Reports & View Requests** (Oman Sick Leave Details Report with Recharts & CSV export + interactive Concurrent Requests runner)
12. **Mawred Guide (SS) & Preferences** (All 4 official self-service guides, Legacy vs. Modern comparison, Dark Mode, Accessibility, Favorites & Demo Reset)

---

## Getting Started Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Recharts** (payroll & leave analytics)
- **IBM Plex Sans Arabic** & **Plus Jakarta Sans** typography

---

## Disclaimer

This repository is an independent UI/UX modernization prototype built strictly with synthetic mock data for development and demonstration purposes. It is not affiliated with, endorsed by, or connected to the Ministry of Labour or any official government portal.
