# API Request Examples - For Testing & Integration

This document contains example requests and responses for all API endpoints that need to be created for the email notification and file upload features.

## Base URL
```
Development: http://localhost:8080/api
Production: https://your-api.com/api
```

## Authentication
All endpoints should require Bearer token authentication:
```
Authorization: Bearer <JWT_TOKEN>
```

---

# 1. Email Notification Endpoints

## 1.1 Send Email Notification

**Endpoint:** `POST /api/notifications/email`

**Request Headers:**
```
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Request Body:**
```json
{
  "recipientEmail": "john.doe@student.com",
  "subject": "Application Received - Software Engineer at Tech Corp",
  "message": "Hi John Doe,\n\nThank you for submitting your application for the Software Engineer position at Tech Corp. We've received your application and will review it shortly.\n\nWe'll keep you updated about the status of your application.\n\nBest regards,\nThe NexStep Team",
  "type": "application",
  "metadata": {
    "applicationId": "app_1234567890",
    "jobId": "job_9876543210",
    "studentName": "John Doe",
    "jobTitle": "Software Engineer",
    "companyName": "Tech Corp",
    "timestamp": "2026-04-06T10:30:00Z"
  }
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Email sent successfully",
  "emailId": "email_1234567890",
  "sentAt": "2026-04-06T10:30:15Z"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Invalid recipient email address",
  "errorCode": "INVALID_EMAIL"
}
```

**HTTP Status:**
- 200 OK - Email sent successfully
- 400 Bad Request - Invalid request data
- 401 Unauthorized - Missing/invalid token
- 429 Too Many Requests - Rate limited
- 500 Internal Server Error - Server error

### Curl Example:
```bash
curl -X POST http://localhost:8080/api/notifications/email \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "recipientEmail": "student@example.com",
    "subject": "Application Update",
    "message": "Your status has been updated",
    "type": "application",
    "metadata": {
      "applicationId": "app_123",
      "jobId": "job_456",
      "studentName": "John Doe",
      "jobTitle": "Software Engineer",
      "companyName": "Tech Corp"
    }
  }'
```

---

## 1.2 Get Email Notification History

**Endpoint:** `GET /api/notifications/history`

**Query Parameters:**
```
GET /api/notifications/history?email=student@example.com&type=application&limit=20&offset=0
```

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| email | string | No | Filter by recipient email |
| type | string | No | Filter by notification type |
| limit | integer | No | Records per page (default: 20, max: 100) |
| offset | integer | No | Pagination offset (default: 0) |

**Response:**
```json
{
  "success": true,
  "notifications": [
    {
      "id": "email_1234567890",
      "recipientEmail": "john@student.com",
      "subject": "Application Received - Software Engineer",
      "type": "application",
      "sentAt": "2026-04-06T10:30:15Z",
      "status": "sent",
      "metadata": {
        "applicationId": "app_123",
        "jobId": "job_456"
      }
    },
    {
      "id": "email_0987654321",
      "recipientEmail": "john@student.com",
      "subject": "Interview Scheduled - Round 1",
      "type": "interview",
      "sentAt": "2026-04-05T14:20:00Z",
      "status": "sent",
      "metadata": {
        "interviewDate": "2026-04-10",
        "interviewTime": "10:00 AM"
      }
    }
  ],
  "total": 42,
  "limit": 20,
  "offset": 0
}
```

### Curl Example:
```bash
curl -X GET "http://localhost:8080/api/notifications/history?email=john@student.com&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 1.3 Resend Failed Email

**Endpoint:** `POST /api/notifications/email/{emailId}/resend`

**Response:**
```json
{
  "success": true,
  "message": "Email resend initiated",
  "emailId": "email_1234567890"
}
```

---

# 2. File Upload Endpoints

## 2.1 Upload Student Resume

**Endpoint:** `POST /api/students/{userId}/resume`

**Request Headers:**
```
Content-Type: multipart/form-data
Authorization: Bearer YOUR_TOKEN
```

**Form Data:**
- `resume` (file, required) - PDF file to upload

**Response (Success):**
```json
{
  "success": true,
  "message": "Resume uploaded successfully",
  "resumeUrl": "/uploads/resumes/student_123_resume_2026-04-06.pdf",
  "fileName": "john_resume.pdf",
  "fileSize": 245678,
  "uploadedAt": "2026-04-06T10:30:00Z",
  "expiresAt": null
}
```

**Response (Error - File Too Large):**
```json
{
  "success": false,
  "message": "File size exceeds maximum allowed size of 3MB",
  "errorCode": "FILE_TOO_LARGE"
}
```

**Response (Error - Wrong File Type):**
```json
{
  "success": false,
  "message": "Only PDF files are allowed",
  "errorCode": "INVALID_FILE_TYPE"
}
```

### Curl Example:
```bash
curl -X POST http://localhost:8080/api/students/student_123/resume \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "resume=@/path/to/resume.pdf"
```

### JavaScript Fetch Example:
```javascript
const formData = new FormData();
formData.append('resume', fileFromInput); // File object from input

fetch('/api/students/student_123/resume', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN'
  },
  body: formData
})
.then(response => response.json())
.then(data => console.log(data));
```

---

## 2.2 Upload Student Profile Picture

**Endpoint:** `POST /api/students/{userId}/profile-picture`

**Request Headers:**
```
Content-Type: multipart/form-data
Authorization: Bearer YOUR_TOKEN
```

**Form Data:**
- `profilePicture` (file, required) - Image file (JPG, PNG, WebP)

**Response (Success):**
```json
{
  "success": true,
  "message": "Profile picture uploaded successfully",
  "pictureUrl": "/uploads/pictures/student_123_picture_2026-04-06.jpg",
  "fileName": "profile.jpg",
  "fileSize": 125432,
  "uploadedAt": "2026-04-06T10:30:00Z"
}
```

**Response (Error - Invalid Format):**
```json
{
  "success": false,
  "message": "Only JPG, PNG, and WebP images are allowed",
  "errorCode": "INVALID_FILE_TYPE"
}
```

### Curl Example:
```bash
curl -X POST http://localhost:8080/api/students/student_123/profile-picture \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "profilePicture=@/path/to/picture.jpg"
```

---

## 2.3 Delete Student Resume

**Endpoint:** `DELETE /api/students/{userId}/resume`

**Response:**
```json
{
  "success": true,
  "message": "Resume deleted successfully"
}
```

---

## 2.4 Delete Student Profile Picture

**Endpoint:** `DELETE /api/students/{userId}/profile-picture`

**Response:**
```json
{
  "success": true,
  "message": "Profile picture deleted successfully"
}
```

---

# 3. Student Profile Endpoints

## 3.1 Get Student Profile (with uploads)

**Endpoint:** `GET /api/students/{userId}/profile`

**Response:**
```json
{
  "success": true,
  "student": {
    "id": "student_123",
    "name": "John Doe",
    "email": "john@student.com",
    "phone": "+91-9876543210",
    "location": "Bangalore, India",
    "title": "Full Stack Developer",
    "bio": "Passionate developer looking for opportunities",
    "college": "XYZ University",
    "degree": "B.Tech in Computer Science",
    "graduationYear": "2026",
    "cgpa": "8.5",
    "experience": "0",
    "projects": "5",
    "skills": ["JavaScript", "React", "Node.js", "Python", "SQL", "MongoDB"],
    "resumeUrl": "/uploads/resumes/student_123_resume.pdf",
    "resumeFileName": "john_doe_resume.pdf",
    "profilePictureUrl": "/uploads/pictures/student_123_picture.jpg",
    "createdAt": "2026-01-15T08:30:00Z",
    "updatedAt": "2026-04-06T10:30:00Z"
  }
}
```

### Curl Example:
```bash
curl -X GET http://localhost:8080/api/students/student_123/profile \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 3.2 Update Student Profile

**Endpoint:** `PUT /api/students/{userId}/profile`

**Request Body:**
```json
{
  "name": "John Doe",
  "phone": "+91-9876543210",
  "location": "Bangalore, India",
  "title": "Full Stack Developer",
  "bio": "Passionate developer looking for opportunities",
  "college": "XYZ University",
  "degree": "B.Tech in Computer Science",
  "graduationYear": "2026",
  "cgpa": "8.5",
  "experience": "0",
  "projects": "5",
  "skills": ["JavaScript", "React", "Node.js", "Python", "SQL", "MongoDB"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "student": {
    "id": "student_123",
    "name": "John Doe",
    "updatedAt": "2026-04-06T10:35:00Z"
  }
}
```

---

# 4. Application Endpoints (with profile integration)

## 4.1 Get Application with Student Profile

**Endpoint:** `GET /api/applications/{applicationId}`

**Response:**
```json
{
  "success": true,
  "application": {
    "id": "app_1234567890",
    "jobId": "job_9876543210",
    "studentId": "student_123",
    "status": "Under Review",
    "appliedDate": "2026-04-01T15:30:00Z",
    "studentProfile": {
      "name": "John Doe",
      "email": "john@student.com",
      "phone": "+91-9876543210",
      "location": "Bangalore, India",
      "college": "XYZ University",
      "cgpa": "8.5",
      "resumeUrl": "/uploads/resumes/student_123_resume.pdf",
      "profilePictureUrl": "/uploads/pictures/student_123_picture.jpg"
    },
    "jobDetails": {
      "title": "Software Engineer",
      "company": "Tech Corp",
      "location": "Bangalore"
    }
  }
}
```

---

# Email Notification Types Reference

## Status Update Emails

### Shortlisted
```json
{
  "recipientEmail": "john@student.com",
  "subject": "Great News! You've been Shortlisted - Software Engineer",
  "message": "Hi John Doe,\n\nCongratulations! Your application for the Software Engineer position at Tech Corp has been shortlisted.\n\nWe'll contact you soon with the next steps.\n\nBest regards,\nThe NexStep Team",
  "type": "application"
}
```

### Interview Scheduled
```json
{
  "recipientEmail": "john@student.com",
  "subject": "Interview Scheduled - Software Engineer at Tech Corp",
  "message": "Hi John Doe,\n\nExciting news! You've been selected for an interview for the Software Engineer position at Tech Corp.\n\nPlease check your dashboard for interview details and date/time.\n\nBest regards,\nThe NexStep Team",
  "type": "interview"
}
```

### Offer Sent
```json
{
  "recipientEmail": "john@student.com",
  "subject": "Offer Received - Software Engineer at Tech Corp",
  "message": "Hi John Doe,\n\nCongratulations! We're pleased to extend an offer for the Software Engineer position at Tech Corp.\n\nPlease visit your dashboard to view the offer details.\n\nBest regards,\nThe NexStep Team",
  "type": "application"
}
```

### Rejected
```json
{
  "recipientEmail": "john@student.com",
  "subject": "Application Update - Software Engineer",
  "message": "Hi John Doe,\n\nThank you for your interest in the Software Engineer position at Tech Corp. While your profile was impressive, we've decided to move forward with other candidates.\n\nWe encourage you to apply for other positions in the future.\n\nBest regards,\nThe NexStep Team",
  "type": "application"
}
```

---

# Test Data Schema

## Sample Student Profile
```json
{
  "id": "student_123",
  "name": "John Doe",
  "email": "john@student.com",
  "phone": "+91-9876543210",
  "location": "Bangalore, India",
  "title": "Full Stack Developer",
  "bio": "Passionate developer looking for opportunities",
  "college": "XYZ University",
  "degree": "B.Tech in Computer Science",
  "graduationYear": "2026",
  "cgpa": "8.5",
  "experience": "0",
  "projects": "5",
  "skills": ["JavaScript", "React", "Node.js", "Python", "SQL", "MongoDB"]
}
```

## Sample Job Posting
```json
{
  "id": "job_456",
  "title": "Software Engineer",
  "company": "Tech Corp",
  "location": "Bangalore",
  "salary": "₹10-15 LPA",
  "type": "Full-time",
  "description": "We are looking for talented software engineers to join our team.",
  "recruiterId": "recruiter_789"
}
```

## Sample Application
```json
{
  "id": "app_123",
  "jobId": "job_456",
  "studentId": "student_123",
  "status": "Under Review",
  "appliedDate": "2026-04-01T15:30:00Z"
}
```

---

# Testing Checklist

## Backend Implementation
- [ ] Email endpoint created and tested
- [ ] File upload endpoints created
- [ ] File validation implemented
- [ ] Database schema created
- [ ] Email service provider configured
- [ ] Authentication middleware working
- [ ] Rate limiting implemented
- [ ] Error handling comprehensive
- [ ] Logging/monitoring in place
- [ ] CORS configured properly

## Integration Testing
- [ ] Upload resume through frontend
- [ ] Resume appears in recruiter view
- [ ] Download resume works
- [ ] Upload profile picture works
- [ ] Picture displays in recruiter dashboard
- [ ] Email sent for status updates
- [ ] Email queue empties when backend online
- [ ] All error messages display correctly

## Production Deployment
- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] Database backups configured
- [ ] File storage secure
- [ ] Email logs monitored
- [ ] Performance tested under load
- [ ] Security audit passed
- [ ] User acceptance testing complete

---

**Created:** April 6, 2026
**For Frontend Integration:** See FRONTEND_EMAIL_SETUP.md and IMPLEMENTATION_SUMMARY.md
