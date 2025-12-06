const express = require('express');
const memberTypeController = require('../controllers/memberTypeController');
const adminMiddleware = require('../middleware/admin_updated');

const router = express.Router();

router.get('/', memberTypeController.getAllMemberTypes);
router.get('/:id', memberTypeController.getMemberTypeById);
router.post('/', adminMiddleware, memberTypeController.createMemberType);
router.put('/:id', adminMiddleware, memberTypeController.updateMemberType);
router.delete('/:id', adminMiddleware, memberTypeController.deleteMemberType);

module.exports = router;
