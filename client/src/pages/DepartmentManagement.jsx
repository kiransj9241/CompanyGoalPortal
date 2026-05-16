import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Layers, 
    Plus, 
    MoreVertical,
    Building2,
    Users as UsersIcon,
    ChevronRight,
    Search
} from 'lucide-react';
import api from '../utils/api';

const DepartmentManagement = () => {
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDepts = async () => {
            try {
                const { data } = await api.get('/admin/departments');
                setDepartments(data);
            } catch (error) {
                console.error('Error fetching departments:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDepts();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Organizational Hierarchy</h1>
                    <p className="text-gray-500">Manage departments and functional workstreams</p>
                </div>
                <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                    <Plus size={20} />
                    New Department
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments.map((dept, i) => (
                    <motion.div 
                        key={dept._id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm group hover:border-secondary hover:shadow-xl hover:shadow-secondary/5 transition-all"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-secondary/10 group-hover:text-secondary transition-colors transition-duration-300">
                                <Building2 size={24} />
                            </div>
                            <button className="p-2 text-gray-300 hover:text-gray-500 rounded-lg transition-colors">
                                <MoreVertical size={18} />
                            </button>
                        </div>
                        
                        <h3 className="text-xl font-bold text-primary group-hover:text-secondary mb-2 transition-colors">{dept.name}</h3>
                        <p className="text-sm text-gray-400 line-clamp-2 mb-6">{dept.description || 'Core organizational business unit managing strategic objectives.'}</p>

                        <div className="space-y-4 pt-6 border-t border-gray-50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-gray-400">
                                    <UsersIcon size={16} />
                                    <span className="text-xs font-bold uppercase tracking-wider">Department Head</span>
                                </div>
                                <span className="text-sm font-bold text-primary">{dept.head?.name || 'Unassigned'}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-gray-400">
                                    <Layers size={16} />
                                    <span className="text-xs font-bold uppercase tracking-wider">Metrics</span>
                                </div>
                                <span className="text-xs bg-gray-100 px-2 py-1 rounded-md font-bold text-gray-600">12 Active Goals</span>
                            </div>
                        </div>

                        <button className="w-full mt-8 flex items-center justify-between text-secondary font-bold text-sm bg-secondary/5 group-hover:bg-secondary group-hover:text-white px-4 py-3 rounded-xl transition-all">
                            View Department Goals
                            <ChevronRight size={18} />
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default DepartmentManagement;
