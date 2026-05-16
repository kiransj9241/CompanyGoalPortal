const QuarterlyUpdate = require('../models/QuarterlyUpdate');
const Goal = require('../models/Goal');
const { logAction } = require('../utils/auditLogger');

exports.submitUpdate = async (req, res) => {
    try {
        const { goalId, quarter, achievement, comments } = req.body;
        const goal = await Goal.findById(goalId);
        if (!goal) return res.status(404).json({ message: 'Goal not found' });

        // Calculate Progress based on UoM Type
        let progress = 0;
        const targetNum = parseFloat(goal.target);
        const achNum = parseFloat(achievement);

        if (!isNaN(targetNum) && !isNaN(achNum)) {
            if (goal.uomType === 'Numeric Min') {
                progress = (achNum / targetNum) * 100;
            } else if (goal.uomType === 'Numeric Max') {
                progress = (targetNum / achNum) * 100;
            } else if (goal.uomType === 'Percentage') {
                progress = (achNum / targetNum) * 100;
            }
        } else if (goal.uomType === 'Zero-based') {
            progress = achNum === 0 ? 100 : 0;
        }

        const update = await QuarterlyUpdate.create({
            goal: goalId,
            quarter,
            achievement,
            progress: Math.min(progress, 150), // Cap at 150%
            comments,
            updatedBy: req.user._id
        });

        await logAction(req.user, 'SUBMIT_QUARTERLY_UPDATE', 'QuarterlyUpdate', update._id, null, update, req);

        res.status(201).json(update);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUpdatesForGoal = async (req, res) => {
    try {
        const updates = await QuarterlyUpdate.find({ goal: req.params.goalId }).sort({ createdAt: -1 });
        res.json(updates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
