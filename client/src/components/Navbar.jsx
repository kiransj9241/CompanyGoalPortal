import React from 'react';
import { Bell, Search, Sun, Moon, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ darkMode, setDarkMode }) => {
    const { user } = useAuth();

    return (
        <header className="h-20 glass-panel flex items-center justify-between px-8 sticky top-4 z-10 w-full shadow-lg shadow-black/5 dark:shadow-black/20">
            <div className="flex items-center gap-4 flex-1 max-w-xl">
                <div className="relative w-full group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-secondary transition-colors" size={18} />
                    <input 
                        type="text" 
                        placeholder="Search goals, users, or reports..." 
                        className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-white/20 dark:border-slate-700/50 rounded-2xl py-3 pl-12 pr-4 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all shadow-inner"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">

                <button className="p-2 text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl transition-all relative outline-none focus:ring-2 focus:ring-secondary/50">
                    <Bell size={22} className="hover:animate-wiggle" />
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-danger rounded-full border-2 border-white dark:border-slate-800 animate-pulse"></span>
                </button>
                <button 
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl transition-all outline-none focus:ring-2 focus:ring-secondary/50"
                >
                    <div className="transform transition-transform duration-500 hover:rotate-45">
                        {darkMode ? <Sun size={22} /> : <Moon size={22} />}
                    </div>
                </button>
                <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
                <div className="flex items-center gap-3 cursor-pointer group">
                    <div className="text-right hidden md:block">
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200 block leading-none">{user?.name}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 capitalize">{user?.role}</span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-blue-600 text-white flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform border border-white/20">
                        {user?.name?.charAt(0)}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
