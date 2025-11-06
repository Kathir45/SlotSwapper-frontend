import { useState, useEffect } from 'react';
import { profileAPI } from '../api/client';
import { UserProfile } from '../types';
import { useAuth } from '../context/AuthContext';
import TrustScoreBadge from '../components/TrustScoreBadge';
import GoogleCalendarSettings from '../components/GoogleCalendarSettings';
import './Profile.css';

function Profile() {
  const { setUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await profileAPI.getUserProfile();
      setProfile(data);
      setName(data.user.name);
      setEmail(data.user.email);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate passwords match if changing
    if (newPassword && newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    try {
      const updateData: any = {};
      
      if (name !== profile?.user.name) {
        updateData.name = name;
      }
      
      if (email !== profile?.user.email) {
        updateData.email = email;
      }
      
      if (newPassword) {
        if (!currentPassword) {
          setError('Current password is required to change password');
          return;
        }
        updateData.currentPassword = currentPassword;
        updateData.newPassword = newPassword;
      }

      const response = await profileAPI.updateUserProfile(updateData);
      
      // Update auth context with new user data
      if (setUser) {
        setUser(response.user);
      }
      
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      fetchProfile(); // Refresh profile data
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update profile');
    }
  };

  const handleCancel = () => {
    if (profile) {
      setName(profile.user.name);
      setEmail(profile.user.email);
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setIsEditing(false);
    setError('');
    setSuccess('');
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="loading">Loading profile...</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="profile-page">
        <div className="error-message">Profile not found</div>
      </div>
    );
  }

  const { user, stats } = profile;

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>👤 My Profile</h1>
        <p>Manage your account and view your statistics</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="profile-container">
        {/* User Info Section */}
        <div className="profile-section">
          <div className="section-header">
            <h2>Account Information</h2>
            {!isEditing && (
              <button onClick={() => setIsEditing(true)} className="btn btn-secondary">
                Edit Profile
              </button>
            )}
          </div>

          {!isEditing ? (
            <div className="profile-info">
              <div className="info-row">
                <span className="info-label">Name:</span>
                <span className="info-value">{user.name}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Email:</span>
                <span className="info-value">{user.email}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Member Since:</span>
                <span className="info-value">
                  {user.createdAt && new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Trust Score:</span>
                <span className="info-value">
                  <TrustScoreBadge score={user.trustScore || 100} size="small" />
                </span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUpdateProfile} className="profile-form">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="password-section">
                <h3>Change Password (Optional)</h3>
                
                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Required to change password"
                  />
                </div>

                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    minLength={6}
                  />
                </div>

                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
                <button type="button" onClick={handleCancel} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Google Calendar Integration */}
        <GoogleCalendarSettings />

        {/* Statistics Section */}
        <div className="profile-section">
          <h2>📊 Your Statistics</h2>
          
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-value">{stats.totalEvents}</div>
              <div className="stat-label">Total Events</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🔄</div>
              <div className="stat-value">{stats.totalSwaps}</div>
              <div className="stat-label">Total Swaps</div>
            </div>

            <div className="stat-card success">
              <div className="stat-icon">✅</div>
              <div className="stat-value">{stats.acceptedSwaps}</div>
              <div className="stat-label">Accepted</div>
            </div>

            <div className="stat-card danger">
              <div className="stat-icon">❌</div>
              <div className="stat-value">{stats.rejectedSwaps}</div>
              <div className="stat-label">Rejected</div>
            </div>

            <div className="stat-card warning">
              <div className="stat-icon">⏳</div>
              <div className="stat-value">{stats.pendingSwaps}</div>
              <div className="stat-label">Pending</div>
            </div>

            <div className="stat-card info">
              <div className="stat-icon">📈</div>
              <div className="stat-value">{stats.successRate}%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
