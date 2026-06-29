import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import CustomerPage from './pages/CustomerPage';
import AdminDashboard from './pages/AdminDashboard';
import TicketDetail from './pages/TicketDetail';
import LoginForm from './components/admin/LoginForm';

function AdminRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <LoginForm />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CustomerPage />} />
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/tickets/:id"
        element={
          <AdminRoute>
            <TicketDetail />
          </AdminRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
