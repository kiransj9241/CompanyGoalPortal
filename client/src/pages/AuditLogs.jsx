import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    History, 
    User, 
    FileText, 
    Search, 
    Filter,
    ArrowRight,
    Search as SearchIcon
} from 'lucide-react';
import api from '../utils/api';

const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const { data } = await api.get('/admin/audit-logs');
                setLogs(data);
            } catch (error) {
                console.error('Error fetching logs:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Audit Governance</h1>
                <p className="text-gray-500">Track all system changes and user activities for compliance</p>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-[600px]">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative max-w-sm w-full">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Filter audit logs..." 
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/10"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
                            <Filter size={16} />
                            Filter by Entity
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-wider">
                                <th className="px-8 py-4">Timestamp</th>
                                <th className="px-8 py-4">User</th>
                                <th className="px-8 py-4">Action</th>
                                <th className="px-8 py-4">Entity</th>
                                <th className="px-8 py-4">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {logs.map((log, i) => (
                                <motion.tr 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.02 }}
                                    key={log._id} 
                                    className="hover:bg-gray-50/50 transition-colors"
                                >
                                    <td className="px-8 py-5">
                                        <div className="text-sm text-gray-900">{new Date(log.timestamp).toLocaleDateString()}</div>
                                        <div className="text-[10px] text-gray-400 font-mono">{new Date(log.timestamp).toLocaleTimeString()}</div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary font-bold text-xs">
                                                {log.user?.name?.charAt(0)}
                                            </div>
                                            <div className="text-sm font-medium text-gray-700">{log.user?.name || 'System'}</div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-sm">
                                        <span className="bg-gray-100 px-2 py-1 rounded text-[10px] font-bold tracking-tight text-gray-600">
                                            {log.action}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="text-sm font-bold text-gray-900">{log.entity}</div>
                                        <div className="text-[10px] text-gray-400 font-mono">{log.entityId}</div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2 text-xs">
                                            {log.oldValue && (
                                                <>
                                                    <span className="text-gray-400 truncate max-w-[100px] line-through">
                                                        {JSON.stringify(log.oldValue)}
                                                    </span>
                                                    <ArrowRight size={12} className="text-gray-300" />
                                                </>
                                            )}
                                            <span className="text-secondary font-medium truncate max-w-[150px]">
                                                {JSON.stringify(log.newValue)}
                                            </span>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AuditLogs;
