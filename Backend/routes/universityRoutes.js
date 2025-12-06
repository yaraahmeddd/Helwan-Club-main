const express = require('express');
const universityController = require('../controllers/universityController');
const adminMiddleware = require('../middleware/admin_updated');

const router = express.Router();

router.get('/', universityController.getAllUniversities);
router.get('/:id', universityController.getUniversityById);
router.post('/', adminMiddleware, universityController.createUniversity);
router.put('/:id', adminMiddleware, universityController.updateUniversity);
router.delete('/:id', adminMiddleware, universityController.deleteUniversity);

module.exports = router;
