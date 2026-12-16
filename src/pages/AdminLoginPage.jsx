import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';
import { adminFetch, clearAdminToken, getAdminToken, setAdminToken } from '../utils/adminAuth';
import './AdminLoginPage.css';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function verifyExistingSession() {
      const token = getAdminToken();
      if (!token) {
        if (active) setCheckingSession(false);
        return;
      }
      try {
        const res = await adminFetch('/me');
        if (res.ok) {
          navigate('/admin', { replace: true });
          return;
        }
        clearAdminToken();
      } catch {
        // Ignore network errors while checking existing token
      } finally {
        if (active) setCheckingSession(false);
      }
    }
    verifyExistingSession();
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await adminFetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const text = await res.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(
          res.status >= 500
            ? 'Backend API server is not responding. Make sure the server is running on port 5250.'
            : 'Unexpected response from server.'
        );
      }
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Invalid credentials.');
      }
      setAdminToken(data.token);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="admin-login-page">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <div className="admin-login-logo">
            <img src="/Medglobe-LOGO.png" alt="Med Globe Healthcare Solutions" />
          </div>
          <span className="admin-login-badge">
            <ShieldCheck size={14} /> Admin Portal
          </span>
          <h1 className="admin-login-title">Sign in to Dashboard</h1>
          <p className="admin-login-subtitle">
            Access consultation requests and manage client inquiries.
          </p>
        </div>

        <form className="admin-login-form" onSubmit={handleSubmit}>
          {error && <div className="admin-error-box">{error}</div>}

          <div className="admin-field">
            <label htmlFor="admin-email">Admin Email</label>
            <div className="admin-input-wrap">
              <Mail size={17} className="admin-input-icon" />
              <input
                id="admin-email"
                type="email"
                className="admin-input"
                placeholder="admin@medglobehcs.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="admin-field">
            <label htmlFor="admin-password">Password</label>
            <div className="admin-input-wrap">
              <Lock size={17} className="admin-input-icon" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="admin-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="admin-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button type="submit" className="admin-submit-btn" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="admin-login-footer">
          <Link to="/" className="admin-back-link">
            <ArrowLeft size={15} /> Back to MedGlobe Website
          </Link>
        </div>
      </div>
    </div>
  );
}
