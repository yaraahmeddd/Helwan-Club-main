const facultyRepository = require('../repositories/facultyRepository');

const getAllFaculties = async () => {
  return await facultyRepository.getAll();
};

const getFacultyById = async (id) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid faculty ID');
  }
  return await facultyRepository.getById(id);
};

const createFaculty = async (data) => {
  const { name, code } = data;

  if (!name || !code) {
    throw new Error('Name and code are required');
  }

  return await facultyRepository.create({
    name: name.trim(),
    code: code.trim()
  });
};

const updateFaculty = async (id, data) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid faculty ID');
  }

  const updateData = {};
  if (data.name !== undefined) updateData.name = data.name.trim();
  if (data.code !== undefined) updateData.code = data.code.trim();

  return await facultyRepository.update(id, updateData);
};

const deleteFaculty = async (id) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid faculty ID');
  }

  return await facultyRepository.delete(id);
};

module.exports = {
  getAllFaculties,
  getFacultyById,
  createFaculty,
  updateFaculty,
  deleteFaculty
};
