import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const AvailableExams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { auth } = useContext(AuthContext);
  
  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/exams/student', {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        });
        setExams(res.data.exams || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching available exams:', error);
        setError('Failed to load exams data');
        setLoading(false);
      }
    };
    
    fetchExams();
  }, [auth.token]);
  
  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  return (
    <div>
      <h2 className="mb-4">Available Exams</h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      {exams.length === 0 ? (
        <div className="alert alert-info">No exams available for registration at this time.</div>
      ) : (
        <div className="row">
          {exams.map(exam => (
            <div className="col-md-6 mb-4" key={exam._id}>
              <div className="card h-100">
                <div className="card-header">
                  <h5 className="mb-0">{exam.title}</h5>
                </div>
                <div className="card-body">
                  <p>{exam.description}</p>
                  <ul className="list-unstyled">
                    <li><strong>Date:</strong> {new Date(exam.examDate).toLocaleString()}</li>
                    <li><strong>Duration:</strong> {exam.duration} minutes</li>
                    <li><strong>Venue:</strong> {exam.venue}</li>
                    <li><strong>Registration Deadline:</strong> {new Date(exam.registrationDeadline).toLocaleString()}</li>
                  </ul>
                  
                  <div className="mt-3">
                    {new Date(exam.registrationDeadline) < new Date() ? (
                      <span className="text-danger">Registration deadline has passed</span>
                    ) : exam.registrationStatus === 'pending' ? (
                      <span className="text-warning">Registration pending approval</span>
                    ) : exam.registrationStatus === 'approved' ? (
                      <span className="text-success">Registration approved</span>
                    ) : exam.registrationStatus === 'rejected' ? (
                      <span className="text-danger">Registration rejected</span>
                    ) : (
                      <Link to={`/student/exams/${exam._id}/register`} className="btn btn-primary">
                        Register
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AvailableExams;
