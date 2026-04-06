# Frontend Setup - Email Notifications Integration Guide

## Overview
This guide explains how the email notification system has been set up on the frontend and what backend endpoints you need to create for Spring Boot.

## Frontend Implementation

### 1. Email Notification Service (`src/utils/emailNotificationService.js`)
- **Location**: `src/utils/emailNotificationService.js`
- **Purpose**: Handles email notification formatting and API communication
- **Key Functions**:
  - `sendEmailNotification()` - Main function to send emails via backend
  - `formatApplicationNotification()` - Formats application received emails
  - `formatStatusUpdateNotification()` - Formats application status update emails
  - `formatInterviewNotification()` - Formats interview scheduling emails
  - `formatJobSavedNotification()` - Formats recruiter notifications
  - `formatJobPostingNotification()` - Formats new job posting notifications
  - `queueEmailNotification()` - Queues emails if backend is unavailable
  - `processEmailNotificationQueue()` - Processes queued emails when backend is available

### 2. Notification Context (`src/contexts/NotificationContext.jsx`)
- Already has real-time notification system using localStorage and polling
- Can be integrated with email service for dual notifications (in-app + email)

### 3. Student Profile (`src/pages/Profile.jsx`)
- File upload features:
  - Resume upload (PDF only, max 3MB)
  - Profile picture upload (JPG, PNG, WebP, max 5MB)
- Auto-saves to localStorage as base64-encoded files
- Storage key: `studentProfile_${userId}`

### 4. Employer Dashboard (`src/pages/EmployerDashboard.jsx`)
- Displays student profile pictures in candidate view
- Resume download functionality
- Retrieves student data from `studentProfiles` localStorage key

---

## Backend Setup Required

### Spring Boot API Endpoints to Create

#### 1. Send Email Notification
```
POST /api/notifications/email
```
**Request Body:**
```json
{
  "recipientEmail": "student@example.com",
  "subject": "Application Received",
  "message": "Your message body here",
  "type": "application",
  "metadata": {
    "applicationId": "123",
    "jobId": "456",
    "studentName": "John Doe",
    "jobTitle": "Software Engineer",
    "companyName": "Tech Corp"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email sent successfully",
  "emailId": "email_12345"
}
```

**Implementation Notes:**
- Use Spring Mail or SendGrid/Mailgun for email delivery
- Store sent emails in database for audit trail
- Support HTML email templates
- Handle rate limiting

---

#### 2. Get Notification History
```
GET /api/notifications/history
```
**Query Parameters:**
- `studentId` (optional) - Filter by student ID
- `email` (optional) - Filter by email address
- `type` (optional) - Filter by notification type
- `limit` - Number of records (default: 20)
- `offset` - Pagination offset (default: 0)

**Response:**
```json
{
  "success": true,
  "notifications": [
    {
      "id": "1",
      "recipientEmail": "student@example.com",
      "subject": "Application Update",
      "type": "application",
      "sentAt": "2026-04-06T10:30:00Z",
      "status": "sent"
    }
  ],
  "total": 150
}
```

---

#### 3. Upload Student Profile Picture
```
POST /api/students/{userId}/profile-picture
```
**Request:** multipart/form-data
- `profilePicture` - Image file (JPG, PNG, WebP, max 5MB)

**Response:**
```json
{
  "success": true,
  "message": "Profile picture uploaded",
  "pictureUrl": "/uploads/profiles/user_123.jpg"
}
```

---

#### 4. Upload Student Resume
```
POST /api/students/{userId}/resume
```
**Request:** multipart/form-data
- `resume` - PDF file (max 3MB)

**Response:**
```json
{
  "success": true,
  "message": "Resume uploaded",
  "resumeUrl": "/uploads/resumes/user_123_resume.pdf"
}
```

---

#### 5. Get Student Profile
```
GET /api/students/{userId}/profile
```

**Response:**
```json
{
  "id": "student_123",
  "name": "John Doe",
  "email": "john@example.com",
  "profilePictureUrl": "/uploads/profiles/user_123.jpg",
  "resumeUrl": "/uploads/resumes/user_123_resume.pdf",
  "title": "Software Developer",
  "college": "XYZ University",
  "cgpa": "8.5",
  "phone": "+91-9876543210",
  "location": "Bangalore",
  "bio": "Passionate developer"
}
```

---

#### 6. Get Application Details (with email integration)
```
GET /api/applications/{applicationId}
```

**Response:**
```json
{
  "success": true,
  "application": {
    "id": "app_123",
    "studentId": "stu_123",
    "studentEmail": "student@example.com",
    "jobId": "job_456",
    "status": "Under Review",
    "appliedDate": "2026-04-01T15:30:00Z",
    "studentProfile": {
      "name": "John Doe",
      "resumeUrl": "/uploads/resumes/user_123_resume.pdf",
      "profilePictureUrl": "/uploads/profiles/user_123.jpg"
    }
  }
}
```

---

### Database Schema (Suggested)

#### Email Notifications Table
```sql
CREATE TABLE email_notifications (
  id VARCHAR(50) PRIMARY KEY,
  recipient_email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type VARCHAR(50),
  status VARCHAR(20),
  sent_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  metadata JSON,
  INDEX (recipient_email),
  INDEX (status),
  INDEX (type)
);
```

#### Student Profiles Table (additions)
```sql
ALTER TABLE students ADD COLUMN profile_picture_url VARCHAR(500);
ALTER TABLE students ADD COLUMN resume_url VARCHAR(500);
ALTER TABLE students ADD COLUMN resume_filename VARCHAR(255);
ALTER TABLE students ADD COLUMN picture_uploaded_at TIMESTAMP;
ALTER TABLE students ADD COLUMN resume_uploaded_at TIMESTAMP;
```

---

## Frontend Integration Steps

### 1. Import Email Service
```javascript
import { sendEmailNotification, formatApplicationNotification } from '../utils/emailNotificationService';
```

### 2. Send Email on Application Status Update
```javascript
// In EmployerDashboard.jsx, when updating application status
const handleUpdateApplicationStatus = async (applicationId, newStatus) => {
  // ... existing status update logic ...
  
  // Send email notification
  try {
    const emailData = formatStatusUpdateNotification({
      studentEmail: application.studentEmail,
      studentName: application.studentName,
      jobTitle: application.jobTitle,
      newStatus: newStatus,
      applicationId: applicationId,
      companyName: companyName
    });
    
    await sendEmailNotification(emailData);
  } catch (error) {
    console.error('Failed to send email:', error);
    queueEmailNotification(emailData); // Store for later
  }
};
```

### 3. Set Up Email Notification Processing
```javascript
// In main App component useEffect
useEffect(() => {
  // Process queued emails periodically
  const interval = setInterval(() => {
    processEmailNotificationQueue();
  }, 30000); // Every 30 seconds
  
  return () => clearInterval(interval);
}, []);
```

---

## Configuration

### Environment Variables (.env)
```env
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_EMAIL_NOTIFICATIONS_ENABLED=true
```

---

## Email Notification Types

1. **Application Received** - Triggered when student applies for job
2. **Status Update** - Triggered when recruiter updates application status
3. **Interview Scheduled** - Triggered when interview is scheduled
4. **Job Posted** - Triggered when new job is posted (optional)
5. **Job Saved** - Triggered when recruiter notification (job saved by student)

---

## Frontend File Locations

- **Email Service**: `src/utils/emailNotificationService.js`
- **Profile Component**: `src/pages/Profile.jsx`
- **Employer Dashboard**: `src/pages/EmployerDashboard.jsx`
- **Notification Context**: `src/contexts/NotificationContext.jsx`

---

## Testing

### Test Email Endpoint Locally
```bash
curl -X POST http://localhost:8080/api/notifications/email \
  -H "Content-Type: application/json" \
  -d '{
    "recipientEmail": "test@example.com",
    "subject": "Test Email",
    "message": "This is a test email",
    "type": "info"
  }'
```

### Backend Email Service Providers
- Spring Mail (built-in)
- SendGrid
- Mailgun
- AWS SES
- Gmail SMTP

---

## Next Steps

1. **Create Spring Boot REST endpoints** as specified above
2. **Set up email service** in Spring Boot (Mail service or third-party provider)
3. **Create database tables** for email history and file uploads
4. **Implement file upload endpoints** for resumes and profile pictures
5. **Test email delivery** and file uploads
6. **Update frontend environment variables** with correct API URL
7. **Deploy and test** the complete workflow

---

## Error Handling

The frontend implements graceful degradation:
- If email fails, notifications are queued in localStorage
- Queued emails are retried when backend is available
- In-app notifications always work (independent of email service)
- User receives feedback on all operations

---

## Security Considerations

- ✅ Validate file types on frontend and backend
- ✅ Enforce file size limits
- ✅ Store files securely on server (not in database)
- ✅ Implement authentication checks for all endpoints
- ✅ Validate email addresses before sending
- ✅ Rate limit email sending to prevent spam
- ✅ Sanitize email content
