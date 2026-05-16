const express = require('express');
const router = express.Router();
const { createGoal, getGoals, updateGoal, updateGoalStatus } = require('../controllers/goalController');
const { auth, authorize } = require('../middleware/auth');

router.post('/', auth, createGoal);
router.get('/', auth, getGoals);
router.patch('/:id', auth, updateGoal);
router.patch('/:id/status', auth, authorize('manager', 'admin'), updateGoalStatus);

module.exports = router;
