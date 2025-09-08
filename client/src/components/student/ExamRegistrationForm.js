import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const ExamRegistrationForm = () => {
  const { id } = useParams(); // exam id
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  
  const [exam, setExam] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    studentId: '',
    contactNumber: '',
    emergencyContact: '',
    address: '',
    agreeToPolicies: false
  });
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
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
        
        // Pre-fill some form fields from user data
        setFormData(prevState => ({
          ...prevState,
          fullName: auth.user.fullName || '',
          email: auth.user.email || '',
          studentId: auth.user.studentId || ''
        }));
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching exam data:', error);
        setError('Failed to load exam data');
        setLoading(false);
      }
    };
    
    fetchData();
  }, [id, auth.token, auth.user]);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.agreeToPolicies) {
      return setError('You must agree to the exam policies');
    }
    
    setError('');
    setSuccess('');
    setSubmitting(true);
    
    try {
      await axios.post(
        'http://localhost:5000/api/registrations',
        {
          examId: id,
          formData
        },
        {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        }
      );
      
      setSuccess('Registration submitted successfully! It is now pending approval.');
      setTimeout(() => {
        navigate('/student/registrations');
      }, 3000);
    } catch (error) {
      console.error('Error submitting registration:', error);
      setError(error.response?.data?.message || 'Failed to submit registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };
  
  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  // Check if registration deadline has passed
  const isDeadlinePassed = new Date(exam.registrationDeadline) < new Date();
  
  return (
    <div>
      <h2 className="mb-4">Exam Registration</h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      {success && (
        <div className="alert alert-success" role="alert">
          {success}
        </div>
      )}
      
      <div className="card mb-4">
        <div className="card-header">
          <h5 className="mb-0">{exam.title}</h5>
        </div>
        <div className="card-body">
          <ul className="list-unstyled">
            <li><strong>Date:</strong> {new Date(exam.examDate).toLocaleString()}</li>
            <li><strong>Duration:</strong> {exam.duration} minutes</li>
            <li><strong>Venue:</strong> {exam.venue}</li>
            <li><strong>Registration Deadline:</strong> {new Date(exam.registrationDeadline).toLocaleString()}</li>
          </ul>
        </div>
      </div>
      
      {isDeadlinePassed ? (
        <div className="alert alert-warning">
          Registration deadline has passed for this exam.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Personal Information</h5>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="fullName" className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    readOnly
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    readOnly
                    required
                  />
                </div>
              </div>
              
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="studentId" className="form-label">Student ID</label>
                  <input
                    type="text"
                    className="form-control"
                    id="studentId"
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleChange}
                    readOnly
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="contactNumber" className="form-label">Contact Number</label>
                  <input
                    type="text"
                    className="form-control"
                    id="contactNumber"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              
              <div className="mb-3">
                <label htmlFor="emergencyContact" className="form-label">Emergency Contact</label>
                <input
                  type="text"
                  className="form-control"
                  id="emergencyContact"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="address" className="form-label">Current Address</label>
                <textarea
                  className="form-control"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  required
                ></textarea>
              </div>
              
              <div className="form-check mb-3">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="agreeToPolicies"
                  name="agreeToPolicies"
                  checked={formData.agreeToPolicies}
                  onChange={handleChange}
                  required
                />
                <label className="form-check-label" htmlFor="agreeToPolicies">
                  I agree to the examination policies and confirm that the information provided is accurate
                </label>
              </div>
            </div>
          </div>
          
          <div className="d-grid gap-2 d-md-flex justify-content-md-end mt-4">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => navigate('/student/exams')}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Registration'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ExamRegistrationForm;
