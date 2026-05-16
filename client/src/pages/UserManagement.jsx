import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Users, 
    UserPlus, 
    Mail, 
    Shield, 
    MoreVertical,
    Check,
    X,
    Filter
} from 'lucide-react';
import api from '../utils/api';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data } = await api.get('/admin/users');
                setUsers(data);
            } catch (error) {
                console.error('Error fetching users:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">User Management</h1>
                    <p className="text-gray-500">Manage organizational users, roles, and reporting lines</p>
                </div>
                <button className="bg-secondary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-secondary/90 transition-all shadow-lg shadow-secondary/20">
                    <UserPlus size={20} />
                    Add New User
                </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <div className="flex gap-4">
                        <button className="text-sm font-bold text-secondary border-b-2 border-secondary pb-1">All Users</button>
                        <button className="text-sm font-medium text-gray-400 hover:text-gray-600">Active</button>
                        <button className="text-sm font-medium text-gray-400 hover:text-gray-600">Inactive</button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-wider">
                                <th className="px-8 py-4">Employee</th>
                                <th className="px-8 py-4">Role</th>
                                <th className="px-8 py-4">Department</th>
                                <th className="px-8 py-4">Report To</th>
                                <th className="px-8 py-4">Status</th>
                                <th className="px-8 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.map((user, i) => (
                                <tr key={user._id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-bold">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-gray-900">{user.name}</div>
                                                <div className="text-xs text-gray-400">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2">
                                            <Shield size={14} className={user.role === 'admin' ? 'text-accent' : 'text-gray-400'} />
                                            <span className="text-xs font-bold capitalize text-gray-600">{user.role}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="text-sm text-gray-600 font-medium">{user.department?.name || 'N/A'}</span>
                                    </td>
                                    <td className="px-8 py-5 text-sm text-gray-500 font-medium">
                                        {user.manager?.name || '-'}
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-lg text-xs font-bold bg-success/10 text-success">
                                            <Check size={12} strokeWidth={3} />
                                            Active
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
                                            <MoreVertical size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
