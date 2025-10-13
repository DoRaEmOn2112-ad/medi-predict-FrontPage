// media-predict/src/Login/login.js
import React, { useState } from 'react';
import './login.css';

const Login = ({ onClose, onLogin, onShowForgotPassword }) => {
  const [activeType, setActiveType] = useState('patient');
  const [loginData, setLoginData] = useState({
    patient: { email: '', password: '' },
    doctor: { email: '', password: '', license: '' },
    hospital: { email: '', password: '', hospitalId: '' }
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (type, field, value) => {
    setLoginData(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: value
      }
    }));
    
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = (type) => {
    const newErrors = {};
    const data = loginData[type];
    
    if (!data.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!data.password) {
      newErrors.password = 'Password is required';
    } else if (data.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (type === 'doctor' && !data.license) {
      newErrors.license = 'License number is required';
    }
    
    if (type === 'hospital' && !data.hospitalId) {
      newErrors.hospitalId = 'Hospital ID is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e, type) => {
    e.preventDefault();
    
    if (!validateForm(type)) return;
    
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: loginData[type].email,
          password: loginData[type].password,
          role: type,
          license: type === 'doctor' ? loginData[type].license : undefined,
          hospitalId: type === 'hospital' ? loginData[type].hospitalId : undefined
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }
      
      // Store token and user data
      localStorage.setItem('mediPredictToken', data.token);
      localStorage.setItem('mediPredictUser', JSON.stringify(data.user));
      
      // Redirect based on user type
      if (type === 'patient') {
        window.location.href = 'http://localhost:3000';
      } else if (type === 'doctor') {
        window.location.href = 'http://localhost:3002';
      } else {
        window.location.href = 'http://localhost:3003';
      }
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-overlay">
      <div className="login-container">
        <button className="login-close-btn" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        
        <div className="login-header">
          <div className="login-logo">
            <i className="fas fa-brain-medical"></i>
            <h2>MediPredict</h2>
          </div>
          <p>Sign in to access your account</p>
        </div>

        <div className="user-type-selector">
          <div 
            className={`user-type-card ${activeType === 'patient' ? 'active' : ''}`}
            onClick={() => setActiveType('patient')}
          >
            <div className="user-type-icon">
              <i className="fas fa-user-injured"></i>
            </div>
            <h3>Patient</h3>
            <p>Access your health records and predictions</p>
          </div>
          
          <div 
            className={`user-type-card ${activeType === 'doctor' ? 'active' : ''}`}
            onClick={() => setActiveType('doctor')}
          >
            <div className="user-type-icon">
              <i className="fas fa-user-md"></i>
            </div>
            <h3>Doctor</h3>
            <p>Access patient data and predictive tools</p>
          </div>
          
          <div 
            className={`user-type-card ${activeType === 'hospital' ? 'active' : ''}`}
            onClick={() => setActiveType('hospital')}
          >
            <div className="user-type-icon">
              <i className="fas fa-hospital"></i>
            </div>
            <h3>Hospital</h3>
            <p>Manage multiple practitioners and data</p>
          </div>
        </div>

        <div className="login-form-container">
          {activeType === 'patient' ? (
            <form className="login-form" onSubmit={(e) => handleSubmit(e, 'patient')}>
              <div className="form-group">
                <label htmlFor="patient-email">Email Address</label>
                <input
                  id="patient-email"
                  type="email"
                  placeholder="Enter your email"
                  value={loginData.patient.email}
                  onChange={(e) => handleInputChange('patient', 'email', e.target.value)}
                  className={errors.email ? 'error' : ''}
                  required
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="patient-password">Password</label>
                <input
                  id="patient-password"
                  type="password"
                  placeholder="Enter your password"
                  value={loginData.patient.password}
                  onChange={(e) => handleInputChange('patient', 'password', e.target.value)}
                  className={errors.password ? 'error' : ''}
                  required
                />
                {errors.password && <span className="error-text">{errors.password}</span>}
              </div>

              <div className="form-options">
                <label className="checkbox-container">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <button 
                  type="button" 
                  className="forgot-link-button"
                  onClick={onShowForgotPassword}
                >
                  Forgot password?
                </button>
              </div>
              
              <button 
                type="submit" 
                className={`login-btn ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In as Patient'}
              </button>

              <div className="signup-link">
                Don't have an account? <a href="#signup">Sign up</a>
              </div>
            </form>
          ) : activeType === 'doctor' ? (
            <form className="login-form" onSubmit={(e) => handleSubmit(e, 'doctor')}>
              <div className="form-group">
                <label htmlFor="doctor-email">Professional Email</label>
                <input
                  id="doctor-email"
                  type="email"
                  placeholder="Enter your professional email"
                  value={loginData.doctor.email}
                  onChange={(e) => handleInputChange('doctor', 'email', e.target.value)}
                  className={errors.email ? 'error' : ''}
                  required
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="doctor-password">Password</label>
                <input
                  id="doctor-password"
                  type="password"
                  placeholder="Enter your password"
                  value={loginData.doctor.password}
                  onChange={(e) => handleInputChange('doctor', 'password', e.target.value)}
                  className={errors.password ? 'error' : ''}
                  required
                />
                {errors.password && <span className="error-text">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="doctor-license">Medical License Number</label>
                <input
                  id="doctor-license"
                  type="text"
                  placeholder="Enter your license number"
                  value={loginData.doctor.license}
                  onChange={(e) => handleInputChange('doctor', 'license', e.target.value)}
                  className={errors.license ? 'error' : ''}
                  required
                />
                {errors.license && <span className="error-text">{errors.license}</span>}
              </div>

              <div className="form-options">
                <label className="checkbox-container">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <button 
                  type="button" 
                  className="forgot-link-button"
                  onClick={onShowForgotPassword}
                >
                  Forgot password?
                </button>
              </div>

              <button 
                type="submit" 
                className={`login-btn ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In as Doctor'}
              </button>

              <div className="signup-link">
                Not registered? <a href="#register">Apply for access</a>
              </div>
            </form>
          ) : (
            <form className="login-form" onSubmit={(e) => handleSubmit(e, 'hospital')}>
              <div className="form-group">
                <label htmlFor="hospital-email">Administrator Email</label>
                <input
                  id="hospital-email"
                  type="email"
                  placeholder="Enter administrator email"
                  value={loginData.hospital.email}
                  onChange={(e) => handleInputChange('hospital', 'email', e.target.value)}
                  className={errors.email ? 'error' : ''}
                  required
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="hospital-password">Password</label>
                <input
                  id="hospital-password"
                  type="password"
                  placeholder="Enter your password"
                  value={loginData.hospital.password}
                  onChange={(e) => handleInputChange('hospital', 'password', e.target.value)}
                  className={errors.password ? 'error' : ''}
                  required
                />
                {errors.password && <span className="error-text">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="hospital-id">Hospital ID</label>
                <input
                  id="hospital-id"
                  type="text"
                  placeholder="Enter your hospital ID"
                  value={loginData.hospital.hospitalId}
                  onChange={(e) => handleInputChange('hospital', 'hospitalId', e.target.value)}
                  className={errors.hospitalId ? 'error' : ''}
                  required
                />
                {errors.hospitalId && <span className="error-text">{errors.hospitalId}</span>}
              </div>

              <div className="form-options">
                <label className="checkbox-container">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <button 
                  type="button" 
                  className="forgot-link-button"
                  onClick={onShowForgotPassword}
                >
                  Forgot password?
                </button>
              </div>

              <button 
                type="submit" 
                className={`login-btn ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In as Hospital'}
              </button>

              <div className="signup-link">
                Not registered? <a href="#register">Apply for access</a>
              </div>
            </form>
          )}
        </div>

        {errors.submit && (
          <div className="submit-error">
            <i className="fas fa-exclamation-circle"></i> {errors.submit}
          </div>
        )}

        <div className="login-footer">
          <p>By signing in, you agree to our <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;