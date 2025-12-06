const { sql } = require('../config/dbConnection');

const getByEmail = async (email) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('email', sql.VarChar(100), email)
      .query('SELECT id, email, password, national_id, role FROM account WHERE email = @email');
    return result.recordset[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

const getById = async (id) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('SELECT id, email, national_id, role FROM account WHERE id = @id');
    return result.recordset[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

const create = async (data) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('email', sql.VarChar(100), data.email)
      .input('password', sql.VarChar(255), data.password)
      .input('national_id', sql.VarChar(50), data.national_id)
      .input('role', sql.Int, data.role)
      .query(`
        INSERT INTO account (email, password, national_id, role)
        VALUES (@email, @password, @national_id, @role);
        SELECT id, email, national_id, role FROM account WHERE id = SCOPE_IDENTITY();
      `);
    return result.recordset[0];
  } catch (error) {
    if (error.number === 2627 || error.message.includes('duplicate')) {
      throw new Error('Email or national_id already exists');
    }
    throw new Error(`Database error: ${error.message}`);
  }
};

module.exports = {
  getByEmail,
  getById,
  create
};
