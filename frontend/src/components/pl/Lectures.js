import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const Lectures = () => {
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get('/api/courses', { headers }).then(res => setCourses(res.data));
    axios.get('/api/users?role=lecturer', { headers }).then(res => setLecturers(res.data));
  }, []);

  const handleAssignLecturer = async (courseId, lecturerId) => {
    try {
      await axios.put(`/api/courses/${courseId}/assign`, { lecturer_id: lecturerId }, { headers });
      alert('Lecturer assigned to lectures');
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
    <div className="container mt-5">
      <h3>Assign Lectures</h3>
      <input type="text" placeholder="Search courses..." className="form-control mb-3" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      <button onClick={handleSearch} className="btn btn-secondary mb-3">Search</button>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Code</th>
            <th>Assign Lecturer</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(course => (
            <tr key={course.id}>
              <td>{course.id}</td>
              <td>{course.name}</td>
              <td>{course.code}</td>
              <td>
                <select onChange={(e) => handleAssignLecturer(course.id, e.target.value)} className="form-control">
                  <option value="">Select Lecturer</option>
                  {lecturers.map(lec => <option key={lec.id} value={lec.id}>{lec.username}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Lectures;