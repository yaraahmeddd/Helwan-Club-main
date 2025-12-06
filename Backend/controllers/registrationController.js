const accountRepository = require('../repositories/accountRepository');
const memberRepository = require('../repositories/memberRepository');
const employeeDetailsRepository = require('../repositories/employeeDetailsRepository');
const retiredEmployeeDetailsRepository = require('../repositories/retiredEmployeeDetailsRepository');
const universityStudentDetailsRepository = require('../repositories/universityStudentDetailsRepository');
const externalStudentDetailsRepository = require('../repositories/externalStudentDetailsRepository');
const outsiderDetailsRepository = require('../repositories/outsiderDetailsRepository');
const membershipRepository = require('../repositories/membershipRepository');
const bcrypt = require('bcrypt');

// Helper function to determine member status
// 1 = Pending (user self-registration)
// 2 = Active (admin registration)
const getMemberStatus = (isAdminRegistration) => {
  return isAdminRegistration ? 2 : 1;
};

// Helper function to get file paths from multer
const getFilePaths = (files) => {
  return {
    personal_photo: files?.personal_photo?.[0]?.path || null,
    national_id_photo: files?.national_id_photo?.[0]?.path || null,
    medical_report: files?.medical_report?.[0]?.path || null,
    salary_slip: files?.salary_slip?.[0]?.path || null
  };
};

const registerEmployee = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, profession_id, university_id, salary, employment_start_date, department, isAdminRegistration } = req.body;

    // Validation
    if (!email || !password || !national_id || !name || !profession_id || !university_id) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: email, password, national_id, name, profession_id, university_id'
      });
    }

    // Check if email already exists
    const existingAccount = await accountRepository.getByEmail(email);
    if (existingAccount) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create account
    const account = await accountRepository.create({
      email,
      password: hashedPassword,
      national_id,
      role: 4 // User role
    });

    // Calculate age
    const age = new Date().getFullYear() - new Date(birthdate).getFullYear();

    // Get file paths if uploaded
    const filePaths = getFilePaths(req.files);

    // Create member with status
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);
    
    const member = await memberRepository.create({
      account_id: account.id,
      name,
      gender,
      phone,
      nationality,
      birthdate,
      age,
      health_status,
      member_type_id: 1, // Employee
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    // Create employee details with department and salary slip
    await employeeDetailsRepository.create({
      member_id: member.id,
      profession_id,
      university_id,
      salary,
      employment_start_date,
      department,
      salary_slip: filePaths.salary_slip
    });

    // Auto-assign membership plan
    const membershipPlan = await membershipRepository.getMembershipPlanByType(1);
    
    if (membershipPlan) {
      await membershipRepository.createMembership({
        member_id: member.id,
        membership_plan_id: membershipPlan.id,
        start_date: new Date(),
        status: 'active'
      });
    }

    res.status(201).json({
      success: true,
      data: { 
        account: { id: account.id, email: account.email },
        member: { 
          id: member.id, 
          name: member.name,
          status: memberStatus === 1 ? 'Pending' : 'Active'
        }
      },
      message: 'Employee registration successful'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const registerRetiredEmployee = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, university_id, retirement_date, former_department, isAdminRegistration } = req.body;

    if (!email || !password || !national_id || !name || !university_id || !retirement_date) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: email, password, national_id, name, university_id, retirement_date'
      });
    }

    const existingAccount = await accountRepository.getByEmail(email);
    if (existingAccount) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const account = await accountRepository.create({
      email,
      password: hashedPassword,
      national_id,
      role: 4
    });

    const age = new Date().getFullYear() - new Date(birthdate).getFullYear();

    // Get file paths if uploaded
    const filePaths = getFilePaths(req.files);

    // Create member with status
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);

    const member = await memberRepository.create({
      account_id: account.id,
      name,
      gender,
      phone,
      nationality,
      birthdate,
      age,
      health_status,
      member_type_id: 2,
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    await retiredEmployeeDetailsRepository.create({
      member_id: member.id,
      university_id,
      retirement_date,
      former_department
    });

    const membershipPlan = await membershipRepository.getMembershipPlanByType(2);
    
    if (membershipPlan) {
      await membershipRepository.createMembership({
        member_id: member.id,
        membership_plan_id: membershipPlan.id,
        start_date: new Date(),
        status: 'active'
      });
    }

    res.status(201).json({
      success: true,
      data: { 
        account: { id: account.id, email: account.email },
        member: { id: member.id, name: member.name }
      },
      message: 'Retired employee registration successful'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const registerUniversityStudent = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, university_id, faculty_id, graduation_year, enrollment_date, isAdminRegistration } = req.body;

    if (!email || !password || !national_id || !name || !university_id || !faculty_id || !graduation_year) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: email, password, national_id, name, university_id, faculty_id, graduation_year'
      });
    }

    const existingAccount = await accountRepository.getByEmail(email);
    if (existingAccount) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const account = await accountRepository.create({
      email,
      password: hashedPassword,
      national_id,
      role: 4
    });

    const age = new Date().getFullYear() - new Date(birthdate).getFullYear();

    // Get file paths if uploaded
    const filePaths = getFilePaths(req.files);

    // Create member with status
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);

    const member = await memberRepository.create({
      account_id: account.id,
      name,
      gender,
      phone,
      nationality,
      birthdate,
      age,
      health_status,
      member_type_id: 3,
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    await universityStudentDetailsRepository.create({
      member_id: member.id,
      university_id,
      faculty_id,
      graduation_year,
      enrollment_date: enrollment_date || new Date()
    });

    const membershipPlan = await membershipRepository.getMembershipPlanByType(3);
    
    if (membershipPlan) {
      await membershipRepository.createMembership({
        member_id: member.id,
        membership_plan_id: membershipPlan.id,
        start_date: new Date(),
        status: 'active'
      });
    }

    res.status(201).json({
      success: true,
      data: { 
        account: { id: account.id, email: account.email },
        member: { id: member.id, name: member.name }
      },
      message: 'University student registration successful'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const registerExternalStudent = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, university_id, faculty_id, graduation_year, enrollment_date, isAdminRegistration } = req.body;

    if (!email || !password || !national_id || !name || !university_id || !faculty_id || !graduation_year) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: email, password, national_id, name, university_id, faculty_id, graduation_year'
      });
    }

    const existingAccount = await accountRepository.getByEmail(email);
    if (existingAccount) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const account = await accountRepository.create({
      email,
      password: hashedPassword,
      national_id,
      role: 4
    });

    const age = new Date().getFullYear() - new Date(birthdate).getFullYear();

    // Get file paths if uploaded
    const filePaths = getFilePaths(req.files);

    // Create member with status
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);

    const member = await memberRepository.create({
      account_id: account.id,
      name,
      gender,
      phone,
      nationality,
      birthdate,
      age,
      health_status,
      member_type_id: 4,
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    await externalStudentDetailsRepository.create({
      member_id: member.id,
      university_id,
      faculty_id,
      graduation_year,
      enrollment_date: enrollment_date || new Date()
    });

    const membershipPlan = await membershipRepository.getMembershipPlanByType(4);
    
    if (membershipPlan) {
      await membershipRepository.createMembership({
        member_id: member.id,
        membership_plan_id: membershipPlan.id,
        start_date: new Date(),
        status: 'active'
      });
    }

    res.status(201).json({
      success: true,
      data: { 
        account: { id: account.id, email: account.email },
        member: { id: member.id, name: member.name }
      },
      message: 'External student registration successful'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const registerOutsider = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, job_title, years_experience, employment_status, isAdminRegistration } = req.body;

    if (!email || !password || !national_id || !name || !job_title) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: email, password, national_id, name, job_title'
      });
    }

    const existingAccount = await accountRepository.getByEmail(email);
    if (existingAccount) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const account = await accountRepository.create({
      email,
      password: hashedPassword,
      national_id,
      role: 4
    });

    const age = new Date().getFullYear() - new Date(birthdate).getFullYear();

    // Get file paths if uploaded
    const filePaths = getFilePaths(req.files);

    // Create member with status
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);

    const member = await memberRepository.create({
      account_id: account.id,
      name,
      gender,
      phone,
      nationality,
      birthdate,
      age,
      health_status,
      member_type_id: 5,
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    await outsiderDetailsRepository.create({
      member_id: member.id,
      job_title,
      years_experience,
      employment_status
    });

    const membershipPlan = await membershipRepository.getMembershipPlanByType(5);
    
    if (membershipPlan) {
      await membershipRepository.createMembership({
        member_id: member.id,
        membership_plan_id: membershipPlan.id,
        start_date: new Date(),
        status: 'active'
      });
    }

    res.status(201).json({
      success: true,
      data: { 
        account: { id: account.id, email: account.email },
        member: { id: member.id, name: member.name }
      },
      message: 'Outsider registration successful'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  registerEmployee,
  registerRetiredEmployee,
  registerUniversityStudent,
  registerExternalStudent,
  registerOutsider
};
