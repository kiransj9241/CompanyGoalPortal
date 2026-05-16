const AuditLog = require('../models/AuditLog');

const logAction = async (user, action, entity, entityId, oldValue = null, newValue = null, req = null) => {
    try {
        await AuditLog.create({
            user: user?._id || user,
            action,
            entity,
            entityId,
            oldValue,
            newValue,
            ip: req?.ip,
            device: req?.headers['user-agent']
        });
    } catch (error) {
        console.error('Audit Log Error:', error);
    }
};

module.exports = { logAction };
