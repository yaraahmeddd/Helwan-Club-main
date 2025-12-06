const { sql } = require('../config/dbConnection');

const retiredEmployeeDetailsRepository = {
  getAll: async () => {
    const query = `SELECT * FROM retired_employees_details`;
    const result = await sql.query(query);
    return result.recordset;
  },

  getById: async (id) => {
    const query = `SELECT * FROM retired_employees_details WHERE id = @id`;
    const result = await sql.query(query, [
      { name: 'id', type: sql.Int, value: id }
    ]);
    return result.recordset[0];
  },

  getByMemberId: async (memberId) => {
    const query = `SELECT * FROM retired_employees_details WHERE member_id = @member_id`;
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
      request.input('former_department', sql.VarChar(100), data.former_department || 'N/A');
      request.input('retirement_date', sql.Date, data.retirement_date || new Date());
      
      const result = await request.query(`
        INSERT INTO retired_employees_details (member_id, university_id, former_department, retirement_date)
        VALUES (@member_id, @university_id, @former_department, @retirement_date);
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
    if (data.retirement_date !== undefined) {
      updates.push(`retirement_date = @retirement_date`);
      params.push({ name: 'retirement_date', type: sql.DateTime, value: data.retirement_date });
    }

    if (updates.length === 0) return null;

    params.push({ name: 'id', type: sql.Int, value: id });

    const query = `UPDATE retired_employees_details SET ${updates.join(', ')} WHERE id = @id`;
    await sql.query(query, params);
    return { id, ...data };
  },

  delete: async (id) => {
    const query = `DELETE FROM retired_employees_details WHERE id = @id`;
    await sql.query(query, [
      { name: 'id', type: sql.Int, value: id }
    ]);
    return { id };
  }
};

module.exports = retiredEmployeeDetailsRepository;
