import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ChevronRight, GraduationCap, Briefcase, Building2, ShieldCheck, AlertCircle, ArrowLeft, Sun, Moon, CheckCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import CustomCaptcha from '../components/CustomCaptcha';
import { authAPI, setAuthToken } from '../utils/apiService';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeRole, setActiveRole] = useState('STUDENT');
  const [error, setError] = useState('');
  const [isRobot, setIsRobot] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  // Reset captcha state when role changes
  useEffect(() => {
    setIsRobot(false);
    setCaptchaVerified(false);
  }, [activeRole]);

  const handleRobotCheckbox = () => {
    if (activeRole === 'STUDENT') {
      // For Student role, show CAPTCHA popup
      if (!isRobot) {
        setShowCaptcha(true);
      } else {
        setIsRobot(false);
        setCaptchaVerified(false);
      }
    } else {
      // For other roles, simple checkbox toggle
      setIsRobot(!isRobot);
    }
  };

  const handleCaptchaVerify = (success) => {
    if (success) {
      setIsRobot(true);
      setCaptchaVerified(true);
      setShowCaptcha(false);
    }
  };

  const handleCaptchaClose = () => {
    setShowCaptcha(false);
    setIsRobot(false);
    setCaptchaVerified(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    // Check if "I am not a robot" is verified
    if (!isRobot) {
      setError('Please verify that you are not a robot.');
      return;
    }

    // For Student role, ensure CAPTCHA was verified
    if (activeRole === 'STUDENT' && !captchaVerified) {
      setError('Please complete the CAPTCHA verification.');
      return;
    }

    try {
      setLoading(true);
      const response = await authAPI.login(email, password, activeRole);
      
      if (response.success) {
        // Store token and user info
        setAuthToken(response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        localStorage.setItem('refreshToken', response.refreshToken);

        // Track unique users for Admin/Officer dashboards
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (!users.find(u => u.email === response.user.email)) {
            users.push(response.user);
            localStorage.setItem('users', JSON.stringify(users));
        }
        
        // Navigate to dashboard
        navigate('/dashboard');
      } else {
        setError(response.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { id: 'STUDENT', icon: GraduationCap, label: 'Student', desc: 'Apply for your dream jobs' },
    { id: 'RECRUITER', icon: Building2, label: 'Recruiter', desc: 'Find top talent for your company' },
    { id: 'PLACEMENT_OFFICER', icon: Briefcase, label: 'Officer', desc: 'Manage placements & reports' },
    { id: 'ADMIN', icon: ShieldCheck, label: 'Admin', desc: 'System control & settings' }
  ];

  return (
    <div className="flex-center" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--bg-primary)', position: 'relative' }}>
      <button 
        onClick={toggleTheme}
        className="theme-toggle"
        style={{ position: 'absolute', top: '2rem', right: '2rem' }}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>
      <div className="glass animate-fade-in" style={{ width: '100%', maxWidth: '1000px', display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr', overflow: 'hidden' }}>
        
        {/* Left Side - Hero Info */}
        <div style={{ padding: '3rem', background: 'rgba(99, 102, 241, 0.05)', borderRight: '1px solid var(--glass-border)' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-gray)', fontSize: '0.9rem' }}>
            <ArrowLeft size={16} /> Back to Home
          </Link>
          
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>NexStep</h1>
          <p style={{ color: 'var(--text-gray)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            The ultimate placement interaction system for modern institutions. Bridging the gap between talent and opportunity.
          </p>
          
          <p style={{ color: 'var(--text-gray)', marginBottom: '1rem', fontSize: '0.9rem', fontWeight: 600 }}>
            Select your role:
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {roles.map(role => (
              <div 
                key={role.id}
                onClick={() => { setActiveRole(role.id); setError(''); }}
                className={`glass-card ${activeRole === role.id ? 'active' : ''}`}
                style={{ 
                  padding: '1.2rem', 
                  cursor: 'pointer',
                  border: activeRole === role.id ? '1px solid var(--primary)' : '1px solid var(--card-border)',
                  background: activeRole === role.id ? 'rgba(99, 102, 241, 0.1)' : 'var(--card-bg)',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ 
                    padding: '0.8rem', 
                    borderRadius: '12px', 
                    background: activeRole === role.id ? 'var(--primary)' : 'var(--card-bg)',
                    color: activeRole === role.id ? 'white' : 'var(--text-primary)'
                  }}>
                    <role.icon size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{role.label}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>{role.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div style={{ padding: '4rem' }}>
          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Welcome Back</h2>
            <p style={{ color: 'var(--text-gray)' }}>Login as <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{roles.find(r => r.id === activeRole)?.label}</span> to continue</p>
          </div>

          {error && (
            <div style={{ 
              padding: '1rem', 
              background: 'rgba(239, 68, 68, 0.1)', 
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '8px',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <AlertCircle size={18} style={{ color: '#ef4444', flexShrink: 0 }} />
              <span style={{ color: '#ef4444', fontSize: '0.9rem' }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-gray)' }} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  className="form-input" 
                  placeholder="name@company.com" 
                  style={{ paddingLeft: '3rem' }}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-gray)' }} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  className="form-input" 
                  placeholder="••••••••" 
                  style={{ paddingLeft: '3rem' }}
                  required
                />
              </div>
            </div>

            {/* I am not a robot checkbox */}
            <div style={{ 
              padding: '1rem', 
              border: '2px solid var(--glass-border)', 
              borderRadius: '8px', 
              marginBottom: '1.5rem',
              background: 'var(--card-bg)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <input 
                type="checkbox" 
                id="robotCheck"
                checked={isRobot}
                onChange={handleRobotCheckbox}
                style={{ 
                  accentColor: 'var(--primary)',
                  width: '20px',
                  height: '20px',
                  cursor: 'pointer'
                }} 
              />
              <label 
                htmlFor="robotCheck" 
                style={{ 
                  fontSize: '1rem', 
                  color: 'var(--text-primary)', 
                  cursor: 'pointer',
                  fontWeight: 500,
                  userSelect: 'none'
                }}
              >
                I am not a robot
              </label>
              {activeRole === 'STUDENT' && isRobot && (
                <CheckCircle size={20} style={{ color: '#10b981', marginLeft: 'auto' }} />
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-gray)', cursor: 'pointer' }}>
                <input type="checkbox" style={{ accentColor: 'var(--primary)' }} /> Remember me
              </label>
              <a href="#" style={{ fontSize: '0.9rem', color: 'var(--primary)', textDecoration: 'none' }}>Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }} disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'} <ChevronRight size={20} />
            </button>
          </form>

          <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-gray)', fontSize: '0.9rem' }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Create one</Link>
          </p>
        </div>

      </div>

      {/* Custom CAPTCHA Modal */}
      {showCaptcha && (
        <CustomCaptcha 
          onVerify={handleCaptchaVerify}
          onClose={handleCaptchaClose}
        />
      )}
    </div>
  );
};

export default LoginPage;
