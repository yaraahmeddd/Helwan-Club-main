const facultyService = require('../services/facultyService');

const getAllFaculties = async (req, res) => {
  try {
    const faculties = await facultyService.getAllFaculties();
    res.status(200).json({
      success: true,
      data: faculties
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getFacultyById = async (req, res) => {
  try {
    const { id } = req.params;
    const faculty = await facultyService.getFacultyById(id);
    
    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: faculty
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const createFaculty = async (req, res) => {
  try {
    const { name, code } = req.body;

    if (!name || !code) {
      return res.status(400).json({
        success: false,
        message: 'Name and code are required'
      });
    }

    const newFaculty = await facultyService.createFaculty({ name, code });

    res.status(201).json({
      success: true,
      data: newFaculty
    });
  } catch (error) {
    if (error.message.includes('duplicate')) {
      return res.status(409).json({
        success: false,
        message: 'Faculty name or code already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code } = req.body;

    const updatedFaculty = await facultyService.updateFaculty(id, { name, code });

    if (!updatedFaculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    res.status(200).json({
      success: true,
      data: updatedFaculty
    });
  } catch (error) {
    if (error.message.includes('duplicate')) {
      return res.status(409).json({
        success: false,
        message: 'Faculty name or code already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteFaculty = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await facultyService.deleteFaculty(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Faculty deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllFaculties,
  getFacultyById,
  createFaculty,
  updateFaculty,
  deleteFaculty
};
