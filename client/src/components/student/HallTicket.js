import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const HallTicket = () => {
  const { id } = useParams(); // registration id
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [hallTicket, setHallTicket] = useState(null);
  const [downloading, setDownloading] = useState(false);
  
  useEffect(() => {
    const fetchHallTicket = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/hall-tickets/registration/${id}`,
          {
            headers: {
              Authorization: `Bearer ${auth.token}`
            }
          }
        );
        
        setHallTicket(response.data.hallTicket);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching hall ticket:', err);
        setError(err.response?.data?.message || 'Failed to load hall ticket data');
        setLoading(false);
      }
    };
    
    fetchHallTicket();
  }, [id, auth.token]);
  
  const handleDownload = async () => {
    setDownloading(true);
    try {
      const response = await axios.get(
        `http://localhost:5000/api/hall-tickets/download/${hallTicket._id}`,
        {
          headers: {
            Authorization: `Bearer ${auth.token}`
          },
          responseType: 'blob'
        }
      );
      
      // Create a download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `hall-ticket-${hallTicket.registrationNumber}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error('Error downloading hall ticket:', err);
      setError('Failed to download hall ticket. Please try again.');
    } finally {
      setDownloading(false);
    }
  };
  
  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  if (error) {
    return (
      <div className="alert alert-danger mt-4" role="alert">
        <h4 className="alert-heading">Error!</h4>
        <p>{error}</p>
        <hr />
        <button className="btn btn-secondary" onClick={() => navigate('/student/registrations')}>
          Back to Registrations
        </button>
      </div>
    );
  }
  
  if (!hallTicket) {
    return (
      <div className="alert alert-warning mt-4" role="alert">
        <h4 className="alert-heading">Hall Ticket Not Available</h4>
        <p>Hall ticket for this exam registration is not available yet. It might be in processing or your registration is still pending approval.</p>
        <hr />
        <button className="btn btn-secondary" onClick={() => navigate('/student/registrations')}>
          Back to Registrations
        </button>
      </div>
    );
  }
  
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Exam Hall Ticket</h2>
        <div>
          <button 
            className="btn btn-secondary me-2" 
            onClick={() => navigate('/student/registrations')}
          >
            Back
          </button>
          <button 
            className="btn btn-primary"
            onClick={handleDownload}
            disabled={downloading}
          >
            {downloading ? 'Downloading...' : 'Download PDF'}
          </button>
        </div>
      </div>
      
      <div className="card">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Hall Ticket</h4>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-8">
              <h5 className="card-title">{hallTicket.exam.title}</h5>
              <h6 className="card-subtitle mb-3 text-muted">Registration Number: {hallTicket.registrationNumber}</h6>
            </div>
            <div className="col-md-4 text-end">
              {hallTicket.studentPhoto && (
                <img 
                  src={hallTicket.studentPhoto} 
                  alt="Student" 
                  className="img-thumbnail" 
                  style={{ maxHeight: '120px' }} 
                />
              )}
            </div>
          </div>
          
          <hr />
          
          <div className="row mb-4">
            <div className="col-md-6">
              <p><strong>Student Name:</strong> {hallTicket.student.fullName}</p>
              <p><strong>Student ID:</strong> {hallTicket.student.studentId}</p>
              <p><strong>Email:</strong> {hallTicket.student.email}</p>
            </div>
            <div className="col-md-6">
              <p><strong>Exam Date:</strong> {new Date(hallTicket.exam.examDate).toLocaleString()}</p>
              <p><strong>Duration:</strong> {hallTicket.exam.duration} minutes</p>
              <p><strong>Venue:</strong> {hallTicket.exam.venue}</p>
              <p><strong>Room Number:</strong> {hallTicket.roomNumber || 'To be assigned'}</p>
              <p><strong>Seat Number:</strong> {hallTicket.seatNumber || 'To be assigned'}</p>
            </div>
          </div>
          
          <div className="alert alert-info">
            <h6 className="alert-heading">Instructions:</h6>
            <ul className="mb-0">
              <li>Please arrive 30 minutes before the exam starts</li>
              <li>Bring a valid photo ID along with this hall ticket</li>
              <li>No electronic devices are allowed in the examination hall</li>
              <li>Read all exam instructions carefully before starting</li>
            </ul>
          </div>
          
          <div className="mt-4">
            <p className="small text-muted">Hall Ticket Generated on: {new Date(hallTicket.createdAt).toLocaleString()}</p>
            <p className="small text-muted">Verification Code: {hallTicket.verificationCode}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HallTicket;
