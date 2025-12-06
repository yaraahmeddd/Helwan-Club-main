const { sql } = require('../config/dbConnection');

const getAll = async () => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .query('SELECT * FROM member_types ORDER BY created_at DESC');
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
      .query('SELECT * FROM member_types WHERE id = @id');
    return result.recordset[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

const create = async (data) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('name', sql.VarChar(100), data.name)
      .input('code', sql.VarChar(50), data.code)
      .input('description', sql.Text, data.description)
      .query(`
        INSERT INTO member_types (name, code, description)
        VALUES (@name, @code, @description);
        SELECT * FROM member_types WHERE id = SCOPE_IDENTITY();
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
    let query = 'UPDATE member_types SET updated_at = GETDATE()';
    const request = pool.request().input('id', sql.Int, id);

    if (data.name !== undefined) {
      query += ', name = @name';
      request.input('name', sql.VarChar(100), data.name);
    }
    if (data.code !== undefined) {
      query += ', code = @code';
      request.input('code', sql.VarChar(50), data.code);
    }
    if (data.description !== undefined) {
      query += ', description = @description';
      request.input('description', sql.Text, data.description);
    }

    query += ' WHERE id = @id; SELECT * FROM member_types WHERE id = @id;';
    const result = await request.query(query);
    return result.recordset[0] || null;
  } catch (error) {
    if (error.number === 2627 || error.message.includes('duplicate')) {
      throw new Error('Duplicate name or code');
    }
    throw new Error(`Database error: ${error.message}`);
  }
};

const deleteType = async (id) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('DELETE FROM member_types WHERE id = @id; SELECT @@ROWCOUNT as count;');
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
  delete: deleteType
};
