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
import AdminLoginScreen from './admin/AdminLoginScreen';
import AdminDashboardScreen from './admin/AdminDashboardScreen';
import AdminStudentsScreen from './admin/AdminStudentsScreen';
import AdminVerificationsScreen from './admin/AdminVerificationsScreen';
import AdminAssessmentsScreen from './admin/AdminAssessmentsScreen';
import AdminQuestionBankScreen from './admin/AdminQuestionBankScreen';
import AdminLiveMonitoringScreen from './admin/AdminLiveMonitoringScreen';
import AdminLeaderboardScreen from './admin/AdminLeaderboardScreen';
import './App.css';

function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const onLocationChange = () => {
      setCurrentHash(window.location.hash);
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  const cleanPath = currentPath.toLowerCase().replace(/\/$/, '');

  // Hash-based admin routing overrides
  if (currentHash === '#admin-dashboard') {
    return <AdminDashboardScreen />;
  }

  if (currentHash === '#admin-students') {
    return <AdminStudentsScreen />;
  }

  if (currentHash === '#admin-verifications') {
    return <AdminVerificationsScreen />;
  }

  if (currentHash === '#admin-assessments') {
    return <AdminAssessmentsScreen />;
  }

  if (currentHash === '#admin-question-bank') {
    return <AdminQuestionBankScreen />;
  }

  if (currentHash === '#admin-live-monitoring') {
    return <AdminLiveMonitoringScreen />;
  }

  if (currentHash === '#admin-leaderboards') {
    return <AdminLeaderboardScreen />;
  }

  if (currentHash === '#admin' || currentHash === '#admin-login') {
    return <AdminLoginScreen />;
  }

  // Admin path-based routes
  if (cleanPath === '/admin/dashboard' || cleanPath === '/admin-dashboard') {
    return <AdminDashboardScreen />;
  }

  if (cleanPath === '/admin/students' || cleanPath === '/admin-students') {
    return <AdminStudentsScreen />;
  }

  if (cleanPath === '/admin/verifications' || cleanPath === '/admin-verifications') {
    return <AdminVerificationsScreen />;
  }

  if (cleanPath === '/admin/assessments' || cleanPath === '/admin-assessments') {
    return <AdminAssessmentsScreen />;
  }

  if (cleanPath === '/admin/question-bank' || cleanPath === '/admin-question-bank') {
    return <AdminQuestionBankScreen />;
  }

  if (cleanPath === '/admin/live-monitoring' || cleanPath === '/admin-live-monitoring') {
    return <AdminLiveMonitoringScreen />;
  }

  if (cleanPath === '/admin/leaderboards' || cleanPath === '/admin-leaderboards') {
    return <AdminLeaderboardScreen />;
  }

  if (cleanPath === '/admin' || cleanPath === '/admin/login' || cleanPath === '/admin-login') {
    return <AdminLoginScreen />;
  }

  // Check path-based routes
  if (cleanPath === '/olympic-metric' || cleanPath === '/olympicmetric' || cleanPath === '/olympic') {
    return <OlympicMetric />;
  }

  if (cleanPath === '/login') return <LoginScreen />;
  if (cleanPath === '/register') return <RegisterScreen />;
  if (cleanPath === '/dashboard' || cleanPath === '/student-dashboard') return <StudentDashboard />;
  if (cleanPath === '/assessments') return <AssessmentsScreen />;
  if (cleanPath === '/results') return <ResultsScreen />;
  if (cleanPath === '/leaderboard') return <LeaderboardScreen />;
  if (cleanPath === '/scholarships') return <ScholarshipsScreen />;
  if (cleanPath === '/certificates') return <CertificatesScreen />;
  if (cleanPath === '/achievements') return <AchievementsScreen />;
  if (cleanPath === '/notifications') return <NotificationsScreen />;
  if (cleanPath === '/profile') return <ProfileScreen />;
  if (cleanPath === '/settings') return <SettingsScreen />;
  if (cleanPath === '/help') return <HelpSupportScreen />;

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

  if (currentHash === '#student-leaderboard') {
    return <LeaderboardScreen />;
  }

  if (currentHash === '#student-scholarships') {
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

  if (currentHash === '#admin' || currentHash === '#admin-login') {
    return <AdminLoginScreen />;
  }

  if (currentHash === '#admin-dashboard') {
    return <AdminDashboardScreen />;
  }

  if (currentHash === '#olympic-metric' || currentHash === '#olympicmetric' || currentHash === '#olympic') {
    return <OlympicMetric />;
  }

  // Anchor sections on OlympicMetric screen
  if (
    currentHash === '#how-it-works' ||
    currentHash === '#scholarships' ||
    currentHash === '#leaderboard' ||
    currentHash === '#features' ||
    currentHash === '#faq'
  ) {
    return <OlympicMetric />;
  }

  // Default to OlympicMetric screen when visiting root URL /
  return <OlympicMetric />;
}

export default App;
