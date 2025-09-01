import React from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CanteenProvider } from './context/CanteenContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import UserMenu from './pages/UserMenu';
import CartView from './pages/CartView';
import UserOrders from './pages/UserOrders';
import AdminDashboard from './pages/AdminDashboard';
import AdminMenu from './pages/AdminMenu';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

const AppContent: React.FC = () => {
    const location = useLocation();
    const { currentUser } = useAuth();
    const isLoginPage = location.pathname === '/login';

    return (
        <div className="min-h-screen bg-slate-100 font-sans flex flex-col">
            {!isLoginPage && currentUser && <Header />}
            <main className={`container mx-auto p-4 md:p-8 flex-grow ${isLoginPage ? 'flex' : ''}`}>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    
                    <Route path="/menu" element={<ProtectedRoute><UserMenu /></ProtectedRoute>} />
                    <Route path="/cart" element={<ProtectedRoute><CartView /></ProtectedRoute>} />
                    <Route path="/orders" element={<ProtectedRoute><UserOrders /></ProtectedRoute>} />
                    
                    <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
                    <Route path="/admin/menu" element={<ProtectedRoute adminOnly={true}><AdminMenu /></ProtectedRoute>} />

                    <Route path="/" element={<Navigate to="/login" />} />
                </Routes>
            </main>
            {!isLoginPage && currentUser && (
                <footer className="bg-white shadow-inner mt-8">
                    <div className="container mx-auto px-4 py-4 text-center text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Hunger Rush. All Rights Reserved.
                    </div>
                </footer>
            )}
        </div>
    );
}

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CanteenProvider>
        <HashRouter>
          <AppContent />
        </HashRouter>
      </CanteenProvider>
    </AuthProvider>
  );
};

export default App;