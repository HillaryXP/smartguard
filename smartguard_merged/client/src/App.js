import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import Landing        from './pages/Landing';
import Login          from './pages/Login';
import Register       from './pages/Register';
import Dashboard      from './pages/Dashboard';
import AddProduct     from './pages/AddProduct';
import ProductDetails from './pages/ProductDetails';
import Profile        from './pages/Profile';

const Spinner = () => (
  <div style={{ minHeight: '100vh', background: 'var(--color-bg-base)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" style={{ animation: 'spin .8s linear infinite' }}>
      <circle cx="16" cy="16" r="12" stroke="var(--color-border)" strokeWidth="3"/>
      <path d="M16 4 A12 12 0 0 1 28 16" stroke="var(--color-brand-primary)" strokeWidth="3" strokeLinecap="round"/>
    </svg>
    <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
  </div>
);

const Protected = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  return user ? children : <Navigate to="/login" replace />;
};

const PublicOnly = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  return user ? <Navigate to="/dashboard" replace /> : children;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/"              element={<Landing />} />
    <Route path="/login"         element={<PublicOnly><Login /></PublicOnly>} />
    <Route path="/register"      element={<PublicOnly><Register /></PublicOnly>} />
    <Route path="/dashboard"     element={<Protected><Dashboard /></Protected>} />
    <Route path="/add-product"   element={<Protected><AddProduct /></Protected>} />
    <Route path="/products/:id"  element={<Protected><ProductDetails /></Protected>} />
    <Route path="/profile"       element={<Protected><Profile /></Protected>} />
    <Route path="*"              element={<Navigate to="/" replace />} />
  </Routes>
);

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'var(--color-bg-surface)',
                color: 'var(--color-text-primary)',
                border: '1px solid var(--color-border)',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                borderRadius: '8px',
              },
              success: { iconTheme: { primary: '#c8f53a', secondary: '#0e120d' } },
              error:   { iconTheme: { primary: '#ef4444', secondary: '#fff'    } },
            }}
          />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
