import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

// Admin components
import AdminHome from './AdminHome';
import ExamsList from './ExamsList';
import CreateExam from './CreateExam';
import EditExam from './EditExam';
import StudentsList from './StudentsList';
import AddStudent from './AddStudent';
import StudentGroups from './StudentGroups';
import CreateStudentGroup from './CreateStudentGroup';
import ExamRegistrations from './ExamRegistrations';

const AdminDashboard = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-3">
          <div className="list-group mb-4">
            <Link to="/admin/dashboard" className="list-group-item list-group-item-action">
              Dashboard
            </Link>
            <Link to="/admin/exams" className="list-group-item list-group-item-action">
              Manage Exams
            </Link>
            <Link to="/admin/students" className="list-group-item list-group-item-action">
              Manage Students
            </Link>
            <Link to="/admin/student-groups" className="list-group-item list-group-item-action">
              Student Groups
            </Link>
          </div>
        </div>
        <div className="col-md-9">
          <Routes>
            <Route path="/dashboard" element={<AdminHome />} />
            <Route path="/exams" element={<ExamsList />} />
            <Route path="/exams/create" element={<CreateExam />} />
            <Route path="/exams/edit/:id" element={<EditExam />} />
            <Route path="/exams/:id/registrations" element={<ExamRegistrations />} />
            <Route path="/students" element={<StudentsList />} />
            <Route path="/students/add" element={<AddStudent />} />
            <Route path="/student-groups" element={<StudentGroups />} />
            <Route path="/student-groups/create" element={<CreateStudentGroup />} />
            <Route path="*" element={<AdminHome />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
