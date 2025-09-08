import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';

const StudentHome = () => {
  const [dashboardData, setDashboardData] = useState({
    upcomingExams: [],
    pendingRegistrations: 0,
    approvedRegistrations: 0,
    hallTickets: 0
  });
  
  const [loading, setLoading] = useState(true);
  const { auth } = useContext(AuthContext);
  
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // In a real app, you would fetch this data from your API
        // For now, we're just simulating with some placeholder data
        setDashboardData({
          upcomingExams: [
            { id: 1, title: 'Midterm Exam', date: '2025-10-15', venue: 'Hall A' },
            { id: 2, title: 'Final Assessment', date: '2025-11-30', venue: 'Main Auditorium' }
          ],
          pendingRegistrations: 1,
          approvedRegistrations: 2,
          hallTickets: 2
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching student dashboard data:', error);
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);
  
  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  return (
    <div>
      <h2 className="mb-4">Student Dashboard</h2>
      
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card bg-light">
            <div className="card-body">
              <h5 className="card-title">Pending Registrations</h5>
              <p className="card-text display-4">{dashboardData.pendingRegistrations}</p>
              <Link to="/student/registrations" className="btn btn-primary">View Registrations</Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card bg-light">
            <div className="card-body">
              <h5 className="card-title">Approved Registrations</h5>
              <p className="card-text display-4">{dashboardData.approvedRegistrations}</p>
              <Link to="/student/registrations" className="btn btn-primary">View Registrations</Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card bg-light">
            <div className="card-body">
              <h5 className="card-title">Hall Tickets</h5>
              <p className="card-text display-4">{dashboardData.hallTickets}</p>
              <Link to="/student/hall-tickets" className="btn btn-primary">View Hall Tickets</Link>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card mt-4">
        <div className="card-header">
          Upcoming Exams
        </div>
        <div className="card-body">
          {dashboardData.upcomingExams.length > 0 ? (
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Exam Title</th>
                    <th>Date</th>
                    <th>Venue</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.upcomingExams.map(exam => (
                    <tr key={exam.id}>
                      <td>{exam.title}</td>
                      <td>{new Date(exam.date).toLocaleDateString()}</td>
                      <td>{exam.venue}</td>
                      <td>
                        <Link to={`/student/exams/${exam.id}/register`} className="btn btn-sm btn-outline-primary">
                          Register
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center">No upcoming exams available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentHome;
