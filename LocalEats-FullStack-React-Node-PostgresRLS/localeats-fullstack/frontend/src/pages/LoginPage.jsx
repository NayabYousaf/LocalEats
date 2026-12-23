import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import './AuthPages.css';

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('ayesha@example.com');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const result = await login({ email, password });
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
              "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85')"
          }}
        >
          <div className="auth-visual-overlay" />
          <div className="auth-visual-top"><Link to="/"><BrandLogo /></Link></div>
          <div className="auth-visual-bottom">
            <h2>Welcome Back!</h2>
            <p>Continue to your LocalEats account.</p>
            <svg className="auth-swoosh" viewBox="0 0 180 16" fill="none">
              <path d="M3 12C52 3 124 2 177 10" stroke="#E02424" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className="auth-form-panel">
          <h1>Log In</h1>
          {error && (
            <div className="alert-error" role="alert">
              <AlertCircle size={16} /><span>{error}</span>
            </div>
          )}
          {infoMsg && <div className="alert-success">{infoMsg}</div>}

          <form onSubmit={handleSubmit} noValidate>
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

            <div className="auth-row-between">
              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                className="forgot-link"
                onClick={() => setInfoMsg('Password reset instructions sent to your email.')}
              >
                Forgot Password?
              </button>
            </div>

            <button type="submit" className="btn-primary auth-submit-btn" disabled={submitting}>
              {submitting ? 'Signing In...' : 'Log In'}
            </button>
          </form>

          <div className="auth-divider">or log in with</div>
          <div className="social-auth-grid">
            <button
              type="button"
              className="social-btn"
              onClick={() =>
                login({ email: 'ayesha@example.com', password: 'password123' }).then(() =>
                  navigate('/app/home')
                )
              }
            >
              Google
            </button>
            <button
              type="button"
              className="social-btn"
              onClick={() =>
                login({ email: 'ayesha@example.com', password: 'password123' }).then(() =>
                  navigate('/app/home')
                )
              }
            >
              Apple
            </button>
          </div>
          <p className="auth-switch-text">
            Don&apos;t have an account?<Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
