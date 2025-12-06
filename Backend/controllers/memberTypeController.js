const memberTypeService = require('../services/memberTypeService');

const getAllMemberTypes = async (req, res) => {
  try {
    const types = await memberTypeService.getAllMemberTypes();
    res.status(200).json({
      success: true,
      data: types
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMemberTypeById = async (req, res) => {
  try {
    const { id } = req.params;
    const type = await memberTypeService.getMemberTypeById(id);
    
    if (!type) {
      return res.status(404).json({
        success: false,
        message: 'Member type not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: type
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const createMemberType = async (req, res) => {
  try {
    const { name, code, description } = req.body;

    if (!name || !code) {
      return res.status(400).json({
        success: false,
        message: 'Name and code are required'
      });
    }

    const newType = await memberTypeService.createMemberType({
      name,
      code,
      description
    });

    res.status(201).json({
      success: true,
      data: newType
    });
  } catch (error) {
    if (error.message.includes('duplicate')) {
      return res.status(409).json({
        success: false,
        message: 'Name or code already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateMemberType = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, description } = req.body;

    const updatedType = await memberTypeService.updateMemberType(id, {
      name,
      code,
      description
    });

    if (!updatedType) {
      return res.status(404).json({
        success: false,
        message: 'Member type not found'
      });
    }

    res.status(200).json({
      success: true,
      data: updatedType
    });
  } catch (error) {
    if (error.message.includes('duplicate')) {
      return res.status(409).json({
        success: false,
        message: 'Name or code already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteMemberType = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await memberTypeService.deleteMemberType(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Member type not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Member type deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllMemberTypes,
  getMemberTypeById,
  createMemberType,
  updateMemberType,
  deleteMemberType
};
