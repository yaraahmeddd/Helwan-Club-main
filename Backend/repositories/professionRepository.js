const { sql } = require('../config/dbConnection');

const professionRepository = {
  getAll: async () => {
    try {
      const request = new sql.Request();
      const result = await request.query(`SELECT * FROM professions`);
      return result.recordset;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      const result = await request.query(`SELECT * FROM professions WHERE id = @id`);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },

  getByName: async (name) => {
    try {
      const request = new sql.Request();
      request.input('profession_name', sql.VarChar(100), name);
      const result = await request.query(`SELECT * FROM professions WHERE profession_name = @profession_name`);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  },

  create: async (data) => {
    try {
      if (!data.profession_name) {
        throw new Error('profession_name is required');
      }

      const existing = await this.getByName(data.profession_name);
      if (existing) {
        throw new Error('Profession already exists');
      }

      const request = new sql.Request();
      request.input('profession_name', sql.VarChar(100), data.profession_name);
      request.input('description', sql.VarChar(255), data.description || null);
      
      const result = await request.query(`
        INSERT INTO professions (profession_name, description)
        VALUES (@profession_name, @description);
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
      const updates = [];

      if (data.profession_name !== undefined) {
        updates.push(`profession_name = @profession_name`);
        request.input('profession_name', sql.VarChar(100), data.profession_name);
      }
      if (data.description !== undefined) {
        updates.push(`description = @description`);
        request.input('description', sql.VarChar(255), data.description);
      }

      if (updates.length === 0) return null;

      request.input('id', sql.Int, id);
      const query = `UPDATE professions SET ${updates.join(', ')} WHERE id = @id`;
      await request.query(query);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  },


  delete: async (id) => {
    try {
      const request = new sql.Request();
      request.input('id', sql.Int, id);
      await request.query(`DELETE FROM professions WHERE id = @id`);
      return { id };
    } catch (error) {
      throw error;
    }
  }
};

module.exports = professionRepository;
