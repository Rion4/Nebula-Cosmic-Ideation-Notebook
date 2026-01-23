-- This script updates the first user to be an admin
-- Run this AFTER you've signed up with your admin email address

-- Replace 'your-admin-email@example.com' with your actual admin email
-- Then run this script to grant admin privileges

UPDATE profiles 
SET is_admin = true, is_authorized = true 
WHERE email = 'rionvaldar4@gmail.com';

-- Alternatively, to make the first user an admin automatically:
-- UPDATE profiles 
-- SET is_admin = true, is_authorized = true 
-- WHERE created_at = (SELECT MIN(created_at) FROM profiles);
