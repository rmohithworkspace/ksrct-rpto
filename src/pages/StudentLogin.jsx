
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/student-login.css';

export default function StudentLogin() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="student-login-page">
      <div className="student-login-container">

        <section className="student-portal-panel">
          <h1>Student Portal</h1>

          <p className="student-portal-description">
            Log in to access your RPTO training dashboard.
          </p>

          <ul className="student-portal-benefits">
            <li>View your training schedule</li>
            <li>Track your training progress</li>
            <li>Access study materials</li>
            <li>Download certificates & announcements</li>
          </ul>

          <p className="student-enroll-text">
            New here? <Link to="/rpto/enroll">Enroll now</Link>
          </p>
        </section>

        <section className="student-login-form-panel">
          <h2>Student Login</h2>

          <form onSubmit={(event) => event.preventDefault()}>
            <div className="student-form-group">
              <label htmlFor="registerNumber">
                Register Number / Email <span>*</span>
              </label>
              <input
                type="text"
                id="registerNumber"
                required
              />
            </div>

            <div className="student-form-group">
              <label htmlFor="password">
                Password <span>*</span>
              </label>

              <div className="student-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="student-login-options">
              <label className="student-remember">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#forgot-password">Forgot password?</a>
            </div>

            <button type="submit" className="student-login-button">
              Login
            </button>
          </form>
        </section>

      </div>
    </main>
  );
}
