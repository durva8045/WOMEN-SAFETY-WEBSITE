import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import GuestRoute from './components/GuestRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SOS from './pages/SOS';
import Siren from './pages/Siren';
import LiveLocation from './pages/LiveLocation';
import EmergencyContacts from './pages/EmergencyContacts';
import FakeCall from './pages/FakeCall';
import ReportIncident from './pages/ReportIncident';
import SafetyTips from './pages/SafetyTips';

import 'react-toastify/dist/ReactToastify.css';

/**
 * Women Safety — React UI; auth via LocalStorage (no backend).
 */
function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/sos" element={<SOS />} />
              <Route path="/siren" element={<Siren />} />
              <Route path="/location" element={<LiveLocation />} />
              <Route path="/contacts" element={<EmergencyContacts />} />
              <Route path="/fake-call" element={<FakeCall />} />
              <Route path="/report" element={<ReportIncident />} />
              <Route path="/tips" element={<SafetyTips />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <ToastContainer
          position="top-center"
          autoClose={2800}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
