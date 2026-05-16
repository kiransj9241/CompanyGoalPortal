const express = require('express');
const router = express.Router();
const { submitUpdate, getUpdatesForGoal } = require('../controllers/quarterlyController');
const { auth } = require('../middleware/auth');

router.post('/', auth, submitUpdate);
router.get('/goal/:goalId', auth, getUpdatesForGoal);

module.exports = router;
