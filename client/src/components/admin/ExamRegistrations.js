import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const ExamRegistrations = () => {
  const { id } = useParams(); // exam id
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  
  const [registrations, setRegistrations] = useState([]);
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch exam details
        const examRes = await axios.get(`http://localhost:5000/api/exams/${id}`, {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        });
        
        setExam(examRes.data.exam);
        
        // Fetch registrations for this exam
        const regRes = await axios.get(`http://localhost:5000/api/registrations/exam/${id}`, {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        });
        
        setRegistrations(regRes.data.registrations || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching registrations:', error);
        setError('Failed to load registrations data');
        setLoading(false);
      }
    };
    
    fetchData();
  }, [id, auth.token]);
  
  const handleReviewRegistration = async (registrationId, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/registrations/${registrationId}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        }
      );
      
      // Update the registrations list
      setRegistrations(
        registrations.map(reg => 
          reg._id === registrationId ? { ...reg, status } : reg
        )
      );
    } catch (error) {
      console.error('Error reviewing registration:', error);
      setError('Failed to update registration status');
    }
  };
  
  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  return (
    <div>
      <div className="mb-4">
        <button 
          className="btn btn-outline-secondary mb-3"
          onClick={() => navigate('/admin/exams')}
        >
          &larr; Back to Exams
        </button>
        
        {exam && (
          <div>
            <h2>{exam.title} - Registrations</h2>
            <p className="text-muted">
              Exam Date: {new Date(exam.examDate).toLocaleDateString()} | 
              Venue: {exam.venue}
            </p>
          </div>
        )}
      </div>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      {registrations.length === 0 ? (
        <div className="alert alert-info">No registrations found for this exam.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>Student</th>
                <th>Submission Date</th>
                <th>Status</th>
                <th>Hall Ticket</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map(reg => (
                <tr key={reg._id}>
                  <td>
                    {reg.student.fullName}<br />
                    <small className="text-muted">ID: {reg.student.studentId}</small>
                  </td>
                  <td>{new Date(reg.submittedAt).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge ${
                      reg.status === 'approved' ? 'bg-success' : 
                      reg.status === 'rejected' ? 'bg-danger' : 
                      'bg-warning'
                    }`}>
                      {reg.status}
                    </span>
                  </td>
                  <td>
                    {reg.hallTicketGenerated ? (
                      <span className="text-success">Generated</span>
                    ) : (
                      <span className="text-muted">Not Generated</span>
                    )}
                  </td>
                  <td>
                    {reg.status === 'pending' && (
                      <div className="btn-group btn-group-sm">
                        <button 
                          onClick={() => handleReviewRegistration(reg._id, 'approved')}
                          className="btn btn-outline-success"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => handleReviewRegistration(reg._id, 'rejected')}
                          className="btn btn-outline-danger"
                        >
                          Reject
                        </button>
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

export default ExamRegistrations;
