import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Plus, 
    Search, 
    Filter, 
    ChevronDown, 
    MoreHorizontal,
    Edit3,
    Trash2,
    Eye,
    Target as TargetIcon,
    AlertCircle,
    Clock
} from 'lucide-react';
import api from '../utils/api';
import GoalModal from '../components/GoalModal';

const statusColors = {
    'Approved': 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400',
    'Pending Approval': 'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400',
    'Not Started': 'bg-slate-500/10 text-slate-600 border-slate-500/20 dark:text-slate-400',
    'On Track': 'bg-cyan-500/10 text-cyan-600 border-cyan-500/20 dark:text-cyan-400',
    'Completed': 'bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400',
    'Rejected': 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400',
    'Correction Required': 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400',
};

const MyGoals = () => {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState(null);

    useEffect(() => {
        fetchGoals();
    }, []);

    const fetchGoals = async () => {
        try {
            const { data } = await api.get('/goals');
            setGoals(data);
        } catch (error) {
            console.error('Error fetching goals:', error);
        } finally {
            setLoading(false);
        }
    };

    const totalWeightage = goals.reduce((sum, g) => sum + g.weightage, 0);

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 drop-shadow-sm">My Goals</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage and track your individual performance goals</p>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => { setSelectedGoal(null); setIsModalOpen(true); }}
                        className="bg-gradient-to-r from-secondary to-blue-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-secondary/30 transition-all hover:-translate-y-0.5 border border-white/20"
                    >
                        <Plus size={20} />
                        Create Goal
                    </button>
                </div>
            </div>

            {/* Weightage Progress */}
            <div className="glass p-6 relative overflow-hidden group">
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
                <div className="flex items-center justify-between mb-3 relative z-10">
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Total Weightage Utilization</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold border ${totalWeightage === 100 ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-red-500/10 text-red-600 border-red-500/20'}`}>
                        {totalWeightage}% / 100%
                    </span>
                </div>
                <div className="w-full bg-slate-200/50 dark:bg-slate-700/50 h-4 rounded-full overflow-hidden shadow-inner relative z-10 p-0.5 backdrop-blur-sm border border-white/20 dark:border-slate-600/30">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${totalWeightage}%` }}
                        transition={{ duration: 1, type: "spring" }}
                        className={`h-full rounded-full shadow-md ${totalWeightage > 100 ? 'bg-gradient-to-r from-red-500 to-red-400' : totalWeightage === 100 ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' : 'bg-gradient-to-r from-secondary to-accent'}`}
                    ></motion.div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 flex items-center gap-1.5 relative z-10 font-medium">
                    <AlertCircle size={14} className="text-amber-500" />
                    Total weightage must equal 100% before submission to manager.
                </p>
            </div>

            {/* Table/List */}
            <div className="glass-panel overflow-hidden relative">
                <div className="p-5 border-b border-white/20 dark:border-slate-700/50 bg-white/30 dark:bg-slate-800/30 backdrop-blur-md flex items-center justify-between">
                    <div className="relative max-w-sm w-full group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-secondary transition-colors" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search goals..." 
                            className="w-full bg-white/50 dark:bg-slate-900/50 border border-white/30 dark:border-slate-700/50 rounded-xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 shadow-inner backdrop-blur-sm transition-all"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/20 dark:border-slate-700/50 text-slate-600 dark:text-slate-300 text-xs font-bold uppercase tracking-wider bg-slate-50/30 dark:bg-slate-800/30">
                                <th className="px-6 py-5">Goal Details</th>
                                <th className="px-6 py-5">KPI Category</th>
                                <th className="px-6 py-5">Weightage</th>
                                <th className="px-6 py-5">Deadline</th>
                                <th className="px-6 py-5">Status</th>
                                <th className="px-6 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 dark:divide-slate-700/30">
                            {goals.map((goal, i) => (
                                <motion.tr 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    key={goal._id} 
                                    className="hover:bg-white/40 dark:hover:bg-slate-800/40 transition-colors group"
                                >
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-secondary/20 border border-white/30 dark:border-slate-600/30 rounded-2xl flex items-center justify-center text-secondary shadow-inner group-hover:scale-110 transition-transform">
                                                <TargetIcon size={22} className="drop-shadow-md" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-0.5">{goal.title}</div>
                                                <div className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[200px] font-medium">{goal.description}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-sm text-slate-600 dark:text-slate-300 font-semibold bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700">{goal.kpiCategory}</span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <div className="w-full max-w-[60px] h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner">
                                                <div className="h-full bg-gradient-to-r from-secondary to-accent" style={{width: `${goal.weightage}%`}}></div>
                                            </div>
                                            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{goal.weightage}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="text-sm font-medium text-slate-600 dark:text-slate-400 flex items-center gap-2">
                                            <Clock size={14} className="text-slate-400" />
                                            {new Date(goal.deadline).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold border shadow-sm backdrop-blur-md ${statusColors[goal.status] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                                            {goal.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                                            <button className="p-2 text-slate-400 hover:text-secondary hover:bg-white dark:hover:bg-slate-800 rounded-xl shadow-sm transition-all border border-transparent hover:border-white/40 dark:hover:border-slate-700">
                                                <Eye size={18} />
                                            </button>
                                            <button 
                                                className="p-2 text-slate-400 hover:text-accent hover:bg-white dark:hover:bg-slate-800 rounded-xl shadow-sm transition-all border border-transparent hover:border-white/40 dark:hover:border-slate-700"
                                                onClick={() => { setSelectedGoal(goal); setIsModalOpen(true); }}
                                            >
                                                <Edit3 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                    {goals.length === 0 && !loading && (
                        <div className="py-24 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
                            <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                                <TargetIcon size={48} className="opacity-40" />
                            </div>
                            <p className="text-xl font-bold text-slate-600 dark:text-slate-300 mb-2">No goals created yet</p>
                            <p className="text-sm font-medium">Click the "Create Goal" button to get started.</p>
                        </div>
                    )}
                </div>
            </div>

            <GoalModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                goal={selectedGoal}
                onSuccess={fetchGoals}
                currentTotalWeightage={totalWeightage}
            />
        </div>
    );
};

export default MyGoals;
