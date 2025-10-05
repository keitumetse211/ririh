const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bodyParser = require('body-parser');
const ExcelJS = require('exceljs');

const app = express();

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'luct_reporting'
});

db.connect(err => {
    if (err) {
        console.error('Database connection error:', err);
        process.exit(1);
    }
    console.log('XAMPP MySQL Connected');
});

const SECRET = 'your_jwt_secret'; // Change this to a strong secret

// Middleware to authenticate JWT tokens
const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            console.error('No auth header');
            return res.status(401).json({ message: 'No token' });
        }
        const token = authHeader.split(' ')[1];
        jwt.verify(token, SECRET, (err, user) => {
            if (err) {
                console.error('JWT verify error:', err);
                return res.status(403).json({ message: 'Invalid token' });
            }
            req.user = user;
            next();
        });
    } catch (err) {
        console.error('Auth middleware error:', err);
        res.status(500).json({ message: 'Auth middleware error' });
    }
};

// REGISTER USER
app.post('/api/register', async (req, res) => {
    const { fullName, email, password, role, department } = req.body;
    if (!fullName || !email || !password || !role || !department) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        db.query(
            'INSERT INTO users (full_name, email, password, role, department) VALUES (?, ?, ?, ?, ?)',
            [fullName, email, hashedPassword, role, department],
            (err, result) => {
                if (err) {
                    console.error('Registration error:', err);
                    return res.status(500).json({ error: 'Registration failed' });
                }
                res.json({ message: 'Registration successful' });
            }
        );
    } catch (err) {
        console.error('Hash error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// LOGIN
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) {
            console.error('DB error:', err);
            return res.status(500).json({ message: 'Server error' });
        }
        if (results.length === 0) return res.status(404).json({ message: 'User not found' });
        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: 'Wrong password' });
        const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '1h' });
        res.json({ token, role: user.role });
    });
});

// GET ALL USERS
app.get('/api/users', authenticate, (req, res) => {
    db.query('SELECT id, full_name, email, role, department FROM users', (err, results) => {
        if (err) {
            console.error('Error fetching users:', err);
            return res.status(500).json({ message: 'Error fetching users' });
        }
        res.json(results);
    });
});

// POST /api/reports
app.post('/api/reports', authenticate, (req, res) => {
    if (req.user.role !== 'lecturer') return res.status(403).json({ message: 'Access denied' });
    const report = req.body;
    // Validate required fields
    const requiredFields = ['faculty_name', 'class_id', 'week', 'date', 'course_id', 'lecturer_id', 'actual_students_present', 'total_registered_students', 'venue', 'scheduled_time', 'topic_taught', 'learning_outcomes', 'recommendations'];
    for (const field of requiredFields) {
        if (!report[field]) {
            return res.status(400).json({ message: `Missing field: ${field}` });
        }
    }
    // Fetch total_registered_students
    db.query('SELECT total_registered_students FROM courses WHERE id = ?', [report.course_id], (err, results) => {
        if (err) {
            console.error('Error fetching course:', err);
            return res.status(500).json({ message: 'Error fetching course' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Course not found' });
        }
        report.total_registered_students = results[0].total_registered_students;
        // Insert report
        db.query('INSERT INTO reports SET ?', { ...report, lecturer_id: req.user.id }, (err, result) => {
            if (err) {
                console.error('Error inserting report:', err);
                return res.status(500).json({ message: 'Error inserting report' });
            }
            // Log monitoring
            db.query('INSERT INTO monitoring (user_id, action, timestamp) VALUES (?, ?, NOW())', [req.user.id, 'Submitted report'], () => {});
            res.json({ message: 'Report submitted', id: result.insertId });
        });
    });
});

// GET /api/reports
app.get('/api/reports', authenticate, (req, res) => {
    let query = `
        SELECT r.*, u.username AS lecturer_name, c.name AS course_name, c.code AS course_code, cl.class_name 
        FROM reports r 
        JOIN users u ON r.lecturer_id = u.id 
        JOIN courses c ON r.course_id = c.id 
        JOIN classes cl ON r.class_id = cl.id
    `;
    const params = [];
    if (req.user.role === 'lecturer') {
        query += ' WHERE r.lecturer_id = ?';
        params.push(req.user.id);
    }
    db.query(query, params, (err, results) => {
        if (err) {
            console.error('Error fetching reports:', err);
            return res.status(500).json({ message: 'Error fetching reports' });
        }
        res.json(results);
    });
});

// PUT /api/reports/:id/feedback
app.put('/api/reports/:id/feedback', authenticate, (req, res) => {
    if (req.user.role !== 'prl') return res.status(403).json({ message: 'Access denied' });
    const { feedback } = req.body;
    db.query('UPDATE reports SET prl_feedback = ? WHERE id = ?', [feedback, req.params.id], (err) => {
        if (err) {
            console.error('Error adding feedback:', err);
            return res.status(500).json({ error: 'Failed to add feedback' });
        }
        db.query('INSERT INTO monitoring (user_id, action, timestamp) VALUES (?, ?, NOW())', [req.user.id, 'Added feedback'], () => {});
        res.json({ message: 'Feedback added' });
    });
});

// POST /api/courses
app.post('/api/courses', authenticate, (req, res) => {
    if (req.user.role !== 'pl') return res.status(403).json({ message: 'Access denied' });
    db.query('INSERT INTO courses SET ?', req.body, (err, result) => {
        if (err) {
            console.error('Error adding course:', err);
            return res.status(500).json({ error: 'Failed to add course' });
        }
        db.query('INSERT INTO monitoring (user_id, action, timestamp) VALUES (?, ?, NOW())', [req.user.id, 'Added course'], () => {});
        res.json({ message: 'Course added', id: result.insertId });
    });
});

// PUT /api/courses/:id/assign
app.put('/api/courses/:id/assign', authenticate, (req, res) => {
    if (req.user.role !== 'pl') return res.status(403).json({ message: 'Access denied' });
    const { lecturer_id } = req.body;
    db.query('UPDATE courses SET assigned_lecturer_id = ? WHERE id = ?', [lecturer_id, req.params.id], (err) => {
        if (err) {
            console.error('Error assigning lecturer:', err);
            return res.status(500).json({ error: 'Failed to assign lecturer' });
        }
        db.query('INSERT INTO monitoring (user_id, action, timestamp) VALUES (?, ?, NOW())', [req.user.id, 'Assigned lecturer'], () => {});
        res.json({ message: 'Lecturer assigned' });
    });
});

// GET /api/courses
app.get('/api/courses', authenticate, (req, res) => {
    let query = 'SELECT c.*, u.username AS lecturer_name FROM courses c LEFT JOIN users u ON c.assigned_lecturer_id = u.id';
    const params = [];
    if (req.user.role === 'lecturer') {
        query += ' WHERE c.assigned_lecturer_id = ?';
        params.push(req.user.id);
    }
    db.query(query, params, (err, results) => {
        if (err) {
            console.error('Error fetching courses:', err);
            return res.status(500).json({ message: 'Error fetching courses' });
        }
        res.json(results);
    });
});

// POST /api/classes
app.post('/api/classes', authenticate, (req, res) => {
    if (!['pl', 'lecturer'].includes(req.user.role))
        return res.status(403).json({ message: 'Access denied' });
    db.query('INSERT INTO classes SET ?', req.body, (err, result) => {
        if (err) {
            console.error('Error adding class:', err);
            return res.status(500).json({ error: 'Failed to add class' });
        }
        db.query('INSERT INTO monitoring (user_id, action, timestamp) VALUES (?, ?, NOW())', [req.user.id, 'Added class'], () => {});
        res.json({ message: 'Class added', id: result.insertId });
    });
});

// GET /api/classes
app.get('/api/classes', authenticate, (req, res) => {
    db.query('SELECT c.*, co.name AS course_name FROM classes c JOIN courses co ON c.course_id = co.id', (err, results) => {
        if (err) {
            console.error('Error fetching classes:', err);
            return res.status(500).json({ message: 'Error fetching classes' });
        }
        res.json(results);
    });
});

// POST /api/ratings
app.post('/api/ratings', authenticate, (req, res) => {
    const { report_id, rating, comments } = req.body;
    if (!report_id || !rating || rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Invalid rating or missing report_id' });
    }
    db.query('INSERT INTO ratings SET ?', { report_id, rater_id: req.user.id, rating, comments }, (err) => {
        if (err) {
            console.error('Error adding rating:', err);
            return res.status(500).json({ error: 'Failed to add rating' });
        }
        db.query('INSERT INTO monitoring (user_id, action, timestamp) VALUES (?, ?, NOW())', [req.user.id, 'Added rating'], () => {});
        res.json({ message: 'Rating added' });
    });
});

// GET /api/monitoring
app.get('/api/monitoring', authenticate, (req, res) => {
    let query = 'SELECT m.*, u.username FROM monitoring m JOIN users u ON m.user_id = u.id';
    const params = [];
    if (!['prl', 'pl'].includes(req.user.role)) {
        query += ' WHERE m.user_id = ?';
        params.push(req.user.id);
    }
    db.query(query, params, (err, results) => {
        if (err) {
            console.error('Error fetching monitoring:', err);
            return res.status(500).json({ message: 'Error fetching monitoring data' });
        }
        res.json(results);
    });
});

// Search API: /api/search/:type
app.get('/api/search/:type', authenticate, (req, res) => {
    const { type } = req.params;
    const { query } = req.query;
    let sql, params;

    switch (type) {
        case 'reports':
            sql = 'SELECT r.*, u.username AS lecturer_name FROM reports r JOIN users u ON r.lecturer_id = u.id WHERE r.topic_taught LIKE ? OR r.week = ?';
            params = [`%${query}%`, query || 0];
            break;
        case 'courses':
            sql = 'SELECT * FROM courses WHERE name LIKE ? OR code = ?';
            params = [`%${query}%`, query];
            break;
        case 'classes':
            sql = 'SELECT c.*, co.name AS course_name FROM classes c JOIN courses co ON c.course_id = co.id WHERE c.class_name LIKE ? OR co.name LIKE ?';
            params = [`%${query}%`, `%${query}%`];
            break;
        default:
            return res.status(400).json({ message: 'Invalid search type' });
    }

    db.query(sql, params, (err, results) => {
        if (err) {
            console.error('Search error:', err);
            return res.status(500).json({ message: 'Search failed' });
        }
        res.json(results);
    });
});

// GET /api/reports/:id/excel
app.get('/api/reports/:id/excel', authenticate, (req, res) => {
    db.query(
        'SELECT r.*, u.username AS lecturer_name, c.name AS course_name, c.code AS course_code, cl.class_name FROM reports r JOIN users u ON r.lecturer_id = u.id JOIN courses c ON r.course_id = c.id JOIN classes cl ON r.class_id = cl.id WHERE r.id = ?',
        [req.params.id],
        async (err, results) => {
            if (err || results.length === 0)
                return res.status(404).json({ message: 'Report not found' });
            const report = results[0];

            const workbook = new ExcelJS.Workbook();
            const sheet = workbook.addWorksheet('Report');

            sheet.addRow(['Faculty Name', report.faculty_name]);
            sheet.addRow(['Class Name', report.class_name]);
            sheet.addRow(['Week', report.week]);
            sheet.addRow(['Date', report.date]);
            sheet.addRow(['Course Name', report.course_name]);
            sheet.addRow(['Course Code', report.course_code]);
            sheet.addRow(['Lecturer Name', report.lecturer_name]);
            sheet.addRow(['Actual Students Present', report.actual_students_present]);
            sheet.addRow(['Total Registered Students', report.total_registered_students]);
            sheet.addRow(['Venue', report.venue]);
            sheet.addRow(['Scheduled Time', report.scheduled_time]);
            sheet.addRow(['Topic Taught', report.topic_taught]);
            sheet.addRow(['Learning Outcomes', report.learning_outcomes]);
            sheet.addRow(['Recommendations', report.recommendations]);
            sheet.addRow(['PRL Feedback', report.prl_feedback || 'N/A']);

            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.setHeader('Content-Disposition', `attachment; filename=report_${req.params.id}.xlsx`);
            await workbook.xlsx.write(res);
            res.end();
        }
    );
});

// Start server
app.listen(5000, () => {
    console.log('Server running on port 5000');
});