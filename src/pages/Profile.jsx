import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LogOut, User, Bell, Briefcase, FileText, BookmarkPlus, Calendar,
    Mail, Phone, MapPin, Edit, Save, GraduationCap, Award, Upload, Sun, Moon, Download, X, AlertCircle
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import NotificationBell from '../components/NotificationBell';

const Profile = () => {
    const userJson = localStorage.getItem('user');
    const user = userJson ? JSON.parse(userJson) : null;
    const email = user ? user.email : 'student@demo.com';
    const userId = user ? user.id : 'student1';
    const userName = user ? user.fullName : 'Student';
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertType, setAlertType] = useState('error');
    const { theme, toggleTheme } = useTheme();
    const [profilePicturePreview, setProfilePicturePreview] = useState(null);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const [profile, setProfile] = useState({
        name: userName,
        title: 'Full Stack Developer',
        bio: 'Passionate developer looking for opportunities',
        email: email,
        phone: '+91 98765 43210',
        location: 'Bangalore, India',
        college: 'ABC University',
        degree: 'B.Tech in Computer Science',
        graduationYear: '2026',
        cgpa: '8.5',
        experience: '0',
        projects: '0',
        skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'MongoDB'],
        resume: null,
        resumeFileName: 'Not uploaded',
        profilePicture: null
    });

    // Load profile data from localStorage on component mount
    useEffect(() => {
        const savedProfile = localStorage.getItem(`studentProfile_${userId}`);
        if (savedProfile) {
            const parsedProfile = JSON.parse(savedProfile);
            setProfile(parsedProfile);
            if (parsedProfile.profilePicture) {
                setProfilePicturePreview(parsedProfile.profilePicture);
            }
        }
    }, [userId]);

    const handleResumeUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (file.type !== 'application/pdf') {
            setAlertMessage('Only PDF files are allowed');
            setAlertType('error');
            setShowAlert(true);
            setTimeout(() => setShowAlert(false), 3000);
            e.target.value = '';
            return;
        }

        // Validate file size (max 3MB)
        const maxSize = 3 * 1024 * 1024; // 3MB in bytes
        if (file.size > maxSize) {
            setAlertMessage('Resume size must be less than 3MB');
            setAlertType('error');
            setShowAlert(true);
            setTimeout(() => setShowAlert(false), 3000);
            e.target.value = '';
            return;
        }

        // Convert file to base64
        const reader = new FileReader();
        reader.onload = (event) => {
            setProfile({
                ...profile,
                resume: event.target.result, // base64 encoded file
                resumeFileName: file.name
            });
            setAlertMessage('Resume uploaded successfully!');
            setAlertType('success');
            setShowAlert(true);
            setTimeout(() => setShowAlert(false), 3000);
        };
        reader.readAsDataURL(file);
    };

    const handleProfilePictureUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
        if (!validTypes.includes(file.type)) {
            setAlertMessage('Only JPG, PNG, and WebP images are allowed');
            setAlertType('error');
            setShowAlert(true);
            setTimeout(() => setShowAlert(false), 3000);
            e.target.value = '';
            return;
        }

        // Validate file size (max 5MB for images)
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            setAlertMessage('Profile picture size must be less than 5MB');
            setAlertType('error');
            setShowAlert(true);
            setTimeout(() => setShowAlert(false), 3000);
            e.target.value = '';
            return;
        }

        // Convert file to base64
        const reader = new FileReader();
        reader.onload = (event) => {
            setProfile({
                ...profile,
                profilePicture: event.target.result
            });
            setProfilePicturePreview(event.target.result);
            setAlertMessage('Profile picture uploaded successfully!');
            setAlertType('success');
            setShowAlert(true);
            setTimeout(() => setShowAlert(false), 3000);
        };
        reader.readAsDataURL(file);
    };

    const handleSaveProfile = () => {
        // Save profile to localStorage
        localStorage.setItem(`studentProfile_${userId}`, JSON.stringify(profile));
        
        // Also update the student profiles list for recruiter dashboard
        const allStudentProfiles = JSON.parse(localStorage.getItem('studentProfiles') || '[]');
        const existingIndex = allStudentProfiles.findIndex(p => p.userId === userId);
        
        if (existingIndex >= 0) {
            allStudentProfiles[existingIndex] = { ...profile, userId, studentEmail: email };
        } else {
            allStudentProfiles.push({ ...profile, userId, studentEmail: email });
        }
        
        localStorage.setItem('studentProfiles', JSON.stringify(allStudentProfiles));
        
        // Dispatch event for other listeners in the same tab
        window.dispatchEvent(new Event('storage-update'));
        
        setIsEditing(false);
        setAlertMessage('Profile saved successfully!');
        setAlertType('success');
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 3000);
    };

    return (
        <div style={{ display: 'flex', height: '100vh', background: 'var(--bg)' }}>

            {/* Alert Notification */}
            {showAlert && (
                <div style={{
                    position: 'fixed',
                    top: '2rem',
                    right: '2rem',
                    zIndex: 1000,
                    background: alertType === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)',
                    color: 'white',
                    padding: '1rem 2rem',
                    borderRadius: '12px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    animation: 'slideInRight 0.3s ease'
                }}>
                    <AlertCircle size={24} />
                    <span style={{ fontWeight: 600, fontSize: '1rem' }}>{alertMessage}</span>
                </div>
            )}

            {/* Sidebar */}
            <div className="glass" style={{ width: '280px', margin: '1rem', display: 'flex', flexDirection: 'column', padding: '2rem' }}>
                <h2 className="text-gradient" style={{ marginBottom: '3rem', fontSize: '1.8rem', cursor: 'pointer' }} onClick={() => navigate('/dashboard')}>NexStep</h2>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', flex: 1 }}>
                    <div className="glass-card" style={{ padding: '0.8rem 1.2rem', cursor: 'pointer' }} onClick={() => navigate('/dashboard')}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-gray)' }}>
                            <Briefcase size={20} /> <span>Browse Jobs</span>
                        </div>
                    </div>
                    <div className="glass-card" style={{ padding: '0.8rem 1.2rem', cursor: 'pointer' }} onClick={() => navigate('/applications')}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-gray)' }}>
                            <FileText size={20} /> <span>My Applications</span>
                        </div>
                    </div>
                    <div className="glass-card" style={{ padding: '0.8rem 1.2rem', cursor: 'pointer' }} onClick={() => navigate('/saved-jobs')}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-gray)' }}>
                            <BookmarkPlus size={20} /> <span>Saved Jobs</span>
                        </div>
                    </div>
                    <div className="glass-card" style={{ padding: '0.8rem 1.2rem', cursor: 'pointer' }} onClick={() => navigate('/interviews')}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-gray)' }}>
                            <Calendar size={20} /> <span>Interviews</span>
                        </div>
                    </div>
                    <div className="glass-card" style={{ padding: '0.8rem 1.2rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid var(--primary)', cursor: 'pointer' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--primary)' }}>
                            <User size={20} /> <span style={{ fontWeight: 600 }}>Profile</span>
                        </div>
                    </div>
                </nav>

                <button onClick={handleLogout} className="btn btn-outline" style={{ marginTop: 'auto', width: '100%', justifyContent: 'center' }}>
                    <LogOut size={18} /> Logout
                </button>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>

                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>My Profile</h1>
                        <p style={{ color: 'var(--text-gray)' }}>Manage your personal information</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <button 
                            onClick={toggleTheme}
                            className="glass-card"
                            style={{ 
                                padding: '0.6rem', 
                                borderRadius: '50%', 
                                cursor: 'pointer',
                                background: 'transparent',
                                border: '1px solid var(--glass-border)'
                            }}
                            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button 
                            onClick={() => {
                                if (isEditing) {
                                    handleSaveProfile();
                                } else {
                                    setIsEditing(true);
                                }
                            }}
                            className={isEditing ? 'btn btn-primary' : 'btn btn-outline'}
                            style={{ padding: '0.6rem 1.5rem' }}
                        >
                            {isEditing ? <><Save size={18} /> Save Changes</> : <><Edit size={18} /> Edit Profile</>}
                        </button>
                        <NotificationBell />
                        <div className="glass-card" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={18} />
                            </div>
                            <span style={{ fontSize: '0.9rem' }}>Student</span>
                        </div>
                    </div>
                </div>

                {/* Profile Content */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                    
                    {/* Left Column - Profile Card */}
                    <div>
                        <div className="glass" style={{ padding: '2rem', textAlign: 'center', position: 'relative' }}>
                            <div style={{ 
                                width: '120px', 
                                height: '120px', 
                                borderRadius: '50%', 
                                background: profilePicturePreview 
                                    ? `url(${profilePicturePreview})` 
                                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '3rem',
                                color: 'white',
                                margin: '0 auto 1.5rem',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: isEditing ? 'pointer' : 'default'
                            }}>
                                {!profilePicturePreview && (
                                    <span>{profile.name.charAt(0)}</span>
                                )}
                                {isEditing && (
                                    <label style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'rgba(0,0,0,0.5)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        opacity: 0,
                                        transition: 'opacity 0.3s'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                    onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
                                    >
                                        <Upload size={24} color="white" />
                                        <input 
                                            type="file" 
                                            accept="image/*" 
                                            onChange={handleProfilePictureUpload}
                                            style={{ display: 'none' }}
                                        />
                                    </label>
                                )}
                            </div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{profile.name}</h2>
                            <p style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: 600 }}>{profile.title}</p>
                            <p style={{ color: 'var(--text-gray)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{profile.bio}</p>
                            
                            {/* Stats Row */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', marginBottom: '1rem' }}>
                                <div style={{ padding: '1rem', background: 'linear-gradient(135deg, #10b981, #34d399)', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.2)' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#ffffff', marginBottom: '0.3rem', opacity: 0.9 }}>Experience</p>
                                    <p style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ffffff' }}>{profile.experience} years</p>
                                </div>
                                <div style={{ padding: '1rem', background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.2)' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#ffffff', marginBottom: '0.3rem', opacity: 0.9 }}>Projects</p>
                                    <p style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ffffff' }}>{profile.projects}</p>
                                </div>
                                <div style={{ padding: '1rem', background: 'linear-gradient(135deg, #f59e0b, #fbbf24)', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.2)' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#ffffff', marginBottom: '0.3rem', opacity: 0.9 }}>CGPA</p>
                                    <p style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ffffff' }}>{profile.cgpa}</p>
                                </div>
                                <div style={{ padding: '1rem', background: 'linear-gradient(135deg, #7c3aed, #a78bfa)', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.2)' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#ffffff', marginBottom: '0.3rem', opacity: 0.9 }}>Completeness</p>
                                    <p style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ffffff' }}>85%</p>
                                </div>
                            </div>

                            {/* Resume Upload Section */}
                            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(99, 102, 241, 0.08)', borderRadius: '12px', border: '2px dashed var(--primary)' }}>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-gray)', marginBottom: '0.5rem' }}>Resume</p>
                                <p style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '0.8rem' }}>{profile.resumeFileName}</p>
                                
                                {isEditing ? (
                                    <label className="btn btn-outline" style={{ display: 'flex', justifyContent: 'center', cursor: 'pointer', marginBottom: '0.5rem' }}>
                                        <Upload size={18} /> Upload Resume (PDF)
                                        <input 
                                            type="file" 
                                            accept=".pdf" 
                                            onChange={handleResumeUpload}
                                            style={{ display: 'none' }}
                                        />
                                    </label>
                                ) : profile.resume ? (
                                    <button className="btn btn-outline" style={{ display: 'flex', justifyContent: 'center', width: '100%', cursor: 'pointer' }}>
                                        <Download size={18} /> Download Resume
                                    </button>
                                ) : (
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-gray)', textAlign: 'center' }}>Edit profile to upload resume</p>
                                )}
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-gray)', marginTop: '0.5rem' }}>Max size: 3MB • PDF only</p>
                            </div>
                        </div>

                        <div className="glass" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Quick Stats</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div className="glass-card" style={{ padding: '1rem' }}>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-gray)', marginBottom: '0.3rem' }}>Applications</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>12</p>
                                </div>
                                <div className="glass-card" style={{ padding: '1rem' }}>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-gray)', marginBottom: '0.3rem' }}>Interviews</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>3</p>
                                </div>
                                <div className="glass-card" style={{ padding: '1rem' }}>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-gray)', marginBottom: '0.3rem' }}>Offers</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 600, color: '#10b981' }}>1</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Details */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        
                        {/* Personal Information */}
                        <div className="glass" style={{ padding: '2rem' }}>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>Personal Information</h3>
                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <div style={{ position: 'relative' }}>
                                        <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-gray)' }} />
                                        <input 
                                            type="text" 
                                            value={profile.name}
                                            onChange={(e) => setProfile({...profile, name: e.target.value})}
                                            disabled={!isEditing}
                                            className="form-input" 
                                            style={{ paddingLeft: '3rem' }}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Professional Title</label>
                                    <input 
                                        type="text" 
                                        value={profile.title}
                                        onChange={(e) => setProfile({...profile, title: e.target.value})}
                                        disabled={!isEditing}
                                        className="form-input" 
                                        placeholder="e.g., Full Stack Developer"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Bio / About Me</label>
                                    <textarea 
                                        value={profile.bio}
                                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                                        disabled={!isEditing}
                                        className="form-input" 
                                        placeholder="Tell us about yourself..."
                                        rows="3"
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Email Address</label>
                                    <div style={{ position: 'relative' }}>
                                        <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-gray)' }} />
                                        <input 
                                            type="email" 
                                            value={profile.email}
                                            disabled={true}
                                            className="form-input" 
                                            style={{ paddingLeft: '3rem' }}
                                        />
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                        <label className="form-label">Phone Number</label>
                                        <div style={{ position: 'relative' }}>
                                            <Phone size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-gray)' }} />
                                            <input 
                                                type="tel" 
                                                value={profile.phone}
                                                onChange={(e) => setProfile({...profile, phone: e.target.value})}
                                                disabled={!isEditing}
                                                className="form-input" 
                                                style={{ paddingLeft: '3rem' }}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Location</label>
                                        <div style={{ position: 'relative' }}>
                                            <MapPin size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-gray)' }} />
                                            <input 
                                                type="text" 
                                                value={profile.location}
                                                onChange={(e) => setProfile({...profile, location: e.target.value})}
                                                disabled={!isEditing}
                                                className="form-input" 
                                                style={{ paddingLeft: '3rem' }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Educational Information */}
                        <div className="glass" style={{ padding: '2rem' }}>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>Education & Experience</h3>
                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                <div className="form-group">
                                    <label className="form-label">College/University</label>
                                    <div style={{ position: 'relative' }}>
                                        <GraduationCap size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-gray)' }} />
                                        <input 
                                            type="text" 
                                            value={profile.college}
                                            onChange={(e) => setProfile({...profile, college: e.target.value})}
                                            disabled={!isEditing}
                                            className="form-input" 
                                            style={{ paddingLeft: '3rem' }}
                                        />
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                        <label className="form-label">Degree</label>
                                        <input 
                                            type="text" 
                                            value={profile.degree}
                                            onChange={(e) => setProfile({...profile, degree: e.target.value})}
                                            disabled={!isEditing}
                                            className="form-input"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Graduation Year</label>
                                        <input 
                                            type="text" 
                                            value={profile.graduationYear}
                                            onChange={(e) => setProfile({...profile, graduationYear: e.target.value})}
                                            disabled={!isEditing}
                                            className="form-input"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">CGPA</label>
                                        <input 
                                            type="text" 
                                            value={profile.cgpa}
                                            onChange={(e) => setProfile({...profile, cgpa: e.target.value})}
                                            disabled={!isEditing}
                                            className="form-input"
                                        />
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                        <label className="form-label">Experience (Years)</label>
                                        <input 
                                            type="text" 
                                            value={profile.experience}
                                            onChange={(e) => setProfile({...profile, experience: e.target.value})}
                                            disabled={!isEditing}
                                            className="form-input"
                                            placeholder="0"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Projects Completed</label>
                                        <input 
                                            type="text" 
                                            value={profile.projects}
                                            onChange={(e) => setProfile({...profile, projects: e.target.value})}
                                            disabled={!isEditing}
                                            className="form-input"
                                            placeholder="0"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Skills */}
                        <div className="glass" style={{ padding: '2rem' }}>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>Skills</h3>
                            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                                {profile.skills.map(skill => (
                                    <span key={skill} className="glass-card" style={{ 
                                        padding: '0.6rem 1.2rem', 
                                        fontSize: '0.95rem',
                                        background: 'rgba(99, 102, 241, 0.1)',
                                        color: 'var(--primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}>
                                        {skill}
                                        {isEditing && <span style={{ cursor: 'pointer', opacity: 0.6 }}>×</span>}
                                    </span>
                                ))}
                                {isEditing && (
                                    <button className="btn btn-outline" style={{ padding: '0.6rem 1.2rem', fontSize: '0.95rem' }}>
                                        + Add Skill
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
