const User = require('../models/User');
const Department = require('../models/Department');
const AuditLog = require('../models/AuditLog');
const Goal = require('../models/Goal');

exports.getStats = async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const goalCount = await Goal.countDocuments();
        const deptCount = await Department.countDocuments();
        const pendingApprovals = await Goal.countDocuments({ status: 'Pending Approval' });

        const goalStatusDistribution = await Goal.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        res.json({
            users: userCount,
            goals: goalCount,
            departments: deptCount,
            pending: pendingApprovals,
            distribution: goalStatusDistribution
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().populate('department manager', 'name');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAuditLogs = async (req, res) => {
    try {
        const logs = await AuditLog.find()
            .populate('user', 'name email')
            .sort({ timestamp: -1 })
            .limit(100);
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createDepartment = async (req, res) => {
    try {
        const dept = await Department.create(req.body);
        res.status(201).json(dept);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getDepartments = async (req, res) => {
    try {
        const depts = await Department.find().populate('head', 'name');
        res.json(depts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
