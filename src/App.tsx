import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SosProvider } from './context/SosContext';
import { AlertEndedScreen } from './screens/AlertEndedScreen';
import { CameraViewScreen } from './screens/CameraViewScreen';
import { FailedToSendScreen } from './screens/FailedToSendScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LocationPinScreen } from './screens/LocationPinScreen';
import { LoginOtpScreen } from './screens/LoginOtpScreen';
import { MoreDetailsScreen } from './screens/MoreDetailsScreen';
import { OtherServicesScreen } from './screens/OtherServicesScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ReceivedScreen } from './screens/ReceivedScreen';
import { SendingScreen } from './screens/SendingScreen';
import { SplashScreen } from './screens/SplashScreen';

const ROUTE_TITLES: Record<string, string> = {
  '/': '112 India SOS — Emergency Response',
  '/login': 'Log in with OTP | 112 India SOS',
  '/home': 'Home | 112 India SOS',
  '/services': 'Other Services | 112 India SOS',
  '/location': 'Confirm Location | 112 India SOS',
  '/sending': 'Sending Alert… | 112 India SOS',
  '/received': 'Alert Received | 112 India SOS',
  '/camera': 'Camera View | 112 India SOS',
  '/details': 'More Details | 112 India SOS',
  '/failed': 'Alert Not Sent | 112 India SOS',
  '/ended': 'Alert Ended | 112 India SOS',
  '/profile': 'Profile | 112 India SOS',
  '/history': 'SOS History | 112 India SOS',
};

function DocumentTitleSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] ?? '112 India SOS';
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  return (
    <>
      <DocumentTitleSync />
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<LoginOtpScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/services" element={<OtherServicesScreen />} />
        <Route path="/location" element={<LocationPinScreen />} />
        <Route path="/sending" element={<SendingScreen />} />
        <Route path="/received" element={<ReceivedScreen />} />
        <Route path="/camera" element={<CameraViewScreen />} />
        <Route path="/details" element={<MoreDetailsScreen />} />
        <Route path="/failed" element={<FailedToSendScreen />} />
        <Route path="/ended" element={<AlertEndedScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/history" element={<HistoryScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <SosProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </SosProvider>
  );
}
