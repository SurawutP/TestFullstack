-- Create database
CREATE DATABASE IF NOT EXISTS fullstack_test02;
USE fullstack_test02;

-- Create registrations table
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(10) NOT NULL,
    star_choice VARCHAR(50) NOT NULL,
    agreed TINYINT(1) NOT NULL DEFAULT 0,
    status VARCHAR(20) DEFAULT 'pending',
    email_sent TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
