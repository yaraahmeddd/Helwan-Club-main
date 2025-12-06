const { sql } = require('../config/dbConnection');

const getAll = async () => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .query('SELECT * FROM members ORDER BY created_at DESC');
    return result.recordset;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

const getById = async (id) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM members WHERE id = @id');
    return result.recordset[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

const create = async (data) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('account_id', sql.Int, data.account_id)
      .input('name', sql.VarChar(100), data.name)
      .input('gender', sql.VarChar(20), data.gender)
      .input('phone', sql.VarChar(20), data.phone)
      .input('nationality', sql.VarChar(50), data.nationality)
      .input('birthdate', sql.Date, data.birthdate)
      .input('age', sql.Int, data.age)
      .input('health_status', sql.VarChar(100), data.health_status)
      .input('member_type_id', sql.Int, data.member_type_id)
      .input('is_foreign', sql.Bit, data.is_foreign || 0)
      .input('status', sql.Int, data.status || 1) // 1=Pending, 2=Active
      .input('personal_photo', sql.VarChar(sql.MAX), data.personal_photo || null)
      .input('national_id_photo', sql.VarChar(sql.MAX), data.national_id_photo || null)
      .input('medical_report', sql.VarChar(sql.MAX), data.medical_report || null)
      .query(`
        INSERT INTO members (account_id, name, gender, phone, nationality, birthdate, age, health_status, member_type_id, is_foreign, status, personal_photo, national_id_photo, medical_report)
        VALUES (@account_id, @name, @gender, @phone, @nationality, @birthdate, @age, @health_status, @member_type_id, @is_foreign, @status, @personal_photo, @national_id_photo, @medical_report);
        SELECT * FROM members WHERE id = SCOPE_IDENTITY();
      `);
    return result.recordset[0];
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

const update = async (id, data) => {
  try {
    const pool = await sql.connect();
    let query = 'UPDATE members SET updated_at = GETDATE()';
    const request = pool.request().input('id', sql.Int, id);

    if (data.name !== undefined) {
      query += ', name = @name';
      request.input('name', sql.VarChar(100), data.name);
    }
    if (data.gender !== undefined) {
      query += ', gender = @gender';
      request.input('gender', sql.VarChar(20), data.gender);
    }
    if (data.phone !== undefined) {
      query += ', phone = @phone';
      request.input('phone', sql.VarChar(20), data.phone);
    }
    if (data.nationality !== undefined) {
      query += ', nationality = @nationality';
      request.input('nationality', sql.VarChar(50), data.nationality);
    }
    if (data.birthdate !== undefined) {
      query += ', birthdate = @birthdate';
      request.input('birthdate', sql.Date, data.birthdate);
    }
    if (data.age !== undefined) {
      query += ', age = @age';
      request.input('age', sql.Int, data.age);
    }
    if (data.health_status !== undefined) {
      query += ', health_status = @health_status';
      request.input('health_status', sql.VarChar(100), data.health_status);
    }

    query += ' WHERE id = @id; SELECT * FROM members WHERE id = @id;';
    const result = await request.query(query);
    return result.recordset[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

const deleteRecord = async (id) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('DELETE FROM members WHERE id = @id; SELECT @@ROWCOUNT as count;');
    return result.recordset[0].count > 0;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  deleteRecord
};
