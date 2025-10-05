import React, { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import your components here
import Monitoring from './Monitoring';
import Rating from './Rating';

const StudentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex min-vh-100" style={{ backgroundColor: '#ffefd5' }}>
      {/* Sidebar */}
      <nav
        className={`p-3 transition-all d-flex flex-column justify-content-between`}
        style={{
          width: sidebarOpen ? '20%' : '15%',
          minHeight: '100vh',
          backgroundColor: '#ffefd5',
        }}
      >
        {/* Top part of sidebar */}
        <div>
          <button
            className="btn btn-light mb-3"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? '<<' : '>>'}
          </button>
          <ul className="nav flex-column">
            <li className="nav-item">
              <Link to="/student/dashboard/monitoring" className="nav-link text-dark">
                Monitoring
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/student/dashboard/rating" className="nav-link text-dark">
                Rating
              </Link>
            </li>
          </ul>
        </div>

        {/* Bottom Back Button */}
        <div className="mt-auto mb-3">
          <Link
            to="/"
            className="btn btn-outline-dark w-100"
            style={{ borderColor: '#b0c4de' }}
          >
            Back to Welcome
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main
        className="flex-grow-1 p-4"
        style={{ backgroundColor: '#b0c4de' }}
      >
        <Routes>
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="rating" element={<Rating />} />
        </Routes>
      </main>
    </div>
  );
};

export default StudentDashboard;