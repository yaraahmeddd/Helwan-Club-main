const { sql } = require('../config/dbConnection');

const employeeDetailsRepository = {
  getAll: async () => {
    const query = `SELECT * FROM employees_details`;
    const result = await sql.query(query);
    return result.recordset;
  },

  getById: async (id) => {
    const query = `SELECT * FROM employees_details WHERE id = @id`;
    const result = await sql.query(query, [
      { name: 'id', type: sql.Int, value: id }
    ]);
    return result.recordset[0];
  },

  getByMemberId: async (memberId) => {
    const query = `SELECT * FROM employees_details WHERE member_id = @member_id`;
    const result = await sql.query(query, [
      { name: 'member_id', type: sql.Int, value: memberId }
    ]);
    return result.recordset[0];
  },


  create: async (data) => {
    try {
      const request = new sql.Request();
      request.input('member_id', sql.Int, data.member_id);
      request.input('profession_id', sql.Int, data.profession_id);
      request.input('university_id', sql.Int, data.university_id);
      request.input('salary', sql.Decimal(12, 2), data.salary);
      request.input('employment_start_date', sql.Date, data.employment_date || new Date());
      request.input('department', sql.VarChar(100), data.department);
      request.input('salary_slip', sql.VarChar(255), data.salary_slip || null);
      
      const result = await request.query(`
        INSERT INTO employees_details (member_id, profession_id, university_id, salary, employment_start_date, department, salary_slip)
        VALUES (@member_id, @profession_id, @university_id, @salary, @employment_start_date, @department, @salary_slip);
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
    let paramIndex = 1;

    if (data.profession_id !== undefined) {
      updates.push(`profession_id = @profession_id`);
      params.push({ name: 'profession_id', type: sql.Int, value: data.profession_id });
    }
    if (data.university_id !== undefined) {
      updates.push(`university_id = @university_id`);
      params.push({ name: 'university_id', type: sql.Int, value: data.university_id });
    }
    if (data.salary !== undefined) {
      updates.push(`salary = @salary`);
      params.push({ name: 'salary', type: sql.Decimal(10, 2), value: data.salary });
    }
    if (data.employment_date !== undefined) {
      updates.push(`employment_date = @employment_date`);
      params.push({ name: 'employment_date', type: sql.DateTime, value: data.employment_date });
    }

    if (updates.length === 0) return null;

    params.push({ name: 'id', type: sql.Int, value: id });

    const query = `UPDATE employees_details SET ${updates.join(', ')} WHERE id = @id`;
    await sql.query(query, params);
    return { id, ...data };
  },

  delete: async (id) => {
    const query = `DELETE FROM employees_details WHERE id = @id`;
    await sql.query(query, [
      { name: 'id', type: sql.Int, value: id }
    ]);
    return { id };
  }
};

module.exports = employeeDetailsRepository;
