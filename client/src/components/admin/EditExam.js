import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const EditExam = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    examDate: '',
    duration: '',
    venue: '',
    registrationDeadline: '',
    eligibleGroups: []
  });
  
  const [studentGroups, setStudentGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  const [error, setError] = useState('');
  
  const { 
    title, description, examDate, 
    duration, venue, registrationDeadline, eligibleGroups 
  } = formData;
  
  // Fetch exam details and student groups when component mounts
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch exam details
        const examRes = await axios.get(`http://localhost:5000/api/exams/${id}`, {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        });
        
        const exam = examRes.data.exam;
        
        // Format dates for datetime-local inputs
        const formatDate = (dateString) => {
          const date = new Date(dateString);
          return date.toISOString().slice(0, 16);
        };
        
        setFormData({
          title: exam.title,
          description: exam.description,
          examDate: formatDate(exam.examDate),
          duration: exam.duration,
          venue: exam.venue,
          registrationDeadline: formatDate(exam.registrationDeadline),
          eligibleGroups: exam.eligibleGroups.map(group => group._id)
        });
        
        // Fetch student groups
        const groupsRes = await axios.get('http://localhost:5000/api/student-groups', {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        });
        
        setStudentGroups(groupsRes.data.groups || []);
        setFetchingData(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to load exam data');
        setFetchingData(false);
      }
    };
    
    fetchData();
  }, [id, auth.token]);
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleGroupSelect = (e) => {
    const selectedOptions = Array.from(
      e.target.selectedOptions,
      option => option.value
    );
    
    setFormData({
      ...formData,
      eligibleGroups: selectedOptions
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await axios.put(
        `http://localhost:5000/api/exams/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        }
      );
      
      navigate('/admin/exams');
    } catch (error) {
      console.error('Error updating exam:', error);
      setError(error.response?.data?.message || 'Error updating exam. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  if (fetchingData) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  return (
    <div>
      <h2 className="mb-4">Edit Exam</h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Exam Title</label>
          <input
            type="text"
            className="form-control"
            id="title"
            name="title"
            value={title}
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
            required
          ></textarea>
        </div>
        
        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="examDate" className="form-label">Exam Date & Time</label>
            <input
              type="datetime-local"
              className="form-control"
              id="examDate"
              name="examDate"
              value={examDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="col-md-6 mb-3">
            <label htmlFor="duration" className="form-label">Duration (minutes)</label>
            <input
              type="number"
              className="form-control"
              id="duration"
              name="duration"
              value={duration}
              onChange={handleChange}
              required
              min="1"
            />
          </div>
        </div>
        
        <div className="mb-3">
          <label htmlFor="venue" className="form-label">Venue</label>
          <input
            type="text"
            className="form-control"
            id="venue"
            name="venue"
            value={venue}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="mb-3">
          <label htmlFor="registrationDeadline" className="form-label">Registration Deadline</label>
          <input
            type="datetime-local"
            className="form-control"
            id="registrationDeadline"
            name="registrationDeadline"
            value={registrationDeadline}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="mb-3">
          <label htmlFor="eligibleGroups" className="form-label">Eligible Student Groups</label>
          <select
            multiple
            className="form-select"
            id="eligibleGroups"
            name="eligibleGroups"
            onChange={handleGroupSelect}
            size="5"
            value={eligibleGroups}
          >
            {studentGroups.map(group => (
              <option key={group._id} value={group._id}>
                {group.name} ({group.students?.length || 0} students)
              </option>
            ))}
          </select>
          <small className="form-text text-muted">
            Hold Ctrl (or Cmd on Mac) to select multiple groups
          </small>
        </div>
        
        <div className="d-grid gap-2 d-md-flex justify-content-md-end">
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={() => navigate('/admin/exams')}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditExam;
