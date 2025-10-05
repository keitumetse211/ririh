-- Database: luct_reporting
CREATE DATABASE IF NOT EXISTS luct_reporting;
USE luct_reporting;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'lecturer', 'prl', 'pl') NOT NULL,
    department VARCHAR(100) NOT NULL
);

-- Courses Table
CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) NOT NULL,
    semester INT NOT NULL,
    total_registered_students INT NOT NULL,
    assigned_lecturer_id INT,
    FOREIGN KEY (assigned_lecturer_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Classes Table
CREATE TABLE classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    class_name VARCHAR(100) NOT NULL,
    venue VARCHAR(100) NOT NULL,
    scheduled_time TIME NOT NULL,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- Reports Table (14 fields)
CREATE TABLE reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    faculty_name VARCHAR(100) NOT NULL,
    class_id INT NOT NULL,
    week INT NOT NULL,
    date DATE NOT NULL,
    course_id INT NOT NULL,
    lecturer_id INT NOT NULL,
    actual_students_present INT NOT NULL,
    total_registered_students INT NOT NULL,
    venue VARCHAR(100) NOT NULL,
    scheduled_time TIME NOT NULL,
    topic_taught TEXT NOT NULL,
    learning_outcomes TEXT NOT NULL,
    recommendations TEXT NOT NULL,
    prl_feedback TEXT,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (lecturer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Ratings Table
CREATE TABLE ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    report_id INT NOT NULL,
    rater_id INT NOT NULL,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    comments TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (report_id) REFERENCES reports(id) ON DELETE CASCADE,
    FOREIGN KEY (rater_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Monitoring Table
CREATE TABLE monitoring (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    action VARCHAR(100) NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Initial Data (Optional for testing)
INSERT INTO users (full_name, email, password, role, department) VALUES
('Test Lecturer', 'testlecturer@example.com', '$2a$10$Xw5Xz0K6m...hashed...', 'lecturer', 'Faculty of Information Communication Technology'),
('Test Student', 'teststudent@example.com', '$2a$10$Xw5Xz0K6m...hashed...', 'student', 'Faculty of Information Communication Technology');
-- Note: Replace '...hashed...' with actual bcrypt hashes (e.g., using https://www.bcryptgenerator.com/)