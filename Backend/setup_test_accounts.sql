-- ============================================
-- Test Accounts Setup Script
-- Run this in SQL Server to create test accounts
-- ============================================

USE clubSystem;

-- Check if table has data
SELECT 'Current accounts:' as Info;
SELECT id, email, role FROM account;

-- Insert Admin Account
-- Password: admin123
-- Hash: $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/ShO
INSERT INTO account (email, password, national_id, role)
VALUES ('admin@club.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/ShO', '12345678901', 1);

-- Insert Regular User Account
-- Password: user123
-- Hash: $2b$10$GS3N4wEX3B4rwrLvMfxiVOQk1vqrYh/gZ4KF1H0yGF9BUf8iIYQZm
INSERT INTO account (email, password, national_id, role)
VALUES ('user@club.com', '$2b$10$GS3N4wEX3B4rwrLvMfxiVOQk1vqrYh/gZ4KF1H0yGF9BUf8iIYQZm', '98765432101', 4);

-- Insert Staff Account
-- Password: staff123
-- Hash: $2b$10$8sMLI3l1s3Q7BKb0RQI3M.6Y6u0GpGKYnBWdEEe7vT8K3vQ9o4dUG
INSERT INTO account (email, password, national_id, role)
VALUES ('staff@club.com', '$2b$10$8sMLI3l1s3Q7BKb0RQI3M.6Y6u0GpGKYnBWdEEe7vT8K3vQ9o4dUG', '55555555555', 2);

-- Verify inserts
SELECT '' as '';
SELECT 'Created accounts:' as Info;
SELECT id, email, role, created_at FROM account ORDER BY id DESC;

-- Show how to delete if needed
SELECT '' as '';
SELECT 'To delete accounts if needed:' as Info;
SELECT 'DELETE FROM account WHERE email = ''admin@club.com'';' as DeleteCommand;
SELECT 'DELETE FROM account WHERE email = ''user@club.com'';' as DeleteCommand;
SELECT 'DELETE FROM account WHERE email = ''staff@club.com'';' as DeleteCommand;

-- Also insert some sample member types
INSERT INTO member_types (name, code, description)
VALUES 
('Employee', 'EMP', 'University Employee'),
('Student', 'STU', 'University Student'),
('External Student', 'EXT_STU', 'External Student'),
('Retiree', 'RET', 'Retired Employee'),
('Guest', 'GUEST', 'Guest Member');

-- Verify member types
SELECT '' as '';
SELECT 'Created member types:' as Info;
SELECT id, name, code, description FROM member_types ORDER BY id;
