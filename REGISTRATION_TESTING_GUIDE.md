# Registration System - Quick Setup & Testing Guide

## Prerequisites

Ensure you have completed the following:

1. **Database Setup**
   ```bash
   # Run schema.sql to create tables
   sqlcmd -S <server> -U <username> -P <password> -i Backend/config/schema.sql
   ```

2. **Backend Packages Installed**
   ```bash
   cd Backend
   npm install
   ```

3. **Environment Variables** (if applicable, set in process.env or .env)
   - `PORT`: 4000 (default)
   - `HOST`: localhost (default)

4. **Upload Directory**
   ```bash
   # Create upload directory for files
   mkdir -p Backend/upload
   ```

---

## Starting the Server

```bash
# From Backend directory
cd Backend
node index.js
```

Expected output:
```
✅ SERVER IS RUNNING on http://localhost:4000
📝 Health check: GET http://localhost:4000/health
```

---

## Testing the Registration System

### Step 1: Get Form Data (Populate Dropdowns)

#### Get Helwan Universities
```bash
curl -X GET http://localhost:4000/api/registration-form/universities/helwan
```

Save the university IDs from response (e.g., `id: 1` for Helwan University)

#### Get Professions
```bash
curl -X GET http://localhost:4000/api/registration-form/professions
```

Save profession ID (e.g., `id: 1` for Professor)

#### Get Faculties
```bash
curl -X GET http://localhost:4000/api/registration-form/faculties
```

Save faculty ID (e.g., `id: 1` for Faculty of Engineering)

#### Get Member Types
```bash
curl -X GET http://localhost:4000/api/registration-form/member-types
```

---

### Step 2: Test Employee Registration (Self-Registration - Status 1)

**Create test files:**
```bash
# Create dummy files for testing
echo "dummy" > personal_photo.jpg
echo "dummy" > national_id_front.jpg
echo "dummy" > national_id_back.jpg
echo "dummy" > medical_report.pdf
echo "dummy" > salary_slip.pdf
```

**Register as Employee:**
```bash
curl -X POST http://localhost:4000/api/registration/register-employee \
  -F "email=employee1@university.edu" \
  -F "password=TestPass123" \
  -F "national_id=30001150001234" \
  -F "name=Ahmed Hassan" \
  -F "gender=Male" \
  -F "phone=+201001234567" \
  -F "nationality=Egyptian" \
  -F "birthdate=1985-03-15" \
  -F "health_status=Healthy" \
  -F "profession_id=1" \
  -F "university_id=1" \
  -F "salary=5000.00" \
  -F "employment_date=2020-01-15" \
  -F "department=Computer Science" \
  -F "isAdminRegistration=false" \
  -F "personal_photo=@personal_photo.jpg" \
  -F "national_id_front=@national_id_front.jpg" \
  -F "national_id_back=@national_id_back.jpg" \
  -F "medical_report=@medical_report.pdf" \
  -F "salary_slip=@salary_slip.pdf"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "account": {
      "id": 1,
      "email": "employee1@university.edu"
    },
    "member": {
      "id": 1,
      "name": "Ahmed Hassan"
    }
  },
  "message": "Employee registration successful",
  "status": "Pending"
}
```

**Check in Database:**
```sql
SELECT * FROM members WHERE id = 1;
-- Should show: status = 1 (Pending)
```

---

### Step 3: Test Admin Registration (Status 2)

**Register as Employee with Admin Registration:**
```bash
curl -X POST http://localhost:4000/api/registration/register-employee \
  -F "email=employee2@university.edu" \
  -F "password=TestPass123" \
  -F "national_id=30001150001235" \
  -F "name=Fatima Mohamed" \
  -F "gender=Female" \
  -F "phone=+201001234568" \
  -F "nationality=Egyptian" \
  -F "birthdate=1990-06-20" \
  -F "health_status=Good" \
  -F "profession_id=2" \
  -F "university_id=1" \
  -F "salary=6000.00" \
  -F "employment_date=2018-09-01" \
  -F "department=Mathematics" \
  -F "isAdminRegistration=true" \
  -F "personal_photo=@personal_photo.jpg" \
  -F "national_id_front=@national_id_front.jpg" \
  -F "national_id_back=@national_id_back.jpg" \
  -F "medical_report=@medical_report.pdf" \
  -F "salary_slip=@salary_slip.pdf"
```

**Expected Response:**
```json
{
  "success": true,
  "status": "Active"
}
```

**Check in Database:**
```sql
SELECT * FROM members WHERE id = 2;
-- Should show: status = 2 (Active)
```

---

### Step 4: Test University Student Registration

```bash
curl -X POST http://localhost:4000/api/registration/register-university-student \
  -F "email=student1@university.edu" \
  -F "password=TestPass123" \
  -F "national_id=40002050001234" \
  -F "name=Mariam Hassan" \
  -F "gender=Female" \
  -F "phone=+201001234569" \
  -F "nationality=Egyptian" \
  -F "birthdate=2002-09-10" \
  -F "health_status=Excellent" \
  -F "university_id=1" \
  -F "faculty_id=1" \
  -F "graduation_year=2024" \
  -F "enrollment_date=2020-09-01" \
  -F "isAdminRegistration=false" \
  -F "personal_photo=@personal_photo.jpg" \
  -F "national_id_front=@national_id_front.jpg" \
  -F "national_id_back=@national_id_back.jpg" \
  -F "medical_report=@medical_report.pdf"
```

---

### Step 5: Test Retired Employee Registration

```bash
curl -X POST http://localhost:4000/api/registration/register-retired-employee \
  -F "email=retired1@university.edu" \
  -F "password=TestPass123" \
  -F "national_id=25001150001234" \
  -F "name=Dr. Ibrahim Ahmed" \
  -F "gender=Male" \
  -F "phone=+201001234570" \
  -F "nationality=Egyptian" \
  -F "birthdate=1955-12-15" \
  -F "health_status=Good" \
  -F "university_id=1" \
  -F "former_department=Physics" \
  -F "retirement_date=2015-08-30" \
  -F "isAdminRegistration=false" \
  -F "personal_photo=@personal_photo.jpg" \
  -F "national_id_front=@national_id_front.jpg" \
  -F "national_id_back=@national_id_back.jpg" \
  -F "medical_report=@medical_report.pdf"
```

---

### Step 6: Test Error Cases

#### Duplicate Email
```bash
curl -X POST http://localhost:4000/api/registration/register-employee \
  -F "email=employee1@university.edu" \
  -F "password=TestPass123" \
  ... (same data as first registration)
```

**Expected Response (409):**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

#### Missing Required Fields
```bash
curl -X POST http://localhost:4000/api/registration/register-employee \
  -F "email=employee3@university.edu" \
  -F "password=TestPass123"
  # Missing other required fields
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Missing required fields: email, password, national_id, name, profession_id, university_id"
}
```

---

## Database Verification Queries

### Check All Registered Members
```sql
SELECT id, name, email, member_type_id, status, created_at 
FROM members m
JOIN account a ON m.account_id = a.id
ORDER BY m.created_at DESC;
```

### Check Member with Status Details
```sql
SELECT 
  m.id, m.name, m.status,
  CASE m.status WHEN 1 THEN 'Pending' WHEN 2 THEN 'Active' END as StatusName,
  e.department, e.salary
FROM members m
LEFT JOIN employees_details e ON m.id = e.member_id
WHERE m.member_type_id = 1;
```

### Check File Uploads
```sql
SELECT id, name, personal_photo, national_id_front, national_id_back, medical_report
FROM members
WHERE personal_photo IS NOT NULL;
```

### Check Employee Details with All Fields
```sql
SELECT 
  m.id, m.name, e.department, e.salary, e.salary_slip, e.profession_id
FROM employees_details e
JOIN members m ON e.member_id = m.id;
```

---

## File Upload Directory Structure

After registrations, your upload directory should look like:
```
Backend/upload/
├── personal_photo-1705339200000.jpg
├── national_id_front-1705339200001.jpg
├── national_id_back-1705339200002.jpg
├── medical_report-1705339200003.pdf
├── salary_slip-1705339200004.pdf
└── ... (more files for each registration)
```

---

## Troubleshooting

### Issue: "Cannot find module 'bcrypt'"
**Solution:** Run `npm install bcrypt` in Backend directory

### Issue: "Database connection failed"
**Solution:** Check MSSQL connection string and credentials in `config/dbConnection.js`

### Issue: "Multer: Unexpected field"
**Solution:** Ensure field names in curl match the code (personal_photo, national_id_front, etc.)

### Issue: "File size exceeds limit"
**Solution:** Ensure test files are less than 10MB, or increase limit in registrationRoutes.js

### Issue: "No university returned from endpoint"
**Solution:** Check that universities "Helwan" and "National Helwan" exist in database

```sql
SELECT * FROM universities WHERE name LIKE '%Helwan%';
-- If empty, insert test data:
INSERT INTO universities (name, code) VALUES 
  ('Helwan University', 'HU'),
  ('National Helwan University', 'NHU');
```

---

## Postman Collection (Alternative to curl)

Create a Postman collection with these requests:

1. **Collection:** Helwan Club Registration API
2. **Variables:**
   - `base_url`: http://localhost:4000
   - `employee_email`: employee1@university.edu
   - `university_id`: 1
   - `profession_id`: 1

3. **Requests:**
   - GET /api/registration-form/universities/helwan
   - GET /api/registration-form/professions
   - GET /api/registration-form/faculties
   - POST /api/registration/register-employee (form-data)
   - POST /api/registration/register-university-student (form-data)
   - POST /api/registration/register-retired-employee (form-data)
   - POST /api/registration/register-external-student (form-data)
   - POST /api/registration/register-outsider (form-data)

---

## Production Checklist

Before deploying to production:

- [ ] Database backups configured
- [ ] File upload directory permissions set correctly
- [ ] CORS settings configured for your frontend domain
- [ ] Password requirements enforced (min length, complexity)
- [ ] Email verification implemented
- [ ] Rate limiting added to prevent abuse
- [ ] HTTPS enabled
- [ ] Logging configured
- [ ] Error messages don't expose sensitive info
- [ ] File cleanup job for orphaned uploads
- [ ] Database indexes on frequently queried fields
- [ ] Admin dashboard for approval of pending members

---

## Next Steps

1. **Integration with Frontend:** Connect registration forms to these endpoints
2. **Email Notifications:** Send confirmation emails after registration
3. **Admin Dashboard:** Create approval workflow for pending members (status 1 → 2)
4. **Member Portal:** Build member dashboard based on member_type_id and status
5. **Document Management:** Implement document expiry and renewal system

---

**Last Updated:** 2024
**Version:** 1.0
