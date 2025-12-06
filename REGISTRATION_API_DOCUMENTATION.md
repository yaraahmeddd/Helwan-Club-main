# Helwan Club - Registration System API Documentation

## Overview
This document describes the complete registration system for the Helwan Club application. The system supports 5 different member types with role-based registration (self-registration vs admin registration) and comprehensive file upload support.

---

## Table of Contents
1. [Registration Form Helper Endpoints](#registration-form-helper-endpoints)
2. [Member Registration Endpoints](#member-registration-endpoints)
3. [Member Types](#member-types)
4. [Status Values](#status-values)
5. [File Upload Requirements](#file-upload-requirements)
6. [Database Schema](#database-schema)
7. [Implementation Examples](#implementation-examples)

---

## Registration Form Helper Endpoints

These endpoints provide dropdown/select data for registration forms.

### 1. Get Helwan Universities
**Endpoint:** `GET /api/registration-form/universities/helwan`

**Description:** Returns only Helwan University and National Helwan University options for registration forms.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Helwan University",
      "code": "HU",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "name": "National Helwan University",
      "code": "NHU",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "message": "Helwan universities retrieved successfully"
}
```

**Status Codes:**
- `200` - Success
- `500` - Server error

---

### 2. Get Faculties
**Endpoint:** `GET /api/registration-form/faculties`

**Description:** Returns all available faculties for university student registration.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Faculty of Engineering",
      "code": "ENG",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "name": "Faculty of Science",
      "code": "SCI",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "message": "Faculties retrieved successfully"
}
```

**Status Codes:**
- `200` - Success
- `500` - Server error

---

### 3. Get Professions
**Endpoint:** `GET /api/registration-form/professions`

**Description:** Returns all available professions for employee registration.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Professor",
      "code": "PROF",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "name": "Associate Professor",
      "code": "ASSOC_PROF",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "message": "Professions retrieved successfully"
}
```

**Status Codes:**
- `200` - Success
- `500` - Server error

---

### 4. Get Member Types
**Endpoint:** `GET /api/registration-form/member-types`

**Description:** Returns all available member types for user selection.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Employee",
      "code": "EMP",
      "description": "Helwan University Employees",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "name": "Retired Employee",
      "code": "RETIRED",
      "description": "Retired University Employees",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "message": "Member types retrieved successfully"
}
```

**Status Codes:**
- `200` - Success
- `500` - Server error

---

## Member Registration Endpoints

All registration endpoints accept file uploads and support both self-registration and admin registration.

### Common Request Headers
```
Content-Type: multipart/form-data
```

### Common Body Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `email` | string | Yes | Unique email address |
| `password` | string | Yes | Password (min 6 characters recommended) |
| `national_id` | string | Yes | National ID number |
| `name` | string | Yes | Full name |
| `gender` | string | Yes | Male/Female/Other |
| `phone` | string | Yes | Phone number |
| `nationality` | string | Yes | Nationality |
| `birthdate` | date | Yes | Birth date (YYYY-MM-DD) |
| `health_status` | string | Yes | Health status/condition |
| `isAdminRegistration` | boolean | No | true=Admin registering (status 2), false/omit=Self-registration (status 1) |

---

### 1. Register Employee
**Endpoint:** `POST /api/registration/register-employee`

**Member Type:** 1 (Employee)

**Required Body Parameters:**
```json
{
  "email": "employee@university.edu",
  "password": "securePassword123",
  "national_id": "12345678901234",
  "name": "Ahmed Mohamed",
  "gender": "Male",
  "phone": "+201001234567",
  "nationality": "Egyptian",
  "birthdate": "1985-03-15",
  "health_status": "Healthy",
  "profession_id": 1,
  "university_id": 1,
  "salary": 5000.00,
  "employment_date": "2020-01-15",
  "department": "Computer Science Department",
  "isAdminRegistration": false
}
```

**File Upload Fields:**
- `personal_photo` - Personal photograph (Required)
- `national_id_front` - National ID front image (Required)
- `national_id_back` - National ID back image (Required)
- `medical_report` - Medical report (Required)
- `salary_slip` - Salary slip document (Required)

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "account": {
      "id": 1,
      "email": "employee@university.edu"
    },
    "member": {
      "id": 1,
      "name": "Ahmed Mohamed"
    }
  },
  "message": "Employee registration successful",
  "status": "Pending"
}
```

**Status Codes:**
- `201` - Created successfully (status: Pending)
- `409` - Email already exists
- `400` - Missing required fields
- `500` - Server error

**Notes:**
- If `isAdminRegistration` is true/omitted false: Status = 1 (Pending) - requires admin approval
- If `isAdminRegistration` is true: Status = 2 (Active) - immediately active
- All documents stored as file paths in database
- Age calculated automatically from birthdate

---

### 2. Register Retired Employee
**Endpoint:** `POST /api/registration/register-retired-employee`

**Member Type:** 2 (Retired Employee)

**Required Body Parameters:**
```json
{
  "email": "retired@university.edu",
  "password": "securePassword123",
  "national_id": "12345678901234",
  "name": "Fatima Ibrahim",
  "gender": "Female",
  "phone": "+201001234567",
  "nationality": "Egyptian",
  "birthdate": "1955-06-20",
  "health_status": "Healthy",
  "university_id": 1,
  "former_department": "Mathematics Department",
  "retirement_date": "2015-08-30",
  "isAdminRegistration": false
}
```

**File Upload Fields:**
- `personal_photo` - Personal photograph (Required)
- `national_id_front` - National ID front image (Required)
- `national_id_back` - National ID back image (Required)
- `medical_report` - Medical report (Required)

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "account": {
      "id": 2,
      "email": "retired@university.edu"
    },
    "member": {
      "id": 2,
      "name": "Fatima Ibrahim"
    }
  },
  "message": "Retired employee registration successful",
  "status": "Pending"
}
```

**Status Codes:** Same as Employee registration

**Notes:**
- No salary_slip field required
- No profession_id field required
- former_department instead of department field
- retirement_date instead of employment_date field

---

### 3. Register University Student
**Endpoint:** `POST /api/registration/register-university-student`

**Member Type:** 3 (University Student)

**Required Body Parameters:**
```json
{
  "email": "student@university.edu",
  "password": "securePassword123",
  "national_id": "12345678901234",
  "name": "Mariam Hassan",
  "gender": "Female",
  "phone": "+201001234567",
  "nationality": "Egyptian",
  "birthdate": "2002-09-10",
  "health_status": "Healthy",
  "university_id": 1,
  "faculty_id": 1,
  "graduation_year": 2024,
  "enrollment_date": "2020-09-01",
  "isAdminRegistration": false
}
```

**File Upload Fields:**
- `personal_photo` - Personal photograph (Required)
- `national_id_front` - National ID front image (Required)
- `national_id_back` - National ID back image (Required)
- `medical_report` - Medical report (Required)

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "account": {
      "id": 3,
      "email": "student@university.edu"
    },
    "member": {
      "id": 3,
      "name": "Mariam Hassan"
    }
  },
  "message": "University student registration successful",
  "status": "Pending"
}
```

**Status Codes:** Same as Employee registration

**Notes:**
- No profession_id field required
- No salary field required
- faculty_id is required for university students
- graduation_year field specifies expected graduation

---

### 4. Register External Student
**Endpoint:** `POST /api/registration/register-external-student`

**Member Type:** 4 (External Student)

**Required Body Parameters:**
```json
{
  "email": "external@other-university.edu",
  "password": "securePassword123",
  "national_id": "12345678901234",
  "name": "Omar Khalid",
  "gender": "Male",
  "phone": "+201001234567",
  "nationality": "Egyptian",
  "birthdate": "2001-12-05",
  "health_status": "Healthy",
  "university_id": 1,
  "faculty_id": 2,
  "graduation_year": 2023,
  "enrollment_date": "2019-09-01",
  "isAdminRegistration": false
}
```

**File Upload Fields:**
- `personal_photo` - Personal photograph (Required)
- `national_id_front` - National ID front image (Required)
- `national_id_back` - National ID back image (Required)
- `medical_report` - Medical report (Required)

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "account": {
      "id": 4,
      "email": "external@other-university.edu"
    },
    "member": {
      "id": 4,
      "name": "Omar Khalid"
    }
  },
  "message": "External student registration successful",
  "status": "Pending"
}
```

**Status Codes:** Same as Employee registration

**Notes:**
- Similar to University Student but for students from other universities
- faculty_id can be optional (nullable)
- university_id still required (likely the university associated with the club)

---

### 5. Register Outsider
**Endpoint:** `POST /api/registration/register-outsider`

**Member Type:** 5 (Outsider)

**Required Body Parameters:**
```json
{
  "email": "outsider@example.com",
  "password": "securePassword123",
  "national_id": "12345678901234",
  "name": "Layla Ahmed",
  "gender": "Female",
  "phone": "+201001234567",
  "nationality": "Egyptian",
  "birthdate": "1990-07-22",
  "health_status": "Healthy",
  "job_title": "Software Developer",
  "years_experience": 5,
  "employment_status": "Employed",
  "isAdminRegistration": false
}
```

**File Upload Fields:**
- `personal_photo` - Personal photograph (Required)
- `national_id_front` - National ID front image (Required)
- `national_id_back` - National ID back image (Required)
- `medical_report` - Medical report (Required)

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "account": {
      "id": 5,
      "email": "outsider@example.com"
    },
    "member": {
      "id": 5,
      "name": "Layla Ahmed"
    }
  },
  "message": "Outsider registration successful",
  "status": "Pending"
}
```

**Status Codes:** Same as Employee registration

**Notes:**
- No university_id field required
- No profession_id or salary required
- job_title, years_experience, employment_status describe the outsider's profession

---

## Member Types

| ID | Name | Code | Description | Special Fields |
|----|------|------|-------------|-----------------|
| 1 | Employee | EMP | Helwan University Employees | profession_id, university_id, salary, employment_date, department, salary_slip |
| 2 | Retired Employee | RETIRED | Retired University Employees | university_id, former_department, retirement_date |
| 3 | University Student | STU | Current Helwan University Students | university_id, faculty_id, graduation_year, enrollment_date |
| 4 | External Student | EXT_STU | Students from other universities | university_id, faculty_id (optional), graduation_year, enrollment_date |
| 5 | Outsider | OUT | Non-affiliated individuals | job_title, years_experience, employment_status |

---

## Status Values

### Member Status
| Value | Name | Description |
|-------|------|-------------|
| 1 | Pending | Member registered but awaiting admin approval. Only for self-registration. |
| 2 | Active | Member is active and can use club services. Can be set during registration if admin registers. |

### Membership Status
| Value | Name | Description |
|-------|------|-------------|
| 'active' | Active | Membership plan is active |
| 'inactive' | Inactive | Membership plan is inactive |
| 'expired' | Expired | Membership plan has expired |

---

## File Upload Requirements

### File Size Limits
- Maximum file size: 10MB per file
- Multiple files allowed as specified for each registration type

### Accepted File Types
| File Type | Allowed Extensions | MIME Types |
|-----------|-------------------|-----------|
| Images | jpeg, jpg, png, gif | image/jpeg, image/png, image/gif |
| Documents | pdf | application/pdf |

### File Upload Fields by Member Type

**Employee (Type 1):**
- personal_photo (required)
- national_id_front (required)
- national_id_back (required)
- medical_report (required)
- salary_slip (required)

**Retired Employee (Type 2):**
- personal_photo (required)
- national_id_front (required)
- national_id_back (required)
- medical_report (required)

**University Student (Type 3):**
- personal_photo (required)
- national_id_front (required)
- national_id_back (required)
- medical_report (required)

**External Student (Type 4):**
- personal_photo (required)
- national_id_front (required)
- national_id_back (required)
- medical_report (required)

**Outsider (Type 5):**
- personal_photo (required)
- national_id_front (required)
- national_id_back (required)
- medical_report (required)

### File Storage
- All files stored in `/upload/` directory
- File paths stored as VARCHAR(MAX) in database for flexibility
- Access: Files accessible via their stored paths in responses

---

## Database Schema

### Members Table
```sql
CREATE TABLE members (
    id INT PRIMARY KEY IDENTITY(1,1),
    account_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    gender VARCHAR(20) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    nationality VARCHAR(50) NOT NULL,
    birthdate DATE NOT NULL,
    age INT NOT NULL,
    health_status VARCHAR(100) NOT NULL,
    personal_photo VARCHAR(255),
    national_id_front VARCHAR(255),
    national_id_back VARCHAR(255),
    medical_report VARCHAR(255),
    member_type_id INT NOT NULL,
    is_foreign BIT DEFAULT 0,
    points_balance INT DEFAULT 0,
    status INT DEFAULT 1,  -- 1=Pending, 2=Active
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_type_id) REFERENCES member_types(id),
    FOREIGN KEY (account_id) REFERENCES account(id)
);
```

### Employees Details Table
```sql
CREATE TABLE employees_details (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT UNIQUE NOT NULL,
    profession_id INT NOT NULL,
    university_id INT NOT NULL,
    department VARCHAR(100) NOT NULL,
    salary DECIMAL(12,2) NOT NULL,
    salary_slip VARCHAR(255),
    employment_start_date DATE,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id),
    FOREIGN KEY (profession_id) REFERENCES professions(id),
    FOREIGN KEY (university_id) REFERENCES universities(id)
);
```

### Retired Employees Details Table
```sql
CREATE TABLE retired_employees_details (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT UNIQUE NOT NULL,
    university_id INT NOT NULL,
    former_department VARCHAR(100) NOT NULL,
    retirement_date DATE NOT NULL,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id),
    FOREIGN KEY (university_id) REFERENCES universities(id)
);
```

### University Student Details Table
```sql
CREATE TABLE university_student_details (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT UNIQUE NOT NULL,
    faculty_id INT NOT NULL,
    university_id INT NOT NULL,
    graduation_year INT NOT NULL,
    enrollment_date DATE,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id),
    FOREIGN KEY (faculty_id) REFERENCES faculties(id),
    FOREIGN KEY (university_id) REFERENCES universities(id)
);
```

### External Student Details Table
```sql
CREATE TABLE external_student_details (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT UNIQUE NOT NULL,
    university_id INT NOT NULL,
    faculty_id INT,
    graduation_year INT NOT NULL,
    enrollment_date DATE,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id),
    FOREIGN KEY (faculty_id) REFERENCES faculties(id),
    FOREIGN KEY (university_id) REFERENCES universities(id)
);
```

### Outsider Details Table
```sql
CREATE TABLE outsider_details (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT UNIQUE NOT NULL,
    job_title VARCHAR(100) NOT NULL,
    years_experience INT NOT NULL,
    employment_status VARCHAR(20),
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id)
);
```

---

## Implementation Examples

### Example 1: Self-Register as Employee (Status: Pending)

**Request:**
```bash
curl -X POST http://localhost:4000/api/registration/register-employee \
  -H "Content-Type: multipart/form-data" \
  -F "email=doctor@university.edu" \
  -F "password=SecurePass123" \
  -F "national_id=30001150001234" \
  -F "name=Dr. Ahmed Hassan" \
  -F "gender=Male" \
  -F "phone=+201001234567" \
  -F "nationality=Egyptian" \
  -F "birthdate=1980-05-15" \
  -F "health_status=Excellent" \
  -F "profession_id=1" \
  -F "university_id=1" \
  -F "salary=8000.00" \
  -F "employment_date=2015-09-01" \
  -F "department=Medical Sciences" \
  -F "isAdminRegistration=false" \
  -F "personal_photo=@/path/to/photo.jpg" \
  -F "national_id_front=@/path/to/id_front.jpg" \
  -F "national_id_back=@/path/to/id_back.jpg" \
  -F "medical_report=@/path/to/medical.pdf" \
  -F "salary_slip=@/path/to/salary.pdf"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "account": {
      "id": 42,
      "email": "doctor@university.edu"
    },
    "member": {
      "id": 156,
      "name": "Dr. Ahmed Hassan"
    }
  },
  "message": "Employee registration successful",
  "status": "Pending"
}
```

**Result:** Member status = 1 (Pending), requires admin approval to access services.

---

### Example 2: Admin Registers Student (Status: Active)

**Request:**
```bash
curl -X POST http://localhost:4000/api/registration/register-university-student \
  -H "Content-Type: multipart/form-data" \
  -F "email=student.ali@university.edu" \
  -F "password=SecurePass456" \
  -F "national_id=40002050001234" \
  -F "name=Ali Mansour" \
  -F "gender=Male" \
  -F "phone=+201009876543" \
  -F "nationality=Egyptian" \
  -F "birthdate=2003-02-20" \
  -F "health_status=Good" \
  -F "university_id=1" \
  -F "faculty_id=3" \
  -F "graduation_year=2024" \
  -F "enrollment_date=2020-09-15" \
  -F "isAdminRegistration=true" \
  -F "personal_photo=@/path/to/photo.jpg" \
  -F "national_id_front=@/path/to/id_front.jpg" \
  -F "national_id_back=@/path/to/id_back.jpg" \
  -F "medical_report=@/path/to/medical.pdf"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "account": {
      "id": 43,
      "email": "student.ali@university.edu"
    },
    "member": {
      "id": 157,
      "name": "Ali Mansour"
    }
  },
  "message": "University student registration successful",
  "status": "Active"
}
```

**Result:** Member status = 2 (Active), can immediately access club services.

---

### Example 3: Get Helwan Universities for Dropdown

**Request:**
```bash
curl -X GET http://localhost:4000/api/registration-form/universities/helwan \
  -H "Content-Type: application/json"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Helwan University",
      "code": "HU",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "name": "National Helwan University",
      "code": "NHU",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "message": "Helwan universities retrieved successfully"
}
```

---

## Error Handling

### Common Error Responses

**400 - Bad Request:**
```json
{
  "success": false,
  "message": "Missing required fields: email, password, national_id, name, profession_id, university_id"
}
```

**409 - Conflict (Email exists):**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

**413 - File Too Large:**
```json
{
  "success": false,
  "message": "File size exceeds 10MB limit"
}
```

**415 - Unsupported File Type:**
```json
{
  "success": false,
  "message": "Only images (jpeg, jpg, png, gif) and PDFs are allowed"
}
```

**500 - Server Error:**
```json
{
  "success": false,
  "message": "Database error or server error message"
}
```

---

## Architecture Overview

### Request Flow
```
Request (JSON + Files)
        ↓
registrationRoutes (Multer File Upload)
        ↓
registrationController (Validation + Business Logic)
        ↓
accountRepository (Create Account)
memberRepository (Create Member)
[TypeSpecific]DetailsRepository (Create Details)
membershipRepository (Auto-assign Plan)
        ↓
Database (MSSQL)
        ↓
Response (JSON)
```

### Key Components

**1. Helper Functions:**
- `getMemberStatus()`: Determines status (1 or 2) based on registration type
- `getFilePaths()`: Extracts file paths from multer req.files

**2. Middleware:**
- Multer: File upload handling with diskStorage and validation
- Express JSON: Request body parsing

**3. Repositories:**
- Proper parameter binding using sql.Request().input() pattern
- No SQL injection vulnerabilities
- Proper error handling and transactions

**4. Database:**
- MSSQL with parameterized queries
- Automatic timestamps (created_at, updated_at)
- Foreign key relationships maintained

---

## Testing Checklist

- [ ] Employee self-registration creates member with status 1
- [ ] Employee admin-registration creates member with status 2
- [ ] File uploads store correctly and paths in database
- [ ] Email uniqueness validation works
- [ ] Password hashing with bcrypt works (10 rounds)
- [ ] Age calculated correctly from birthdate
- [ ] Helwan universities endpoint returns only 2 universities
- [ ] All 5 member types can register successfully
- [ ] Membership plans auto-assigned correctly
- [ ] File type validation rejects invalid files
- [ ] File size limit enforced (10MB)
- [ ] All required fields validated for each type
- [ ] Database relationships maintained correctly
- [ ] Error responses proper HTTP status codes

---

## Future Enhancements

1. **Email Verification:** Send confirmation email after registration
2. **Admin Approval Workflow:** Pending members notification system
3. **Document Validation:** Automated validation of salary slips, medical reports
4. **Role-based Dashboard:** Different views based on member type
5. **Membership Payment:** Payment gateway integration for membership fees
6. **Profile Updates:** Ability to update member information post-registration
7. **Document Re-upload:** Expiry-based document renewal system

---

## Support

For API support or issues, please contact:
- Email: api-support@helwan-club.edu
- Documentation: See this file and code comments
- Issues: GitHub Issues tracker

---

**Last Updated:** 2024
**API Version:** 1.0
**Status:** Production Ready
