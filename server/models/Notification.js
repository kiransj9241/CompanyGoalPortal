const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { 
        type: String, 
        enum: ['goal_submitted', 'goal_approved', 'goal_rejected', 'quarterly_reminder', 'escalation', 'shared_goal'],
        required: true 
    },
    read: { type: Boolean, default: false },
    link: { type: String }, // Link to the relevant Goal or Page
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notification', notificationSchema);
