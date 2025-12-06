const express = require('express');
const memberController = require('../controllers/memberController');
const adminMiddleware = require('../middleware/admin_updated');

const router = express.Router();

router.get('/', memberController.getAllMembers);
router.get('/:id', memberController.getMemberById);
router.post('/', adminMiddleware, memberController.createMember);
router.put('/:id', adminMiddleware, memberController.updateMember);
router.delete('/:id', adminMiddleware, memberController.deleteMember);

module.exports = router;
