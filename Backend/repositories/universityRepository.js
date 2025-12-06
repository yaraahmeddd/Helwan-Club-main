const { sql } = require('../config/dbConnection');

const getAll = async () => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .query('SELECT * FROM universities ORDER BY created_at DESC');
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
      .query('SELECT * FROM universities WHERE id = @id');
    return result.recordset[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

const create = async (data) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('name', sql.VarChar(150), data.name)
      .input('code', sql.VarChar(50), data.code)
      .query(`
        INSERT INTO universities (name, code)
        VALUES (@name, @code);
        SELECT * FROM universities WHERE id = SCOPE_IDENTITY();
      `);
    return result.recordset[0];
  } catch (error) {
    if (error.number === 2627 || error.message.includes('duplicate')) {
      throw new Error('Duplicate name or code');
    }
    throw new Error(`Database error: ${error.message}`);
  }
};

const update = async (id, data) => {
  try {
    const pool = await sql.connect();
    let query = 'UPDATE universities SET updated_at = GETDATE()';
    const request = pool.request().input('id', sql.Int, id);

    if (data.name !== undefined) {
      query += ', name = @name';
      request.input('name', sql.VarChar(150), data.name);
    }
    if (data.code !== undefined) {
      query += ', code = @code';
      request.input('code', sql.VarChar(50), data.code);
    }

    query += ' WHERE id = @id; SELECT * FROM universities WHERE id = @id;';
    const result = await request.query(query);
    return result.recordset[0] || null;
  } catch (error) {
    if (error.number === 2627 || error.message.includes('duplicate')) {
      throw new Error('Duplicate name or code');
    }
    throw new Error(`Database error: ${error.message}`);
  }
};

const deleteRecord = async (id) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('DELETE FROM universities WHERE id = @id; SELECT @@ROWCOUNT as count;');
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
