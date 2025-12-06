const memberTypeRepository = require('../repositories/memberTypeRepository');

const getAllMemberTypes = async () => {
  return await memberTypeRepository.getAll();
};

const getMemberTypeById = async (id) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid member type ID');
  }
  return await memberTypeRepository.getById(id);
};

const createMemberType = async (data) => {
  const { name, code, description } = data;

  if (!name || !code) {
    throw new Error('Name and code are required');
  }

  if (name.trim().length === 0 || code.trim().length === 0) {
    throw new Error('Name and code cannot be empty');
  }

  return await memberTypeRepository.create({
    name: name.trim(),
    code: code.trim(),
    description: description ? description.trim() : null
  });
};

const updateMemberType = async (id, data) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid member type ID');
  }

  const { name, code, description } = data;
  const updateData = {};

  if (name !== undefined) updateData.name = name.trim();
  if (code !== undefined) updateData.code = code.trim();
  if (description !== undefined) updateData.description = description ? description.trim() : null;

  return await memberTypeRepository.update(id, updateData);
};

const deleteMemberType = async (id) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid member type ID');
  }

  return await memberTypeRepository.delete(id);
};

module.exports = {
  getAllMemberTypes,
  getMemberTypeById,
  createMemberType,
  updateMemberType,
  deleteMemberType
};
