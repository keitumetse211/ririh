import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const Reports = () => {
  const [form, setForm] = useState({
    faculty_name: 'Faculty of Information Communication Technology',
    class_id: '',
    week: '',
    date: '',
    course_id: '',
    actual_students_present: '',
    venue: '',
    scheduled_time: '',
    topic_taught: '',
    learning_outcomes: '',
    recommendations: ''
  });
  const [errors, setErrors] = useState({});
  const [courses, setCourses] = useState([]);
  const [classes, setClasses] = useState([]);
  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [totalStudents, setTotalStudents] = useState(0);
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get('/api/courses', { headers }).then(res => setCourses(res.data));
    axios.get('/api/classes', { headers }).then(res => setClasses(res.data));
    axios.get('/api/reports', { headers }).then(res => setReports(res.data));
  }, []);

  const validateForm = () => {
    const newErrors = {};
    if (!form.faculty_name) newErrors.faculty_name = 'Required';
    if (!form.class_id) newErrors.class_id = 'Required';
    if (!form.week || form.week < 1) newErrors.week = 'Positive number required';
    if (!form.date) newErrors.date = 'Required';
    if (!form.course_id) newErrors.course_id = 'Required';
    if (!form.actual_students_present || form.actual_students_present < 0) newErrors.actual_students_present = 'Non-negative number required';
    if (!form.venue) newErrors.venue = 'Required';
    if (!form.scheduled_time) newErrors.scheduled_time = 'Required';
    if (!form.topic_taught) newErrors.topic_taught = 'Required';
    if (!form.learning_outcomes) newErrors.learning_outcomes = 'Required';
    if (!form.recommendations) newErrors.recommendations = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCourseChange = (e) => {
    const courseId = e.target.value;
    setForm({ ...form, course_id: courseId });
    const selectedCourse = courses.find(c => c.id == courseId);
    if (selectedCourse) setTotalStudents(selectedCourse.total_registered_students);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      await axios.post('/api/reports', form, { headers });
      alert('Report submitted to XAMPP database');
      axios.get('/api/reports', { headers }).then(res => setReports(res.data));
      setForm({
        faculty_name: 'Faculty of Information Communication Technology',
        class_id: '',
        week: '',
        date: '',
        course_id: '',
        actual_students_present: '',
        venue: '',
        scheduled_time: '',
        topic_taught: '',
        learning_outcomes: '',
        recommendations: ''
      });
      setTotalStudents(0);
    } catch (err) {
      alert('Submission failed');
    }
  };

  const handleSearch = async () => {
    try {
      const res = await axios.get(`/api/search/reports?query=${searchQuery}`, { headers });
      setReports(res.data);
    } catch (err) {
      alert('Search failed');
    }
  };

  return (
    <div className="container mt-5">
      <h3>Submit Report</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Faculty Name</label>
          <input type="text" name="faculty_name" className="form-control" value={form.faculty_name} onChange={handleChange} />
          {errors.faculty_name && <small className="text-danger">{errors.faculty_name}</small>}
        </div>
        <div className="form-group">
          <label>Class Name</label>
          <select name="class_id" className="form-control" value={form.class_id} onChange={handleChange}>
            <option value="">Select Class</option>
            {classes.map(cls => <option key={cls.id} value={cls.id}>{cls.class_name}</option>)}
          </select>
          {errors.class_id && <small className="text-danger">{errors.class_id}</small>}
        </div>
        <div className="form-group">
          <label>Week of Reporting</label>
          <input type="number" name="week" className="form-control" value={form.week} onChange={handleChange} />
          {errors.week && <small className="text-danger">{errors.week}</small>}
        </div>
        <div className="form-group">
          <label>Date of Lecture</label>
          <input type="date" name="date" className="form-control" value={form.date} onChange={handleChange} />
          {errors.date && <small className="text-danger">{errors.date}</small>}
        </div>
        <div className="form-group">
          <label>Course Name</label>
          <select name="course_id" className="form-control" value={form.course_id} onChange={handleCourseChange}>
            <option value="">Select Course</option>
            {courses.map(course => <option key={course.id} value={course.id}>{course.name} ({course.code})</option>)}
          </select>
          {errors.course_id && <small className="text-danger">{errors.course_id}</small>}
        </div>
        <div className="form-group">
          <label>Course Code</label>
          <input type="text" className="form-control" value={courses.find(c => c.id == form.course_id)?.code || ''} readOnly />
        </div>
        <div className="form-group">
          <label>Lecturer's Name</label>
          <input type="text" className="form-control" value={JSON.parse(atob(localStorage.getItem('token')?.split('.')[1] || '{}')).username || ''} readOnly />
        </div>
        <div className="form-group">
          <label>Actual Number of Students Present</label>
          <input type="number" name="actual_students_present" className="form-control" value={form.actual_students_present} onChange={handleChange} />
          {errors.actual_students_present && <small className="text-danger">{errors.actual_students_present}</small>}
        </div>
        <div className="form-group">
          <label>Total Number of Registered Students (Auto)</label>
          <input type="number" className="form-control" value={totalStudents} readOnly />
        </div>
        <div className="form-group">
          <label>Venue of the Class</label>
          <input type="text" name="venue" className="form-control" value={form.venue} onChange={handleChange} />
          {errors.venue && <small className="text-danger">{errors.venue}</small>}
        </div>
        <div className="form-group">
          <label>Scheduled Lecture Time</label>
          <input type="time" name="scheduled_time" className="form-control" value={form.scheduled_time} onChange={handleChange} />
          {errors.scheduled_time && <small className="text-danger">{errors.scheduled_time}</small>}
        </div>
        <div className="form-group">
          <label>Topic Taught</label>
          <textarea name="topic_taught" className="form-control" value={form.topic_taught} onChange={handleChange} />
          {errors.topic_taught && <small className="text-danger">{errors.topic_taught}</small>}
        </div>
        <div className="form-group">
          <label>Learning Outcomes of the Topic</label>
          <textarea name="learning_outcomes" className="form-control" value={form.learning_outcomes} onChange={handleChange} />
          {errors.learning_outcomes && <small className="text-danger">{errors.learning_outcomes}</small>}
        </div>
        <div className="form-group">
          <label>Lecturer's Recommendations</label>
          <textarea name="recommendations" className="form-control" value={form.recommendations} onChange={handleChange} />
          {errors.recommendations && <small className="text-danger">{errors.recommendations}</small>}
        </div>
        <button type="submit" className="btn btn-primary">Submit Report</button>
      </form>

      <h3 className="mt-5">My Reports</h3>
      <input type="text" placeholder="Search reports..." className="form-control mb-3" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      <button onClick={handleSearch} className="btn btn-secondary mb-3">Search</button>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Week</th>
            <th>Date</th>
            <th>Topic</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(report => (
            <tr key={report.id}>
              <td>{report.id}</td>
              <td>{report.week}</td>
              <td>{report.date}</td>
              <td>{report.topic_taught}</td>
              <td>
                <a href={`/api/reports/${report.id}/excel`} className="btn btn-info btn-sm">Download Excel</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Reports;