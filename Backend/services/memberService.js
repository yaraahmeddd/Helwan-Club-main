const memberRepository = require('../repositories/memberRepository');

const getAllMembers = async () => {
  return await memberRepository.getAll();
};

const getMemberById = async (id) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid member ID');
  }
  return await memberRepository.getById(id);
};

const createMember = async (data) => {
  const { account_id, name, gender, phone, nationality, birthdate, age, health_status, member_type_id } = data;

  if (!account_id || !name || !member_type_id) {
    throw new Error('Missing required fields');
  }

  if (age < 18 || age > 100) {
    throw new Error('Age must be between 18 and 100');
  }

  return await memberRepository.create({
    account_id,
    name: name.trim(),
    gender,
    phone,
    nationality,
    birthdate,
    age,
    health_status,
    member_type_id
  });
};

const updateMember = async (id, data) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid member ID');
  }

  if (data.age && (data.age < 18 || data.age > 100)) {
    throw new Error('Age must be between 18 and 100');
  }

  const updateData = {};
  if (data.name) updateData.name = data.name.trim();
  if (data.gender) updateData.gender = data.gender;
  if (data.phone) updateData.phone = data.phone;
  if (data.nationality) updateData.nationality = data.nationality;
  if (data.birthdate) updateData.birthdate = data.birthdate;
  if (data.age) updateData.age = data.age;
  if (data.health_status) updateData.health_status = data.health_status;

  return await memberRepository.update(id, updateData);
};

const deleteMember = async (id) => {
  if (!id || isNaN(id)) {
    throw new Error('Invalid member ID');
  }

  return await memberRepository.delete(id);
};

module.exports = {
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember
};
