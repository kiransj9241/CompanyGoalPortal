import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
    LayoutDashboard, 
    Target, 
    Users, 
    FileText, 
    Settings, 
    LogOut,
    Bell,
    TrendingUp,
    Shield
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Sidebar = () => {
    const { user, logout } = useAuth();

    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['employee', 'manager', 'admin'] },
        { name: 'My Goals', icon: Target, path: '/my-goals', roles: ['employee', 'manager', 'admin'] },
        { name: 'Team Goals', icon: Users, path: '/team-goals', roles: ['manager', 'admin'] },
        { name: 'Admin Portal', icon: Shield, path: '/admin', roles: ['admin'] },
        { name: 'Reports', icon: FileText, path: '/reports', roles: ['manager', 'admin'] },
    ];

    const filteredItems = navItems.filter(item => item.roles.includes(user?.role));

    return (
        <div className="w-[260px] h-[calc(100vh-32px)] glass-panel dark:text-slate-100 text-slate-800 flex flex-col fixed left-4 top-4 z-20">
            <div className="p-6 text-2xl font-bold flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-secondary to-accent rounded-xl shadow-lg">
                    <Target className="text-white h-6 w-6" />
                </div>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-300">GoalPortal</span>
            </div>
            
            <nav className="flex-1 px-4 mt-2">
                {filteredItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all duration-300 group hover:shadow-md",
                            isActive 
                                ? "bg-gradient-to-r from-secondary/90 to-blue-500/90 text-white shadow-lg shadow-secondary/30 border border-white/20" 
                                : "hover:bg-white/40 dark:hover:bg-slate-700/50 hover:translate-x-1"
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon size={20} className={cn(
                                    "transition-colors",
                                    isActive ? "text-white" : "text-slate-500 group-hover:text-secondary dark:text-slate-400 dark:group-hover:text-blue-400"
                                )} />
                                <span className="font-medium">{item.name}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 mt-auto">
                <div className="glass bg-white/30 dark:bg-slate-800/40 border border-white/30 dark:border-slate-700/50 rounded-2xl p-4 mb-4 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent to-secondary flex items-center justify-center text-white font-bold shadow-inner border border-white/20">
                            {user?.name?.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold leading-none">{user?.name}</span>
                            <span className="text-xs text-slate-500 dark:text-slate-400 capitalize mt-1">{user?.role}</span>
                        </div>
                    </div>
                </div>
                <button 
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-danger dark:hover:text-red-400 transition-all w-full rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 group"
                >
                    <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
