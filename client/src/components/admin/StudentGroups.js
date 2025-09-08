import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const StudentGroups = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { auth } = useContext(AuthContext);
  
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/student-groups', {
          headers: {
            Authorization: `Bearer ${auth.token}`
          }
        });
        setGroups(res.data.groups || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching student groups:', error);
        setError('Failed to load student groups');
        setLoading(false);
      }
    };
    
    fetchGroups();
  }, [auth.token]);
  
  const handleDeleteGroup = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student group?')) {
      return;
    }
    
    try {
      await axios.delete(`http://localhost:5000/api/student-groups/${id}`, {
        headers: {
          Authorization: `Bearer ${auth.token}`
        }
      });
      
      // Update groups list
      setGroups(groups.filter(group => group._id !== id));
    } catch (error) {
      console.error('Error deleting student group:', error);
      setError('Failed to delete student group');
    }
  };
  
  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border" role="status"></div></div>;
  }
  
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Student Groups</h2>
        <Link to="/admin/student-groups/create" className="btn btn-primary">Create New Group</Link>
      </div>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      {groups.length === 0 ? (
        <div className="alert alert-info">No student groups found. Click the button above to create one.</div>
      ) : (
        <div className="row">
          {groups.map(group => (
            <div className="col-md-6 mb-4" key={group._id}>
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">{group.name}</h5>
                  <button 
                    onClick={() => handleDeleteGroup(group._id)}
                    className="btn btn-sm btn-outline-danger"
                  >
                    Delete
                  </button>
                </div>
                <div className="card-body">
                  <p>{group.description || 'No description available'}</p>
                  <p>
                    <strong>Students: </strong>
                    {group.students?.length || 0}
                  </p>
                  <p>
                    <strong>Created by: </strong>
                    {group.createdBy?.fullName || 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentGroups;
