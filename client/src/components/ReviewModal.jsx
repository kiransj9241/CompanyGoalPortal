import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, XCircle, MessageSquare, ShieldCheck } from 'lucide-react';
import api from '../utils/api';

const ReviewModal = ({ isOpen, onClose, goal, onSuccess }) => {
    const [comments, setComments] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAction = async (status) => {
        setLoading(true);
        try {
            await api.patch(`/goals/${goal._id}/status`, { status, comments });
            onSuccess();
            onClose();
        } catch (error) {
            console.error('Action failed:', error);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen || !goal) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/60 backdrop-blur-sm">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden"
                >
                    <div className="p-8 bg-gray-50 border-b border-gray-100">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary">
                                <ShieldCheck size={24} />
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors font-bold">
                                <X size={20} />
                            </button>
                        </div>
                        <h2 className="text-2xl font-bold text-primary">Goal Review</h2>
                        <p className="text-gray-500 mt-1">Review the objectives and targets for {goal.owner.name}</p>
                    </div>

                    <div className="p-8 space-y-6">
                        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                            <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2 block">Objective</label>
                            <h3 className="text-lg font-bold text-primary mb-2">{goal.title}</h3>
                            <p className="text-sm text-gray-500">{goal.description}</p>
                            
                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div className="p-3 bg-gray-50 rounded-xl">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase block">Target</span>
                                    <span className="text-sm font-bold text-primary">{goal.target} {goal.uomType}</span>
                                </div>
                                <div className="p-3 bg-gray-50 rounded-xl">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase block">Weightage</span>
                                    <span className="text-sm font-bold text-primary">{goal.weightage}%</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                <MessageSquare size={16} className="text-gray-400" />
                                Review Comments
                            </label>
                            <textarea 
                                rows="4"
                                className="w-full border border-gray-200 rounded-2xl p-4 focus:ring-2 focus:ring-secondary/10 focus:border-secondary transition-all outline-none text-sm"
                                placeholder="Add comments for the employee..."
                                value={comments}
                                onChange={(e) => setComments(e.target.value)}
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button 
                                onClick={() => handleAction('Rejected')}
                                disabled={loading}
                                className="flex-1 bg-white border border-danger/20 text-danger hover:bg-danger/5 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
                            >
                                <XCircle size={20} />
                                Reject
                            </button>
                            <button 
                                onClick={() => handleAction('Approved')}
                                disabled={loading}
                                className="flex-1 bg-success hover:bg-success/90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-success/20 transition-all flex items-center justify-center gap-2"
                            >
                                <CheckCircle size={20} />
                                Approve Goal
                            </button>
                        </div>
                        <button 
                            onClick={() => handleAction('Correction Required')}
                            className="w-full text-gray-400 hover:text-gray-600 text-sm font-medium py-2 transition-all mt-2"
                        >
                            Return for Correction
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ReviewModal;
