// API Service for Backend Integration
const API_BASE_URL = 'http://localhost:8080/api';

// Store token in localStorage
const setAuthToken = (token) => {
  localStorage.setItem('authToken', token);
};

const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

const clearAuthToken = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
};

// Helper function for API calls with auth
const apiCall = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    clearAuthToken();
    window.location.href = '/login';
  }

  let data;
  try {
    data = await response.json();
  } catch (e) {
    if (!response.ok) {
      throw new Error(`Server error (${response.status}): Please try again later.`);
    }
    throw new Error('Invalid response from server');
  }

  if (!response.ok) {
    throw new Error(data.message || data.error || `API Error (${response.status})`);
  }

  return data;
};

// Authentication API
export const authAPI = {
  login: (email, password, role) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role: role === 'RECRUITER' ? 'EMPLOYER' : role }),
    }),

  signup: (email, password, fullName, role, phone, companyName) =>
    apiCall('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
        fullName,
        role: role === 'RECRUITER' ? 'EMPLOYER' : role,
        phone,
        companyName,
      }),
    }),

  refreshToken: (token) =>
    apiCall('/auth/refresh-token', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
    }),

  validateToken: () =>
    apiCall('/auth/validate', { method: 'GET' }).catch(() => null),
};

// User API
export const userAPI = {
  getUser: (userId) => apiCall(`/users/${userId}`),

  getUserByEmail: (email) => apiCall(`/users/email/${email}`),

  updateUser: (userId, data) =>
    apiCall(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  getAllUsers: () => apiCall('/users'),
};

// Job API
export const jobAPI = {
  getAllJobs: () => apiCall('/jobs'),

  getJobById: (jobId) => apiCall(`/jobs/${jobId}`),

  getJobsByCompany: (company) => apiCall(`/jobs/company/${company}`),

  getJobsByRecruiter: (userId) => apiCall(`/jobs/recruiter/${userId}`),

  createJob: (jobData, userId) =>
    apiCall(`/jobs${userId ? `?userId=${userId}` : ''}`, {
      method: 'POST',
      body: JSON.stringify(jobData),
    }),

  updateJob: (jobId, jobData) =>
    apiCall(`/jobs/${jobId}`, {
      method: 'PUT',
      body: JSON.stringify(jobData),
    }),

  deleteJob: (jobId) =>
    apiCall(`/jobs/${jobId}`, { method: 'DELETE' }),
};

// Student Profile API
export const studentProfileAPI = {
  getProfile: (userId) => apiCall(`/student-profile/${userId}`),

  createProfile: (userId, profileData) =>
    apiCall(`/student-profile/${userId}`, {
      method: 'POST',
      body: JSON.stringify(profileData),
    }),

  updateProfile: (userId, profileData) =>
    apiCall(`/student-profile/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),
};

// Applications API
export const applicationAPI = {
  getAllApplications: () => apiCall('/applications'),

  createApplication: (jobId, userId, resumeUrl) =>
    apiCall('/applications', {
      method: 'POST',
      body: JSON.stringify({
        jobId,
        userId,
        resumeUrl: resumeUrl || '',
      }),
    }),

  getApplicationsByUser: (userId) =>
    apiCall(`/applications/user/${userId}`),

  getApplicationsByJob: (jobId) =>
    apiCall(`/applications/job/${jobId}`),

  getApplicationsByRecruiter: (userId) =>
    apiCall(`/applications/recruiter/${userId}`),

  getApplication: (applicationId) =>
    apiCall(`/applications/${applicationId}`),

  updateApplicationStatus: (applicationId, status) =>
    apiCall(`/applications/${applicationId}/status?status=${status}`, {
      method: 'PUT',
    }),

  deleteApplication: (applicationId) =>
    apiCall(`/applications/${applicationId}`, { method: 'DELETE' }),
};

// Notifications API
export const notificationAPI = {
  sendEmailNotification: (recipientEmail, subject, message, type, metadata) =>
    apiCall('/notifications/email', {
      method: 'POST',
      body: JSON.stringify({
        recipientEmail,
        subject,
        message,
        type,
        metadata,
      }),
    }),

  getNotificationHistory: () => apiCall('/notifications/history'),

  getPendingNotifications: () => apiCall('/notifications/pending'),

  getNotification: (notificationId) =>
    apiCall(`/notifications/${notificationId}`),
};

// File Upload API
export const fileAPI = {
  uploadFile: async (userId, file, fileType) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('fileType', fileType);
    formData.append('userId', userId);

    const token = getAuthToken();
    const headers = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}/files/upload`, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (response.status === 401) {
      clearAuthToken();
      window.location.href = '/login';
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Upload failed');
    }

    return data;
  },

  getUserFiles: (userId) => apiCall(`/files/user/${userId}`),

  getLatestFileByType: (userId, fileType) =>
    apiCall(`/files/user/${userId}/type/${fileType}`),

  deleteFile: (fileId) =>
    apiCall(`/files/${fileId}`, { method: 'DELETE' }),
};

// Export helper functions
export { setAuthToken, getAuthToken, clearAuthToken, apiCall };
