const { sql } = require('../config/dbConnection');

const externalStudentDetailsRepository = {
  getAll: async () => {
    try {
      const request = new sql.Request();
      const result = await request.query(`SELECT * FROM external_student_details`);
      return result.recordset;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      const result = await request.query(`SELECT * FROM external_student_details WHERE id = @id`);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },

  getByMemberId: async (memberId) => {
    try {
      const request = new sql.Request();
      request.input('member_id', sql.Int, memberId);
      const result = await request.query(`SELECT * FROM external_student_details WHERE member_id = @member_id`);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },


  create: async (data) => {
    try {
      const request = new sql.Request();
      request.input('member_id', sql.Int, data.member_id);
      request.input('university_id', sql.Int, data.university_id);
      request.input('faculty_id', sql.Int, data.faculty_id || null);
      request.input('graduation_year', sql.Int, data.graduation_year);
      request.input('enrollment_date', sql.Date, data.enrollment_date || new Date());
      
      const result = await request.query(`
        INSERT INTO external_student_details (member_id, university_id, faculty_id, graduation_year, enrollment_date)
        VALUES (@member_id, @university_id, @faculty_id, @graduation_year, @enrollment_date);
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
      request.input('university_id', sql.Int, data.university_id || null);
      request.input('faculty_id', sql.Int, data.faculty_id || null);
      request.input('graduation_year', sql.Int, data.graduation_year || null);
      request.input('enrollment_date', sql.Date, data.enrollment_date || null);
      
      await request.query(`
        UPDATE external_student_details
        SET university_id = @university_id,
            faculty_id = @faculty_id,
            graduation_year = @graduation_year,
            enrollment_date = @enrollment_date,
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
      await request.query(`DELETE FROM external_student_details WHERE id = @id`);
      return { id };
    } catch (error) {
      throw error;
    }
  }
};

module.exports = externalStudentDetailsRepository;
