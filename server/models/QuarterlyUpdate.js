const mongoose = require('mongoose');

const quarterlyUpdateSchema = new mongoose.Schema({
    goal: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal', required: true },
    quarter: { type: String, enum: ['Q1', 'Q2', 'Q3', 'Q4'], required: true },
    achievement: { type: mongoose.Schema.Types.Mixed, required: true },
    progress: { type: Number, default: 0 }, // Calculated percentage
    comments: { type: String },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    windowStatus: { type: String, enum: ['Open', 'Closed'], default: 'Open' }
}, { timestamps: true });

module.exports = mongoose.model('QuarterlyUpdate', quarterlyUpdateSchema);
