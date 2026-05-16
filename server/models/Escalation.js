const mongoose = require('mongoose');

const escalationSchema = new mongoose.Schema({
    goal: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal', required: true },
    type: { 
        type: String, 
        enum: ['Submission Overdue', 'Approval Overdue', 'Quarterly Overdue'],
        required: true 
    },
    status: { 
        type: String, 
        enum: ['Active', 'Resolved'], 
        default: 'Active' 
    },
    escalatedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Next level manager or HR
    reason: { type: String },
    history: [{
        action: String,
        performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        timestamp: { type: Date, default: Date.now }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Escalation', escalationSchema);
