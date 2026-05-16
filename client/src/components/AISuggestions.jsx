import React, { useState, useEffect } from 'react';
import { Sparkles, Plus, ArrowRight } from 'lucide-react';
import api from '../utils/api';
import { motion } from 'framer-motion';

const AISuggestions = ({ onApply }) => {
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSuggestions = async () => {
            try {
                const { data } = await api.get('/ai/suggest');
                setSuggestions(data);
            } catch (error) {
                console.error('Error fetching suggestions:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchSuggestions();
    }, []);

    if (loading) return null;

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-secondary">
                <Sparkles size={18} className="fill-secondary/20" />
                <h3 className="text-sm font-bold uppercase tracking-wider">AI Goal Suggestions</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {suggestions.map((s, i) => (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        key={i} 
                        className="bg-white border border-secondary/20 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-secondary transition-all group"
                    >
                        <div className="flex justify-between items-start mb-3">
                            <span className="text-[10px] font-bold bg-secondary/10 text-secondary px-2 py-1 rounded-md uppercase tracking-tighter">
                                {s.thrustArea}
                            </span>
                            <span className="text-[10px] font-bold text-gray-400 uppercase">{s.kpiCategory}</span>
                        </div>
                        <h4 className="text-sm font-bold text-primary mb-1">{s.title}</h4>
                        <p className="text-xs text-gray-500 line-clamp-2 mb-4">{s.description}</p>
                        <button 
                            onClick={() => onApply(s)}
                            className="w-full bg-secondary/5 text-secondary py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 group-hover:bg-secondary group-hover:text-white transition-all"
                        >
                            Apply SMART Goal
                            <Plus size={14} />
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default AISuggestions;
