import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const ExamsList = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const { auth } = useContext(AuthContext);
  
  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/exams/all', {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        });
        setExams(res.data.exams || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching exams:', error);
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
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Exams Management</h2>
        <Link to="/admin/exams/create" className="btn btn-primary">Create New Exam</Link>
      </div>
      
      {exams.length === 0 ? (
        <div className="alert alert-info">No exams found. Click the button above to create one.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>Title</th>
                <th>Date</th>
                <th>Venue</th>
                <th>Registration Deadline</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {exams.map(exam => (
                <tr key={exam._id}>
                  <td>{exam.title}</td>
                  <td>{new Date(exam.examDate).toLocaleDateString()}</td>
                  <td>{exam.venue}</td>
                  <td>{new Date(exam.registrationDeadline).toLocaleDateString()}</td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <Link to={`/admin/exams/edit/${exam._id}`} className="btn btn-outline-primary">
                        Edit
                      </Link>
                      <Link to={`/admin/exams/${exam._id}/registrations`} className="btn btn-outline-info">
                        Registrations
                      </Link>
                    </div>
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

export default ExamsList;
