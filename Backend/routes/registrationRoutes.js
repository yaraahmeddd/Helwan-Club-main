const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const registrationController = require('../controllers/registrationController');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.fieldname + path.extname(file.originalname))
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb('Only images (jpeg, jpg, png, gif) and PDFs are allowed');
    }
  }
});

/**
 * @route POST /api/registration/employee
 * @desc Register as Employee
 * @body {email, password, national_id, name, gender, phone, nationality, birthdate, health_status, profession_id, university_id, salary, employment_date, department, isAdminRegistration}
 * @files {personal_photo, national_id_front, national_id_back, medical_report, salary_slip}
 * @access Public
 */
router.post('/employee', 
  upload.fields([
    { name: 'personal_photo', maxCount: 1 },
    { name: 'national_id_front', maxCount: 1 },
    { name: 'national_id_back', maxCount: 1 },
    { name: 'medical_report', maxCount: 1 },
    { name: 'salary_slip', maxCount: 1 }
  ]),
  registrationController.registerEmployee
);

/**
 * @route POST /api/registration/retired-employee
 * @desc Register as Retired Employee
 * @body {email, password, national_id, name, gender, phone, nationality, birthdate, health_status, university_id, retirement_date, isAdminRegistration}
 * @files {personal_photo, national_id_front, national_id_back, medical_report}
 * @access Public
 */
router.post('/retired-employee', 
  upload.fields([
    { name: 'personal_photo', maxCount: 1 },
    { name: 'national_id_front', maxCount: 1 },
    { name: 'national_id_back', maxCount: 1 },
    { name: 'medical_report', maxCount: 1 }
  ]),
  registrationController.registerRetiredEmployee
);

/**
 * @route POST /api/registration/university-student
 * @desc Register as University Student
 * @body {email, password, national_id, name, gender, phone, nationality, birthdate, health_status, university_id, faculty_id, graduation_year, isAdminRegistration}
 * @files {personal_photo, national_id_front, national_id_back, medical_report}
 * @access Public
 */
router.post('/university-student', 
  upload.fields([
    { name: 'personal_photo', maxCount: 1 },
    { name: 'national_id_front', maxCount: 1 },
    { name: 'national_id_back', maxCount: 1 },
    { name: 'medical_report', maxCount: 1 }
  ]),
  registrationController.registerUniversityStudent
);

/**
 * @route POST /api/registration/external-student
 * @desc Register as External Student
 * @body {email, password, national_id, name, gender, phone, nationality, birthdate, health_status, faculty_id, graduation_year, isAdminRegistration}
 * @files {personal_photo, national_id_front, national_id_back, medical_report}
 * @access Public
 */
router.post('/external-student', 
  upload.fields([
    { name: 'personal_photo', maxCount: 1 },
    { name: 'national_id_front', maxCount: 1 },
    { name: 'national_id_back', maxCount: 1 },
    { name: 'medical_report', maxCount: 1 }
  ]),
  registrationController.registerExternalStudent
);

/**
 * @route POST /api/registration/outsider
 * @desc Register as Outsider
 * @body {email, password, national_id, name, gender, phone, nationality, birthdate, health_status, job_title, years_experience, employment_status, isAdminRegistration}
 * @files {personal_photo, national_id_front, national_id_back, medical_report}
 * @access Public
 */
router.post('/outsider', 
  upload.fields([
    { name: 'personal_photo', maxCount: 1 },
    { name: 'national_id_front', maxCount: 1 },
    { name: 'national_id_back', maxCount: 1 },
    { name: 'medical_report', maxCount: 1 }
  ]),
  registrationController.registerOutsider
);

module.exports = router;
