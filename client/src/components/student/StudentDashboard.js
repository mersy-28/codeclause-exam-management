import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

// Student components
import StudentHome from './StudentHome';
import AvailableExams from './AvailableExams';
import ExamRegistrationForm from './ExamRegistrationForm';
import StudentRegistrations from './StudentRegistrations';
import HallTickets from './HallTickets';
import HallTicket from './HallTicket';

const StudentDashboard = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-3">
          <div className="list-group mb-4">
            <Link to="/student/dashboard" className="list-group-item list-group-item-action">
              Dashboard
            </Link>
            <Link to="/student/exams" className="list-group-item list-group-item-action">
              Available Exams
            </Link>
            <Link to="/student/registrations" className="list-group-item list-group-item-action">
              My Registrations
            </Link>
            <Link to="/student/hall-tickets" className="list-group-item list-group-item-action">
              Hall Tickets
            </Link>
          </div>
        </div>
        <div className="col-md-9">
          <Routes>
            <Route path="/dashboard" element={<StudentHome />} />
            <Route path="/exams" element={<AvailableExams />} />
            <Route path="/exams/:id/register" element={<ExamRegistrationForm />} />
            <Route path="/registrations" element={<StudentRegistrations />} />
            <Route path="/hall-tickets" element={<HallTickets />} />
            <Route path="/hall-ticket/:id" element={<HallTicket />} />
            <Route path="*" element={<StudentHome />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
