import React, { useState } from 'react';
import './SignUp.css';



const SignUp = ({ onClose, onSwitchToLogin, currentLanguage }) => {
  const [accountType, setAccountType] = useState('user');
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    specialization: '',
    hospitalName: '',
    licenseNumber: '',
    termsAgreed: false
  });

  const translations = {
    english: {
      title: "Create Your Account",
      subtitle: "Join thousands of healthcare professionals using MediPredict",
      user: "Patient/User",
      doctor: "Medical Professional",
      hospital: "Hospital/Clinic",
      next: "Next",
      previous: "Previous",
      createAccount: "Create Account",
      alreadyHaveAccount: "Already have an account?",
      login: "Log In",
      step1: "Account Type",
      step2: "Personal Information",
      step3: "Complete Registration",
      email: "Email Address",
      password: "Password",
      confirmPassword: "Confirm Password",
      firstName: "First Name",
      lastName: "Last Name",
      specialization: "Specialization",
      hospitalName: "Hospital/Clinic Name",
      licenseNumber: "License Number",
      terms: "I agree to the Terms and Conditions",
      selectLanguage: "Select Language",
      loading: "Creating Account...",
      error: "Error creating account. Please try again."
    },
    hindi: {
      title: "अपना खाता बनाएं",
      subtitle: "मेडीप्रिडिक्ट का उपयोग करने वाले हजारों स्वास्थ्य देखभाल पेशेवरों में शामिल हों",
      user: "मरीज/उपयोगकर्ता",
      doctor: "चिकित्सा पेशेवर",
      hospital: "अस्पताल/क्लिनिक",
      next: "अगला",
      previous: "पिछला",
      createAccount: "खाता बनाएं",
      alreadyHaveAccount: "क्या आपके पास पहले से एक खाता मौजूद है?",
      login: "लॉग इन",
      step1: "खाते का प्रकार",
      step2: "व्यक्तिगत जानकारी",
      step3: "पंजीकरण पूरा करें",
      email: "ईमेल पता",
      password: "पासवर्ड",
      confirmPassword: "पासवर्ड की पुष्टि करें",
      firstName: "पहला नाम",
      lastName: "उपनाम",
      specialization: "विशेषज्ञता",
      hospitalName: "अस्पताल/क्लिनिक का नाम",
      licenseNumber: "लाइसेंस नंबर",
      terms: "मैं नियम और शर्तों से सहमत हूं",
      selectLanguage: "भाषा चुनें",
      loading: "खाता बन रहा है...",
      error: "खाता बनाने में त्रुटि। कृपया पुनः प्रयास करें।"
    },
    punjabi: {
      title: "ਆਪਣਾ ਖਾਤਾ ਬਣਾਓ",
      subtitle: "ਮੈਡੀਪ੍ਰੀਡਿਕਟ ਦੀ ਵਰਤੋਂ ਕਰ ਰਹੇ ਹਜ਼ਾਰਾਂ ਸਿਹਤ ਸੰਭਾਲ ਪੇਸ਼ੇਵਰਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ",
      user: "ਮਰੀਜ਼/ਯੂਜ਼ਰ",
      doctor: "ਮੈਡੀਕਲ ਪੇਸ਼ੇਵਰ",
      hospital: "ਹਸਪਤਾਲ/ਕਲੀਨਿਕ",
      next: "ਅਗਲਾ",
      previous: "ਪਿਛਲਾ",
      createAccount: "ਖਾਤਾ ਬਣਾਓ",
      alreadyHaveAccount: "ਕੀ ਤੁਹਾਡੇ ਕੋਲ ਪਹਿਲਾਂ ਤੋਂ ਖਾਤਾ ਮੌਜੂਦ ਹੈ?",
      login: "ਲਾਗਿਨ",
      step1: "ਖਾਤੇ ਦੀ ਕਿਸਮ",
      step2: "ਨਿੱਜੀ ਜਾਣਕਾਰੀ",
      step3: "ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਪੂਰਾ ਕਰੋ",
      email: "ਈਮੇਲ ਪਤਾ",
      password: "ਪਾਸਵਰਡ",
      confirmPassword: "ਪਾਸਵਰਡ ਪੁਸ਼ਟੀ ਕਰੋ",
      firstName: "ਪਹਿਲਾ ਨਾਮ",
      lastName: "ਆਖਰੀ ਨਾਮ",
      specialization: "ਮਹਾਰਤ",
      hospitalName: "ਹਸਪਤਾਲ/ਕਲੀਨਿਕ ਦਾ ਨਾਮ",
      licenseNumber: "ਲਾਇਸੈਂਸ ਨੰਬਰ",
      terms: "ਮੈਂ ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ ਨਾਲ ਸਹਿਮਤ ਹਾਂ",
      selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
      loading: "ਖਾਤਾ ਬਣ ਰਿਹਾ ਹੈ...",
      error: "ਖਾਤਾ ਬਣਾਉਣ ਵਿੱਚ ਗਲਤੀ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"
    },
    bengali: {
      title: "আপনার অ্যাকাউন্ট তৈরি করুন",
      subtitle: "মেডিপ্রেডিক্ট ব্যবহার করে হাজার হাজার স্বাস্থ্যসেবা পেশাদারের সাথে যোগ দিন",
      user: "রোগী/ব্যবহারকারী",
      doctor: "চিকিৎসা পেশাদার",
      hospital: "হাসপাতাল/ক্লিনিক",
      next: "পরবর্তী",
      previous: "পূর্ববর্তী",
      createAccount: "অ্যাকাউন্ট তৈরি করুন",
      alreadyHaveAccount: "ইতিমধ্যে একটি অ্যাকাউন্ট আছে?",
      login: "লগ ইন",
      step1: "অ্যাকাউন্টের ধরন",
      step2: "ব্যক্তিগত তথ্য",
      step3: "নিবন্ধন সম্পূর্ণ করুন",
      email: "ইমেল ঠিকানা",
      password: "পাসওয়ার্ড",
      confirmPassword: "পাসওয়ার্ড নিশ্চিত করুন",
      firstName: "নামের প্রথম অংশ",
      lastName: "নামের শেষ অংশ",
      specialization: "বিশেষীকরণ",
      hospitalName: "হাসপাতাল/ক্লিনিকের নাম",
      licenseNumber: "লাইসেন্স নম্বর",
      terms: "আমি শর্তাবলী এবং নিয়মে সম্মত",
      selectLanguage: "ভাষা নির্বাচন করুন",
      loading: "অ্যাকাউন্ট তৈরি হচ্ছে...",
      error: "অ্যাকাউন্ট তৈরি করতে ত্রুটি৷ আবার চেষ্টা করুন."
    }
  };

  const t = translations[currentLanguage];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match");
      return false;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }
    if (!formData.termsAgreed) {
      setError("You must agree to the terms and conditions");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setError('');

    try {
      // Map accountType to role for backend
      const roleMap = {
        'user': 'patient',
        'doctor': 'doctor', 
        'hospital': 'hospital'
      };

      // In your SignUp.js handleSubmit function, update the userData construction:
const userData = {
  email: formData.email,
  password: formData.password,
  role: roleMap[accountType],
  firstName: formData.firstName,
  lastName: formData.lastName,
  phone: formData.phone || '', // Add phone field
  ...(accountType === 'doctor' && { 
    specialization: formData.specialization,
    licenseNumber: formData.licenseNumber
  }),
  ...(accountType === 'hospital' && {
    hospitalName: formData.hospitalName,
    licenseNumber: formData.licenseNumber
  })
};

      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      console.log('Registration successful:', data);
      
      // Redirect based on user type after successful registration
      setTimeout(() => {
        if (accountType === 'user') {
          window.location.href = 'http://localhost:3000';
        } else if (accountType === 'doctor') {
          window.location.href = 'http://localhost:3002';
        } else {
          window.location.href = 'http://localhost:3003';
        }
      }, 1000);

    } catch (error) {
      console.error('Registration error:', error);
      setError(error.message || t.error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="step-content">
            <h3>{t.step1}</h3>
            <div className="account-type-selector">
              <div 
                className={`account-type-card ${accountType === 'user' ? 'selected' : ''}`}
                onClick={() => setAccountType('user')}
              >
                <i className="fas fa-user"></i>
                <h4>{t.user}</h4>
                <p>Access your health predictions and track your medical data</p>
              </div>
              <div 
                className={`account-type-card ${accountType === 'doctor' ? 'selected' : ''}`}
                onClick={() => setAccountType('doctor')}
              >
                <i className="fas fa-user-md"></i>
                <h4>{t.doctor}</h4>
                <p>Get AI-powered insights for your patients and clinical decisions</p>
              </div>
              <div 
                className={`account-type-card ${accountType === 'hospital' ? 'selected' : ''}`}
                onClick={() => setAccountType('hospital')}
              >
                <i className="fas fa-hospital"></i>
                <h4>{t.hospital}</h4>
                <p>Manage multiple practitioners and access enterprise features</p>
              </div>
            </div>
            <button className="btn btn-primary next-btn" onClick={() => setStep(2)}>
              {t.next} <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        );
      case 2:
        return (
          <div className="step-content">
            <h3>{t.step2}</h3>
            <div className="form-group">
              <label>{t.email}</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>{t.password}</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>{t.confirmPassword}</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>{t.firstName}</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>{t.lastName}</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
            {accountType === 'doctor' && (
              <div className="form-group">
                <label>{t.specialization}</label>
                <input
                  type="text"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleInputChange}
                  required
                />
              </div>
            )}
            {accountType === 'hospital' && (
              <div className="form-group">
                <label>{t.hospitalName}</label>
                <input
                  type="text"
                  name="hospitalName"
                  value={formData.hospitalName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            )}
            {(accountType === 'doctor' || accountType === 'hospital') && (
              <div className="form-group">
                <label>{t.licenseNumber}</label>
                <input
                  type="text"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleInputChange}
                  required
                />
              </div>
            )}
            <div className="step-buttons">
              <button className="btn btn-outline" onClick={() => setStep(1)}>
                <i className="fas fa-arrow-left"></i> {t.previous}
              </button>
              <button className="btn btn-primary" onClick={() => setStep(3)}>
                {t.next} <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="step-content">
            <h3>{t.step3}</h3>
            <div className="review-section">
              <h4>Please review your information:</h4>
              <p><strong>Account Type:</strong> {accountType}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
              {accountType === 'doctor' && formData.specialization && (
                <p><strong>Specialization:</strong> {formData.specialization}</p>
              )}
              {accountType === 'hospital' && formData.hospitalName && (
                <p><strong>Hospital/Clinic Name:</strong> {formData.hospitalName}</p>
              )}
              {(accountType === 'doctor' || accountType === 'hospital') && formData.licenseNumber && (
                <p><strong>License Number:</strong> {formData.licenseNumber}</p>
              )}
            </div>
            <div className="form-group checkbox-group">
              <input
                type="checkbox"
                name="termsAgreed"
                id="termsAgreed"
                checked={formData.termsAgreed}
                onChange={handleInputChange}
                required
              />
              <label htmlFor="termsAgreed">{t.terms}</label>
            </div>
            
            {error && (
              <div className="error-message">
                <i className="fas fa-exclamation-triangle"></i> {error}
              </div>
            )}
            
            <div className="step-buttons">
              <button className="btn btn-outline" onClick={() => setStep(2)}>
                <i className="fas fa-arrow-left"></i> {t.previous}
              </button>
              <button 
                className={`btn btn-primary ${isLoading ? 'loading' : ''}`} 
                onClick={handleSubmit}
                disabled={!formData.termsAgreed || isLoading}
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> {t.loading}
                  </>
                ) : (
                  t.createAccount
                )}
              </button>
            </div>
          </div>
        );
      default:
        return <div>Step not found</div>;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content signup-modal">
        <button className="close-btn" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        <div className="modal-header">
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
        <div className="progress-bar">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
            <span>1</span>
          </div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
            <span>2</span>
          </div>
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
            <span>3</span>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          {renderStep()}
        </form>
        <div className="modal-footer">
          <p>{t.alreadyHaveAccount} <button type="button" onClick={onSwitchToLogin}>{t.login}</button></p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;