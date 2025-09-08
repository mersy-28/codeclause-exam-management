import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container text-center mt-5">
      <div className="row">
        <div className="col-md-6 offset-md-3">
          <h1 className="display-4">404</h1>
          <p className="lead">Page Not Found</p>
          <p>The page you are looking for does not exist.</p>
          <Link to="/" className="btn btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
