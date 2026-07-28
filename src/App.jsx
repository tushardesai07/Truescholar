import React, { useState, useEffect, lazy, Suspense } from 'react';
import './App.css';

// Lazy-loaded screens — each becomes its own chunk (loaded on demand)
const OlympicMetric              = lazy(() => import('./screens/OlympicMetric'));
const LoginScreen                = lazy(() => import('./screens/LoginScreen'));
const RegisterScreen             = lazy(() => import('./screens/RegisterScreen'));
const VerifyOtpScreen            = lazy(() => import('./screens/VerifyOtpScreen'));
const IdentityVerificationScreen = lazy(() => import('./screens/IdentityVerificationScreen'));
const AccountCreatedScreen       = lazy(() => import('./screens/AccountCreatedScreen'));

// Onboarding
const WelcomeScreen              = lazy(() => import('./onboarding/WelcomeScreen'));
const SelectStudentTypeScreen    = lazy(() => import('./onboarding/SelectStudentTypeScreen'));
const AcademicInfoScreen         = lazy(() => import('./onboarding/AcademicInfoScreen'));
const SchoolDetailsScreen        = lazy(() => import('./onboarding/SchoolDetailsScreen'));
const InterestsScreen            = lazy(() => import('./onboarding/InterestsScreen'));
const ProfileCompleteScreen      = lazy(() => import('./onboarding/ProfileCompleteScreen'));

// Student
const StudentDashboard           = lazy(() => import('./student/StudentDashboard'));
const AssessmentsScreen          = lazy(() => import('./student/AssessmentsScreen'));
const ResultsScreen              = lazy(() => import('./student/ResultsScreen'));
const LeaderboardScreen          = lazy(() => import('./student/LeaderboardScreen'));
const ScholarshipsScreen         = lazy(() => import('./student/ScholarshipsScreen'));
const CertificatesScreen         = lazy(() => import('./student/CertificatesScreen'));
const AchievementsScreen         = lazy(() => import('./student/AchievementsScreen'));
const NotificationsScreen        = lazy(() => import('./student/NotificationsScreen'));
const ProfileScreen              = lazy(() => import('./student/ProfileScreen'));
const HelpSupportScreen          = lazy(() => import('./student/HelpSupportScreen'));

// Settings
const SettingsScreen             = lazy(() => import('./setting/SettingsScreen'));
const SettingNotificationScreen  = lazy(() => import('./setting/SettingNotificationScreen'));
const SettingSecurityScreen      = lazy(() => import('./setting/SettingSecurityScreen'));
const SettingPayoutsScreen       = lazy(() => import('./setting/SettingPayoutsScreen'));
const SettingPreferencesScreen   = lazy(() => import('./setting/SettingPreferencesScreen'));

// Admin
const AdminLoginScreen           = lazy(() => import('./admin/AdminLoginScreen'));
const AdminDashboardScreen       = lazy(() => import('./admin/AdminDashboardScreen'));
const AdminStudentsScreen        = lazy(() => import('./admin/AdminStudentsScreen'));
const AdminVerificationsScreen   = lazy(() => import('./admin/AdminVerificationsScreen'));
const AdminAssessmentsScreen     = lazy(() => import('./admin/AdminAssessmentsScreen'));
const AdminQuestionBankScreen    = lazy(() => import('./admin/AdminQuestionBankScreen'));
const AdminLiveMonitoringScreen  = lazy(() => import('./admin/AdminLiveMonitoringScreen'));
const AdminLeaderboardScreen     = lazy(() => import('./admin/AdminLeaderboardScreen'));
const AdminScholarshipsScreen    = lazy(() => import('./admin/AdminScholarshipsScreen'));
const AdminCertificatesScreen    = lazy(() => import('./admin/AdminCertificatesScreen'));
const AdminSponsorsScreen        = lazy(() => import('./admin/AdminSponsorsScreen'));
const AdminReportsScreen         = lazy(() => import('./admin/AdminReportsScreen'));
const AdminAnalyticsScreen       = lazy(() => import('./admin/AdminAnalyticsScreen'));
const AdminAIMonitoringScreen    = lazy(() => import('./admin/AdminAIMonitoringScreen'));
const AdminFraudDetectionScreen  = lazy(() => import('./admin/AdminFraudDetectionScreen'));
const AdminSettingsScreen        = lazy(() => import('./admin/AdminSettingsScreen'));

// Minimal loading fallback shown while a chunk is being fetched
function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: 'var(--bg-primary, #0a0a0f)',
      color: 'var(--text-secondary, #888)',
      fontSize: '14px',
      letterSpacing: '0.05em',
    }}>
      Loading…
    </div>
  );
}

function AppRoutes() {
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

  // Resolve which screen to render — a single component reference
  let Screen = OlympicMetric; // default

  // --- Hash-based admin routes ---
  if (currentHash === '#admin-dashboard')      Screen = AdminDashboardScreen;
  else if (currentHash === '#admin-students')       Screen = AdminStudentsScreen;
  else if (currentHash === '#admin-verifications')  Screen = AdminVerificationsScreen;
  else if (currentHash === '#admin-assessments')    Screen = AdminAssessmentsScreen;
  else if (currentHash === '#admin-question-bank')  Screen = AdminQuestionBankScreen;
  else if (currentHash === '#admin-live-monitoring')Screen = AdminLiveMonitoringScreen;
  else if (currentHash === '#admin-leaderboards')   Screen = AdminLeaderboardScreen;
  else if (currentHash === '#admin-scholarships')   Screen = AdminScholarshipsScreen;
  else if (currentHash === '#admin-certificates')   Screen = AdminCertificatesScreen;
  else if (currentHash === '#admin-sponsors')        Screen = AdminSponsorsScreen;
  else if (currentHash === '#admin-reports')         Screen = AdminReportsScreen;
  else if (currentHash === '#admin-analytics')       Screen = AdminAnalyticsScreen;
  else if (currentHash === '#admin-ai-monitoring')   Screen = AdminAIMonitoringScreen;
  else if (currentHash === '#admin-fraud-detection') Screen = AdminFraudDetectionScreen;
  else if (currentHash === '#admin-settings')        Screen = AdminSettingsScreen;
  else if (currentHash === '#admin' || currentHash === '#admin-login') Screen = AdminLoginScreen;

  // --- Path-based admin routes ---
  else if (cleanPath === '/admin/dashboard'      || cleanPath === '/admin-dashboard')      Screen = AdminDashboardScreen;
  else if (cleanPath === '/admin/students'       || cleanPath === '/admin-students')       Screen = AdminStudentsScreen;
  else if (cleanPath === '/admin/verifications'  || cleanPath === '/admin-verifications')  Screen = AdminVerificationsScreen;
  else if (cleanPath === '/admin/assessments'    || cleanPath === '/admin-assessments')    Screen = AdminAssessmentsScreen;
  else if (cleanPath === '/admin/question-bank'  || cleanPath === '/admin-question-bank')  Screen = AdminQuestionBankScreen;
  else if (cleanPath === '/admin/live-monitoring'|| cleanPath === '/admin-live-monitoring')Screen = AdminLiveMonitoringScreen;
  else if (cleanPath === '/admin/leaderboards'   || cleanPath === '/admin-leaderboards')   Screen = AdminLeaderboardScreen;
  else if (cleanPath === '/admin/scholarships'   || cleanPath === '/admin-scholarships')   Screen = AdminScholarshipsScreen;
  else if (cleanPath === '/admin/certificates'   || cleanPath === '/admin-certificates')   Screen = AdminCertificatesScreen;
  else if (cleanPath === '/admin/sponsors'        || cleanPath === '/admin-sponsors')        Screen = AdminSponsorsScreen;
  else if (cleanPath === '/admin/reports'         || cleanPath === '/admin-reports')         Screen = AdminReportsScreen;
  else if (cleanPath === '/admin/analytics'       || cleanPath === '/admin-analytics')       Screen = AdminAnalyticsScreen;
  else if (cleanPath === '/admin/ai-monitoring'   || cleanPath === '/admin-ai-monitoring')   Screen = AdminAIMonitoringScreen;
  else if (cleanPath === '/admin/fraud-detection' || cleanPath === '/admin-fraud-detection') Screen = AdminFraudDetectionScreen;
  else if (cleanPath === '/admin/settings'        || cleanPath === '/admin-settings')        Screen = AdminSettingsScreen;
  else if (cleanPath === '/admin' || cleanPath === '/admin/login' || cleanPath === '/admin-login') Screen = AdminLoginScreen;

  // --- Path-based student / public routes ---
  else if (cleanPath === '/olympic-metric' || cleanPath === '/olympicmetric' || cleanPath === '/olympic') Screen = OlympicMetric;
  else if (cleanPath === '/login')                                                         Screen = LoginScreen;
  else if (cleanPath === '/register')                                                      Screen = RegisterScreen;
  else if (cleanPath === '/dashboard' || cleanPath === '/student-dashboard')               Screen = StudentDashboard;
  else if (cleanPath === '/assessments')                                                   Screen = AssessmentsScreen;
  else if (cleanPath === '/results')                                                       Screen = ResultsScreen;
  else if (cleanPath === '/leaderboard')                                                   Screen = LeaderboardScreen;
  else if (cleanPath === '/scholarships')                                                  Screen = ScholarshipsScreen;
  else if (cleanPath === '/certificates')                                                  Screen = CertificatesScreen;
  else if (cleanPath === '/achievements')                                                  Screen = AchievementsScreen;
  else if (cleanPath === '/notifications')                                                 Screen = NotificationsScreen;
  else if (cleanPath === '/profile')                                                       Screen = ProfileScreen;
  else if (cleanPath === '/settings')                                                      Screen = SettingsScreen;
  else if (cleanPath === '/help')                                                          Screen = HelpSupportScreen;

  // --- Hash-based student / auth routes ---
  else if (currentHash === '#login')                                                       Screen = LoginScreen;
  else if (currentHash === '#register')                                                    Screen = RegisterScreen;
  else if (currentHash === '#verify-otp')                                                  Screen = VerifyOtpScreen;
  else if (currentHash === '#identity-verification' || currentHash === '#verify-identity') Screen = IdentityVerificationScreen;
  else if (currentHash === '#account-created'       || currentHash === '#verified')        Screen = AccountCreatedScreen;
  else if (currentHash === '#onboarding'            || currentHash === '#welcome')         Screen = WelcomeScreen;
  else if (currentHash === '#select-student-type'   || currentHash === '#student-type')   Screen = SelectStudentTypeScreen;
  else if (currentHash === '#academic-info'          || currentHash === '#academic')       Screen = AcademicInfoScreen;
  else if (currentHash === '#school-details'         || currentHash === '#school')         Screen = SchoolDetailsScreen;
  else if (currentHash === '#interests'              || currentHash === '#interest')        Screen = InterestsScreen;
  else if (currentHash === '#profile-complete'       || currentHash === '#complete')       Screen = ProfileCompleteScreen;
  else if (currentHash === '#assessments')                                                 Screen = AssessmentsScreen;
  else if (currentHash === '#results')                                                     Screen = ResultsScreen;
  else if (currentHash === '#student-leaderboard')                                         Screen = LeaderboardScreen;
  else if (currentHash === '#student-scholarships')                                        Screen = ScholarshipsScreen;
  else if (currentHash === '#certificates')                                                Screen = CertificatesScreen;
  else if (currentHash === '#achievements')                                                Screen = AchievementsScreen;
  else if (currentHash === '#notifications')                                               Screen = NotificationsScreen;
  else if (currentHash === '#profile')                                                     Screen = ProfileScreen;
  else if (currentHash === '#help' || currentHash === '#help-support')                    Screen = HelpSupportScreen;
  else if (currentHash === '#setting-notifications' || currentHash === '#settings/notifications') Screen = SettingNotificationScreen;
  else if (currentHash === '#setting-security'      || currentHash === '#settings/security')      Screen = SettingSecurityScreen;
  else if (currentHash === '#setting-payouts'       || currentHash === '#settings/payouts')       Screen = SettingPayoutsScreen;
  else if (currentHash === '#setting-preferences'   || currentHash === '#settings/preferences')   Screen = SettingPreferencesScreen;
  else if (currentHash === '#settings'              || currentHash === '#setting')                 Screen = SettingsScreen;
  else if (currentHash === '#dashboard'             || currentHash === '#student-dashboard')       Screen = StudentDashboard;
  else if (
    currentHash === '#how-it-works' ||
    currentHash === '#scholarships'  ||
    currentHash === '#leaderboard'   ||
    currentHash === '#features'      ||
    currentHash === '#faq'
  ) Screen = OlympicMetric;

  return <Screen />;
}

// Wrap the router in a single Suspense so lazy chunks work correctly
function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AppRoutes />
    </Suspense>
  );
}

export default App;
