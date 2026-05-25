const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/requestController');
const { isAuthenticated, isManager } = require('../middleware/authMiddleware');

router.get('/stats', isAuthenticated, ctrl.getStats);
router.get('/export', isAuthenticated, ctrl.exportCSV);
router.get('/', isAuthenticated, ctrl.getRequests);
router.post('/', isAuthenticated, ctrl.createRequest);
router.get('/:id', isAuthenticated, ctrl.getRequestById);
router.patch('/:id/status', isAuthenticated, isManager, ctrl.updateStatus);

module.exports = router;
