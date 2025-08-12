import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/users`);
      setUsers(response.data.users);
      setError(null);
    } catch (err) {
      setError('Failed to fetch users: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  // Load users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      age: ''
    });
    setEditingUser(null);
  };

  // Open modal for creating new user
  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  // Open modal for editing user
  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      age: user.age || ''
    });
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  // Create new user
  const createUser = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_BASE_URL}/users`, formData);
      setSuccess('User created successfully!');
      setUsers(prev => [response.data.user, ...prev]);
      closeModal();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to create user: ' + (err.response?.data?.error || err.message));
      setTimeout(() => setError(null), 5000);
    }
  };

  // Update user
  const updateUser = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`${API_BASE_URL}/users/${editingUser.id}`, formData);
      setSuccess('User updated successfully!');
      setUsers(prev => prev.map(user => 
        user.id === editingUser.id ? response.data.user : user
      ));
      closeModal();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to update user: ' + (err.response?.data?.error || err.message));
      setTimeout(() => setError(null), 5000);
    }
  };

  // Delete user
  const deleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`${API_BASE_URL}/users/${userId}`);
        setSuccess('User deleted successfully!');
        setUsers(prev => prev.filter(user => user.id !== userId));
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Failed to delete user: ' + (err.response?.data?.error || err.message));
        setTimeout(() => setError(null), 5000);
      }
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    if (editingUser) {
      updateUser(e);
    } else {
      createUser(e);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🚀 CRUD Application</h1>
        <p>React + Python Flask - User Management System</p>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}
      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* Main Card */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>Users List</h2>
          <button className="btn btn-primary" onClick={openCreateModal}>
            ➕ Add New User
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading">
            Loading users...
          </div>
        )}

        {/* Empty State */}
        {!loading && users.length === 0 && (
          <div className="empty-state">
            <h3>No users found</h3>
            <p>Click "Add New User" to get started!</p>
          </div>
        )}

        {/* Users Table */}
        {!loading && users.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.age || 'N/A'}</td>
                  <td>{new Date(user.created_at).toLocaleDateString()}</td>
                  <td>
                    <button 
                      className="btn btn-warning" 
                      onClick={() => openEditModal(user)}
                      style={{ marginRight: '5px' }}
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => deleteUser(user.id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal for Create/Edit */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingUser ? 'Edit User' : 'Add New User'}
              </h3>
              <button className="close" onClick={closeModal}>
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter user name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter user email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="age">Age</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="Enter user age"
                  min="1"
                  max="120"
                />
              </div>

              <div style={{ marginTop: '20px' }}>
                <button type="submit" className="btn btn-success">
                  {editingUser ? 'Update User' : 'Create User'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
