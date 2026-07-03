import { useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import Icon from './Icon';
import '../styles/profile.css';

const AVATAR_OPTIONS = [
  '/assets/icons/5e51c6d88c34f86ae14980f1_peep-4.png',
  '/assets/icons/5e535382e35d386d5a65cc91_peep-24.png',
  '/assets/icons/5e5355f3f5fa1a1fd7f79760_peep-37.png',
  '/assets/icons/5e5357079588e00bb27e9058_peep-46.png',
];

const COLOR_OPTIONS = ['#ffffff', '#e85d04', '#c0392b', '#2d8a56', '#3b82f6', '#8b5cf6', '#ec4899', '#d4870f', '#9ca3af'];

interface ProfileModalProps {
  onClose: () => void;
}

export default function ProfileModal({ onClose }: ProfileModalProps) {
  const { profile, updateProfile } = useAuthStore();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [avatarColor, setAvatarColor] = useState(profile.avatarColor);

  const handleSave = () => {
    updateProfile({
      name: name.trim() || 'User',
      email,
      avatar,
      avatarColor,
    });
    onClose();
  };

  return (
    <div className="profile-overlay" onClick={onClose}>
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="profile-header">
          <h2>Profile Settings</h2>
          <button className="profile-close" onClick={onClose}>
            <Icon name="close" size={14} />
          </button>
        </div>

        <div className="profile-body">
          <div className="profile-avatar-section">
            <div className="profile-avatar-preview" style={{ background: avatarColor }}>
              <img src={avatar} alt="Avatar" className="profile-avatar-img" />
            </div>
            <div className="profile-avatar-grid">
              {AVATAR_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  className={`profile-avatar-option ${avatar === opt ? 'active' : ''}`}
                  onClick={() => setAvatar(opt)}
                >
                  <img src={opt} alt="Avatar option" />
                </button>
              ))}
            </div>
            <div className="profile-color-grid">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color}
                  className={`profile-color-option ${avatarColor === color ? 'active' : ''}`}
                  style={{ background: color }}
                  onClick={() => setAvatarColor(color)}
                />
              ))}
            </div>
          </div>

          <div className="profile-field">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </div>

          <div className="profile-field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
            />
          </div>
        </div>

        <div className="profile-footer">
          <div className="profile-footer-right">
            <button className="profile-cancel" onClick={onClose}>Cancel</button>
            <button className="profile-save" onClick={handleSave}>Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
