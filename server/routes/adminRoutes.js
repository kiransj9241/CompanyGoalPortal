const express = require('express');
const router = express.Router();
const { getStats, getUsers, getAuditLogs, createDepartment, getDepartments } = require('../controllers/adminController');
const { auth, authorize } = require('../middleware/auth');

router.get('/stats', auth, authorize('admin'), getStats);
router.get('/users', auth, authorize('admin'), getUsers);
router.get('/audit-logs', auth, authorize('admin', 'manager'), getAuditLogs);
router.get('/departments', auth, getDepartments);
router.post('/departments', auth, authorize('admin'), createDepartment);

module.exports = router;
