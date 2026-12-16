import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import MedicalBillingPage from './pages/MedicalBillingPage';
import AccountReceivablePage from './pages/AccountReceivablePage';
import CredentialingPage from './pages/CredentialingPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import NotFound404 from './pages/NotFound404';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MainLayout({ children }) {
  return (
    <div className="app-layout">
      <Navbar />
      {children}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />
        <Route
          path="/about-us"
          element={
            <MainLayout>
              <AboutPage />
            </MainLayout>
          }
        />
        <Route
          path="/medical-billing-and-coding"
          element={
            <MainLayout>
              <MedicalBillingPage />
            </MainLayout>
          }
        />
        <Route
          path="/account-receivable-services"
          element={
            <MainLayout>
              <AccountReceivablePage />
            </MainLayout>
          }
        />
        <Route
          path="/credentialing"
          element={
            <MainLayout>
              <CredentialingPage />
            </MainLayout>
          }
        />
        <Route
          path="/contact-us"
          element={
            <MainLayout>
              <ContactPage />
            </MainLayout>
          }
        />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/404" element={<NotFound404 />} />
        <Route path="*" element={<NotFound404 />} />
      </Routes>
    </Router>
  );
}
