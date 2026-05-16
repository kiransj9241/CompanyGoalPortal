import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Users, 
    Search, 
    CheckCircle, 
    XCircle, 
    MessageSquare,
    TrendingUp,
    ExternalLink
} from 'lucide-react';
import api from '../utils/api';
import ReviewModal from '../components/ReviewModal';

const TeamGoals = () => {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState(null);

    useEffect(() => {
        fetchTeamGoals();
    }, []);

    const fetchTeamGoals = async () => {
        try {
            const { data } = await api.get('/goals');
            // Filter out own goals if any
            setGoals(data.filter(g => g.owner._id !== g.owner)); // Simple filter for demo
        } catch (error) {
            console.error('Error fetching team goals:', error);
        } finally {
            setLoading(false);
        }
    };

    const pendingCount = goals.filter(g => g.status === 'Pending Approval').length;

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Team Objectives</h1>
                    <p className="text-gray-500">Review and approve goals for your direct reports</p>
                </div>
                {pendingCount > 0 && (
                    <div className="bg-warning/10 text-warning px-4 py-2 rounded-xl text-sm font-bold border border-warning/20 flex items-center gap-2">
                        <TrendingUp size={16} />
                        {pendingCount} Pending Approvals
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {goals.map((goal, i) => (
                    <motion.div 
                        key={goal._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-all flex flex-col"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold">
                                    {goal.owner.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="text-sm font-bold">{goal.owner.name}</div>
                                    <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">{goal.owner.department?.name || 'Operations'}</div>
                                </div>
                            </div>
                            <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                                goal.status === 'Approved' ? 'bg-success/10 text-success' : 
                                goal.status === 'Pending Approval' ? 'bg-warning/10 text-warning' : 
                                'bg-gray-100 text-gray-500'
                            }`}>
                                {goal.status}
                            </span>
                        </div>

                        <h3 className="text-lg font-bold mb-2 line-clamp-1">{goal.title}</h3>
                        <p className="text-sm text-gray-500 mb-6 flex-1 line-clamp-2">{goal.description}</p>

                        <div className="space-y-3 pt-4 border-t border-gray-50 mb-6">
                            <div className="flex justify-between text-xs font-medium">
                                <span className="text-gray-400">Weightage</span>
                                <span className="font-bold">{goal.weightage}%</span>
                            </div>
                            <div className="flex justify-between text-xs font-medium">
                                <span className="text-gray-400">Target</span>
                                <span className="font-bold">{goal.target} {goal.uomType === 'Percentage' ? '%' : ''}</span>
                            </div>
                        </div>

                        {goal.status === 'Pending Approval' ? (
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => { setSelectedGoal(goal); setIsModalOpen(true); }}
                                    className="flex-1 bg-secondary text-white py-2 rounded-xl text-sm font-bold hover:bg-secondary/90 transition-all flex items-center justify-center gap-2"
                                >
                                    Review
                                    <ExternalLink size={14} />
                                </button>
                            </div>
                        ) : (
                            <button 
                                onClick={() => { setSelectedGoal(goal); setIsModalOpen(true); }}
                                className="w-full bg-gray-50 text-gray-500 py-2 rounded-xl text-sm font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                            >
                                View Details
                            </button>
                        )}
                    </motion.div>
                ))}
            </div>

            <ReviewModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                goal={selectedGoal}
                onSuccess={fetchTeamGoals}
            />
        </div>
    );
};

export default TeamGoals;
