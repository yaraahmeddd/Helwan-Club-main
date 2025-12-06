# Updated Code Reference

## Migration Summary: Schema Reconciliation Complete ✅

All repositories and controllers have been updated to match the exact database schema. This document provides the key changes for reference.

---

## 1. externalStudentDetailsRepository.js

**Key Change:** Added `university_id` and `enrollment_date` fields

```javascript
create: async (data) => {
  try {
    const request = new sql.Request();
    request.input('member_id', sql.Int, data.member_id);
    request.input('university_id', sql.Int, data.university_id);
    request.input('faculty_id', sql.Int, data.faculty_id || null);
    request.input('graduation_year', sql.Int, data.graduation_year);
    request.input('enrollment_date', sql.Date, data.enrollment_date || new Date());
    
    const result = await request.query(`
      INSERT INTO external_student_details (member_id, university_id, faculty_id, graduation_year, enrollment_date)
      VALUES (@member_id, @university_id, @faculty_id, @graduation_year, @enrollment_date);
      SELECT SCOPE_IDENTITY() as id;
    `);
    return { id: result.recordset[0].id, ...data };
  } catch (error) {
    throw error;
  }
}
```

---

## 2. outsiderDetailsRepository.js

**Key Change:** Added employment_status validation with enum check

```javascript
const VALID_EMPLOYMENT_STATUSES = ['employed', 'self_employed', 'freelance'];

create: async (data) => {
  try {
    // Validate employment_status
    const status = data.employment_status || 'employed';
    if (!VALID_EMPLOYMENT_STATUSES.includes(status)) {
      throw new Error(`Invalid employment_status. Must be one of: ${VALID_EMPLOYMENT_STATUSES.join(', ')}`);
    }

    const request = new sql.Request();
    request.input('member_id', sql.Int, data.member_id);
    request.input('job_title', sql.VarChar(100), data.job_title);
    request.input('years_experience', sql.Int, data.years_experience || null);
    request.input('employment_status', sql.VarChar(20), status);
    
    const result = await request.query(`
      INSERT INTO outsider_details (member_id, job_title, years_experience, employment_status)
      VALUES (@member_id, @job_title, @years_experience, @employment_status);
      SELECT SCOPE_IDENTITY() as id;
    `);
    return { id: result.recordset[0].id, ...data };
  } catch (error) {
    throw error;
  }
}
```

---

## 3. memberRepository.js - Create Method

**Key Changes:** 
- Changed `national_id_front/back` → `national_id_photo`
- Added `is_foreign` field

```javascript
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
```

---

## 4. registrationController.js - Updated File Paths

**Key Change:** Updated getFilePaths to use correct field names

```javascript
// Helper function to get file paths from multer
const getFilePaths = (files) => {
  return {
    personal_photo: files?.personal_photo?.[0]?.path || null,
    national_id_photo: files?.national_id_photo?.[0]?.path || null,  // ← Changed from national_id_front/back
    medical_report: files?.medical_report?.[0]?.path || null,
    salary_slip: files?.salary_slip?.[0]?.path || null
  };
};
```

---

## 5. registrationController.js - Employee Registration

**Key Changes:** 
- Changed `employment_date` → `employment_start_date`
- Added file uploads
- Added status differentiation

```javascript
const registerEmployee = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, profession_id, university_id, salary, employment_start_date, department, isAdminRegistration } = req.body;

    // ... validation code ...

    const filePaths = getFilePaths(req.files);
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);
    
    const member = await memberRepository.create({
      account_id: account.id,
      name, gender, phone, nationality, birthdate, age, health_status,
      member_type_id: 1, // Employee
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    await employeeDetailsRepository.create({
      member_id: member.id,
      profession_id, university_id, salary,
      employment_start_date,  // ← Changed from employment_date
      department,
      salary_slip: filePaths.salary_slip
    });

    // ... rest of code ...
  } catch (error) {
    // ... error handling ...
  }
};
```

---

## 6. registrationController.js - Retired Employee Registration

**Key Changes:**
- Added `former_department` field
- Added file uploads
- Added status differentiation

```javascript
const registerRetiredEmployee = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, university_id, retirement_date, former_department, isAdminRegistration } = req.body;

    // ... account creation ...

    const filePaths = getFilePaths(req.files);
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);

    const member = await memberRepository.create({
      // ... member fields ...
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    await retiredEmployeeDetailsRepository.create({
      member_id: member.id,
      university_id,
      retirement_date,
      former_department  // ← New field added
    });

    // ... rest of code ...
  } catch (error) {
    // ... error handling ...
  }
};
```

---

## 7. registrationController.js - University Student Registration

**Key Changes:**
- Added `enrollment_date` field
- Added file uploads
- Added status differentiation

```javascript
const registerUniversityStudent = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, university_id, faculty_id, graduation_year, enrollment_date, isAdminRegistration } = req.body;

    // ... account creation ...

    const filePaths = getFilePaths(req.files);
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);

    const member = await memberRepository.create({
      // ... member fields ...
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    await universityStudentDetailsRepository.create({
      member_id: member.id,
      university_id, faculty_id, graduation_year,
      enrollment_date: enrollment_date || new Date()  // ← New field added
    });

    // ... rest of code ...
  } catch (error) {
    // ... error handling ...
  }
};
```

---

## 8. registrationController.js - External Student Registration

**Key Changes:**
- Added `university_id` field (REQUIRED)
- Added `enrollment_date` field
- Added file uploads
- Added status differentiation

```javascript
const registerExternalStudent = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, university_id, faculty_id, graduation_year, enrollment_date, isAdminRegistration } = req.body;

    // Validation
    if (!email || !password || !national_id || !name || !university_id || !faculty_id || !graduation_year) {  // ← university_id now REQUIRED
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: email, password, national_id, name, university_id, faculty_id, graduation_year'
      });
    }

    // ... account creation ...

    const filePaths = getFilePaths(req.files);
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);

    const member = await memberRepository.create({
      // ... member fields ...
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    await externalStudentDetailsRepository.create({
      member_id: member.id,
      university_id,  // ← New required field
      faculty_id, graduation_year,
      enrollment_date: enrollment_date || new Date()  // ← New field
    });

    // ... rest of code ...
  } catch (error) {
    // ... error handling ...
  }
};
```

---

## 9. registrationController.js - Outsider Registration

**Key Changes:**
- Added file uploads
- Added status differentiation
- Employment status handled by repository validation

```javascript
const registerOutsider = async (req, res) => {
  try {
    const { email, password, national_id, name, gender, phone, nationality, birthdate, health_status, job_title, years_experience, employment_status, isAdminRegistration } = req.body;

    // ... account creation ...

    const filePaths = getFilePaths(req.files);
    const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);

    const member = await memberRepository.create({
      // ... member fields ...
      status: memberStatus,
      personal_photo: filePaths.personal_photo,
      national_id_photo: filePaths.national_id_photo,
      medical_report: filePaths.medical_report
    });

    await outsiderDetailsRepository.create({
      member_id: member.id,
      job_title, years_experience,
      employment_status  // ← Validated by repository
    });

    // ... rest of code ...
  } catch (error) {
    // ... error handling ...
  }
};
```

---

## Key Database Field Mappings

### Members Table Fields
| Field | Type | Source |
|-------|------|--------|
| personal_photo | VARCHAR(MAX) | req.files.personal_photo[0].path |
| national_id_photo | VARCHAR(MAX) | req.files.national_id_photo[0].path |
| medical_report | VARCHAR(MAX) | req.files.medical_report[0].path |
| status | INT | 1 (pending) or 2 (active) |
| is_foreign | BIT | req.body.is_foreign or 0 |

### Employees Details Fields
| Field | Type | Source |
|-------|------|--------|
| employment_start_date | DATE | req.body.employment_start_date |
| salary | DECIMAL(12,2) | req.body.salary |
| department | VARCHAR(100) | req.body.department |
| salary_slip | VARCHAR(255) | req.files.salary_slip[0].path |

### Retired Employees Details Fields
| Field | Type | Source |
|-------|------|--------|
| retirement_date | DATE | req.body.retirement_date |
| former_department | VARCHAR(100) | req.body.former_department |

### University Student Details Fields
| Field | Type | Source |
|-------|------|--------|
| enrollment_date | DATE | req.body.enrollment_date or new Date() |

### External Student Details Fields
| Field | Type | Source |
|-------|------|--------|
| university_id | INT NOT NULL | req.body.university_id (REQUIRED) |
| enrollment_date | DATE | req.body.enrollment_date or new Date() |

### Outsider Details Fields
| Field | Type | Source & Validation |
|-------|------|---------------------|
| employment_status | VARCHAR(20) | req.body.employment_status (validated: 'employed', 'self_employed', 'freelance') |

---

## SQL Query Pattern Changes

### Before (DEPRECATED)
```javascript
const result = await sql.query(query, [
  { name: 'param', type: sql.Type, value: val }
]);
```
❌ Error: "Must declare the scalar variable @param_name"

### After (CURRENT)
```javascript
const request = new sql.Request();
request.input('param', sql.Type, val);
const result = await request.query(query);
```
✅ Correct: Properly parameterized query

---

## Status Logic

```javascript
const getMemberStatus = (isAdminRegistration) => {
  return isAdminRegistration ? 2 : 1;
};

// Usage:
const memberStatus = getMemberStatus(isAdminRegistration === 'true' || isAdminRegistration === true);
// Returns: 1 (Pending) for user self-registration
//          2 (Active) for admin registration
```

---

## Validation Examples

### Employment Status Validation (Outsiders)
```javascript
const VALID_EMPLOYMENT_STATUSES = ['employed', 'self_employed', 'freelance'];

if (!VALID_EMPLOYMENT_STATUSES.includes(status)) {
  throw new Error(`Invalid employment_status. Must be one of: ${VALID_EMPLOYMENT_STATUSES.join(', ')}`);
}
```

### Required Fields by Type

**Employee:**
- email, password, national_id, name
- profession_id, university_id (required)
- salary, employment_start_date, department

**Retired Employee:**
- email, password, national_id, name
- university_id, retirement_date (required)
- former_department (optional)

**University Student:**
- email, password, national_id, name
- university_id, faculty_id, graduation_year (required)
- enrollment_date (optional, defaults to now)

**External Student:**
- email, password, national_id, name
- university_id (REQUIRED - new requirement)
- faculty_id, graduation_year (required)
- enrollment_date (optional, defaults to now)

**Outsider:**
- email, password, national_id, name
- job_title (required)
- years_experience, employment_status (optional)

---

## Testing Verification

### 1. Verify Field Names in Database
```sql
-- Check members table structure
EXEC sp_columns members;

-- Check detail tables
EXEC sp_columns employees_details;
EXEC sp_columns external_student_details;
```

### 2. Verify File Paths Are Stored
```sql
SELECT id, name, personal_photo, national_id_photo, medical_report
FROM members
WHERE personal_photo IS NOT NULL
LIMIT 5;
```

### 3. Verify Status Values
```sql
SELECT id, status, COUNT(*) as count
FROM members
GROUP BY status;
-- Should show status=1 and status=2
```

### 4. Verify Employment Status Enum
```sql
SELECT DISTINCT employment_status
FROM outsider_details;
-- Should show: employed, self_employed, freelance
```

---

## Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| "Field not found" error | Field name mismatch | Check repository against DB schema |
| Parameter declaration error | Old sql.query() pattern | Use sql.Request() pattern |
| Status always 1 | isAdminRegistration not passed | Include in request body |
| Employment status rejected | Invalid enum value | Use exact: employed, self_employed, freelance |
| Files not uploaded | Wrong field names | Use: personal_photo, national_id_photo, medical_report |
| University_id error | Missing in external student | Add to external student form |
| Enrollment_date issues | Type mismatch | Ensure DATE type or pass string format |

---

## Files Modified

1. ✅ `Backend/repositories/memberRepository.js`
2. ✅ `Backend/repositories/employeeDetailsRepository.js`
3. ✅ `Backend/repositories/retiredEmployeeDetailsRepository.js`
4. ✅ `Backend/repositories/universityStudentDetailsRepository.js`
5. ✅ `Backend/repositories/externalStudentDetailsRepository.js`
6. ✅ `Backend/repositories/outsiderDetailsRepository.js`
7. ✅ `Backend/controllers/registrationController.js`

**Status:** ✅ All updates complete and ready for testing
