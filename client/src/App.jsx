import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoadingScreen from './components/LoadingScreen'; // To be created
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MyGoals from './pages/MyGoals';
import TeamGoals from './pages/TeamGoals';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';
import DepartmentManagement from './pages/DepartmentManagement';
import AuditLogs from './pages/AuditLogs';
const Unauthorized = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in-up">
        <div className="glass p-10 rounded-3xl flex flex-col items-center text-center max-w-md shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-red-500/20 transition-all"></div>
            <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mb-6 border border-red-100 dark:border-red-800/30 text-red-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mb-2 group-hover:scale-105 transition-transform">Access Denied</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">You do not have the required permissions to view this page. Please contact your administrator if you believe this is a mistake.</p>
        </div>
    </div>
);

function App() {
  const { loading } = useAuth();

  if (loading) return <LoadingScreen />;

  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="my-goals" element={<MyGoals />} />
          <Route path="team-goals" element={<ProtectedRoute roles={['manager', 'admin']}><TeamGoals /></ProtectedRoute>} />
          <Route path="admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="admin/users" element={<ProtectedRoute roles={['admin']}><UserManagement /></ProtectedRoute>} />
          <Route path="admin/departments" element={<ProtectedRoute roles={['admin']}><DepartmentManagement /></ProtectedRoute>} />
          <Route path="reports" element={<ProtectedRoute roles={['admin', 'manager']}><AuditLogs /></ProtectedRoute>} />
          <Route path="unauthorized" element={<Unauthorized />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
