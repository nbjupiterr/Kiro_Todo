import { useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useNavigate } from 'react-router-dom';
import '../styles/auth.css';

export default function Login() {
  const login = useAuthStore((s) => s.login);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister && name) {
      updateProfile({ name, email });
    } else if (email) {
      updateProfile({ email });
    }
    login();
    navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-illustration">
          <img src="/assets/open-doodles-clumsy-man-dropping-documents-and-files.svg" alt="Illustration" />
        </div>
        <h2 className="auth-tagline">Organize your tasks, simplify your life.</h2>
      </div>
      <div className="auth-right">
        <div className="auth-form-container">
          <div className="auth-header">
            <h1 className="auth-title">{isRegister ? 'Create an account' : 'Welcome back'}</h1>
            <p className="auth-subtitle">
              {isRegister
                ? 'Start organizing your tasks with Kiro Todo'
                : 'Sign in to your Kiro Todo account'}
            </p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            {isRegister && (
              <div className="auth-field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  autoComplete="name"
                />
              </div>
            )}
            <div className="auth-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                autoComplete="email"
              />
            </div>
            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isRegister ? 'Create a password' : 'Enter your password'}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
              />
            </div>
            <button type="submit" className="auth-button">
              {isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>
          <p className="auth-footer">
            {isRegister ? (
              <>Already have an account? <button className="auth-link" onClick={() => setIsRegister(false)}>Sign in</button></>
            ) : (
              <>Don't have an account? <button className="auth-link" onClick={() => setIsRegister(true)}>Sign up</button></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
