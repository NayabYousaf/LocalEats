import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import './AuthPages.css';

export default function SignupPage() {
  const { signup } = useApp();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const result = await signup({ fullName, email, password, confirmPassword });
    setSubmitting(false);
    if (!result.success) {
      setError(result.error);
      return;
    }
    navigate('/app/home');
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div
          className="auth-visual-panel"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=85')"
          }}
        >
          <div className="auth-visual-overlay" />
          <div className="auth-visual-top"><Link to="/"><BrandLogo /></Link></div>
          <div className="auth-visual-bottom">
            <h2>Join LocalEats</h2>
            <p>Start saving your favorite food places today!</p>
            <svg className="auth-swoosh" viewBox="0 0 180 16" fill="none">
              <path d="M3 12C52 3 124 2 177 10" stroke="#E02424" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className="auth-form-panel">
          <h1>Create an Account</h1>
          {error && (
            <div className="alert-error" role="alert">
              <AlertCircle size={16} /><span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <div className="input-wrapper">
                <span className="input-icon-left"><User size={18} /></span>
                <input
                  type="text"
                  className="form-input has-left-icon"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <span className="input-icon-left"><Mail size={18} /></span>
                <input
                  type="email"
                  className="form-input has-left-icon"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <span className="input-icon-left"><Lock size={18} /></span>
                <input
                  type={showPwd ? 'text' : 'password'}
                  className="form-input has-left-icon has-right-icon"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="input-icon-right"
                  onClick={() => setShowPwd((v) => !v)}
                >
                  {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <span className="input-icon-left"><Lock size={18} /></span>
                <input
                  type={showConfirmPwd ? 'text' : 'password'}
                  className="form-input has-left-icon has-right-icon"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="input-icon-right"
                  onClick={() => setShowConfirmPwd((v) => !v)}
                >
                  {showConfirmPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary auth-submit-btn" disabled={submitting}>
              {submitting ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <div className="auth-divider">or sign up with</div>
          <div className="social-auth-grid">
            <button type="button" className="social-btn" onClick={() => navigate('/login')}>
              Google
            </button>
            <button type="button" className="social-btn" onClick={() => navigate('/login')}>
              Apple
            </button>
          </div>
          <p className="auth-switch-text">
            Already have an account?<Link to="/login">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
