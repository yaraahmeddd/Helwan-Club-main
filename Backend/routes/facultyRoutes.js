const express = require('express');
const facultyController = require('../controllers/facultyController');
const adminMiddleware = require('../middleware/admin_updated');

const router = express.Router();

router.get('/', facultyController.getAllFaculties);
router.get('/:id', facultyController.getFacultyById);
router.post('/', adminMiddleware, facultyController.createFaculty);
router.put('/:id', adminMiddleware, facultyController.updateFaculty);
router.delete('/:id', adminMiddleware, facultyController.deleteFaculty);

module.exports = router;
