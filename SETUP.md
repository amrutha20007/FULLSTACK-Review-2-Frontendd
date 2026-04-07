# Placement Portal - Frontend Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

## Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Backend URL

The frontend expects the backend to be running on `http://localhost:8080`. If your backend is on a different URL, update it in `src/utils/apiService.js`:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

### 3. Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port shown in terminal)

### 4. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

## API Integration

The frontend uses a centralized API service (`src/utils/apiService.js`) for all backend communication.

### Key Features

- **JWT Authentication**: Tokens are automatically stored and sent with requests
- **Error Handling**: Automatic redirect to login on 401 (Unauthorized)
- **Loading States**: Built-in support for loading indicators
- **Response Parsing**: Automatic JSON parsing

### Using the API

Example usage in components:

```javascript
import { authAPI, jobAPI, applicationAPI } from '../utils/apiService';

// Login
const response = await authAPI.login(email, password, role);

// Get jobs
const jobs = await jobAPI.getAllJobs();

// Apply for job
const application = await applicationAPI.createApplication(jobId, userId, resumeUrl);
```

## Frontend Components Structure

### Pages
- `LoginPage.jsx` - User authentication
- `SignupPage.jsx` - User registration
- `Dashboard.jsx` - Main dashboard
- `StudentDashboard.jsx` - Student-specific dashboard
- `EmployerDashboard.jsx` - Employer-specific dashboard
- `PlacementOfficerDashboard.jsx` - Placement officer dashboard
- `MyApplications.jsx` - View applications
- `Profile.jsx` - User profile management
- `SavedJobs.jsx` - Saved/bookmarked jobs
- `Interviews.jsx` - Interview management

### Components
- `NotificationBell.jsx` - Notifications widget
- `CustomCaptcha.jsx` - Custom CAPTCHA component

### Utilities
- `apiService.js` - Backend API integration
- `emailNotificationService.js` - Email notifications

### Contexts
- `ThemeContext.jsx` - Dark/light theme management
- `NotificationContext.jsx` - Global notifications

## Environment Variables

Create a `.env` file in the frontend directory (optional):

```
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=NexStep
```

## Authentication Flow

1. User logs in via LoginPage
2. Backend returns JWT token and refresh token
3. Tokens stored in localStorage
4. Subsequent requests include Authorization header
5. On logout, tokens are cleared
6. On 401 response, user is redirected to login

## File Upload

Files are uploaded using FormData:

```javascript
const formData = new FormData();
formData.append('file', file);
formData.append('fileType', 'resume');
formData.append('userId', userId);

const response = await fileAPI.uploadFile(userId, file, 'resume');
```

Supported file types: PDF, DOC, DOCX (Maximum 5MB)

## Features Implemented

### Authentication
- [x] Login with JWT
- [x] Signup with role selection
- [x] Token refresh
- [x] CAPTCHA for students
- [x] Password encryption

### User Management
- [x] User profiles
- [x] Role-based access
- [x] Student profiles (extended info)

### Job Management
- [x] View all jobs
- [x] Job filtering by company
- [x] Create job postings (employers)
- [x] Update job details
- [x] Delete jobs

### Applications
- [x] Apply for jobs
- [x] View application history
- [x] Update application status
- [x] Withdraw applications

### Notifications
- [x] Email notifications
- [x] Notification history
- [x] Pending notifications
- [x] Notification bell widget

### File Upload
- [x] Resume upload
- [x] Profile picture upload
- [x] File management

## Styling

The application uses:
- Custom CSS with CSS variables for theming
- Dark/Light theme toggle
- Responsive design
- Glass-morphism UI components

## Troubleshooting

1. **Backend connection failed**: Ensure backend is running on `http://localhost:8080`
2. **CORS errors**: Update CORS settings in backend SecurityConfig
3. **Token expired**: Implement token refresh logic (already in place)
4. **File upload fails**: Check file size and type restrictions
5. **Dark mode not working**: Check ThemeContext is properly initialized

## Building and Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview  # Preview production build locally
```

### Deploy
The `dist` folder can be deployed to:
- Netlify
- Vercel
- AWS S3 + CloudFront
- Any static hosting service

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. Lazy load routes using React Suspense
2. Use React DevTools Profiler to identify bottlenecks
3. Memoize expensive operations
4. Optimize images
5. Use production build for testing

## Support

For frontend-specific issues, check:
- Console errors (F12 Developer Tools)
- Network tab for API calls
- React DevTools for component state
