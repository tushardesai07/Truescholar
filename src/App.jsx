import React, { useState, useEffect } from 'react';
import OlympicMetric from './screens/OlympicMetric';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import VerifyOtpScreen from './screens/VerifyOtpScreen';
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

  return (
    <>
      <OlympicMetric />
    </>
  );
}

export default App;
