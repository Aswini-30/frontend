import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SecurityProfile.css";
import { FaShieldAlt, FaUser, FaEnvelope, FaPhone, FaClock, FaEdit, FaSave, FaTimes } from "react-icons/fa";

const SecurityProfile = () => {
  const navigate = useNavigate();
  const [securityData, setSecurityData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSecurityProfile();
  }, [fetchSecurityProfile]);

  const fetchSecurityProfile = async () => {
    try {
      const token = localStorage.getItem('securityToken');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch('http://localhost:5000/api/security/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSecurityData(data.data);
      } else {
        console.error('Failed to fetch security profile');
      }
    } catch (error) {
      console.error('Error fetching security profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('securityToken');
      const response = await fetch('http://localhost:5000/api/security/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(securityData)
      });

      if (response.ok) {
        const data = await response.json();
        setSecurityData(data.data);
        setIsEditing(false);
        alert('Profile updated successfully!');
      } else {
        alert('Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Error updating profile');
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field, value) => {
    setSecurityData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (loading) {
    return (
      <div className="security-profile">
        <div className="loading">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="security-profile">
      <div className="profile-header">
        <h1>Security Profile</h1>
      </div>

      <div className="profile-content">
        {securityData ? (
          <div className="profile-card">
            <div className="profile-avatar">
              <FaShieldAlt />
            </div>

            <div className="profile-details">
              <div className="detail-item">
                <FaUser className="detail-icon" />
                <div>
                  <label>Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={securityData.name || ''}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="profile-input"
                    />
                  ) : (
                    <p>{securityData.name}</p>
                  )}
                </div>
              </div>

              <div className="detail-item">
                <FaEnvelope className="detail-icon" />
                <div>
                  <label>Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={securityData.email || ''}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="profile-input"
                    />
                  ) : (
                    <p>{securityData.email}</p>
                  )}
                </div>
              </div>

              <div className="detail-item">
                <FaPhone className="detail-icon" />
                <div>
                  <label>Phone</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={securityData.phone || securityData.phoneNumber || ''}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="profile-input"
                    />
                  ) : (
                    <p>{securityData.phone || securityData.phoneNumber || 'Not provided'}</p>
                  )}
                </div>
              </div>

              <div className="detail-item">
                <FaClock className="detail-icon" />
                <div>
                  <label>Shift</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={securityData.shift || ''}
                      onChange={(e) => handleInputChange('shift', e.target.value)}
                      className="profile-input"
                    />
                  ) : (
                    <p>{securityData.shift || 'Not assigned'}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="profile-actions">
              {!isEditing ? (
                <button className="edit-btn" onClick={handleEdit}>
                  <FaEdit /> Edit Profile
                </button>
              ) : (
                <div className="edit-actions">
                  <button
                    className="save-btn"
                    onClick={handleSave}
                    disabled={saving}
                  >
                    <FaSave /> {saving ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={handleCancel}
                    disabled={saving}
                  >
                    <FaTimes /> Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="error-state">
            <p>Unable to load profile information</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecurityProfile;
