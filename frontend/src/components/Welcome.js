import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Carousel } from 'react-bootstrap';

const Welcome = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Helper function for slide background styles
  const slideBgStyle = (imageUrl) => ({
    height: '400px', // set height as needed
    backgroundImage: `url(${imageUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  });

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: '#ffefd5', color: 'black' }}>
      
      {/* Header with Logo, Navigation, and Login/Register at Top Right */}
      <header className="py-2" style={{ backgroundColor: '#b0c4de' }}>
        {/* Container for Header Content */}
        <div className="container">
          {/* Row for Logo, Title, Navigation, and Buttons */}
          <div className="row align-items-center">
            {/* Logo */}
            <div className="col-md-3 d-flex align-items-center">
              <img 
                src="/images/luct-logo.png" 
                alt="LUCT Logo" 
                className="img-fluid" 
                style={{ height: '50px' }}
              />
            </div>
            {/* Title and Subtitle */}
            <div className="col-md-6">
              <h4 className="mb-0">LUCT Reporting System</h4>
              <small className="text-muted">Faculty of Information Communication Technology</small>
            </div>
            {/* Navigation links: About, Contact, Login, Register */}
            <div className="col-md-3 d-flex justify-content-end align-items-center">
              {/* Navigation Links */}
              <nav className="me-3">
                <Link to="/about" className="text-black me-3" style={{ textDecoration: 'none' }}>About</Link>
                <Link to="/contact" className="text-black" style={{ textDecoration: 'none' }}>Contact</Link>
              </nav>
              {/* Login and Register Buttons */}
              <Link to="/login" className="btn btn-outline-dark me-2" style={{ backgroundColor: '#b0c4de', color: 'black' }}>Login</Link>
              <Link to="/register" className="btn btn-dark" style={{ backgroundColor: '#ffefd5', color: 'black' }}>Register</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Banner with Carousel and Clock */}
      <section className="bg-banner py-5 position-relative" style={{ backgroundColor: '#ffefd5' }}>
        <div className="container text-center" style={{ color: 'black' }}>
          <h1 className="display-4 fw-bold mb-4">Welcome to LUCT Reporting System</h1>
          <p className="lead mb-0">Empowering Education with Real-Time Insights</p>
      
          <div className="mt-3">
            <input type="text" placeholder="Search courses, reports..." className="form-control w-50 mx-auto mb-3" />
            <button className="btn btn-dark">Search</button>
          </div>
          <div className="mt-3">
            <h6>Current Time: {currentTime.toLocaleTimeString('en-ZA', { timeZone: 'Africa/Johannesburg' })}</h6>
          </div>
        </div>
        {/* Carousel with background images */}
        <Carousel className="w-75 mx-auto mt-4" indicators={false} controls={true}>
          <Carousel.Item>
            <div style={slideBgStyle('/images/team-collaboration.jpg')}>
              {/* Optional overlay content */}
              {/* <Carousel.Caption><h3>Join Our Team</h3><p>Contribute to innovative teaching at LUCT.</p></Carousel.Caption> */}
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div style={slideBgStyle('/images/report-document.jpg')}>
              {/* Optional overlay content */}
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div style={slideBgStyle('/images/rating-stars.jpg')}>
              {/* Optional overlay content */}
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div style={slideBgStyle('/images/src.png')}>
              {/* Optional overlay content */}
            </div>
          </Carousel.Item>
        </Carousel>
      </section>

      {/* Subsections Grid */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center">
            {/* Section 1: Join the LUCT Team */}
            <div className="col-md-3 mb-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: '#b0c4de' }}>
                <img 
                  src="/images/tem.jpeg" 
                  className="card-img-top" 
                  alt="Join Team" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Join the LUCT Team</h5>
                  <p className="card-text">Become part of our faculty and innovate teaching.</p>
                  <Link to="/register" className="btn btn-dark">Join Now</Link>
                </div>
              </div>
            </div>

            {/* Section 2: Submit Lecture Reports */}
            <div className="col-md-3 mb-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: '#b0c4de' }}>
                <img 
                  src="/images/rep.jpeg" 
                  className="card-img-top" 
                  alt="Submit Reports" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Submit Lecture Reports</h5>
                  <p className="card-text">Track attendance, topics, and outcomes.</p>
                  <Link to="/lecturer/reports" className="btn btn-dark">Start Reporting</Link>
                </div>
              </div>
            </div>

            {/* Section 3: Monitor Progress */}
            <div className="col-md-3 mb-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: '#b0c4de' }}>
                <img 
                  src="/images/monitor.jpeg" 
                  className="card-img-top" 
                  alt="Monitor Progress" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Monitor Progress</h5>
                  <p className="card-text">Access real-time monitoring data.</p>
                  <Link to="/prl/monitoring" className="btn btn-dark">View Dashboard</Link>
                </div>
              </div>
            </div>

            {/* Section 4: Use Rating System */}
            <div className="col-md-3 mb-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: '#b0c4de' }}>
                <img 
                  src="/images/rat.jpeg" 
                  className="card-img-top" 
                  alt="Use Rating System" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Use Rating System</h5>
                  <p className="card-text">Rate lectures and improve quality.</p>
                  <Link to="/student/rating" className="btn btn-dark">Rate Now</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Login/Register Buttons at Bottom */}
      <section className="py-4 bg-white text-center border-top">
        <div className="container">
          <Link to="/login" className="btn btn-custom btn-lg me-3">Login</Link>
          <Link to="/register" className="btn btn-outline-light btn-lg">Register</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-custom py-3 mt-auto" style={{ backgroundColor: '#b0c4de', color: 'black' }}>
        <div className="container text-center">
          <p className="mb-0">&copy; {new Date().getFullYear()} LUCT Reporting System. All rights reserved.</p>
          <p className="mb-0">
            <Link to="/privacy" className="text-black me-3" style={{ textDecoration: 'none' }}>Privacy Policy</Link>
            <Link to="/terms" className="text-black" style={{ textDecoration: 'none' }}>Terms of Service</Link>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;