const professionRepository = require('../repositories/professionRepository');

const professionController = {
  // Get all professions
  getAllProfessions: async (req, res) => {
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
  },

  // Get profession by ID
  getProfessionById: async (req, res) => {
    try {
      const { id } = req.params;
      const profession = await professionRepository.getById(id);
      
      if (!profession) {
        return res.status(404).json({
          success: false,
          message: 'Profession not found'
        });
      }

      res.status(200).json({
        success: true,
        data: profession,
        message: 'Profession retrieved successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Create new profession
  createProfession: async (req, res) => {
    try {
      const { profession_name, description } = req.body;

      if (!profession_name) {
        return res.status(400).json({
          success: false,
          message: 'Missing required field: profession_name'
        });
      }

      const profession = await professionRepository.create({
        profession_name,
        description
      });

      res.status(201).json({
        success: true,
        data: profession,
        message: 'Profession created successfully'
      });
    } catch (error) {
      res.status(409).json({
        success: false,
        message: error.message
      });
    }
  },

  // Update profession
  updateProfession: async (req, res) => {
    try {
      const { id } = req.params;
      const { profession_name, description } = req.body;

      const profession = await professionRepository.update(id, {
        profession_name,
        description
      });

      if (!profession) {
        return res.status(404).json({
          success: false,
          message: 'Profession not found'
        });
      }

      res.status(200).json({
        success: true,
        data: profession,
        message: 'Profession updated successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Delete profession
  deleteProfession: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await professionRepository.delete(id);

      res.status(200).json({
        success: true,
        data: result,
        message: 'Profession deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};

module.exports = professionController;
