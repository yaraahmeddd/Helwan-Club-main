# Registration API Testing Quick Reference

## Base URL
```
http://localhost:5000/api
```

## Test Credentials (Use After Setup)
```
Admin Email: admin@helwan.com
Admin Password: Admin@123
Token: Bearer {JWT_TOKEN}
```

## 1. Employee Registration

### Self-Registration (Status = 1: Pending)
```bash
POST /register/employee
Content-Type: multipart/form-data

Form Data:
- email: emp001@example.com
- password: Emp@12345
- national_id: 29901011234567
- name: Ahmed Mohamed
- gender: Male
- phone: +201001234567
- nationality: Egyptian
- birthdate: 1999-01-01
- health_status: Good
- profession_id: 1
- university_id: 1
- salary: 5000.00
- employment_start_date: 2022-01-15
- department: IT Department
- personal_photo: [file]
- national_id_photo: [file]
- medical_report: [file]
- salary_slip: [file]
- isAdminRegistration: false
```

### Admin Registration (Status = 2: Active)
```bash
POST /register/employee
Content-Type: multipart/form-data
Authorization: Bearer {ADMIN_TOKEN}

Same as above but:
- isAdminRegistration: true
```

**Expected Response (Success - 201):**
```json
{
  "success": true,
  "data": {
    "account": {
      "id": 1,
      "email": "emp001@example.com"
    },
    "member": {
      "id": 1,
      "name": "Ahmed Mohamed"
    }
  },
  "message": "Employee registration successful"
}
```

---

## 2. Retired Employee Registration

### Endpoint
```bash
POST /register/retired-employee
Content-Type: multipart/form-data
```

### Form Data
```
- email: retired001@example.com
- password: Ret@12345
- national_id: 29701011234567
- name: Fatima Hassan
- gender: Female
- phone: +201001234568
- nationality: Egyptian
- birthdate: 1970-01-01
- health_status: Good
- university_id: 1
- retirement_date: 2023-01-01
- former_department: Finance
- personal_photo: [file]
- national_id_photo: [file]
- medical_report: [file]
- isAdminRegistration: false
```

**DB Fields:**
- members table: personal_photo, national_id_photo, medical_report, status
- retired_employees_details table: university_id, retirement_date, former_department

---

## 3. University Student Registration

### Endpoint
```bash
POST /register/university-student
Content-Type: multipart/form-data
```

### Form Data
```
- email: student001@example.com
- password: Std@12345
- national_id: 30301011234567
- name: Sara Mostafa
- gender: Female
- phone: +201001234569
- nationality: Egyptian
- birthdate: 2003-01-01
- health_status: Good
- university_id: 1
- faculty_id: 1
- graduation_year: 2025
- enrollment_date: 2021-09-01
- personal_photo: [file]
- national_id_photo: [file]
- medical_report: [file]
- isAdminRegistration: false
```

**DB Fields:**
- members table: personal_photo, national_id_photo, medical_report, status
- university_student_details table: university_id, faculty_id, graduation_year, enrollment_date

---

## 4. External Student Registration

### Endpoint
```bash
POST /register/external-student
Content-Type: multipart/form-data
```

### Form Data
```
- email: external001@example.com
- password: Ext@12345
- national_id: 29901021234567
- name: Omar Khalil
- gender: Male
- phone: +201001234570
- nationality: Egyptian
- birthdate: 1999-06-15
- health_status: Good
- university_id: 2          [REQUIRED - external students need to specify a university]
- faculty_id: 3
- graduation_year: 2024
- enrollment_date: 2021-09-01
- personal_photo: [file]
- national_id_photo: [file]
- medical_report: [file]
- isAdminRegistration: false
```

**DB Fields:**
- members table: personal_photo, national_id_photo, medical_report, status
- external_student_details table: university_id, faculty_id, graduation_year, enrollment_date

**Key Difference:** External students MUST provide university_id (even though they're external, they provide context)

---

## 5. Outsider Registration

### Endpoint
```bash
POST /register/outsider
Content-Type: multipart/form-data
```

### Form Data
```
- email: outsider001@example.com
- password: Out@12345
- national_id: 28501011234567
- name: Hani Ibrahim
- gender: Male
- phone: +201001234571
- nationality: Egyptian
- birthdate: 1985-05-20
- health_status: Good
- job_title: Software Engineer
- years_experience: 8
- employment_status: employed       [MUST be: employed, self_employed, or freelance]
- personal_photo: [file]
- national_id_photo: [file]
- medical_report: [file]
- isAdminRegistration: false
```

**DB Fields:**
- members table: personal_photo, national_id_photo, medical_report, status
- outsider_details table: job_title, years_experience, employment_status

**Validation:** employment_status must be exactly one of:
- `employed`
- `self_employed`
- `freelance`

**Error if invalid:**
```json
{
  "success": false,
  "message": "Invalid employment_status. Must be one of: employed, self_employed, freelance"
}
```

---

## File Upload Specifications

### File Types Accepted
- **personal_photo**: JPG, PNG (< 5MB)
- **national_id_photo**: JPG, PNG (< 5MB)
- **medical_report**: PDF, JPG, PNG (< 10MB)
- **salary_slip**: PDF, JPG, PNG (< 5MB) - *Employees only*

### Storage Directories
```
Backend/uploads/
├── personal_photos/       → stored in members.personal_photo
├── national_id/          → stored in members.national_id_photo
├── medical_reports/      → stored in members.medical_report
└── salary_slips/         → stored in employees_details.salary_slip
```

### Testing File Uploads
1. Create test files in `Backend/uploads/` directory
2. Use Postman form-data to attach files
3. Verify files are created in respective directories
4. Verify file paths are saved in database

---

## Status Values

| Status | Value | When Set | Meaning |
|--------|-------|----------|---------|
| Pending | 1 | self-registration (isAdminRegistration=false) | User registered but awaiting approval |
| Active | 2 | admin registration (isAdminRegistration=true) | Admin approved, member is active |

### Query to check status:
```sql
SELECT id, name, status, created_at 
FROM members 
WHERE status IN (1, 2)
ORDER BY created_at DESC;
```

---

## Validation Rules

### Email
- Must be unique (checked against account table)
- Format: valid email address

### Password
- Minimum 8 characters (enforce in frontend)
- Must contain uppercase, lowercase, numbers, special chars
- Stored as bcrypt hash (10 rounds)

### National ID
- Must be 14 digits (Egyptian format)
- Unique across system

### Age Calculation
- Auto-calculated from birthdate: `YEAR(NOW()) - YEAR(birthdate)`
- Must be 18-100 (check constraint in DB)

### Salary (Employees)
- Type: DECIMAL(12,2)
- Example: 5000.00 (up to 10 digits + 2 decimals)

### Graduation Year (Students)
- Type: INT
- Example: 2025

### Employment Status (Outsiders)
- Must match enum: 'employed', 'self_employed', 'freelance'
- Case-sensitive

---

## Postman Testing Setup

### 1. Create Collection
- Name: "Helwan Club Registration API"

### 2. Set Variables
```json
{
  "baseUrl": "http://localhost:5000/api",
  "adminToken": "{{ ADMIN_TOKEN_HERE }}",
  "employeeToken": "",
  "studentToken": ""
}
```

### 3. Create Request Templates

#### Employee Registration
```
POST {{baseUrl}}/register/employee
```

#### Retired Employee Registration
```
POST {{baseUrl}}/register/retired-employee
```

#### University Student Registration
```
POST {{baseUrl}}/register/university-student
```

#### External Student Registration
```
POST {{baseUrl}}/register/external-student
```

#### Outsider Registration
```
POST {{baseUrl}}/register/outsider
```

---

## Common Error Responses

### Email Already Exists
```json
{
  "success": false,
  "message": "Email already exists"
}
```

### Missing Required Fields
```json
{
  "success": false,
  "message": "Missing required fields: email, password, national_id, name, profession_id, university_id"
}
```

### Invalid Employment Status
```json
{
  "success": false,
  "message": "Invalid employment_status. Must be one of: employed, self_employed, freelance"
}
```

### Database Error
```json
{
  "success": false,
  "message": "Database error: [specific error message]"
}
```

---

## Database Verification Queries

### Verify Employee Registration
```sql
SELECT 
  m.id, m.name, m.status, e.department, e.salary, e.employment_start_date
FROM members m
LEFT JOIN employees_details e ON m.id = e.member_id
WHERE m.member_type_id = 1
ORDER BY m.created_at DESC;
```

### Verify Retired Employee Registration
```sql
SELECT 
  m.id, m.name, m.status, r.retirement_date, r.former_department
FROM members m
LEFT JOIN retired_employees_details r ON m.id = r.member_id
WHERE m.member_type_id = 2
ORDER BY m.created_at DESC;
```

### Verify University Student Registration
```sql
SELECT 
  m.id, m.name, m.status, u.graduation_year, u.enrollment_date
FROM members m
LEFT JOIN university_student_details u ON m.id = u.member_id
WHERE m.member_type_id = 3
ORDER BY m.created_at DESC;
```

### Verify External Student Registration
```sql
SELECT 
  m.id, m.name, m.status, e.university_id, e.graduation_year, e.enrollment_date
FROM members m
LEFT JOIN external_student_details e ON m.id = e.member_id
WHERE m.member_type_id = 4
ORDER BY m.created_at DESC;
```

### Verify Outsider Registration
```sql
SELECT 
  m.id, m.name, m.status, o.job_title, o.employment_status
FROM members m
LEFT JOIN outsider_details o ON m.id = o.member_id
WHERE m.member_type_id = 5
ORDER BY m.created_at DESC;
```

### Verify File Uploads
```sql
SELECT 
  m.id, m.name, m.personal_photo, m.national_id_photo, m.medical_report,
  e.salary_slip
FROM members m
LEFT JOIN employees_details e ON m.id = e.member_id
WHERE m.personal_photo IS NOT NULL
ORDER BY m.created_at DESC;
```

---

## Testing Workflow

### Step 1: Test Admin Login
```bash
POST /auth/login
{
  "email": "admin@helwan.com",
  "password": "Admin@123"
}
```
Save the token for admin operations

### Step 2: Create Reference Data
```bash
POST /admin/universities
POST /admin/professions
POST /admin/faculties
POST /admin/membership-plans
```

### Step 3: Test Self-Registration (Status = 1)
- Register as each member type with isAdminRegistration=false
- Verify status=1 in database
- Verify files created in upload directories

### Step 4: Test Admin Registration (Status = 2)
- Register members with admin token and isAdminRegistration=true
- Verify status=2 in database

### Step 5: Test Validation
- Try invalid employment_status for outsiders
- Try duplicate email
- Try missing required fields
- Try invalid file formats

### Step 6: Test Member Login
- Login with newly registered member credentials
- Verify JWT token received
- Check token can be used for member endpoints

---

## Performance Considerations

### File Upload Limits
- Set max file size: 10MB
- Enforce type validation
- Store files on disk, path in database

### Query Optimization
- Index on email (account table)
- Index on member_id (detail tables)
- Use UNIQUE constraints where appropriate

### Concurrency
- Use transactions for multi-table operations
- Ensure atomic account+member creation

---

## Reference Data Setup SQL

```sql
-- Insert Universities
INSERT INTO universities (name, location) VALUES
('Helwan University', 'Cairo'),
('National Helwan University', 'Cairo');

-- Insert Faculties
INSERT INTO faculties (university_id, name) VALUES
(1, 'Engineering'),
(1, 'Science'),
(1, 'Arts'),
(2, 'Engineering'),
(2, 'Business');

-- Insert Professions
INSERT INTO professions (name) VALUES
('Software Engineer'),
('Data Analyst'),
('Project Manager'),
('Systems Administrator'),
('Network Engineer');

-- Insert Membership Plans for each type
INSERT INTO membership_plans 
(member_type_id, plan_name, description, max_price, min_price, duration_months, Currency, renewal, is_active)
VALUES
(1, 'Employee Basic', 'Basic membership for employees', 100.00, 50.00, 12, 'EGP', 'annual', 1),
(2, 'Retired Premium', 'Premium membership for retired', 75.00, 25.00, 12, 'EGP', 'annual', 1),
(3, 'Student Standard', 'Standard membership for students', 50.00, 25.00, 12, 'EGP', 'annual', 1),
(4, 'External Standard', 'Standard membership for external', 50.00, 25.00, 12, 'EGP', 'annual', 1),
(5, 'General Member', 'General membership for outsiders', 60.00, 30.00, 12, 'EGP', 'annual', 1);
```

---

## Troubleshooting

### Issue: "Must declare the scalar variable @param_name"
**Solution:** Ensure all repositories use `sql.Request()` pattern, not array syntax

### Issue: Field not found in database
**Solution:** Check repository against actual DB schema (verify field names match exactly)

### Issue: Status always 1
**Solution:** Ensure isAdminRegistration parameter is being passed correctly

### Issue: Files not uploading
**Solution:** Check multer configuration, verify upload directories exist, check permissions

### Issue: Employment status validation fails
**Solution:** Use exact values: 'employed', 'self_employed', 'freelance' (case-sensitive)
