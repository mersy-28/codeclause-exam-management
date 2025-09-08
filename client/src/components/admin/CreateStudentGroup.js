import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const CreateStudentGroup = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    students: []
  });
  
  const [availableStudents, setAvailableStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [error, setError] = useState('');
  
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const { name, description, students } = formData;
  
  // Fetch available students when component mounts
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/students', {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        });
        setAvailableStudents(res.data.students || []);
        setLoadingStudents(false);
      } catch (error) {
        console.error('Error fetching students:', error);
        setLoadingStudents(false);
      }
    };
    
    fetchStudents();
  }, [auth.token]);
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleStudentSelect = (e) => {
    const selectedOptions = Array.from(
      e.target.selectedOptions,
      option => option.value
    );
    
    setFormData({
      ...formData,
      students: selectedOptions
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await axios.post(
        'http://localhost:5000/api/student-groups',
        formData,
        {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        }
      );
      
      navigate('/admin/student-groups');
    } catch (error) {
      console.error('Error creating student group:', error);
      setError(error.response?.data?.message || 'Error creating student group. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div>
      <h2 className="mb-4">Create New Student Group</h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Group Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            value={description}
            onChange={handleChange}
            rows="3"
          ></textarea>
        </div>
        
        <div className="mb-3">
          <label htmlFor="students" className="form-label">Select Students</label>
          {loadingStudents ? (
            <div className="spinner-border spinner-border-sm" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          ) : (
            <select
              multiple
              className="form-select"
              id="students"
              name="students"
              onChange={handleStudentSelect}
              size="10"
            >
              {availableStudents.map(student => (
                <option key={student._id} value={student._id}>
                  {student.fullName} ({student.studentId}) - {student.email}
                </option>
              ))}
            </select>
          )}
          <small className="form-text text-muted">
            Hold Ctrl (or Cmd on Mac) to select multiple students
          </small>
        </div>
        
        <div className="d-grid gap-2 d-md-flex justify-content-md-end">
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={() => navigate('/admin/student-groups')}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Group'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateStudentGroup;
