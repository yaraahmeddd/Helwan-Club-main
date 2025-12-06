create database clubSystem;
USE clubSystem;

CREATE TABLE member_types (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE()
);

CREATE TABLE account(
	id INT PRIMARY KEY IDENTITY(1,1),
	email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
	national_id VARCHAR(50) UNIQUE NOT NULL,
	role INT
);

CREATE TABLE members (
    id INT PRIMARY KEY IDENTITY(1,1),
	account_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
	gender VARCHAR(20) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    nationality VARCHAR(50) NOT NULL,
    birthdate DATE NOT NULL,
    age INT NOT NULL CHECK (age >= 18 AND age <= 100),
    health_status VARCHAR(100) NOT NULL,
    photo VARCHAR(255),
    national_id_photo VARCHAR(255),
    medical_report VARCHAR(255),
    member_type_id INT NOT NULL,
    is_foreign BIT DEFAULT 0,
    points_balance INT DEFAULT 0,
    status INT DEFAULT 1,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_type_id) REFERENCES member_types(id),
	FOREIGN KEY (account_id) REFERENCES account(id)
);

CREATE TABLE faculties (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(50) UNIQUE NOT NULL,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE()
);

CREATE TABLE universities (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(150) NOT NULL UNIQUE,
    code VARCHAR(50) UNIQUE NOT NULL,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE()
);

CREATE TABLE professions (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE()
);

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
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
    FOREIGN KEY (profession_id) REFERENCES professions(id),
	FOREIGN KEY (university_id) REFERENCES universities(id)
);

CREATE TABLE retired_employees_details (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT UNIQUE NOT NULL,
	university_id INT NOT NULL,
    former_department VARCHAR(100) NOT NULL,
    retirement_date DATE NOT NULL,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
	FOREIGN KEY (university_id) REFERENCES universities(id)
);

CREATE TABLE university_student_details (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT UNIQUE NOT NULL,
    faculty_id INT NOT NULL,
	university_id INT NOT NULL,
    graduation_year INT NOT NULL,
    enrollment_date DATE,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
    FOREIGN KEY (faculty_id) REFERENCES faculties(id),
	FOREIGN KEY (university_id) REFERENCES universities(id)
);

CREATE TABLE external_student_details (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT UNIQUE NOT NULL,
    university_id INT NOT NULL,
    faculty_id INT,
    graduation_year INT NOT NULL,
    enrollment_date DATE,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
    FOREIGN KEY (faculty_id) REFERENCES faculties(id),
	FOREIGN KEY (university_id) REFERENCES universities(id)
);

CREATE TABLE outsider_details (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT UNIQUE NOT NULL,
    job_title VARCHAR(100) NOT NULL,
    years_experience INT NOT NULL,
    employment_status VARCHAR(20) 
        CHECK (employment_status IN ('employed', 'self_employed', 'freelance')) 
        DEFAULT 'employed',
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE
);

CREATE TABLE membership_plans (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_type_id INT NOT NULL,
    plan_name VARCHAR(100) NOT NULL,
    description TEXT,
    max_price DECIMAL(10,2) NOT NULL,
	min_price DECIMAL(10,2) NOT NULL,
    duration_months INT NOT NULL,
    Currency VARCHAR(50) NOT NULL,
	renewal Varchar(100),
    is_active BIT DEFAULT 1,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_type_id) REFERENCES member_types(id)
);

CREATE TABLE member_memberships (
    id INT PRIMARY KEY IDENTITY(1,1),
    member_id INT NOT NULL,
    membership_plan_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(20) CHECK (status IN ('active','expired','suspended','cancelled')) DEFAULT 'active',
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
    FOREIGN KEY (membership_plan_id) REFERENCES membership_plans(id)
);

CREATE INDEX idx_member_email ON account(email);
CREATE INDEX idx_member_national_id ON account(national_id);
CREATE INDEX idx_member_type ON members(member_type_id);

CREATE INDEX idx_staff_profession ON employees_details(profession_id);
CREATE INDEX idx_staff_member ON employees_details(member_id);
CREATE INDEX idx_professional_member ON outsider_details(member_id);

CREATE INDEX idx_retired_member ON retired_employees_details(member_id);

CREATE INDEX idx_uni_student_member ON university_student_details(member_id);
CREATE INDEX idx_uni_student_faculty ON university_student_details(faculty_id);

CREATE INDEX idx_ext_student_member ON external_student_details(member_id);
CREATE INDEX idx_ext_student_faculty ON external_student_details(faculty_id);

CREATE INDEX idx_membership_member ON member_memberships(member_id);
CREATE INDEX idx_membership_status ON member_memberships(status);
CREATE INDEX idx_plan_type ON membership_plans(member_type_id);




