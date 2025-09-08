import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const HallTickets = () => {
  const { auth } = useContext(AuthContext);
  const [hallTickets, setHallTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    const fetchHallTickets = async () => {
      try {
        const response = await axios.get(
          'http://localhost:5000/api/hall-tickets/student',
          {
            headers: {
              Authorization: `Bearer ${auth.token}`
            }
          }
        );
        
        setHallTickets(response.data.hallTickets);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching hall tickets:', err);
        setError('Failed to load your hall tickets. Please try again later.');
        setLoading(false);
      }
    };
    
    fetchHallTickets();
  }, [auth.token]);
  
  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  return (
    <div>
      <h2 className="mb-4">My Hall Tickets</h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      {hallTickets.length === 0 ? (
        <div className="alert alert-info">
          You don't have any hall tickets yet. Once your exam registration is approved, you will be able to download your hall ticket here.
        </div>
      ) : (
        <div className="row">
          {hallTickets.map(ticket => (
            <div className="col-md-6 mb-4" key={ticket._id}>
              <div className="card">
                <div className="card-header bg-primary text-white">
                  <h5 className="mb-0">{ticket.exam.title}</h5>
                </div>
                <div className="card-body">
                  <h6 className="card-subtitle mb-3 text-muted">Registration #: {ticket.registrationNumber}</h6>
                  <p><strong>Exam Date:</strong> {new Date(ticket.exam.examDate).toLocaleDateString()}</p>
                  <p><strong>Exam Time:</strong> {new Date(ticket.exam.examDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                  <p><strong>Venue:</strong> {ticket.exam.venue}</p>
                  <p><strong>Room:</strong> {ticket.roomNumber || 'To be assigned'}</p>
                  <p><strong>Seat:</strong> {ticket.seatNumber || 'To be assigned'}</p>
                  <div className="d-grid gap-2">
                    <Link to={`/student/hall-ticket/${ticket.registration}`} className="btn btn-primary">
                      View Hall Ticket
                    </Link>
                  </div>
                </div>
                <div className="card-footer text-muted">
                  Generated on: {new Date(ticket.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HallTickets;
