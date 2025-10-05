import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const Classes = () => {
  const [form, setForm] = useState({ course_id: '', class_name: '', venue: '', scheduled_time: '' });
  const [courses, setCourses] = useState([]);
  const [classes, setClasses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get('/api/courses', { headers }).then(res => setCourses(res.data));
    axios.get('/api/classes', { headers }).then(res => setClasses(res.data));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/classes', form, { headers });
      alert('Class added to XAMPP database');
      axios.get('/api/classes', { headers }).then(res => setClasses(res.data));
      setForm({ course_id: '', class_name: '', venue: '', scheduled_time: '' });
    } catch (err) {
      alert('Failed to add class');
    }
  };

  const handleSearch = async () => {
    try {
      const res = await axios.get(`/api/search/classes?query=${searchQuery}`, { headers });
      setClasses(res.data);
    } catch (err) {
      alert('Search failed');
    }
  };

  return (
    <div className="container mt-5">
      <h3>Add Class</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Course</label>
          <select name="course_id" className="form-control" value={form.course_id} onChange={handleChange}>
            <option value="">Select Course</option>
            {courses.map(course => <option key={course.id} value={course.id}>{course.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Class Name</label>
          <input type="text" name="class_name" className="form-control" value={form.class_name} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Venue</label>
          <input type="text" name="venue" className="form-control" value={form.venue} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Scheduled Time</label>
          <input type="time" name="scheduled_time" className="form-control" value={form.scheduled_time} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary">Add Class</button>
      </form>

      <h3 className="mt-5">Classes</h3>
      <input type="text" placeholder="Search classes..." className="form-control mb-3" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      <button onClick={handleSearch} className="btn btn-secondary mb-3">Search</button>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Course</th>
            <th>Class Name</th>
            <th>Venue</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {classes.map(cls => (
            <tr key={cls.id}>
              <td>{cls.id}</td>
              <td>{cls.course_name}</td>
              <td>{cls.class_name}</td>
              <td>{cls.venue}</td>
              <td>{cls.scheduled_time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Classes;