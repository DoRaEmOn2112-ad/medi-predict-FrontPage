import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './Login/login';
import SignUp from './SignUp/SignUp';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('english');
  const [activeSection, setActiveSection] = useState('home');
  const [selectedBlogPost, setSelectedBlogPost] = useState(null);

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let currentSection = 'home';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          currentSection = section.id;
        }
      });
      
      setActiveSection(currentSection);
      
      // Update wave position based on scroll
      updateWavePosition();
    };

    const updateWavePosition = () => {
      const scrollPosition = window.scrollY;
      const waveElements = document.querySelectorAll('.wave-layer');
      
      waveElements.forEach((wave, index) => {
        // Different speeds for parallax effect
        const speed = 0.03 * (index + 1);
        const yPosition = -(scrollPosition * speed);
        wave.style.transform = `translateY(${yPosition}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReadMore = (post) => {
    setSelectedBlogPost(post);
  };

  const handleCloseBlogModal = () => {
    setSelectedBlogPost(null);
  };

  const translations = {
    english: {
      home: "Home",
      howItWorks: "How It Works",
      features: "Features",
      pricing: "Pricing",
      about: "About Us",
      login: "Log In",
      signup: "Sign Up",
      heroTitle: "AI-Powered Medical Predictions for Better Patient Outcomes",
      heroText: "MediPredict helps healthcare professionals make accurate predictions about disease progression, treatment effectiveness, and patient risks using advanced machine learning algorithms.",
      getStarted: "Get Started",
      learnMore: "Learn More",
      featuresTitle: "Powerful Features for Modern Healthcare",
      featuresSubtitle: "MediPredict offers a suite of tools designed to enhance clinical decision-making and improve patient care.",
      blogTitle: "Latest from our Blog",
      blogSubtitle: "Stay updated with the latest news and insights from MediPredict.",
      readMore: "Read More",
      requestDemo: "Request a Demo",
      signUpNow: "Sign Up Now",
      close: "Close",
      postedOn: "Posted on",
      author: "Author"
    },
    hindi: {
      home: "होम",
      howItWorks: "कैसे काम करता है",
      features: "विशेषताएं",
      pricing: "मूल्य निर्धारण",
      about: "हमारे बारे में",
      login: "लॉग इन",
      signup: "साइन अप",
      heroTitle: "बेहतर रोगी परिणामों के लिए एआई-संचालित चिकित्सा भविष्यवाणियां",
      heroText: "मेडीप्रिडिक्ट उन्नत मशीन लर्निंग एल्गोरिदम का उपयोग करके बीमारी की प्रगति, उपचार की प्रभावशीलता और रोगी जोखिमों के बारे में सटीक भविष्यवाणियाँ करने में स्वास्थ्य देखभाल पेशेवरों की मदद करता है।",
      getStarted: "शुरू हो जाओ",
      learnMore: "और जानें",
      featuresTitle: "आधुनिक स्वास्थ्य सेवा के लिए शक्तिशाली सुविधाएँ",
      featuresSubtitle: "मेडीप्रिडिक्ट नैदानिक निर्णय लेने को बढ़ाने और रोगी देखभाल में सुधार के लिए डिज़ाइन किए गए उपकरणों का एक सूट प्रदान करता है。",
      blogTitle: "हमारे ब्लॉग से नवीनतम",
      blogSubtitle: "मेडीप्रिडिक्ट से नवीनतम समाचार और अंतर्दृष्टि के साथ अपडेटेड रहें।",
      readMore: "और पढ़ें",
      requestDemo: "डेमो का अनुरोध करें",
      signUpNow: "अभी साइनअप करें",
      close: "बंद करे",
      postedOn: "पर पोस्ट किया गया",
      author: "लेखक"
    },
    punjabi: {
      home: "ਘਰ",
      howItWorks: "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
      features: "ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ",
      pricing: "ਕੀਮਤ",
      about: "ਸਾਡੇ ਬਾਰੇ",
      login: "ਲਾਗਿਨ",
      signup: "ਸਾਇਨ ਅਪ",
      heroTitle: "ਬਿਹਤਰ ਮरੀਜ਼ ਨਤੀਜਿਆਂ ਲਈ ਏਆਈ-ਸੰਚਾਲਿਤ ਮੈਡीਕਲ ਭਵਿੱਖਬਾਣੀ",
      heroText: "ਮੈਡੀਪ੍ਰੀਡਿਕਟ ਉਨ੍ਹਾਂਤ ਮਸ਼ੀਨ ਲਰਨਿੰਗ ਅਲਗੋਰਿਦਮਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਬਿਮਾਰੀ ਦੀ ਤरੱਕੀ, ਇਲਾਜ ਦੀ ਪ੍ਰਭਾਵਸ਼ੀਲਤਾ ਅਤੇ ਮਰੀਜ਼ ਦੇ ਖतਰਿਆਂ ਬਾਰੇ ਸਹੀ ਭਵਿੱਖਬਾਣੀ ਕਰਨ ਵਿੱਚ ਸਿਹਤ ਸੰਭਾਲ ਪेਸ਼ੇਵਰਾਂ ਦੀ ਮਦਦ ਕਰਦਾ ਹੈ।",
      getStarted: "ਸ਼ੁਰੂ ਕਰੋ",
      learnMore: "ਹੋਰ ਜਾਣੋ",
      featuresTitle: "ਆਧੁਨਿਕ ਸਿਹਤ ਸੰਭਾਲ ਲਈ ਸ਼ਕਤੀਸ਼ਾਲੀ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ",
      featuresSubtitle: "ਮੈਡੀਪ੍ਰੀਡਿਕਟ क्लिनिकल निरणा लੈਣ ਵਿੱਚ ਸੁਧਾਰ ਅਤੇ ਮਰੀਜ਼ ਦੀ ਦੇਖਭਾਲ ਵਿੱਚ ਸੁਧਾਰ ਲਈ ਤੈਅ ਕੀਤੇ ਗਏ ਟੂਜ਼ ਦਾ ਇੱਕ ਸੂਟ ਪੇਸ਼ ਕਰਦਾ ਹੈ।",
      blogTitle: "ਸਾਡੇ ਬਲੌਗ ਤੋਂ ਨਵੀਨਤਮ",
      blogSubtitle: "ਮੈਡੀਪ੍ਰੀਡਿਕਟ ਤੋਂ ਨਵੀਨਤਮ ਸਮਾਚਾਰ ਅਤੇ ਸੂਝਾਂ ਨਾਲ ਅੱਪਡੇਟ ਰਹੋ।",
      readMore: "ਹੋਰ ਪੜ੍ਹੋ",
      requestDemo: "ਡੈਮੋ ਦੀ ਬੇਨਤੀ ਕਰੋ",
      signUpNow: "ਹੁਣੇ ਸਾਈਨ ਅਪ ਕਰੋ",
      close: "ਬੰਦ ਕਰੋ",
      postedOn: "'ਤੇ ਪੋਸਟ ਕੀਤਾ ਗਿਆ",
      author: "ਲੇਖਕ"
    },
    bengali: {
      home: "হোম",
      howItWorks: "কিভাবে কাজ করে",
      features: "বৈশিষ্ট্য",
      pricing: "মূল্য নির্ধারণ",
      about: "আমাদের সম্পর্কে",
      login: "লগ ইন",
      signup: "সাইন আপ",
      heroTitle: "ভাল রোগীর ফলাফলের জন্য এআই-চালিত মেডিক্যাল ভবিষ্যদ্বাণী",
      heroText: "উন্নত মেশিন লার্নিং অ্যালগরিদম ব্যবহার করে রোগের অগ্রগতি, চিকিত্সার কার্যকারিতা এবং রোগীর ঝুঁকি সম্পর্কে সঠিক ভবিষ্যদ্বাণী করতে মেডিপ্রেডিক্ট স্বাস্থ্যসেবা পেশাদারদের সহায়তা করে।",
      getStarted: "শুরু করুন",
      learnMore: "আরও জানুন",
      featuresTitle: "আধুনিক স্বাস্থ্যসেবার জন্য শক্তিশালী বৈশিষ্ট্য",
      featuresSubtitle: "মেডিপ্রেডিক্ট ক্লিনিকাল সিদ্ধান্ত গ্রহণ উন্নত করতে এবং রোগীর যত্ন улучত করার জন্য ডিজাইন করা সরঞ্জামগুলির একটি স্যুট অফার করে।",
      blogTitle: "আমাদের ব্লগ থেকে সর্বশেষ",
      blogSubtitle: "মেডিপ্রেডিক্ট থেকে সর্বশেষ খবর এবং তথ্য দিয়ে আপ টু ডেট থাকুন।",
      readMore: "আরও পড়ুন",
      requestDemo: "একটি ডেমো অনুরোধ করুন",
      signUpNow: "এখনই সাইন আপ করুন",
      close: "বন্ধ",
      postedOn: "পোস্ট হয়েছে",
      author: "লেখক"
    }
  };

  const t = translations[currentLanguage];

  // Blog data with full content
  const blogPosts = [
    {
      id: 1,
      title: "How AI is Transforming Healthcare",
      excerpt: "Discover how artificial intelligence is revolutionizing patient care and medical research.",
      date: "May 15, 2023",
      category: "AI in Healthcare",
      author: "Dr. Sarah Johnson",
      content: `
        <p>Artificial intelligence is rapidly transforming the healthcare industry, offering new ways to diagnose, treat, and prevent diseases. With the ability to analyze vast amounts of medical data, AI algorithms can identify patterns and make predictions that were previously impossible.</p>
        
        <p>One of the most significant applications of AI in healthcare is in medical imaging. AI-powered systems can analyze X-rays, MRIs, and CT scans with incredible accuracy, often detecting abnormalities that might be missed by human eyes.</p>
        
        <h3>Key Benefits of AI in Healthcare:</h3>
        <ul>
          <li>Early disease detection through pattern recognition</li>
          <li>Personalized treatment plans based on patient data</li>
          <li>Automated administrative tasks to reduce workload</li>
          <li>Drug discovery and development acceleration</li>
          <li>Remote patient monitoring and telemedicine</li>
        </ul>
        
        <p>At MediPredict, we're leveraging these advancements to create predictive models that help healthcare professionals make more informed decisions about patient care. Our algorithms analyze historical patient data to predict disease progression and recommend optimal treatment paths.</p>
        
        <p>The future of healthcare is undoubtedly intertwined with AI technology. As these systems become more sophisticated and accessible, we can expect to see significant improvements in patient outcomes across all areas of medicine.</p>
      `
    },
    {
      id: 2,
      title: "Predictive Analytics in Patient Outcomes",
      excerpt: "Learn how predictive models are helping doctors make better treatment decisions.",
      date: "April 28, 2023",
      category: "Data Science",
      author: "Dr. Michael Rodriguez",
      content: `
        <p>Predictive analytics is revolutionizing patient care by enabling healthcare providers to anticipate health issues before they become critical. By analyzing historical and real-time data, predictive models can identify patients at risk of developing certain conditions, allowing for early intervention.</p>
        
        <p>These models consider numerous factors including patient demographics, medical history, lifestyle factors, and genetic information to create comprehensive risk assessments.</p>
        
        <h3>How Predictive Analytics Works:</h3>
        <ol>
          <li>Data collection from electronic health records (EHRs)</li>
          <li>Data cleaning and preprocessing</li>
          <li>Feature selection and engineering</li>
          <li>Model training using machine learning algorithms</li>
          <li>Validation and deployment</li>
          <li>Continuous learning and improvement</li>
        </ol>
        
        <p>At MediPredict, we've seen remarkable results with our predictive analytics platform. In one recent study, our models accurately predicted patient readmission risk with 89% accuracy, allowing hospitals to implement preventive measures that reduced readmissions by 23%.</p>
        
        <p>As the technology continues to evolve, we expect predictive analytics to become an integral part of standard care protocols, helping to create a more proactive and preventive healthcare system.</p>
      `
    },
    {
      id: 3,
      title: "The Future of Telemedicine with AI",
      excerpt: "Explore how AI-powered tools are enhancing remote healthcare delivery.",
      date: "March 12, 2023",
      category: "Telemedicine",
      author: "Dr. Amanda Lewis",
      content: `
        <p>The COVID-19 pandemic accelerated the adoption of telemedicine, but AI is what will truly transform it into a mainstream healthcare delivery method. AI-enhanced telemedicine platforms can provide more accurate diagnoses, personalized treatment recommendations, and continuous patient monitoring.</p>
        
        <p>These systems use natural language processing to understand patient symptoms, computer vision to analyze visual symptoms, and machine learning to recommend appropriate next steps.</p>
        
        <h3>AI Applications in Telemedicine:</h3>
        <ul>
          <li><strong>Symptom checkers:</strong> AI chatbots that guide patients through preliminary diagnoses</li>
          <li><strong>Remote monitoring:</strong> Wearable devices that track vital signs and alert providers to concerning changes</li>
          <li><strong>Medical imaging analysis:</strong> Algorithms that can read scans and images sent by patients</li>
          <li><strong>Personalized treatment plans:</strong> AI that considers patient history, genetics, and current symptoms</li>
          <li><strong>Mental health support:</strong> AI-powered therapy and counseling tools</li>
        </ul>
        
        <p>At MediPredict, we're developing AI tools specifically designed for telemedicine applications. Our recent pilot program with rural clinics showed a 35% improvement in diagnostic accuracy when using our AI-assisted telemedicine platform compared to traditional telemedicine approaches.</p>
        
        <p>The integration of AI with telemedicine not only makes healthcare more accessible but also significantly improves its quality. As these technologies continue to advance, we can expect telemedicine to become a primary method of healthcare delivery for many conditions.</p>
      `
    }
  ];

  return (
    <div className="App">
      {/* Header */}
      <header>
        <div className="container">
          <div className="navbar">
            <div className="logo">
              <i className="fas fa-brain-medical"></i>
              <span>MediPredict</span>
            </div>
            <div className="nav-links">
              <a 
                href="#home" 
                className={activeSection === 'home' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              >
                {t.home}
              </a>
              <a 
                href="#how-it-works" 
                className={activeSection === 'how-it-works' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('how-it-works'); }}
              >
                {t.howItWorks}
              </a>
              <a 
                href="#features" 
                className={activeSection === 'features' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
              >
                {t.features}
              </a>
              {/*<a 
                href="#pricing" 
                className={activeSection === 'pricing' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}
              >
                {t.pricing}
              </a>*/}
              <a 
                href="#blog" 
                className={activeSection === 'blog' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection('blog'); }}
              >
                Blog
              </a>
            </div>
            <div className="header-right">
              <div className="language-selector">
                <select 
                  value={currentLanguage} 
                  onChange={(e) => setCurrentLanguage(e.target.value)}
                  className="language-dropdown"
                >
                  <option value="english">English</option>
                  <option value="hindi">हिन्दी</option>
                  <option value="punjabi">ਪੰਜਾਬੀ</option>
                  <option value="bengali">বাংলা</option>
                </select>
              </div>
              <div className="auth-buttons">
                <button 
                  className="btn btn-outline" 
                  onClick={() => setShowLogin(true)}
                >
                  {t.login}
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={() => setShowSignUp(true)}
                >
                  {t.signup}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="cloud-wave-container">
          <div className="wave-layer wave-1"></div>
          <div className="wave-layer wave-2"></div>
          <div className="wave-layer wave-3"></div>
          <div className="cloud cloud-1"></div>
          <div className="cloud cloud-2"></div>
          <div className="cloud cloud-3"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>{t.heroTitle}</h1>
              <p>{t.heroText}</p>
              <div className="hero-buttons">
                <button 
                  className="btn btn-primary" 
                  onClick={() => setShowSignUp(true)}
                >
                  {t.getStarted}
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={() => scrollToSection('features')}
                >
                  {t.learnMore}
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <div className="floating-element element1">
                <i className="fas fa-heartbeat"></i>
              </div>
              <div className="floating-element element2">
                <i className="fas fa-brain"></i>
              </div>
              <div className="floating-element element3">
                <i className="fas fa-chart-line"></i>
              </div>
              <div className="main-visual">
                <div className="pulse-ring"></div>
                <div className="pulse-ring delay-1"></div>
                <div className="pulse-ring delay-2"></div>
                <i className="fas fa-robot"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <div className="section-title">
            <h2>{t.featuresTitle}</h2>
            <p>{t.featuresSubtitle}</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Predictive Analytics</h3>
              <p>Leverage machine learning to predict disease progression and identify at-risk patients.</p>
              <div className="feature-hover-content">
                <h4>How it helps:</h4>
                <ul>
                  <li>Early intervention opportunities</li>
                  <li>Risk stratification</li>
                  <li>Personalized care plans</li>
                </ul>
                <button className="btn btn-outline">Learn More</button>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-user-md"></i>
              </div>
              <h3>Treatment Optimization</h3>
              <p>Get personalized treatment recommendations based on similar patient outcomes.</p>
              <div className="feature-hover-content">
                <h4>How it helps:</h4>
                <ul>
                  <li>Evidence-based decisions</li>
                  <li>Reduced trial and error</li>
                  <li>Improved success rates</li>
                </ul>
                <button className="btn btn-outline">Learn More</button>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-notes-medical"></i>
              </div>
              <h3>Electronic Health Records</h3>
              <p>Seamless integration with your existing EHR systems for comprehensive patient data.</p>
              <div className="feature-hover-content">
                <h4>How it helps:</h4>
                <ul>
                  <li>Centralized data access</li>
                  <li>Reduced administrative work</li>
                  <li>Comprehensive patient view</li>
                </ul>
                <button className="btn btn-outline">Learn More</button>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>HIPAA Compliant</h3>
              <p>Full compliance with healthcare privacy regulations to keep patient data secure.</p>
              <div className="feature-hover-content">
                <h4>How it helps:</h4>
                <ul>
                  <li>Data encryption</li>
                  <li>Access controls</li>
                  <li>Audit trails</li>
                </ul>
                <button className="btn btn-outline">Learn More</button>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>Mobile Access</h3>
              <p>Access predictions and patient insights from anywhere with our mobile app.</p>
              <div className="feature-hover-content">
                <h4>How it helps:</h4>
                <ul>
                  <li>Real-time updates</li>
                  <li>On-the-go access</li>
                  <li>Push notifications</li>
                </ul>
                <button className="btn btn-outline">Learn More</button>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-bell"></i>
              </div>
              <h3>Real-time Alerts</h3>
              <p>Receive instant notifications for critical patient predictions and risk factors.</p>
              <div className="feature-hover-content">
                <h4>How it helps:</h4>
                <ul>
                  <li>Timely interventions</li>
                  <li>Priority notifications</li>
                  <li>Custom alert settings</li>
                </ul>
                <button className="btn btn-outline">Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="section-title">
            <h2>How MediPredict Works</h2>
            <p>Our platform integrates seamlessly into your clinical workflow to provide actionable insights.</p>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Connect Your Data</h3>
              <p>Securely integrate with your existing EHR systems or upload patient data.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Run Predictions</h3>
              <p>Select from our library of prediction models or create custom ones.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Review Insights</h3>
              <p>Get easy-to-understand reports and visualizations of prediction results.</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Take Action</h3>
              <p>Use our recommendations to inform treatment decisions and improve outcomes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog" id="blog">
        <div className="container">
          <div className="section-title">
            <h2>{t.blogTitle}</h2>
            <p>{t.blogSubtitle}</p>
          </div>
          <div className="blog-grid">
            {blogPosts.map(post => (
              <div className="blog-card" key={post.id}>
                <div className="blog-card-image">
                  <div className="blog-category">{post.category}</div>
                </div>
                <div className="blog-card-content">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-card-footer">
                    <span>{post.date}</span>
                    <button 
                      className="btn-text"
                      onClick={() => handleReadMore(post)}
                    >
                      {t.readMore} <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-title">
            <h2>Trusted by Healthcare Professionals</h2>
            <p>See what doctors and medical staff are saying about MediPredict.</p>
          </div>
          <div className="testimonial-cards">
            <div className="testimonial-card">
              <div className="testimonial-text">
                "MediPredict has transformed how we approach patient care. The predictions have been remarkably accurate and have helped us intervene earlier with at-risk patients."
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">DR</div>
                <div>
                  <h4>Dr. Sarah Johnson</h4>
                  <p>Chief of Medicine, City Hospital</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-text">
                "The treatment optimization feature alone has improved our patient outcomes by 23%. This is exactly what modern healthcare needs - data-driven decision support."
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">MR</div>
                <div>
                  <h4>Dr. Michael Rodriguez</h4>
                  <p>Oncology Specialist</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-text">
                "Integration was seamless with our existing systems. My staff was able to start using MediPredict with minimal training, and the results have been impressive."
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">AL</div>
                <div>
                  <h4>Dr. Amanda Lewis</h4>
                  <p>Medical Director, Health Network</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Transform Patient Care?</h2>
          <p>Join thousands of healthcare professionals using MediPredict to make data-driven decisions and improve patient outcomes.</p>
          <div className="cta-buttons">
            <button className="btn btn-light">{t.requestDemo}</button>
            <button 
              className="btn btn-outline" 
              style={{borderColor: 'white', color: 'white'}}
              onClick={() => setShowSignUp(true)}
            >
              {t.signUpNow}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h3>MediPredict</h3>
              <p>AI-powered medical predictions for better patient outcomes and clinical decision-making.</p>
              <div className="social-links">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
            <div className="footer-column">
              <h3>Product</h3>
              <ul>
                <li><a href="#">Features</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Use Cases</a></li>
                <li><a href="#">Integrations</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Resources</h3>
              <ul>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Case Studies</a></li>
                <li><a href="#">Webinars</a></li>
                <li><a href="#">Documentation</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Company</h3>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2023 MediPredict. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {showLogin && (
        <Login 
          onClose={() => setShowLogin(false)} 
          onSwitchToSignUp={() => {
            setShowLogin(false);
            setShowSignUp(true);
          }}
          currentLanguage={currentLanguage}
        />
      )}

      {/* SignUp Modal */}
      {showSignUp && (
        <SignUp 
          onClose={() => setShowSignUp(false)} 
          onSwitchToLogin={() => {
            setShowSignUp(false);
            setShowLogin(true);
          }}
          currentLanguage={currentLanguage}
        />
      )}

      {/* Blog Post Modal */}
      {selectedBlogPost && (
        <div className="modal-overlay blog-modal-overlay" onClick={handleCloseBlogModal}>
          <div className="blog-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={handleCloseBlogModal}>
              <i className="fas fa-times"></i>
            </button>
            <div className="blog-modal-header">
              <div className="blog-modal-category">{selectedBlogPost.category}</div>
              <h2>{selectedBlogPost.title}</h2>
              <div className="blog-modal-meta">
                <span>{t.postedOn} {selectedBlogPost.date}</span>
                <span>{t.author}: {selectedBlogPost.author}</span>
              </div>
            </div>
            <div 
              className="blog-modal-body"
              dangerouslySetInnerHTML={{ __html: selectedBlogPost.content }}
            ></div>
            <div className="blog-modal-footer">
              <button className="btn btn-primary" onClick={handleCloseBlogModal}>
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;