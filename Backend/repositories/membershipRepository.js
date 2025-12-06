const { sql } = require('../config/dbConnection');

const membershipRepository = {
  // Membership Plans CRUD
  getAllPlans: async () => {
    try {
      const request = new sql.Request();
      const result = await request.query(`SELECT * FROM membership_plans`);
      return result.recordset;
    } catch (error) {
      throw error;
    }
  },

  getPlanById: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      const result = await request.query(`SELECT * FROM membership_plans WHERE id = @id`);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },

  getMembershipPlanByType: async (memberTypeId) => {
    try {
      const request = new sql.Request();
      request.input('member_type_id', sql.Int, memberTypeId);
      const result = await request.query(`SELECT * FROM membership_plans WHERE member_type_id = @member_type_id`);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },

  createPlan: async (data) => {
    try {
      const request = new sql.Request();
      request.input('member_type_id', sql.Int, data.member_type_id);
      request.input('plan_name', sql.VarChar(100), data.plan_name);
      request.input('description', sql.VarChar(sql.MAX), data.description || null);
      request.input('max_price', sql.Decimal(10, 2), data.max_price || 0);
      request.input('min_price', sql.Decimal(10, 2), data.min_price || 0);
      request.input('duration_months', sql.Int, data.duration_months || 12);
      request.input('currency', sql.VarChar(50), data.currency || 'EGP');
      request.input('renewal', sql.VarChar(100), data.renewal || null);
      request.input('is_active', sql.Bit, data.is_active !== undefined ? data.is_active : 1);
      
      const result = await request.query(`
        INSERT INTO membership_plans (member_type_id, plan_name, description, max_price, min_price, duration_months, Currency, renewal, is_active)
        VALUES (@member_type_id, @plan_name, @description, @max_price, @min_price, @duration_months, @currency, @renewal, @is_active);
        SELECT SCOPE_IDENTITY() as id;
      `);
      return { id: result.recordset[0].id, ...data };
    } catch (error) {
      throw error;
    }
  },

  updatePlan: async (id, data) => {
    try {
      const request = new sql.Request();
      const updates = [];

      if (data.plan_name !== undefined) {
        updates.push(`plan_name = @plan_name`);
        request.input('plan_name', sql.VarChar(100), data.plan_name);
      }
      if (data.description !== undefined) {
        updates.push(`description = @description`);
        request.input('description', sql.VarChar(sql.MAX), data.description);
      }
      if (data.max_price !== undefined) {
        updates.push(`max_price = @max_price`);
        request.input('max_price', sql.Decimal(10, 2), data.max_price);
      }
      if (data.min_price !== undefined) {
        updates.push(`min_price = @min_price`);
        request.input('min_price', sql.Decimal(10, 2), data.min_price);
      }
      if (data.duration_months !== undefined) {
        updates.push(`duration_months = @duration_months`);
        request.input('duration_months', sql.Int, data.duration_months);
      }
      if (data.currency !== undefined) {
        updates.push(`Currency = @currency`);
        request.input('currency', sql.VarChar(50), data.currency);
      }
      if (data.renewal !== undefined) {
        updates.push(`renewal = @renewal`);
        request.input('renewal', sql.VarChar(100), data.renewal);
      }
      if (data.is_active !== undefined) {
        updates.push(`is_active = @is_active`);
        request.input('is_active', sql.Bit, data.is_active);
      }

      if (updates.length === 0) return null;

      request.input('id', sql.Int, id);
      updates.push(`updated_at = GETDATE()`);
      const query = `UPDATE membership_plans SET ${updates.join(', ')} WHERE id = @id`;
      await request.query(query);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  },

  deletePlan: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      await request.query(`DELETE FROM membership_plans WHERE id = @id`);
      return { id };
    } catch (error) {
      throw error;
    }
  },

  // Member Memberships CRUD
  getAllMemberships: async () => {
    try {
      const request = new sql.Request();
      const result = await request.query(`
        SELECT mm.*, mp.plan_name, mp.duration_months, mp.price, m.name as member_name
        FROM member_memberships mm
        JOIN membership_plans mp ON mm.membership_plan_id = mp.id
        JOIN members m ON mm.member_id = m.id
      `);
      return result.recordset;
    } catch (error) {
      throw error;
    }
  },

  getMembershipById: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      const result = await request.query(`
        SELECT mm.*, mp.plan_name, mp.duration_months, mp.price, m.name as member_name
        FROM member_memberships mm
        JOIN membership_plans mp ON mm.membership_plan_id = mp.id
        JOIN members m ON mm.member_id = m.id
        WHERE mm.id = @id
      `);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },

  getMembershipByMemberId: async (memberId) => {
    try {
      const request = new sql.Request();
      request.input('member_id', sql.Int, memberId);
      const result = await request.query(`
        SELECT mm.*, mp.plan_name, mp.duration_months, mp.price
        FROM member_memberships mm
        JOIN membership_plans mp ON mm.membership_plan_id = mp.id
        WHERE mm.member_id = @member_id
        ORDER BY mm.start_date DESC
      `);
      return result.recordset;
    } catch (error) {
      throw error;
    }
  },

  getActiveMembershipByMemberId: async (memberId) => {
    try {
      const request = new sql.Request();
      request.input('member_id', sql.Int, memberId);
      const result = await request.query(`
        SELECT mm.*, mp.plan_name, mp.duration_months, mp.price
        FROM member_memberships mm
        JOIN membership_plans mp ON mm.membership_plan_id = mp.id
        WHERE mm.member_id = @member_id AND mm.status = 'active'
      `);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },

  createMembership: async (data) => {
    try {
      const request = new sql.Request();
      request.input('member_id', sql.Int, data.member_id);
      request.input('membership_plan_id', sql.Int, data.membership_plan_id);
      request.input('start_date', sql.DateTime, data.start_date || new Date());
      request.input('end_date', sql.DateTime, data.end_date || null);
      request.input('status', sql.VarChar(20), data.status || 'active');
      
      const result = await request.query(`
        INSERT INTO member_memberships (member_id, membership_plan_id, start_date, end_date, status)
        VALUES (@member_id, @membership_plan_id, @start_date, @end_date, @status);
        SELECT SCOPE_IDENTITY() as id;
      `);
      return { id: result.recordset[0].id, ...data };
    } catch (error) {
      throw error;
    }
  },

  updateMembership: async (id, data) => {
    try {
      const request = new sql.Request();
      const updates = [];

      if (data.membership_plan_id !== undefined) {
        updates.push(`membership_plan_id = @membership_plan_id`);
        request.input('membership_plan_id', sql.Int, data.membership_plan_id);
      }
      if (data.start_date !== undefined) {
        updates.push(`start_date = @start_date`);
        request.input('start_date', sql.DateTime, data.start_date);
      }
      if (data.end_date !== undefined) {
        updates.push(`end_date = @end_date`);
        request.input('end_date', sql.DateTime, data.end_date);
      }
      if (data.status !== undefined) {
        updates.push(`status = @status`);
        request.input('status', sql.VarChar(20), data.status);
      }

      if (updates.length === 0) return null;

      request.input('id', sql.Int, id);
      const query = `UPDATE member_memberships SET ${updates.join(', ')} WHERE id = @id`;
      await request.query(query);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  },

  cancelMembership: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      await request.query(`UPDATE member_memberships SET status = 'cancelled' WHERE id = @id`);
      return { id, status: 'cancelled' };
    } catch (error) {
      throw error;
    }
  },

  deleteMembership: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      await request.query(`DELETE FROM member_memberships WHERE id = @id`);
      return { id };
    } catch (error) {
      throw error;
    }
  }
};

module.exports = membershipRepository;
