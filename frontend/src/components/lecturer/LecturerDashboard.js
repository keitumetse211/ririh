import React, { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Classes from './Classes';
import Reports from './Reports';
import Monitoring from './Monitoring';
import Rating from './Rating';

const LecturerDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Colors
  const sidebarColor = '#ffefd5'; // Light Peach
  const sidebarTextColor = '#4B0082'; // Optional: for better contrast
  const mainBgColor = '#b0c4de'; // Light Steel Blue

  return (
    <div className="d-flex min-vh-100">
      {/* Sidebar */}
      <nav
        style={{
          minHeight: '100vh',
          backgroundColor: sidebarColor,
          width: sidebarOpen ? '20%' : '15%',
          transition: 'width 0.3s',
          padding: '10px',
        }}
        className="d-flex flex-column"
      >
        <button
          className="mb-3 btn"
          style={{
            backgroundColor: '#ffe4b5', // Light color for button
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? '<<' : '>>'}
        </button>
        <ul className="nav flex-column" style={{ listStyle: 'none' }}>
          <li className="nav-item mb-2">
            <Link to="/lecturer/dashboard/classes" className="nav-link" style={{ color: '#333', fontWeight: 'bold' }}>Classes</Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/lecturer/dashboard/reports" className="nav-link" style={{ color: '#333', fontWeight: 'bold' }}>Reports</Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/lecturer/dashboard/monitoring" className="nav-link" style={{ color: '#333', fontWeight: 'bold' }}>Monitoring</Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/lecturer/dashboard/rating" className="nav-link" style={{ color: '#333', fontWeight: 'bold' }}>Rating</Link>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <main
        style={{
          flexGrow: 1,
          backgroundColor: mainBgColor,
          padding: '20px',
          minHeight: '100vh',
        }}
      >
        <Routes>
          <Route path="classes" element={<Classes />} />
          <Route path="reports" element={<Reports />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="rating" element={<Rating />} />
        </Routes>
      </main>
    </div>
  );
};

export default LecturerDashboard;