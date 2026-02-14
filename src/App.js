import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import OwnerRegisterPage from './pages/public/OwnerRegisterPage';
import ClientRegisterPage from './pages/public/ClientRegisterPage';

// Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard';
import AddUnitPage from './pages/owner/AddUnitPage';
import UnitStatusPage from './pages/owner/UnitStatusPage';
import EditUnitPage from './pages/owner/EditUnitPage';
import OwnerBookingsPage from './pages/owner/OwnerBookingsPage';

// Client Pages
import ClientDashboard from './pages/client/ClientDashboard';
import SearchResultsPage from './pages/client/SearchResultsPage';
import UnitDetailPage from './pages/client/UnitDetailPage';
import InquiryPage from './pages/client/InquiryPage';
import ClientBookingsPage from './pages/client/ClientBookingsPage';
import ContractPage from './pages/client/ContractPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UnitApprovalPage from './pages/admin/UnitApprovalPage';
import InquiryManagementPage from './pages/admin/InquiryManagementPage';
import BookingManagementPage from './pages/admin/BookingManagementPage';
import AnalyticsPage from './pages/admin/AnalyticsPage';
import SalespersonsPage from './pages/admin/SalespersonsPage';

// Component to conditionally show Navbar
const AppContent = () => {
  const location = useLocation();
  const showNavbar = !['/', '/login', '/register', '/register/owner', '/register/client'].includes(location.pathname);
  
  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/register/owner" element={<OwnerRegisterPage />} />
        <Route path="/register/client" element={<ClientRegisterPage />} />

        {/* Public Browse Routes - No login required */}
        <Route path="/search" element={<SearchResultsPage />} />
        <Route path="/unit/:id" element={<UnitDetailPage />} />

        {/* Owner Routes */}
        <Route 
          path="/owner/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['owner']}>
              <OwnerDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/owner/add-unit" 
          element={
            <ProtectedRoute allowedRoles={['owner']}>
              <AddUnitPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/owner/units" 
          element={
            <ProtectedRoute allowedRoles={['owner']}>
              <UnitStatusPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/owner/units/:id/edit" 
          element={
            <ProtectedRoute allowedRoles={['owner']}>
              <EditUnitPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/owner/bookings" 
          element={
            <ProtectedRoute allowedRoles={['owner']}>
              <OwnerBookingsPage />
            </ProtectedRoute>
          } 
        />

        {/* Client Routes - Login Required */}
        <Route 
          path="/client/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['client']}>
              <ClientDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/client/search" 
          element={
            <ProtectedRoute allowedRoles={['client']}>
              <SearchResultsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/client/unit/:id" 
          element={
            <ProtectedRoute allowedRoles={['client']}>
              <UnitDetailPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/client/inquiry/:unitId" 
          element={
            <ProtectedRoute allowedRoles={['client']}>
              <InquiryPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/client/bookings" 
          element={
            <ProtectedRoute allowedRoles={['client']}>
              <ClientBookingsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/client/contract/:bookingId" 
          element={
            <ProtectedRoute allowedRoles={['client']}>
              <ContractPage />
            </ProtectedRoute>
          } 
        />

        {/* Admin Routes */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/units" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <UnitApprovalPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/inquiries" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <InquiryManagementPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/bookings" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <BookingManagementPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/analytics" 
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AnalyticsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/salespersons" 
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <SalespersonsPage />
            </ProtectedRoute>
          } 
        />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <AppContent />
        </Router>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;

