const universityRepository = require('../repositories/universityRepository');

const getAllUniversities = async () => {
  return await universityRepository.getAll();
};

const getUniversityById = async (id) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid university ID');
  }
  return await universityRepository.getById(id);
};

const createUniversity = async (data) => {
  const { name, code } = data;

  if (!name || !code) {
    throw new Error('Name and code are required');
  }

  return await universityRepository.create({
    name: name.trim(),
    code: code.trim()
  });
};

const updateUniversity = async (id, data) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid university ID');
  }

  const updateData = {};
  if (data.name !== undefined) updateData.name = data.name.trim();
  if (data.code !== undefined) updateData.code = data.code.trim();

  return await universityRepository.update(id, updateData);
};

const deleteUniversity = async (id) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid university ID');
  }

  return await universityRepository.delete(id);
};

module.exports = {
  getAllUniversities,
  getUniversityById,
  createUniversity,
  updateUniversity,
  deleteUniversity
};
