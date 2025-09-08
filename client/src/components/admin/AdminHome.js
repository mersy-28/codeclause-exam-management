import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const AdminHome = () => {
  const [stats, setStats] = useState({
    totalExams: 0,
    totalStudents: 0,
    pendingRegistrations: 0,
    upcomingExams: 0
  });
  
  const [loading, setLoading] = useState(true);
  const { auth } = useContext(AuthContext);
  
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // In a real app, you would fetch this data from your API
        // For now, we're just simulating with some placeholder values
        setStats({
          totalExams: 5,
          totalStudents: 25,
          pendingRegistrations: 12,
          upcomingExams: 3
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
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
      <h2 className="mb-4">Admin Dashboard</h2>
      
      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-primary">
            <div className="card-body">
              <h5 className="card-title">Total Exams</h5>
              <p className="card-text display-4">{stats.totalExams}</p>
              <Link to="/admin/exams" className="text-white">View all exams</Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-success">
            <div className="card-body">
              <h5 className="card-title">Total Students</h5>
              <p className="card-text display-4">{stats.totalStudents}</p>
              <Link to="/admin/students" className="text-white">View all students</Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-warning">
            <div className="card-body">
              <h5 className="card-title">Pending Registrations</h5>
              <p className="card-text display-4">{stats.pendingRegistrations}</p>
              <Link to="/admin/exams" className="text-white">Review registrations</Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-info">
            <div className="card-body">
              <h5 className="card-title">Upcoming Exams</h5>
              <p className="card-text display-4">{stats.upcomingExams}</p>
              <Link to="/admin/exams" className="text-white">View upcoming exams</Link>
            </div>
          </div>
        </div>
      </div>
      
      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              Quick Actions
            </div>
            <div className="card-body">
              <div className="list-group">
                <Link to="/admin/exams/create" className="list-group-item list-group-item-action">
                  Create New Exam
                </Link>
                <Link to="/admin/students/add" className="list-group-item list-group-item-action">
                  Add New Student
                </Link>
                <Link to="/admin/student-groups/create" className="list-group-item list-group-item-action">
                  Create New Student Group
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              Recent Activity
            </div>
            <div className="card-body">
              <ul className="list-group">
                <li className="list-group-item">
                  <small className="text-muted">Today</small>
                  <p className="mb-0">New exam registration submitted</p>
                </li>
                <li className="list-group-item">
                  <small className="text-muted">Yesterday</small>
                  <p className="mb-0">Added 3 students to Math Group</p>
                </li>
                <li className="list-group-item">
                  <small className="text-muted">3 days ago</small>
                  <p className="mb-0">Created new exam: Final Assessment</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
