const express = require('express');
const router = express.Router();
const adminMiddleware = require('../middleware/admin_updated');
const memberTypeController = require('../controllers/memberTypeController');
const membershipPlanController = require('../controllers/membershipPlanController');
const professionController = require('../controllers/professionController');
const universityController = require('../controllers/universityController');
const facultyController = require('../controllers/facultyController');

// Apply admin middleware to all routes
router.use(adminMiddleware);

// ============ MEMBER TYPES ============
/**
 * @route GET /api/admin/member-types
 * @desc Get all member types
 * @access Admin
 */
router.get('/member-types', memberTypeController.getAllMemberTypes);

/**
 * @route GET /api/admin/member-types/:id
 * @desc Get member type by ID
 * @access Admin
 */
router.get('/member-types/:id', memberTypeController.getMemberTypeById);

/**
 * @route POST /api/admin/member-types
 * @desc Create new member type
 * @body {member_type_name, description}
 * @access Admin
 */
router.post('/member-types', memberTypeController.createMemberType);

/**
 * @route PUT /api/admin/member-types/:id
 * @desc Update member type
 * @body {member_type_name, description}
 * @access Admin
 */
router.put('/member-types/:id', memberTypeController.updateMemberType);

/**
 * @route DELETE /api/admin/member-types/:id
 * @desc Delete member type
 * @access Admin
 */
router.delete('/member-types/:id', memberTypeController.deleteMemberType);

// ============ MEMBERSHIP PLANS ============
/**
 * @route GET /api/admin/membership-plans
 * @desc Get all membership plans
 * @access Admin
 */
router.get('/membership-plans', membershipPlanController.getAllPlans);

/**
 * @route GET /api/admin/membership-plans/:id
 * @desc Get membership plan by ID
 * @access Admin
 */
router.get('/membership-plans/:id', membershipPlanController.getPlanById);

/**
 * @route GET /api/admin/membership-plans/member-type/:memberTypeId
 * @desc Get membership plan by member type
 * @access Admin
 */
router.get('/membership-plans/member-type/:memberTypeId', membershipPlanController.getPlanByMemberType);

/**
 * @route POST /api/admin/membership-plans
 * @desc Create new membership plan
 * @body {member_type_id, plan_name, description, duration_months, price}
 * @access Admin
 */
router.post('/membership-plans', membershipPlanController.createPlan);

/**
 * @route PUT /api/admin/membership-plans/:id
 * @desc Update membership plan
 * @body {plan_name, description, duration_months, price}
 * @access Admin
 */
router.put('/membership-plans/:id', membershipPlanController.updatePlan);

/**
 * @route DELETE /api/admin/membership-plans/:id
 * @desc Delete membership plan
 * @access Admin
 */
router.delete('/membership-plans/:id', membershipPlanController.deletePlan);

// ============ PROFESSIONS ============
/**
 * @route GET /api/admin/professions
 * @desc Get all professions
 * @access Admin
 */
router.get('/professions', professionController.getAllProfessions);

/**
 * @route GET /api/admin/professions/:id
 * @desc Get profession by ID
 * @access Admin
 */
router.get('/professions/:id', professionController.getProfessionById);

/**
 * @route POST /api/admin/professions
 * @desc Create new profession
 * @body {profession_name, description}
 * @access Admin
 */
router.post('/professions', professionController.createProfession);

/**
 * @route PUT /api/admin/professions/:id
 * @desc Update profession
 * @body {profession_name, description}
 * @access Admin
 */
router.put('/professions/:id', professionController.updateProfession);

/**
 * @route DELETE /api/admin/professions/:id
 * @desc Delete profession
 * @access Admin
 */
router.delete('/professions/:id', professionController.deleteProfession);

// ============ UNIVERSITIES ============
/**
 * @route GET /api/admin/universities
 * @desc Get all universities
 * @access Admin
 */
router.get('/universities', universityController.getAllUniversities);

/**
 * @route GET /api/admin/universities/:id
 * @desc Get university by ID
 * @access Admin
 */
router.get('/universities/:id', universityController.getUniversityById);

/**
 * @route POST /api/admin/universities
 * @desc Create new university
 * @body {university_name, location, country}
 * @access Admin
 */
router.post('/universities', universityController.createUniversity);

/**
 * @route PUT /api/admin/universities/:id
 * @desc Update university
 * @body {university_name, location, country}
 * @access Admin
 */
router.put('/universities/:id', universityController.updateUniversity);

/**
 * @route DELETE /api/admin/universities/:id
 * @desc Delete university
 * @access Admin
 */
router.delete('/universities/:id', universityController.deleteUniversity);

// ============ FACULTIES ============
/**
 * @route GET /api/admin/faculties
 * @desc Get all faculties
 * @access Admin
 */
router.get('/faculties', facultyController.getAllFaculties);

/**
 * @route GET /api/admin/faculties/:id
 * @desc Get faculty by ID
 * @access Admin
 */
router.get('/faculties/:id', facultyController.getFacultyById);

/**
 * @route POST /api/admin/faculties
 * @desc Create new faculty
 * @body {faculty_name, university_id, department}
 * @access Admin
 */
router.post('/faculties', facultyController.createFaculty);

/**
 * @route PUT /api/admin/faculties/:id
 * @desc Update faculty
 * @body {faculty_name, university_id, department}
 * @access Admin
 */
router.put('/faculties/:id', facultyController.updateFaculty);

/**
 * @route DELETE /api/admin/faculties/:id
 * @desc Delete faculty
 * @access Admin
 */
router.delete('/faculties/:id', facultyController.deleteFaculty);

module.exports = router;
