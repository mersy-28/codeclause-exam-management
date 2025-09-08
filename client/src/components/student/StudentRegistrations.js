import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const StudentRegistrations = () => {
  const { auth } = useContext(AuthContext);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const response = await axios.get(
          'http://localhost:5000/api/registrations/student',
          {
            headers: {
              Authorization: `Bearer ${auth.token}`
            }
          }
        );
        
        setRegistrations(response.data.registrations);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching registrations:', err);
        setError('Failed to load your registrations. Please try again later.');
        setLoading(false);
      }
    };
    
    fetchRegistrations();
  }, [auth.token]);
  
  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="badge bg-warning">Pending</span>;
      case 'approved':
        return <span className="badge bg-success">Approved</span>;
      case 'rejected':
        return <span className="badge bg-danger">Rejected</span>;
      default:
        return <span className="badge bg-secondary">Unknown</span>;
    }
  };
  
  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Exam Registrations</h2>
        <Link to="/student/exams" className="btn btn-primary">Register for New Exam</Link>
      </div>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      {registrations.length === 0 ? (
        <div className="alert alert-info">
          You haven't registered for any exams yet.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>Exam</th>
                <th>Date</th>
                <th>Venue</th>
                <th>Registration Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map(registration => (
                <tr key={registration._id}>
                  <td>{registration.exam.title}</td>
                  <td>{new Date(registration.exam.examDate).toLocaleDateString()}</td>
                  <td>{registration.exam.venue}</td>
                  <td>{new Date(registration.createdAt).toLocaleDateString()}</td>
                  <td>{getStatusBadge(registration.status)}</td>
                  <td>
                    {registration.status === 'approved' && (
                      <Link 
                        to={`/student/hall-ticket/${registration._id}`} 
                        className="btn btn-sm btn-outline-primary"
                      >
                        Hall Ticket
                      </Link>
                    )}
                    {registration.status === 'rejected' && (
                      <div className="small text-muted">
                        Reason: {registration.rejectionReason || 'Not specified'}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentRegistrations;
