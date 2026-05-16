const Goal = require('../models/Goal');
const { logAction } = require('../utils/auditLogger');
const Notification = require('../models/Notification');
const User = require('../models/User');

exports.createGoal = async (req, res) => {
    try {
        const { title, weightage } = req.body;
        
        const existingGoals = await Goal.find({ owner: req.user._id });
        const currentTotalWeight = existingGoals.reduce((sum, g) => sum + g.weightage, 0);
        
        if (currentTotalWeight + Number(weightage) > 100) {
            return res.status(400).json({ message: 'Total weightage cannot exceed 100%' });
        }

        if (existingGoals.length >= 8) {
            return res.status(400).json({ message: 'Maximum 8 goals allowed' });
        }

        const goal = await Goal.create({
            ...req.body,
            owner: req.user._id,
            status: 'Pending Approval'
        });

        await logAction(req.user, 'CREATE_GOAL', 'Goal', goal._id, null, goal, req);
        
        res.status(201).json(goal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getGoals = async (req, res) => {
    try {
        let query = { owner: req.user._id };
        if (['manager', 'admin'].includes(req.user.role)) {
            const teamMembers = await User.find({ manager: req.user._id }).select('_id');
            const teamIds = teamMembers.map(m => m._id);
            query = { $or: [{ owner: req.user._id }, { owner: { $in: teamIds } }] };
            if (req.user.role === 'admin') query = {};
        }

        const goals = await Goal.find(query).populate('owner', 'name email role department');
        res.json(goals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateGoal = async (req, res) => {
    try {
        const goal = await Goal.findById(req.params.id);
        if (!goal) return res.status(404).json({ message: 'Goal not found' });

        if (goal.locked && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Goal is locked and cannot be edited.' });
        }

        const oldValue = { ...goal.toObject() };
        Object.assign(goal, req.body);
        await goal.save();

        await logAction(req.user, 'UPDATE_GOAL', 'Goal', goal._id, oldValue, goal, req);
        res.json(goal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateGoalStatus = async (req, res) => {
    try {
        const { status, comments } = req.body;
        const goal = await Goal.findById(req.params.id);
        if (!goal) return res.status(404).json({ message: 'Goal not found' });

        const oldValue = { ...goal.toObject() };
        goal.status = status;
        if (comments) goal.managerComments = comments;
        
        if (status === 'Approved' || status === 'Rejected') {
            goal.locked = status === 'Approved';
            await Notification.create({
                recipient: goal.owner,
                sender: req.user._id,
                title: `Goal ${status}`,
                message: `Your goal "${goal.title}" has been ${status.toLowerCase()}.`,
                type: status === 'Approved' ? 'goal_approved' : 'goal_rejected',
                link: `/my-goals`
            });
        }

        await goal.save();
        await logAction(req.user, 'UPDATE_GOAL_STATUS', 'Goal', goal._id, oldValue, goal, req);

        res.json(goal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
