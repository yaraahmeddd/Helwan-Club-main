# Quick Command Reference - Testing

## Start Backend Server

```bash
cd Backend
npm install  # if needed
npm start
```

Server runs on: `http://localhost:5000`

---

## cURL Commands for Quick Testing

### 1. Employee Registration (Self)

```bash
curl -X POST http://localhost:5000/api/register/employee \
  -H "Content-Type: application/json" \
  -d '{
    "email": "emp001@example.com",
    "password": "Emp@12345",
    "national_id": "29901011234567",
    "name": "Ahmed Mohamed",
    "gender": "Male",
    "phone": "+201001234567",
    "nationality": "Egyptian",
    "birthdate": "1999-01-01",
    "health_status": "Good",
    "profession_id": 1,
    "university_id": 1,
    "salary": 5000.00,
    "employment_start_date": "2022-01-15",
    "department": "IT",
    "isAdminRegistration": false
  }'
```

### 2. Retired Employee Registration

```bash
curl -X POST http://localhost:5000/api/register/retired-employee \
  -H "Content-Type: application/json" \
  -d '{
    "email": "retired001@example.com",
    "password": "Ret@12345",
    "national_id": "29701011234567",
    "name": "Fatima Hassan",
    "gender": "Female",
    "phone": "+201001234568",
    "nationality": "Egyptian",
    "birthdate": "1970-01-01",
    "health_status": "Good",
    "university_id": 1,
    "retirement_date": "2023-01-01",
    "former_department": "Finance",
    "isAdminRegistration": false
  }'
```

### 3. University Student Registration

```bash
curl -X POST http://localhost:5000/api/register/university-student \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student001@example.com",
    "password": "Std@12345",
    "national_id": "30301011234567",
    "name": "Sara Mostafa",
    "gender": "Female",
    "phone": "+201001234569",
    "nationality": "Egyptian",
    "birthdate": "2003-01-01",
    "health_status": "Good",
    "university_id": 1,
    "faculty_id": 1,
    "graduation_year": 2025,
    "enrollment_date": "2021-09-01",
    "isAdminRegistration": false
  }'
```

### 4. External Student Registration

```bash
curl -X POST http://localhost:5000/api/register/external-student \
  -H "Content-Type: application/json" \
  -d '{
    "email": "external001@example.com",
    "password": "Ext@12345",
    "national_id": "29901021234567",
    "name": "Omar Khalil",
    "gender": "Male",
    "phone": "+201001234570",
    "nationality": "Egyptian",
    "birthdate": "1999-06-15",
    "health_status": "Good",
    "university_id": 2,
    "faculty_id": 3,
    "graduation_year": 2024,
    "enrollment_date": "2021-09-01",
    "isAdminRegistration": false
  }'
```

### 5. Outsider Registration

```bash
curl -X POST http://localhost:5000/api/register/outsider \
  -H "Content-Type: application/json" \
  -d '{
    "email": "outsider001@example.com",
    "password": "Out@12345",
    "national_id": "28501011234567",
    "name": "Hani Ibrahim",
    "gender": "Male",
    "phone": "+201001234571",
    "nationality": "Egyptian",
    "birthdate": "1985-05-20",
    "health_status": "Good",
    "job_title": "Software Engineer",
    "years_experience": 8,
    "employment_status": "employed",
    "isAdminRegistration": false
  }'
```

---

## SQL Query Commands for Verification

### Check Employee Registration

```sql
SELECT m.id, m.name, m.status, e.department, e.salary, e.employment_start_date
FROM members m
LEFT JOIN employees_details e ON m.id = e.member_id
WHERE m.member_type_id = 1
ORDER BY m.created_at DESC
LIMIT 5;
```

### Check Retired Employee Registration

```sql
SELECT m.id, m.name, m.status, r.retirement_date, r.former_department
FROM members m
LEFT JOIN retired_employees_details r ON m.id = r.member_id
WHERE m.member_type_id = 2
ORDER BY m.created_at DESC
LIMIT 5;
```

### Check University Student Registration

```sql
SELECT m.id, m.name, m.status, u.graduation_year, u.enrollment_date
FROM members m
LEFT JOIN university_student_details u ON m.id = u.member_id
WHERE m.member_type_id = 3
ORDER BY m.created_at DESC
LIMIT 5;
```

### Check External Student Registration (with university_id)

```sql
SELECT m.id, m.name, m.status, e.university_id, e.graduation_year, e.enrollment_date
FROM members m
LEFT JOIN external_student_details e ON m.id = e.member_id
WHERE m.member_type_id = 4
ORDER BY m.created_at DESC
LIMIT 5;
```

### Check Outsider Registration

```sql
SELECT m.id, m.name, m.status, o.job_title, o.employment_status
FROM members m
LEFT JOIN outsider_details o ON m.id = o.member_id
WHERE m.member_type_id = 5
ORDER BY m.created_at DESC
LIMIT 5;
```

### Check File Uploads

```sql
SELECT m.id, m.name, m.personal_photo, m.national_id_photo, m.medical_report
FROM members m
WHERE m.personal_photo IS NOT NULL
ORDER BY m.created_at DESC
LIMIT 5;
```

### Check Status Values

```sql
SELECT status, COUNT(*) as count
FROM members
GROUP BY status;
```

### Check All Recent Registrations

```sql
SELECT TOP 20
  m.id, m.name, mt.name as member_type, m.status, m.created_at
FROM members m
LEFT JOIN member_types mt ON m.member_type_id = mt.id
ORDER BY m.created_at DESC;
```

---

## Postman Collection Setup

### 1. Create Environment Variables

```json
{
  "baseUrl": "http://localhost:5000/api",
  "adminToken": "{{REPLACE_WITH_ADMIN_TOKEN}}",
  "testEmail": "test@example.com",
  "testPassword": "Test@12345"
}
```

### 2. Pre-request Script for Auto-incrementing Email

```javascript
// Generate unique email
let timestamp = new Date().getTime();
let uniqueEmail = "test_" + timestamp + "@example.com";
pm.environment.set("uniqueEmail", uniqueEmail);
```

### 3. Tests Tab - Verify Response

```javascript
pm.test("Status code is 201", function() {
  pm.response.to.have.status(201);
});

pm.test("Response has success flag", function() {
  var jsonData = pm.response.json();
  pm.expect(jsonData.success).to.be.true;
});

pm.test("Member ID exists", function() {
  var jsonData = pm.response.json();
  pm.expect(jsonData.data.member.id).to.be.a('number');
});
```

---

## Error Testing Commands

### Test 1: Duplicate Email

```bash
curl -X POST http://localhost:5000/api/register/employee \
  -H "Content-Type: application/json" \
  -d '{
    "email": "emp001@example.com",
    "password": "Emp@12345",
    "national_id": "29901011234568",
    "name": "Another User",
    "gender": "Male",
    "phone": "+201001234567",
    "nationality": "Egyptian",
    "birthdate": "1999-01-01",
    "health_status": "Good",
    "profession_id": 1,
    "university_id": 1,
    "salary": 5000.00,
    "employment_start_date": "2022-01-15",
    "department": "IT",
    "isAdminRegistration": false
  }'
```

**Expected Response:** 409 Conflict
```json
{
  "success": false,
  "message": "Email already exists"
}
```

### Test 2: Invalid Employment Status

```bash
curl -X POST http://localhost:5000/api/register/outsider \
  -H "Content-Type: application/json" \
  -d '{
    "email": "outsider002@example.com",
    "password": "Out@12345",
    "national_id": "28501011234568",
    "name": "Test Outsider",
    "gender": "Male",
    "phone": "+201001234571",
    "nationality": "Egyptian",
    "birthdate": "1985-05-20",
    "health_status": "Good",
    "job_title": "Engineer",
    "years_experience": 5,
    "employment_status": "invalid_status",
    "isAdminRegistration": false
  }'
```

**Expected Response:** 500 Server Error
```json
{
  "success": false,
  "message": "Invalid employment_status. Must be one of: employed, self_employed, freelance"
}
```

### Test 3: Missing Required Field

```bash
curl -X POST http://localhost:5000/api/register/employee \
  -H "Content-Type: application/json" \
  -d '{
    "email": "emp002@example.com",
    "password": "Emp@12345",
    "national_id": "29901011234569",
    "name": "Ahmed2",
    "gender": "Male",
    "phone": "+201001234567",
    "nationality": "Egyptian",
    "birthdate": "1999-01-01",
    "health_status": "Good",
    "profession_id": 1
    "university_id": 1,
    "isAdminRegistration": false
  }'
```

**Expected Response:** 400 Bad Request
```json
{
  "success": false,
  "message": "Missing required fields: email, password, national_id, name, profession_id, university_id"
}
```

### Test 4: External Student Without University ID

```bash
curl -X POST http://localhost:5000/api/register/external-student \
  -H "Content-Type: application/json" \
  -d '{
    "email": "external002@example.com",
    "password": "Ext@12345",
    "national_id": "29901021234568",
    "name": "Test External",
    "gender": "Male",
    "phone": "+201001234570",
    "nationality": "Egyptian",
    "birthdate": "1999-06-15",
    "health_status": "Good",
    "faculty_id": 3,
    "graduation_year": 2024,
    "isAdminRegistration": false
  }'
```

**Expected Response:** 400 Bad Request
```json
{
  "success": false,
  "message": "Missing required fields: email, password, national_id, name, university_id, faculty_id, graduation_year"
}
```

---

## File Upload Testing (Postman)

### Setup Steps

1. **Create form-data request**
   - Method: POST
   - URL: `http://localhost:5000/api/register/employee`
   - Body: form-data

2. **Add Text Fields**
   - email: test@example.com
   - password: Test@12345
   - national_id: 29901011234567
   - name: Test User
   - gender: Male
   - phone: +201001234567
   - nationality: Egyptian
   - birthdate: 1999-01-01
   - health_status: Good
   - profession_id: 1
   - university_id: 1
   - salary: 5000.00
   - employment_start_date: 2022-01-15
   - department: IT
   - isAdminRegistration: false

3. **Add File Fields**
   - personal_photo: [select jpg file]
   - national_id_photo: [select jpg file]
   - medical_report: [select pdf file]
   - salary_slip: [select pdf file]

4. **Send Request**

---

## Test Data Generation SQL

### Create Test Reference Data

```sql
-- Insert test universities
INSERT INTO universities (name, location) VALUES
('Helwan University', 'Cairo'),
('National Helwan University', 'Cairo');

-- Insert test faculties
INSERT INTO faculties (university_id, name) VALUES
(1, 'Engineering'),
(1, 'Science'),
(1, 'Arts'),
(2, 'Business');

-- Insert test professions
INSERT INTO professions (name) VALUES
('Software Engineer'),
('Data Analyst'),
('Project Manager'),
('Systems Administrator');

-- Insert test membership plans
INSERT INTO membership_plans 
(member_type_id, plan_name, description, max_price, min_price, duration_months, Currency, renewal, is_active)
VALUES
(1, 'Employee Basic', 'Basic membership', 100.00, 50.00, 12, 'EGP', 'annual', 1),
(2, 'Retired Premium', 'Premium membership', 75.00, 25.00, 12, 'EGP', 'annual', 1),
(3, 'Student Standard', 'Standard membership', 50.00, 25.00, 12, 'EGP', 'annual', 1),
(4, 'External Standard', 'Standard membership', 50.00, 25.00, 12, 'EGP', 'annual', 1),
(5, 'General Member', 'General membership', 60.00, 30.00, 12, 'EGP', 'annual', 1);
```

---

## Database Cleanup (Testing Only)

### Delete Test Records

```sql
-- Delete test members (optional, for cleanup)
DELETE FROM members 
WHERE email LIKE 'test%@example.com' 
   OR email LIKE '%@example.com';

-- Check deletion
SELECT COUNT(*) as remaining_members FROM members;
```

---

## Log Viewing

### View Backend Logs (Console)

The backend should show logs like:
```
Server running on port 5000
Database connected
Registration endpoint called
Member created: ID 1
Status set: 1 (Pending)
```

If errors occur, look for:
- SQL errors
- Parameter binding errors
- File upload errors
- Validation errors

---

## Performance Testing

### Load Test Employee Registration (100 requests)

```bash
# Create test.json file with body
# Then run:
for i in {1..100}; do
  curl -X POST http://localhost:5000/api/register/employee \
    -H "Content-Type: application/json" \
    -d @test.json
done
```

Expected: All requests complete without database errors

---

## Health Check

```bash
# Test if backend is running
curl http://localhost:5000/

# Test database connection
curl http://localhost:5000/api/health
```

---

## Summary of Key Commands

| Action | Command |
|--------|---------|
| Start server | `npm start` (in Backend) |
| Test employee | `curl -X POST http://localhost:5000/api/register/employee -H "Content-Type: application/json" -d {...}` |
| Check DB | `sqlcmd -S . -d dbname` |
| View logs | Console output from `npm start` |
| Test files | Use Postman form-data with file attachments |
| Verify data | Run SQL SELECT queries above |

---

## Quick Checklist

- [ ] Backend server running on port 5000
- [ ] Database connected and accessible
- [ ] Reference data inserted (universities, faculties, professions)
- [ ] Upload directories exist and writable
- [ ] Test employee registration
- [ ] Test retired employee registration
- [ ] Test university student registration
- [ ] Test external student registration (with university_id)
- [ ] Test outsider registration
- [ ] Verify files uploaded to correct directories
- [ ] Verify status values in database
- [ ] Test error cases
- [ ] Verify all fields in database records

---

**Notes:**
- Replace test data with actual test values as needed
- Use unique emails for each test
- Files should exist in Backend/uploads/ before viewing
- Database must have initial reference data before testing
- Admin token needed for admin registration tests

---

**Testing Status:** Ready to Execute
