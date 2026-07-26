import React, { useState, useEffect } from 'react';
import OlympicMetric from './screens/OlympicMetric';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import VerifyOtpScreen from './screens/VerifyOtpScreen';
import IdentityVerificationScreen from './screens/IdentityVerificationScreen';
import AccountCreatedScreen from './screens/AccountCreatedScreen';
import WelcomeScreen from './onboarding/WelcomeScreen';
import SelectStudentTypeScreen from './onboarding/SelectStudentTypeScreen';
import AcademicInfoScreen from './onboarding/AcademicInfoScreen';
import SchoolDetailsScreen from './onboarding/SchoolDetailsScreen';
import InterestsScreen from './onboarding/InterestsScreen';
import ProfileCompleteScreen from './onboarding/ProfileCompleteScreen';
import StudentDashboard from './student/StudentDashboard';
import AssessmentsScreen from './student/AssessmentsScreen';
import ResultsScreen from './student/ResultsScreen';
import LeaderboardScreen from './student/LeaderboardScreen';
import ScholarshipsScreen from './student/ScholarshipsScreen';
import CertificatesScreen from './student/CertificatesScreen';
import AchievementsScreen from './student/AchievementsScreen';
import NotificationsScreen from './student/NotificationsScreen';
import ProfileScreen from './student/ProfileScreen';
import HelpSupportScreen from './student/HelpSupportScreen';
import SettingsScreen from './setting/SettingsScreen';
import SettingNotificationScreen from './setting/SettingNotificationScreen';
import SettingSecurityScreen from './setting/SettingSecurityScreen';
import SettingPayoutsScreen from './setting/SettingPayoutsScreen';
import SettingPreferencesScreen from './setting/SettingPreferencesScreen';
import './App.css';

function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentHash(window.location.hash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Simple routing based on hash
  if (currentHash === '#login') {
    return <LoginScreen />;
  }

  if (currentHash === '#register') {
    return <RegisterScreen />;
  }

  if (currentHash === '#verify-otp') {
    return <VerifyOtpScreen />;
  }

  if (currentHash === '#identity-verification' || currentHash === '#verify-identity') {
    return <IdentityVerificationScreen />;
  }

  if (currentHash === '#account-created' || currentHash === '#verified') {
    return <AccountCreatedScreen />;
  }

  if (currentHash === '#onboarding' || currentHash === '#welcome') {
    return <WelcomeScreen />;
  }

  if (currentHash === '#select-student-type' || currentHash === '#student-type') {
    return <SelectStudentTypeScreen />;
  }

  if (currentHash === '#academic-info' || currentHash === '#academic') {
    return <AcademicInfoScreen />;
  }

  if (currentHash === '#school-details' || currentHash === '#school') {
    return <SchoolDetailsScreen />;
  }

  if (currentHash === '#interests' || currentHash === '#interest') {
    return <InterestsScreen />;
  }

  if (currentHash === '#profile-complete' || currentHash === '#complete') {
    return <ProfileCompleteScreen />;
  }

  if (currentHash === '#assessments') {
    return <AssessmentsScreen />;
  }

  if (currentHash === '#results') {
    return <ResultsScreen />;
  }

  if (currentHash === '#leaderboard') {
    return <LeaderboardScreen />;
  }

  if (currentHash === '#scholarships') {
    return <ScholarshipsScreen />;
  }

  if (currentHash === '#certificates') {
    return <CertificatesScreen />;
  }

  if (currentHash === '#achievements') {
    return <AchievementsScreen />;
  }

  if (currentHash === '#notifications') {
    return <NotificationsScreen />;
  }

  if (currentHash === '#profile') {
    return <ProfileScreen />;
  }

  if (currentHash === '#help' || currentHash === '#help-support') {
    return <HelpSupportScreen />;
  }

  if (currentHash === '#setting-notifications' || currentHash === '#settings/notifications') {
    return <SettingNotificationScreen />;
  }

  if (currentHash === '#setting-security' || currentHash === '#settings/security') {
    return <SettingSecurityScreen />;
  }

  if (currentHash === '#setting-payouts' || currentHash === '#settings/payouts') {
    return <SettingPayoutsScreen />;
  }

  if (currentHash === '#setting-preferences' || currentHash === '#settings/preferences') {
    return <SettingPreferencesScreen />;
  }

  if (currentHash === '#settings' || currentHash === '#setting') {
    return <SettingsScreen />;
  }

  if (currentHash === '#dashboard' || currentHash === '#student-dashboard') {
    return <StudentDashboard />;
  }

  if (currentHash === '#olympic-metric') {
    return <OlympicMetric />;
  }

  return <StudentDashboard />;
}

export default App;
