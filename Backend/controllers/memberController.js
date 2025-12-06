const memberService = require('../services/memberService');

const getAllMembers = async (req, res) => {
  try {
    const members = await memberService.getAllMembers();
    res.status(200).json({
      success: true,
      data: members
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMemberById = async (req, res) => {
  try {
    const { id } = req.params;
    const member = await memberService.getMemberById(id);
    
    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: member
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const createMember = async (req, res) => {
  try {
    const { account_id, name, gender, phone, nationality, birthdate, age, health_status, member_type_id } = req.body;

    if (!account_id || !name || !member_type_id) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    const newMember = await memberService.createMember({
      account_id,
      name,
      gender,
      phone,
      nationality,
      birthdate,
      age,
      health_status,
      member_type_id
    });

    res.status(201).json({
      success: true,
      data: newMember
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedMember = await memberService.updateMember(id, updateData);

    if (!updatedMember) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }

    res.status(200).json({
      success: true,
      data: updatedMember
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await memberService.deleteMember(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Member deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember
};
