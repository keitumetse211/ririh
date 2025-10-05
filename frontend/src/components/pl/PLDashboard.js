import React, { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Classes from './Classes';
import Reports from './Reports';
import Monitoring from './Monitoring';
import Rating from './Rating';

const LecturerDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex min-vh-100" style={{ backgroundColor: '#ffefd5' }}>
      {/* Sidebar */}
      <nav
        style={{
          width: sidebarOpen ? '20%' : '15%',
          minHeight: '100vh',
          backgroundColor: '#b0c4de',
          position: 'relative',
          transition: 'width 0.3s',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Buttons */}
        <div>
          <button
            className="btn btn-light m-2"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ width: '90%' }}
          >
            {sidebarOpen ? '<<' : '>>'}
          </button>
          <ul className="nav flex-column p-2">
            <li className="nav-item">
              <Link to="/lecturer/dashboard/classes" className="nav-link text-white">
                Classes
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/lecturer/dashboard/reports" className="nav-link text-white">
                Reports
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/lecturer/dashboard/monitoring" className="nav-link text-white">
                Monitoring
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/lecturer/dashboard/rating" className="nav-link text-white">
                Rating
              </Link>
            </li>
          </ul>
        </div>
        {/* Back Button at bottom */}
        <div className="mb-3 px-2">
          <Link to="/" className="btn btn-light w-100">
            Back
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow-1 p-4" style={{ backgroundColor: '#ffefd5' }}>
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