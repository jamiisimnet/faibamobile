// src/pages/Profile.js
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [profilePicture, setProfilePicture] = useState(localStorage.getItem('profilePicture') || null);

  const handleProfilePictureUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result;
        setProfilePicture(imageUrl);
        localStorage.setItem('profilePicture', imageUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeProfilePicture = () => {
    setProfilePicture(null);
    localStorage.removeItem('profilePicture');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="page-container">
      <h1 className="page-title">Profile</h1>
      
      <div className="profile-container">
        <div className="profile-picture-section">
          <div className="profile-picture-container">
            {profilePicture ? (
              <img src={profilePicture} alt="Profile" className="profile-picture" />
            ) : (
              <div className="profile-picture-placeholder">
                <span className="placeholder-icon">👤</span>
              </div>
            )}
          </div>
          <div className="profile-picture-actions">
            <label className="btn-upload">
              Upload Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleProfilePictureUpload}
                style={{ display: 'none' }}
              />
            </label>
            {profilePicture && (
              <button onClick={removeProfilePicture} className="btn-remove">
                Remove Photo
              </button>
            )}
          </div>
          <p className="profile-note">Click to upload or change profile picture</p>
        </div>
        
        <div className="profile-info-section">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={user.name}
              disabled
              style={{ backgroundColor: '#f5f5f5' }}
            />
          </div>
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={user.email}
              disabled
              style={{ backgroundColor: '#f5f5f5' }}
            />
          </div>
          
          <div className="form-group">
            <label>Dealer</label>
            <input
              type="text"
              value={user.dealer}
              disabled
              style={{ backgroundColor: '#f5f5f5' }}
            />
          </div>
          
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              value={user.phoneNumber}
              disabled
              style={{ backgroundColor: '#f5f5f5' }}
            />
          </div>
          
          <div className="alert alert-info">
            <strong>Note:</strong> Profile information cannot be edited. Please contact administrator for any changes.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;