// ForgotPassword/ForgotPassword.js
import React, { useState } from 'react';
import './ForgotPassword.css';

const ForgotPassword = ({ onClose, onSwitchToLogin }) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    otp: '',
    newPassword: '',
    confirmPassword: '',
    resetToken: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  // Step 1: Request OTP - FIXED BUTTON HANDLING
  const handleRequestOTP = async (e) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setError('');

    // Basic validation
    if (!formData.email && !formData.phone) {
      setError("Please provide either email or phone number");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/request-password-reset', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email || undefined,
          phone: formData.phone || undefined
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send OTP');
      }

      setSuccess(`OTP sent successfully to your ${data.sentVia.join(' and ')}`);
      setStep(2);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = async (e) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!formData.otp || formData.otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email || undefined,
          phone: formData.phone || undefined,
          otp: formData.otp
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid OTP');
      }

      setFormData(prev => ({ ...prev, resetToken: data.resetToken }));
      setSuccess('OTP verified successfully!');
      setStep(3);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async (e) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setError('');

    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords don't match");
      setIsLoading(false);
      return;
    }

    if (formData.newPassword.length < 6) {
      setError("Password must be at least 6 characters long");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resetToken: formData.resetToken,
          newPassword: formData.newPassword
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to reset password');
      }

      setSuccess('Password reset successfully! Redirecting to login...');
      setTimeout(() => {
        onClose();
        if (onSwitchToLogin) onSwitchToLogin();
      }, 2000);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    switch(step) {
      case 1: handleRequestOTP(); break;
      case 2: handleVerifyOTP(); break;
      case 3: handleResetPassword(); break;
      default: break;
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="step-content">
            <h3>Reset Your Password</h3>
            <p>Enter your email or phone number to receive a verification OTP</p>
            
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                disabled={isLoading}
              />
            </div>
            
            <div className="or-divider">
              <span>OR</span>
            </div>
            
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                disabled={isLoading}
              />
            </div>

            <button 
              type="submit"
              className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
              disabled={isLoading || (!formData.email && !formData.phone)}
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Sending OTP...
                </>
              ) : (
                'Send OTP'
              )}
            </button>
          </div>
        );
      
      case 2:
        return (
          <div className="step-content">
            <h3>Verify OTP</h3>
            <p>Enter the 6-digit OTP sent to your email or phone</p>
            
            <div className="form-group">
              <label>OTP Code</label>
              <input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleInputChange}
                placeholder="Enter 6-digit OTP"
                maxLength="6"
                disabled={isLoading}
              />
            </div>

            <div className="step-buttons">
              <button 
                type="button"
                className="btn btn-outline" 
                onClick={() => setStep(1)}
                disabled={isLoading}
              >
                Back
              </button>
              <button 
                type="submit"
                className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
                disabled={isLoading || formData.otp.length !== 6}
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Verifying...
                  </>
                ) : (
                  'Verify OTP'
                )}
              </button>
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="step-content">
            <h3>Set New Password</h3>
            <p>Enter your new password below</p>
            
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleInputChange}
                placeholder="Enter new password"
                disabled={isLoading}
              />
            </div>
            
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm new password"
                disabled={isLoading}
              />
            </div>

            <div className="step-buttons">
              <button 
                type="button"
                className="btn btn-outline" 
                onClick={() => setStep(2)}
                disabled={isLoading}
              >
                Back
              </button>
              <button 
                type="submit"
                className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Resetting...
                  </>
                ) : (
                  'Reset Password'
                )}
              </button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content forgot-password-modal">
        <button 
          className="close-btn" 
          onClick={onClose}
          disabled={isLoading}
        >
          <i className="fas fa-times"></i>
        </button>
        
        <div className="modal-header">
          <h2>Forgot Password</h2>
          <p>Follow the steps to reset your password</p>
        </div>

        <div className="progress-bar">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
            <span>1</span>
            <span className="step-label">Request OTP</span>
          </div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
            <span>2</span>
            <span className="step-label">Verify OTP</span>
          </div>
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
            <span>3</span>
            <span className="step-label">New Password</span>
          </div>
        </div>

        {error && (
          <div className="error-message">
            <i className="fas fa-exclamation-triangle"></i> {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            <i className="fas fa-check-circle"></i> {success}
          </div>
        )}

        <form onSubmit={handleFormSubmit}>
          {renderStep()}
        </form>

        <div className="modal-footer">
          <p>
            Remember your password? 
            <button 
              type="button" 
              onClick={onSwitchToLogin}
              disabled={isLoading}
            >
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;