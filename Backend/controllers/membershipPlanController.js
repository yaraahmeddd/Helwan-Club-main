const membershipRepository = require('../repositories/membershipRepository');

const membershipPlanController = {
  // Get all membership plans
  getAllPlans: async (req, res) => {
    try {
      const plans = await membershipRepository.getAllPlans();
      res.status(200).json({
        success: true,
        data: plans,
        message: 'Membership plans retrieved successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Get membership plan by ID
  getPlanById: async (req, res) => {
    try {
      const { id } = req.params;
      const plan = await membershipRepository.getPlanById(id);
      
      if (!plan) {
        return res.status(404).json({
          success: false,
          message: 'Membership plan not found'
        });
      }

      res.status(200).json({
        success: true,
        data: plan,
        message: 'Membership plan retrieved successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Get membership plan by member type
  getPlanByMemberType: async (req, res) => {
    try {
      const { memberTypeId } = req.params;
      const plan = await membershipRepository.getMembershipPlanByType(memberTypeId);
      
      if (!plan) {
        return res.status(404).json({
          success: false,
          message: 'Membership plan not found for this member type'
        });
      }

      res.status(200).json({
        success: true,
        data: plan,
        message: 'Membership plan retrieved successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Create new membership plan
  createPlan: async (req, res) => {
    try {
      const { member_type_id, plan_name, description, max_price, min_price, duration_months, currency, renewal, is_active } = req.body;

      if (!member_type_id || !plan_name || max_price === undefined || min_price === undefined) {
        return res.status(400).json({
          success: false,
          message: 'Missing required fields: member_type_id, plan_name, max_price, min_price'
        });
      }

      const plan = await membershipRepository.createPlan({
        member_type_id,
        plan_name,
        description,
        max_price,
        min_price,
        duration_months,
        currency,
        renewal,
        is_active
      });

      res.status(201).json({
        success: true,
        data: plan,
        message: 'Membership plan created successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Update membership plan
  updatePlan: async (req, res) => {
    try {
      const { id } = req.params;
      const { plan_name, description, max_price, min_price, duration_months, currency, renewal, is_active } = req.body;

      const plan = await membershipRepository.updatePlan(id, {
        plan_name,
        description,
        max_price,
        min_price,
        duration_months,
        currency,
        renewal,
        is_active
      });

      if (!plan) {
        return res.status(404).json({
          success: false,
          message: 'Membership plan not found'
        });
      }

      res.status(200).json({
        success: true,
        data: plan,
        message: 'Membership plan updated successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Delete membership plan
  deletePlan: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await membershipRepository.deletePlan(id);

      res.status(200).json({
        success: true,
        data: result,
        message: 'Membership plan deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};

module.exports = membershipPlanController;
