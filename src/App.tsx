import React from 'react';
import { MawridProvider, useMawrid } from './context/MawridContext';
import { Layout } from './components/Layout';
import { LoginScreen } from './components/LoginScreen';
import { DashboardPage } from './pages/DashboardPage';
import { PersonalInfoPage } from './pages/PersonalInfoPage';
import { PayslipPage } from './pages/PayslipPage';
import { AbsencePage } from './pages/AbsencePage';
import { HRLetterPage } from './pages/HRLetterPage';
import { NationalIdPage } from './pages/NationalIdPage';
import { TransactionMonitorPage } from './pages/TransactionMonitorPage';
import { WorklistPage } from './pages/WorklistPage';
import { VoluntaryTerminationPage } from './pages/VoluntaryTerminationPage';
import { ReportsPage } from './pages/ReportsPage';
import { GuidePage } from './pages/GuidePage';
import { PreferencesPage } from './pages/PreferencesPage';

const MawridRouter: React.FC = () => {
  const { isAuthenticated, activePage } = useMawrid();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <Layout>
      {activePage === 'dashboard' && <DashboardPage />}
      {activePage === 'personal-info' && <PersonalInfoPage />}
      {activePage === 'payslip' && <PayslipPage />}
      {activePage === 'absence' && <AbsencePage />}
      {activePage === 'hr-letter' && <HRLetterPage />}
      {activePage === 'national-id' && <NationalIdPage />}
      {activePage === 'transaction-monitor' && <TransactionMonitorPage />}
      {activePage === 'worklist' && <WorklistPage />}
      {activePage === 'voluntary-termination' && <VoluntaryTerminationPage />}
      {activePage === 'reports' && <ReportsPage />}
      {activePage === 'guide' && <GuidePage />}
      {activePage === 'preferences' && <PreferencesPage />}
    </Layout>
  );
};

export function App() {
  return (
    <MawridProvider>
      <MawridRouter />
    </MawridProvider>
  );
}

export default App;
