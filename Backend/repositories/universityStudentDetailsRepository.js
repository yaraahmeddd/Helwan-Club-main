const { sql } = require('../config/dbConnection');

const universityStudentDetailsRepository = {
  getAll: async () => {
    const query = `SELECT * FROM university_student_details`;
    const result = await sql.query(query);
    return result.recordset;
  },

  getById: async (id) => {
    const query = `SELECT * FROM university_student_details WHERE id = @id`;
    const result = await sql.query(query, [
      { name: 'id', type: sql.Int, value: id }
    ]);
    return result.recordset[0];
  },

  getByMemberId: async (memberId) => {
    const query = `SELECT * FROM university_student_details WHERE member_id = @member_id`;
    const result = await sql.query(query, [
      { name: 'member_id', type: sql.Int, value: memberId }
    ]);
    return result.recordset[0];
  },


  create: async (data) => {
    try {
      const request = new sql.Request();
      request.input('member_id', sql.Int, data.member_id);
      request.input('university_id', sql.Int, data.university_id);
      request.input('faculty_id', sql.Int, data.faculty_id);
      request.input('graduation_year', sql.Int, data.graduation_year);
      request.input('enrollment_date', sql.Date, data.enrollment_date || new Date());
      
      const result = await request.query(`
        INSERT INTO university_student_details (member_id, university_id, faculty_id, graduation_year, enrollment_date)
        VALUES (@member_id, @university_id, @faculty_id, @graduation_year, @enrollment_date);
        SELECT SCOPE_IDENTITY() as id;
      `);
      return { id: result.recordset[0].id, ...data };
    } catch (error) {
      throw error;
    }
  },

  update: async (id, data) => {
    const updates = [];
    const params = [];

    if (data.university_id !== undefined) {
      updates.push(`university_id = @university_id`);
      params.push({ name: 'university_id', type: sql.Int, value: data.university_id });
    }
    if (data.faculty_id !== undefined) {
      updates.push(`faculty_id = @faculty_id`);
      params.push({ name: 'faculty_id', type: sql.Int, value: data.faculty_id });
    }
    if (data.graduation_year !== undefined) {
      updates.push(`graduation_year = @graduation_year`);
      params.push({ name: 'graduation_year', type: sql.Int, value: data.graduation_year });
    }

    if (updates.length === 0) return null;

    params.push({ name: 'id', type: sql.Int, value: id });

    const query = `UPDATE university_student_details SET ${updates.join(', ')} WHERE id = @id`;
    await sql.query(query, params);
    return { id, ...data };
  },

  delete: async (id) => {
    const query = `DELETE FROM university_student_details WHERE id = @id`;
    await sql.query(query, [
      { name: 'id', type: sql.Int, value: id }
    ]);
    return { id };
  }
};

module.exports = universityStudentDetailsRepository;
