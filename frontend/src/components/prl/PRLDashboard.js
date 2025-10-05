import React, { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Courses from './Courses';
import Reports from './Reports';
import Monitoring from './Monitoring';
import Rating from './Rating';
import Classes from './Classes';

const PRLDashboard = () => {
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
            <li className="nav-item mb-2">
              <Link to="/prl/dashboard/courses" className="nav-link text-white">
                Courses
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/prl/dashboard/reports" className="nav-link text-white">
                Reports
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/prl/dashboard/monitoring" className="nav-link text-white">
                Monitoring
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/prl/dashboard/rating" className="nav-link text-white">
                Rating
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/prl/dashboard/classes" className="nav-link text-white">
                Classes
              </Link>
            </li>
          </ul>
        </div>
        {/* Bottom Back Button */}
        <div className="mb-3 px-2">
          <Link to="/" className="btn btn-light w-100">
            Back
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow-1 p-4" style={{ backgroundColor: '#ffefd5' }}>
        <Routes>
          <Route path="courses" element={<Courses />} />
          <Route path="reports" element={<Reports />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="rating" element={<Rating />} />
          <Route path="classes" element={<Classes />} />
        </Routes>
      </main>
    </div>
  );
};

export default PRLDashboard;