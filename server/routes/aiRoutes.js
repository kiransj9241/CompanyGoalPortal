const express = require('express');
const router = express.Router();
const { suggestGoals, getPerformanceInsights } = require('../controllers/aiController');
const { auth } = require('../middleware/auth');

router.get('/suggest', auth, suggestGoals);
router.get('/insights', auth, getPerformanceInsights);

module.exports = router;
