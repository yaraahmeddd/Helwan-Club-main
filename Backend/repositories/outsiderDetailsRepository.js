const { sql } = require('../config/dbConnection');

const VALID_EMPLOYMENT_STATUSES = ['employed', 'self_employed', 'freelance'];

const outsiderDetailsRepository = {
  getAll: async () => {
    try {
      const request = new sql.Request();
      const result = await request.query(`SELECT * FROM outsider_details`);
      return result.recordset;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      const result = await request.query(`SELECT * FROM outsider_details WHERE id = @id`);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },

  getByMemberId: async (memberId) => {
    try {
      const request = new sql.Request();
      request.input('member_id', sql.Int, memberId);
      const result = await request.query(`SELECT * FROM outsider_details WHERE member_id = @member_id`);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },

  create: async (data) => {
    try {
      // Validate employment_status
      const status = data.employment_status || 'employed';
      if (!VALID_EMPLOYMENT_STATUSES.includes(status)) {
        throw new Error(`Invalid employment_status. Must be one of: ${VALID_EMPLOYMENT_STATUSES.join(', ')}`);
      }

      const request = new sql.Request();
      request.input('member_id', sql.Int, data.member_id);
      request.input('job_title', sql.VarChar(100), data.job_title);
      request.input('years_experience', sql.Int, data.years_experience || null);
      request.input('employment_status', sql.VarChar(20), status);
      
      const result = await request.query(`
        INSERT INTO outsider_details (member_id, job_title, years_experience, employment_status)
        VALUES (@member_id, @job_title, @years_experience, @employment_status);
        SELECT SCOPE_IDENTITY() as id;
      `);
      return { id: result.recordset[0].id, ...data };
    } catch (error) {
      throw error;
    }
  },

  update: async (id, data) => {
    try {
      const request = new sql.Request();
      request.input('member_id', sql.Int, id);
      request.input('job_title', sql.VarChar(100), data.job_title || null);
      request.input('years_experience', sql.Int, data.years_experience || null);
      
      // Validate employment_status if provided
      let status = null;
      if (data.employment_status !== undefined) {
        if (!VALID_EMPLOYMENT_STATUSES.includes(data.employment_status)) {
          throw new Error(`Invalid employment_status. Must be one of: ${VALID_EMPLOYMENT_STATUSES.join(', ')}`);
        }
        status = data.employment_status;
      }
      request.input('employment_status', sql.VarChar(20), status);
      
      await request.query(`
        UPDATE outsider_details
        SET job_title = @job_title,
            years_experience = @years_experience,
            employment_status = COALESCE(@employment_status, employment_status),
            updated_at = GETDATE()
        WHERE member_id = @member_id;
      `);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      await request.query(`DELETE FROM outsider_details WHERE id = @id`);
      return { id };
    } catch (error) {
      throw error;
    }
  }
};

module.exports = outsiderDetailsRepository;
