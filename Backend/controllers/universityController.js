const universityService = require('../services/universityService');

const getAllUniversities = async (req, res) => {
  try {
    const universities = await universityService.getAllUniversities();
    res.status(200).json({
      success: true,
      data: universities
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getUniversityById = async (req, res) => {
  try {
    const { id } = req.params;
    const university = await universityService.getUniversityById(id);
    
    if (!university) {
      return res.status(404).json({
        success: false,
        message: 'University not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: university
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const createUniversity = async (req, res) => {
  try {
    const { name, code } = req.body;

    if (!name || !code) {
      return res.status(400).json({
        success: false,
        message: 'Name and code are required'
      });
    }

    const newUniversity = await universityService.createUniversity({ name, code });

    res.status(201).json({
      success: true,
      data: newUniversity
    });
  } catch (error) {
    if (error.message.includes('duplicate')) {
      return res.status(409).json({
        success: false,
        message: 'University name or code already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateUniversity = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code } = req.body;

    const updatedUniversity = await universityService.updateUniversity(id, { name, code });

    if (!updatedUniversity) {
      return res.status(404).json({
        success: false,
        message: 'University not found'
      });
    }

    res.status(200).json({
      success: true,
      data: updatedUniversity
    });
  } catch (error) {
    if (error.message.includes('duplicate')) {
      return res.status(409).json({
        success: false,
        message: 'University name or code already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteUniversity = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await universityService.deleteUniversity(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'University not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'University deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllUniversities,
  getUniversityById,
  createUniversity,
  updateUniversity,
  deleteUniversity
};
