import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>Exam Management System</h5>
            <p className="text-muted">A comprehensive solution for educational institutions to manage examinations efficiently.</p>
          </div>
          <div className="col-md-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/login" className="text-light">Login</a></li>
              <li><a href="/register" className="text-light">Register</a></li>
              <li><a href="/help" className="text-light">Help</a></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5>Contact</h5>
            <ul className="list-unstyled">
              <li><i className="bi bi-envelope-fill me-2"></i> support@examsys.com</li>
              <li><i className="bi bi-telephone-fill me-2"></i> +1 (123) 456-7890</li>
            </ul>
          </div>
        </div>
        <hr className="mt-4" />
        <div className="text-center">
          <p className="mb-0">© {new Date().getFullYear()} Exam Management System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
