import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
    const { user, loading } = useAuth();
    const [darkMode, setDarkMode] = React.useState(localStorage.getItem('theme') === 'dark');

    React.useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-slate-50 dark:bg-slate-950">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <>
            <div className="animated-bg">
                <div className="animated-bg-shape"></div>
            </div>
            <div className="flex min-h-screen relative z-10 transition-colors duration-300 transform-gpu p-4 gap-4">
                <Sidebar />
                <div className="flex-1 flex flex-col ml-[280px]">
                    <main className="pt-6 pb-2 px-2 flex-1 relative z-0">
                        <Outlet />
                    </main>
                </div>
            </div>
        </>
    );
};

export default Layout;
