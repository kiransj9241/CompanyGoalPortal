const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    thrustArea: { type: String },
    uomType: { 
        type: String, 
        enum: ['Numeric Min', 'Numeric Max', 'Percentage', 'Timeline', 'Zero-based'],
        required: true 
    },
    target: { type: mongoose.Schema.Types.Mixed, required: true },
    weightage: { type: Number, required: true, min: 10, max: 100 },
    deadline: { type: Date, required: true },
    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'] },
    kpiCategory: { type: String },
    status: { 
        type: String, 
        enum: ['Pending Approval', 'Approved', 'Rejected', 'Not Started', 'On Track', 'Completed', 'Correction Required'],
        default: 'Pending Approval'
    },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    managerComments: { type: String },
    isShared: { type: Boolean, default: false },
    sharedFrom: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Primary owner if shared
    locked: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Goal', goalSchema);
