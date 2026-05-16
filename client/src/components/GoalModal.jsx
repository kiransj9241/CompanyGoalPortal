import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, AlertCircle } from 'lucide-react';
import api from '../utils/api';

const GoalModal = ({ isOpen, onClose, goal, onSuccess, currentTotalWeightage }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        thrustArea: '',
        uomType: 'Numeric Min',
        target: '',
        weightage: 10,
        deadline: '',
        priority: 'Medium',
        kpiCategory: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (goal) {
            setFormData({
                ...goal,
                deadline: goal.deadline ? new Date(goal.deadline).toISOString().split('T')[0] : '',
            });
        } else {
            setFormData({
                title: '',
                description: '',
                thrustArea: '',
                uomType: 'Numeric Min',
                target: '',
                weightage: 10,
                deadline: '',
                priority: 'Medium',
                kpiCategory: '',
            });
        }
        setError('');
    }, [goal, isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const newTotalWeight = currentTotalWeightage - (goal ? goal.weightage : 0) + Number(formData.weightage);
        if (newTotalWeight > 100) {
            setError('Total weightage cannot exceed 100%');
            setLoading(false);
            return;
        }

        try {
            if (goal) {
                await api.patch(`/goals/${goal._id}`, formData);
            } else {
                await api.post('/goals', formData);
            }
            onSuccess();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving goal');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden"
                >
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <h2 className="text-xl font-bold">{goal ? 'Edit Goal' : 'Create New Goal'}</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 max-h-[80vh] overflow-y-auto">
                        {error && (
                            <div className="mb-6 bg-danger/10 p-3 rounded-lg border border-danger/20 text-danger text-sm flex gap-2">
                                <AlertCircle size={18} />
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-gray-700">Goal Title *</label>
                                <input 
                                    required 
                                    className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-secondary/10 focus:border-secondary outline-none transition-all"
                                    value={formData.title}
                                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                                    placeholder="e.g., Increase regional sales by 15%"
                                />
                            </div>

                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-gray-700">Description</label>
                                <textarea 
                                    rows="3"
                                    className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-secondary/10 focus:border-secondary outline-none transition-all"
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    placeholder="Describe the objective and success metrics..."
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">UoM Type *</label>
                                <select 
                                    className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-secondary/10 focus:border-secondary outline-none transition-all"
                                    value={formData.uomType}
                                    onChange={(e) => setFormData({...formData, uomType: e.target.value})}
                                >
                                    <option>Numeric Min</option>
                                    <option>Numeric Max</option>
                                    <option>Percentage</option>
                                    <option>Timeline</option>
                                    <option>Zero-based</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Target Value *</label>
                                <input 
                                    required 
                                    className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-secondary/10 focus:border-secondary outline-none transition-all"
                                    value={formData.target}
                                    onChange={(e) => setFormData({...formData, target: e.target.value})}
                                    placeholder="Enter target (number or text)"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Weightage (10-100%) *</label>
                                <input 
                                    type="number"
                                    min="10"
                                    max="100"
                                    required 
                                    className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-secondary/10 focus:border-secondary outline-none transition-all"
                                    value={formData.weightage}
                                    onChange={(e) => setFormData({...formData, weightage: e.target.value})}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Deadline *</label>
                                <input 
                                    type="date"
                                    required 
                                    className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-secondary/10 focus:border-secondary outline-none transition-all"
                                    value={formData.deadline}
                                    onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Priority</label>
                                <select 
                                    className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-secondary/10 focus:border-secondary outline-none transition-all"
                                    value={formData.priority}
                                    onChange={(e) => setFormData({...formData, priority: e.target.value})}
                                >
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                    <option>Critical</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">KPI Category</label>
                                <input 
                                    className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-secondary/10 focus:border-secondary outline-none transition-all"
                                    value={formData.kpiCategory}
                                    onChange={(e) => setFormData({...formData, kpiCategory: e.target.value})}
                                    placeholder="e.g., Financial, Operational"
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <button 
                                type="button" 
                                onClick={onClose}
                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-xl transition-all"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="flex-1 bg-secondary hover:bg-secondary/90 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-secondary/20 transition-all flex items-center justify-center gap-2"
                            >
                                <Save size={20} />
                                {loading ? 'Saving...' : 'Save Goal'}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default GoalModal;
