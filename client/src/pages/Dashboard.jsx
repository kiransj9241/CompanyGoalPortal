import React from 'react';
import { motion } from 'framer-motion';
import { 
    Target, 
    CheckCircle2, 
    Clock, 
    AlertCircle,
    ArrowUpRight,
    TrendingUp,
    Calendar
} from 'lucide-react';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';

const data = [
    { name: 'Q1', target: 80, actual: 75 },
    { name: 'Q2', target: 85, actual: 90 },
    { name: 'Q3', target: 90, actual: 82 },
    { name: 'Q4', target: 95, actual: 0 },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

const Dashboard = () => {
    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 drop-shadow-sm">Goal Dashboard</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Track your performance and achievements</p>
                </div>
                <div className="flex gap-4">
                    <button className="glass bg-white/60 dark:bg-slate-800/60 hover:bg-white/80 dark:hover:bg-slate-700/80 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm transition-all hover:shadow-md border border-white/50 dark:border-slate-600/50 text-slate-700 dark:text-slate-300">
                        <Calendar size={18} className="text-secondary" />
                        Cycle: 2026-27
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Goals', value: '8', icon: Target, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', badge: '100% Assigned', delta: '+2 from last cycle' },
                    { label: 'Completion Rate', value: '82%', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', badge: 'On Track', delta: 'Above average' },
                    { label: 'Pending Approvals', value: '0', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20', badge: 'Settled', delta: 'All approved' },
                    { label: 'Upcoming Deadlines', value: '3', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20', badge: 'High Priority', delta: 'Ends in 14 days' },
                ].map((stat, i) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                        key={stat.label} 
                        className="glass p-6 group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                    >
                        <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-gradient-to-br from-white/40 to-transparent blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} ${stat.border} border shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all`}>
                                <stat.icon size={26} strokeWidth={2.5} />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md rounded-full text-slate-500 dark:text-slate-400 border border-white/20 dark:border-slate-700/50 shadow-sm">
                                {stat.badge}
                            </span>
                        </div>
                        <h3 className="text-slate-500 dark:text-slate-400 text-sm font-semibold relative z-10">{stat.label}</h3>
                        <div className="flex items-baseline gap-2 mt-2 relative z-10">
                            <span className="text-4xl font-extrabold text-slate-800 dark:text-slate-100 drop-shadow-sm">{stat.value}</span>
                            <span className="text-xs text-emerald-500 flex items-center gap-1 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded text-emerald-600 dark:text-emerald-400">
                                <ArrowUpRight size={12} strokeWidth={3} />
                            </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-3 font-medium relative z-10">{stat.delta}</p>
                    </motion.div>
                ))}
            </div>

            {/* Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-panel p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                    <div className="flex items-center justify-between mb-8 relative z-10">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Planned vs Actual Performance</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Quarterly progress tracking breakdown</p>
                        </div>
                        <div className="p-3 bg-white/50 dark:bg-slate-800/50 rounded-xl backdrop-blur-md shadow-sm border border-white/20 dark:border-slate-700/50">
                            <TrendingUp className="text-accent h-6 w-6" />
                        </div>
                    </div>
                    <div className="h-80 relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.2)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} dx={-10} />
                                <Tooltip 
                                    cursor={{fill: 'rgba(148, 163, 184, 0.1)'}}
                                    contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)' }}
                                />
                                <Bar dataKey="target" fill="#0f172a" radius={[6, 6, 0, 0]} name="Planned" barSize={40} />
                                <Bar dataKey="actual" fill="url(#colorView)" radius={[6, 6, 0, 0]} name="Actual" barSize={40} />
                                <defs>
                                    <linearGradient id="colorView" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#3b82f6" stopOpacity={1}/>
                                        <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.8}/>
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel p-8 relative overflow-hidden group">
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-3xl -ml-10 -mb-10"></div>
                    <h3 className="text-xl font-bold mb-8 text-slate-800 dark:text-slate-100 relative z-10">Goal Status Distribution</h3>
                    <div className="h-64 flex items-center justify-center relative z-10 group-hover:scale-105 transition-transform duration-500">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: 'On Track', value: 5 },
                                        { name: 'Completed', value: 2 },
                                        { name: 'At Risk', value: 1 },
                                    ]}
                                    innerRadius={75}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {COLORS.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry} style={{ filter: `drop-shadow(0px 4px 6px ${entry}40)` }} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}/>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-4 mt-6 relative z-10">
                        {[
                            { label: 'On Track', value: 5, color: '#10b981' },
                            { label: 'Completed', value: 2, color: '#3b82f6' },
                            { label: 'At Risk', value: 1, color: '#f59e0b' },
                        ].map((item) => (
                            <div key={item.label} className="flex items-center justify-between glass bg-white/30 dark:bg-slate-800/30 p-3 rounded-xl border border-white/20 dark:border-slate-700/30 hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }}></div>
                                    <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">{item.label}</span>
                                </div>
                                <span className="text-base font-bold text-slate-800 dark:text-slate-100">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
