import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: '',
    bio: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: ''
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [avatarPreview, setAvatarPreview] = useState('');
  const [profileFeedback, setProfileFeedback] = useState({ type: '', text: '' });
  const [passwordFeedback, setPasswordFeedback] = useState({ type: '', text: '' });
  const [avatarFeedback, setAvatarFeedback] = useState({ type: '', text: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  useEffect(() => {
    api
      .get('/profile')
      .then((response) => {
        const u = response.data.user;
        updateUser(u);
        setProfileForm({
          name: u.name || '',
          email: u.email || '',
          phone: u.phone || '',
          bio: u.bio || '',
          street: u.address?.street || '',
          city: u.address?.city || '',
          state: u.address?.state || '',
          postalCode: u.address?.postalCode || '',
          country: u.address?.country || ''
        });
        setAvatarPreview(u.avatarImage || '');
      })
      .catch(() => {});
  }, [updateUser]);

  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
    setProfileFeedback({ type: '', text: '' });
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    setSavingProfile(true);
    setProfileFeedback({ type: '', text: '' });

    try {
      const response = await api.put('/profile', {
        name: profileForm.name,
        email: profileForm.email,
        phone: profileForm.phone,
        bio: profileForm.bio,
        address: {
          street: profileForm.street,
          city: profileForm.city,
          state: profileForm.state,
          postalCode: profileForm.postalCode,
          country: profileForm.country
        }
      });
      updateUser(response.data.user);
      setProfileFeedback({ type: 'success', text: response.data.message || 'Profile updated successfully' });
    } catch (error) {
      setProfileFeedback({
        type: 'error',
        text: error.response?.data?.message || 'Unable to update profile'
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAvatarFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setAvatarFeedback({ type: 'error', text: 'Please select a valid image file.' });
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const imageData = reader.result;
      setAvatarPreview(imageData);
      setUploadingAvatar(true);
      setAvatarFeedback({ type: '', text: '' });

      try {
        const response = await api.post('/profile/avatar', { imageData });
        updateUser(response.data.user);
        setAvatarPreview(response.data.avatarImage);
        setAvatarFeedback({ type: 'success', text: 'Profile picture uploaded successfully' });
      } catch (error) {
        setAvatarFeedback({
          type: 'error',
          text: error.response?.data?.message || 'Failed to upload profile picture'
        });
      } finally {
        setUploadingAvatar(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setPasswordFeedback({ type: '', text: '' });

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordFeedback({ type: 'error', text: 'New password and confirmation do not match' });
      return;
    }

    setSavingPassword(true);
    try {
      const response = await api.put('/profile/password', passwordForm);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPasswordFeedback({ type: 'success', text: response.data.message || 'Password updated' });
    } catch (error) {
      setPasswordFeedback({
        type: 'error',
        text: error.response?.data?.message || 'Unable to update password'
      });
    } finally {
      setSavingPassword(false);
    }
  };

  if (!user) return null;

  return (
    <div className="container section-block">
      <div className="section-header">
        <div>
          <span className="eyebrow">Account</span>
          <h2>User Profile Management</h2>
        </div>
      </div>

      <div className="profile-grid">
        <aside className="detail-panel profile-summary-card">
          <div className="profile-avatar-wrap">
            {avatarPreview ? (
              <img src={avatarPreview} alt={user.name} className="profile-avatar-img" />
            ) : (
              <div className="profile-avatar-fallback">
                {user.avatar || user.name?.slice(0, 2).toUpperCase()}
              </div>
            )}
          </div>
          <h3>{user.name}</h3>
          <p className="muted-copy">{user.email}</p>
          <span className="tag">{user.role}</span>

          <div className="avatar-upload-box">
            <label className="button secondary full-width upload-label">
              {uploadingAvatar ? 'Uploading...' : 'Upload Profile Picture'}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleAvatarFile}
                hidden
              />
            </label>
            {avatarFeedback.text && (
              <div className={`alert-banner ${avatarFeedback.type}`}>{avatarFeedback.text}</div>
            )}
          </div>

          <div className="profile-meta-list">
            <div>
              <small>Member since</small>
              <strong>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</strong>
            </div>
            <div>
              <small>Account status</small>
              <strong>{user.isActive !== false ? 'Active' : 'Inactive'}</strong>
            </div>
          </div>
        </aside>

        <div className="profile-forms-stack">
          <div className="detail-panel">
            <h3>Edit Profile Details</h3>
            {profileFeedback.text && (
              <div className={`alert-banner ${profileFeedback.type}`}>{profileFeedback.text}</div>
            )}

            <form onSubmit={handleProfileSubmit} className="auth-form">
              <div className="form-two-col">
                <label>
                  Full Name
                  <input name="name" value={profileForm.name} onChange={handleProfileChange} required />
                </label>
                <label>
                  Email Address
                  <input name="email" type="email" value={profileForm.email} onChange={handleProfileChange} required />
                </label>
              </div>

              <label>
                Phone Number
                <input name="phone" value={profileForm.phone} onChange={handleProfileChange} placeholder="+1 (555) 123-4567" />
              </label>

              <label>
                Bio
                <textarea
                  name="bio"
                  rows={3}
                  value={profileForm.bio}
                  onChange={handleProfileChange}
                  placeholder="Tell us about your learning goals..."
                />
              </label>

              <h4>Saved Delivery Address</h4>
              <label>
                Street Address
                <input name="street" value={profileForm.street} onChange={handleProfileChange} />
              </label>
              <div className="form-two-col">
                <label>
                  City
                  <input name="city" value={profileForm.city} onChange={handleProfileChange} />
                </label>
                <label>
                  State / Province
                  <input name="state" value={profileForm.state} onChange={handleProfileChange} />
                </label>
              </div>
              <div className="form-two-col">
                <label>
                  Postal Code
                  <input name="postalCode" value={profileForm.postalCode} onChange={handleProfileChange} />
                </label>
                <label>
                  Country
                  <input name="country" value={profileForm.country} onChange={handleProfileChange} />
                </label>
              </div>

              <button type="submit" className="button primary" disabled={savingProfile}>
                {savingProfile ? 'Saving changes...' : 'Save Profile'}
              </button>
            </form>
          </div>

          <div className="detail-panel">
            <h3>Change Password</h3>
            {passwordFeedback.text && (
              <div className={`alert-banner ${passwordFeedback.type}`}>{passwordFeedback.text}</div>
            )}

            <form onSubmit={handlePasswordSubmit} className="auth-form">
              <label>
                Current Password
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))}
                  required
                />
              </label>
              <div className="form-two-col">
                <label>
                  New Password
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))}
                    required
                  />
                </label>
                <label>
                  Confirm New Password
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                    required
                  />
                </label>
              </div>
              <button type="submit" className="button secondary" disabled={savingPassword}>
                {savingPassword ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
