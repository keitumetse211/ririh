import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Courses = () => {
  const [courseForm, setCourseForm] = useState({ name: '', code: '', semester: '', total_registered_students: '' });
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get('/api/courses', { headers }).then(res => setCourses(res.data));
    axios.get('/api/users', { headers }).then(res => {
      const lecturersFiltered = res.data.filter(user => user.role === 'lecturer');
      setLecturers(lecturersFiltered);
    });
  }, []);

  const handleCourseChange = (e) => setCourseForm({ ...courseForm, [e.target.name]: e.target.value });

  const handleAddCourse = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/courses', courseForm, { headers });
      alert('Course added to XAMPP database');
      axios.get('/api/courses', { headers }).then(res => setCourses(res.data));
      setCourseForm({ name: '', code: '', semester: '', total_registered_students: '' });
    } catch (err) {
      alert('Failed to add course');
    }
  };

  const handleAssignLecturer = async (courseId, lecturerId) => {
    try {
      await axios.put(`/api/courses/${courseId}/assign`, { lecturer_id: lecturerId }, { headers });
      alert('Lecturer assigned');
      axios.get('/api/courses', { headers }).then(res => setCourses(res.data));
    } catch (err) {
      alert('Failed to assign lecturer');
    }
  };

  const handleSearch = async () => {
    try {
      const res = await axios.get(`/api/search/courses?query=${searchQuery}`, { headers });
      setCourses(res.data);
    } catch (err) {
      alert('Search failed');
    }
  };

  return (
    <div className="container mt-5" style={{ backgroundColor: '#ffefd5', padding: '20px', borderRadius: '8px' }}>
      <h3>Add Course</h3>
      <form onSubmit={handleAddCourse}>
        <div className="form-group mb-2">
          <label>Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={courseForm.name}
            onChange={handleCourseChange}
          />
        </div>
        <div className="form-group mb-2">
          <label>Code</label>
          <input
            type="text"
            name="code"
            className="form-control"
            value={courseForm.code}
            onChange={handleCourseChange}
          />
        </div>
        <div className="form-group mb-2">
          <label>Semester</label>
          <input
            type="number"
            name="semester"
            className="form-control"
            value={courseForm.semester}
            onChange={handleCourseChange}
          />
        </div>
        <div className="form-group mb-2">
          <label>Total Registered Students</label>
          <input
            type="number"
            name="total_registered_students"
            className="form-control"
            value={courseForm.total_registered_students}
            onChange={handleCourseChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">Add Course</button>
      </form>

      <h3 className="mt-4">Courses</h3>
      <div className="d-flex mb-2">
        <input
          type="text"
          placeholder="Search courses..."
          className="form-control me-2"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button onClick={handleSearch} className="btn btn-secondary">Search</button>
      </div>
      <table className="table table-striped" style={{ backgroundColor: '#b0c4de' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Code</th>
            <th>Semester</th>
            <th>Assign Lecturer</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(course => (
            <tr key={course.id}>
              <td>{course.id}</td>
              <td>{course.name}</td>
              <td>{course.code}</td>
              <td>{course.semester}</td>
              <td>
                <select
                  onChange={(e) => handleAssignLecturer(course.id, e.target.value)}
                  className="form-control"
                >
                  <option value="">Select Lecturer</option>
                  {lecturers.map(lec => (
                    <option key={lec.id} value={lec.id}>{lec.username}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Courses;