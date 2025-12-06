const express = require('express');
const router = express.Router();
const universityRepository = require('../repositories/universityRepository');
const facultyRepository = require('../repositories/facultyRepository');
const professionRepository = require('../repositories/professionRepository');
const memberTypeRepository = require('../repositories/memberTypeRepository');

/**
 * @route GET /api/registration/universities/helwan
 * @desc Get only Helwan University options
 * @access Public
 */
router.get('/universities/helwan', async (req, res) => {
  try {
    // Get all universities
    const universities = await universityRepository.getAll();
    
    // Filter to only show Helwan University and National Helwan University
    const helwanUniversities = universities.filter(uni => 
      uni.university_name?.toLowerCase().includes('helwan')
    );

    res.status(200).json({
      success: true,
      data: helwanUniversities,
      message: 'Helwan universities retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * @route GET /api/registration/faculties
 * @desc Get all faculties (independent of university)
 * @access Public
 */
router.get('/faculties', async (req, res) => {
  try {
    const faculties = await facultyRepository.getAll();

    res.status(200).json({
      success: true,
      data: faculties,
      message: 'Faculties retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * @route GET /api/registration/professions
 * @desc Get all professions for dropdown
 * @access Public
 */
router.get('/professions', async (req, res) => {
  try {
    const professions = await professionRepository.getAll();

    res.status(200).json({
      success: true,
      data: professions,
      message: 'Professions retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * @route GET /api/registration/member-types
 * @desc Get all member types for selection
 * @access Public
 */
router.get('/member-types', async (req, res) => {
  try {
    const memberTypes = await memberTypeRepository.getAll();

    res.status(200).json({
      success: true,
      data: memberTypes,
      message: 'Member types retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
