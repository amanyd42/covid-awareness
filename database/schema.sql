-- ============================================
-- COVID AWARENESS PROJECT - MySQL Database
-- Run this in MySQL Workbench
-- ============================================

CREATE DATABASE IF NOT EXISTS covid_awareness;
USE covid_awareness;

-- -----------------------------------------------
-- Table 1: Users (for registration/login)
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    city VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------
-- Table 2: COVID Stats (daily tracker)
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS covid_stats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    country VARCHAR(100) NOT NULL,
    state_city VARCHAR(100),
    total_cases INT DEFAULT 0,
    active_cases INT DEFAULT 0,
    recovered INT DEFAULT 0,
    deaths INT DEFAULT 0,
    vaccinated INT DEFAULT 0,
    reported_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------
-- Table 3: Symptoms Reports (user self-reporting)
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS symptom_reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    name VARCHAR(100),
    age INT,
    gender ENUM('Male', 'Female', 'Other'),
    fever BOOLEAN DEFAULT FALSE,
    cough BOOLEAN DEFAULT FALSE,
    shortness_of_breath BOOLEAN DEFAULT FALSE,
    fatigue BOOLEAN DEFAULT FALSE,
    body_ache BOOLEAN DEFAULT FALSE,
    loss_of_taste BOOLEAN DEFAULT FALSE,
    sore_throat BOOLEAN DEFAULT FALSE,
    severity ENUM('Mild', 'Moderate', 'Severe') DEFAULT 'Mild',
    notes TEXT,
    reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- -----------------------------------------------
-- Table 4: Vaccination Centers
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS vaccination_centers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    center_name VARCHAR(150) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(10),
    contact_number VARCHAR(15),
    vaccines_available VARCHAR(200),
    working_hours VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------
-- Table 5: News / Awareness Tips
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS awareness_tips (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    category ENUM('Prevention', 'Symptoms', 'Vaccination', 'Mental Health', 'General') DEFAULT 'General',
    image_url VARCHAR(300),
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------
-- Table 6: Contact / Help Requests
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS contact_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    status ENUM('Pending', 'Resolved') DEFAULT 'Pending',
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- SAMPLE DATA
-- ============================================

-- Sample COVID Stats
INSERT INTO covid_stats (country, state_city, total_cases, active_cases, recovered, deaths, vaccinated, reported_date) VALUES
('India', 'Delhi', 2000000, 15000, 1970000, 15000, 1500000, CURDATE()),
('India', 'Mumbai', 1800000, 12000, 1775000, 13000, 1400000, CURDATE()),
('India', 'Bangalore', 1200000, 9000, 1183000, 8000, 1000000, CURDATE()),
('India', 'Chennai', 900000, 7000, 886000, 7000, 750000, CURDATE()),
('India', 'Kolkata', 850000, 6000, 838000, 6000, 700000, CURDATE());

-- Sample Vaccination Centers
INSERT INTO vaccination_centers (center_name, address, city, state, pincode, contact_number, vaccines_available, working_hours) VALUES
('AIIMS Vaccination Hub', 'Ansari Nagar East, New Delhi', 'Delhi', 'Delhi', '110029', '011-26588500', 'Covishield, Covaxin, Corbevax', '9:00 AM - 5:00 PM'),
('Safdarjung Hospital', 'Safdarjung Enclave, New Delhi', 'Delhi', 'Delhi', '110029', '011-26165060', 'Covishield, Covaxin', '8:00 AM - 4:00 PM'),
('KEM Hospital', 'Acharya Donde Marg, Parel, Mumbai', 'Mumbai', 'Maharashtra', '400012', '022-24107000', 'Covaxin, Corbevax', '9:00 AM - 6:00 PM'),
('Apollo Hospitals', '21, Greams Lane, Off Greams Road, Chennai', 'Chennai', 'Tamil Nadu', '600006', '044-28296000', 'Covishield, mRNA vaccine', '8:00 AM - 8:00 PM');

-- Sample Awareness Tips
INSERT INTO awareness_tips (title, content, category) VALUES
('Wear Your Mask Correctly', 'Always wear a mask that covers your nose and mouth. N95 masks offer better protection than cloth masks. Avoid touching the mask while wearing it.', 'Prevention'),
('Hand Hygiene Saves Lives', 'Wash your hands frequently with soap and water for at least 20 seconds. Use hand sanitizer with at least 60% alcohol when soap is unavailable.', 'Prevention'),
('Recognize COVID-19 Symptoms', 'Common symptoms include fever, dry cough, fatigue, loss of taste or smell, sore throat, and difficulty breathing. Seek medical help if symptoms worsen.', 'Symptoms'),
('Get Vaccinated Today', 'COVID-19 vaccines are safe and effective. They reduce the risk of severe illness, hospitalization, and death. Two doses plus booster provides optimal protection.', 'Vaccination'),
('Maintain Social Distance', 'Keep at least 6 feet distance from others in public spaces. Avoid crowded indoor areas with poor ventilation.', 'Prevention'),
('Take Care of Your Mental Health', 'The pandemic can cause anxiety and stress. Stay connected with loved ones virtually, follow a routine, limit news consumption, and seek professional help if needed.', 'Mental Health');

-- ============================================
-- USEFUL QUERIES (for reference)
-- ============================================
-- SELECT * FROM covid_stats ORDER BY total_cases DESC;
-- SELECT * FROM vaccination_centers WHERE city = 'Delhi';
-- SELECT * FROM symptom_reports WHERE severity = 'Severe';
-- SELECT * FROM awareness_tips WHERE category = 'Prevention';
-- SELECT COUNT(*) as total_reports FROM symptom_reports;
