import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import { AuthProvider } from "./contexts/AuthContext";
import NotFound from "./pages/NotFound";
import ServiceBrowser from './pages/service-browser';
import AdminDashboard from './pages/admin-dashboard';
import AdminServiceManagement from './pages/admin-service-management';
import AdminStaffManagement from './pages/admin-staff-management';
import AdminCustomerManagement from './pages/admin-customer-management';
import HomePage from './pages/home-page';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

const Routes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <ScrollToTop />
          <RouterRoutes>
            {/* Auth Routes */}
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/signup" element={<Signup />} />
            
            {/* Main Application Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/service-browser" element={<ServiceBrowser />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/admin-service-management" element={<AdminServiceManagement />} />
            <Route path="/admin-staff-management" element={<AdminStaffManagement />} />
            <Route path="/admin-customer-management" element={<AdminCustomerManagement />} />
            <Route path="/home-page" element={<HomePage />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default Routes;
