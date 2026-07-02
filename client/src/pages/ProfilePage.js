import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState({ name: user?.name || '', bio: user?.bio || '', email: user?.email || '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [profileLoading, setProfileLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [pwErrors, setPwErrors] = useState({});

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!profile.name.trim()) { toast.error('Name is required'); return; }
    setProfileLoading(true);
    try {
      const res = await authService.updateProfile(profile);
      updateUser(res.data);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setProfileLoading(false); }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    const e2 = {};
    if (!passwords.currentPassword) e2.currentPassword = 'Required';
    if (!passwords.newPassword || passwords.newPassword.length < 6) e2.newPassword = 'At least 6 characters';
    if (passwords.newPassword !== passwords.confirm) e2.confirm = 'Passwords do not match';
    setPwErrors(e2);
    if (Object.keys(e2).length) return;
    setPwLoading(true);
    try {
      await authService.changePassword({ currentPassword: passwords.currentPassword, newPassword: passwords.newPassword });
      toast.success('Password changed successfully');
      setPasswords({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Password change failed');
    } finally { setPwLoading(false); }
  };

  const setP = (k) => (e) => setProfile(f => ({ ...f, [k]: e.target.value }));
  const setPw = (k) => (e) => setPasswords(f => ({ ...f, [k]: e.target.value }));

  return (
    <div>
      <div className="page-header">
        <h1>Profile</h1>
        <p>Manage your account settings and preferences.</p>
      </div>

      <div className="profile-grid">
        {/* Profile Info */}
        <div className="card" style={{ padding: 0 }}>
          <div className="profile-avatar-wrap">
            <div className="avatar profile-avatar-lg" style={{ width: 80, height: 80, fontSize: '2rem' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{user?.name}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{user?.email}</div>
            </div>
          </div>
          <div style={{ padding: '0 24px 24px' }}>
            <form onSubmit={handleProfileSave}>
              <div className="field">
                <label>Full Name</label>
                <input type="text" value={profile.name} onChange={setP('name')} />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" value={profile.email} onChange={setP('email')} />
              </div>
              <div className="field">
                <label>Bio</label>
                <textarea value={profile.bio} onChange={setP('bio')} placeholder="Tell us a bit about yourself…" style={{ minHeight: 72 }} />
              </div>
              <button type="submit" className="btn btn-primary" disabled={profileLoading}>
                {profileLoading ? <><div className="spinner" style={{width:16,height:16,borderWidth:2}} /> Saving…</> : 'Save profile'}
              </button>
            </form>
          </div>
        </div>

        {/* Change Password */}
        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: '1rem', marginBottom: 20 }}>Change Password</h2>
          <form onSubmit={handlePasswordChange}>
            {[
              { k: 'currentPassword', label: 'Current Password' },
              { k: 'newPassword', label: 'New Password' },
              { k: 'confirm', label: 'Confirm New Password' },
            ].map(({ k, label }) => (
              <div className="field" key={k}>
                <label>{label}</label>
                <input type="password" value={passwords[k]} onChange={setPw(k)} className={pwErrors[k] ? 'invalid' : ''} />
                {pwErrors[k] && <div className="field-error">{pwErrors[k]}</div>}
              </div>
            ))}
            <button type="submit" className="btn btn-primary" disabled={pwLoading}>
              {pwLoading ? <><div className="spinner" style={{width:16,height:16,borderWidth:2}} /> Updating…</> : 'Change password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
