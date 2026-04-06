# Quick Start Guide - New Features

## 🎯 For Students

### Upload Your Resume
1. Go to **Profile** page (from sidebar)
2. Click **Edit Profile** button
3. Scroll down to the **Resume** section (bottom of profile card)
4. Click **Upload Resume (PDF)** button
5. Select a PDF file (max 3MB)
6. Look for success message
7. Click **Save Changes** to save your profile

### Upload Your Profile Picture
1. Go to **Profile** page
2. Click **Edit Profile** button
3. Hover over the profile picture circle at the top
4. Click the upload icon that appears
5. Select an image (JPG, PNG, WebP - max 5MB)
6. Look for success message
7. Click **Save Changes** to save your profile

### Check Your Profile is Saved
- Profile picture will display in recruiter dashboards
- Resume can be downloaded by recruiters when they view your application
- All changes are saved automatically to your local browser storage

---

## 🎯 For Recruiters

### View Student Profile Including Picture
1. Go to **Applications** tab in your dashboard
2. Find the application you want to review
3. Click **View** button
4. See student's:
   - Profile picture (with name fallback if not uploaded)
   - College, CGPA, phone number
   - Educational details
   - Application status

### Download Student Resume
1. In the student profile modal, scroll to bottom
2. Click **Download Resume** button (if student uploaded it)
3. PDF will download to your computer
4. If button is disabled, student hasn't uploaded resume yet

### Receive Notifications
- When you update application status, student gets:
  - In-app notification (visible immediately)
  - Email notification (when backend is available)
- Status updates include:
  - Shortlisted
  - Interview Scheduled
  - Offer Sent
  - Rejected

---

## 📧 Email Notifications Setup

### For Backend Developers

#### Prerequisites
- Spring Boot REST API
- Email service provider (SendGrid, Mailgun, Gmail SMTP, AWS SES, etc.)
- Database for storing email history

#### Quick Setup Steps

1. **Create Email API Endpoint**
```
POST /api/notifications/email
```

2. **Integrate Email Service**
Use your preferred provider:
- SendGrid (recommended, free tier available)
- Mailgun
- AWS SES
- Gmail SMTP

3. **Test Connection**
```bash
curl -X POST http://localhost:8080/api/notifications/email \
  -H "Content-Type: application/json" \
  -d '{
    "recipientEmail": "test@example.com",
    "subject": "Test",
    "message": "Test email"
  }'
```

#### Complete Backend Requirements
See `FRONTEND_EMAIL_SETUP.md` for full backend API documentation.

---

## 🔧 Testing the Features

### Test Resume Upload
```javascript
// In browser console on Profile page
// Check if resume is saved
const userId = sessionStorage.getItem('userId');
const profile = JSON.parse(localStorage.getItem(`studentProfile_${userId}`));
console.log('Resume fileName:', profile.resumeFileName);
console.log('Resume size (approx):', profile.resume?.length);
```

### Test Profile Picture
```javascript
// In browser console on Profile page
const userId = sessionStorage.getItem('userId');
const profile = JSON.parse(localStorage.getItem(`studentProfile_${userId}`));
console.log('Has profile picture:', !!profile.profilePicture);
```

### Test Email Queue
```javascript
// Check if emails are queued (before backend available)
const queue = JSON.parse(localStorage.getItem('emailNotificationQueue') || '[]');
console.log('Queued emails:', queue);
```

### Test Recruiter View
```javascript
// In browser console on Employer Dashboard
const profiles = JSON.parse(localStorage.getItem('studentProfiles') || '[]');
console.log('All student profiles:', profiles);
```

---

## 📝 Common Issues & Solutions

### Issue: Resume not appearing in recruiter view
**Solution:**
1. Make sure you saved the profile after uploading resume
2. Check Profile > Resume section shows the filename
3. Verify recruiter clicked "View" on the application
4. Check browser console for errors

### Issue: Profile picture shows as letter
**Solution:**
1. Hover over profile picture in edit mode
2. Click camera icon when it appears
3. Select valid image (JPG, PNG, WebP)
4. Make sure file is less than 5MB
5. Save changes

### Issue: Email not received
**Solution:**
1. Backend email endpoint not yet implemented (expected during frontend phase)
2. Check error message in Developer Console
3. Emails are automatically queued and will retry when backend is available
4. Check `emailNotificationQueue` in localStorage to see pending emails

### Issue: Upload file error
**Solution:**
- Resume: Must be PDF, max 3MB
- Profile Picture: Must be JPG/PNG/WebP, max 5MB
- Check file properties:
  ```bash
  # On Windows
  wmic datafile where name="C:\\path\\to\\file" get size
  # On Mac/Linux
  ls -lh file
  ```

---

## 🚀 Production Deployment

### Before Going Live

1. **Backend API Setup**
   - [ ] All endpoints created and tested
   - [ ] Email service configured
   - [ ] Database migrations run
   - [ ] CORS properly configured

2. **Frontend Configuration**
   - [ ] Update `.env` with production API URL
   - [ ] Enable HTTPS only
   - [ ] Test in production environment

3. **Security Checklist**
   - [ ] File upload restrictions enforced
   - [ ] Authentication on all endpoints
   - [ ] Rate limiting implemented
   - [ ] File scanning for viruses/malware
   - [ ] Email validation working

4. **Testing**
   - [ ] Resume upload and download works
   - [ ] Profile picture displays correctly
   - [ ] Emails send successfully
   - [ ] All error messages display properly
   - [ ] Cross-browser testing complete

---

## 📱 Features Summary

### What's Working Right Now ✅

| Feature | Student | Recruiter | Status |
|---------|---------|-----------|--------|
| Resume Upload (PDF) | ✅ | - | Ready |
| Profile Picture Upload | ✅ | - | Ready |
| View Student Profile | - | ✅ | Ready |
| Download Resume | - | ✅ | Ready |
| See Profile Picture | - | ✅ | Ready |
| In-App Notifications | ✅ | ✅ | Ready |
| Email Notifications | ✅ | ✅ | Queued (Backend needed) |

### What Needs Backend Integration 🔄

| Feature | Required Endpoint | Purpose |
|---------|-------------------|---------|
| Send Emails | POST /api/notifications/email | Email delivery |
| Upload to Server | POST /api/students/{id}/resume | Persistent storage |
| Upload to Server | POST /api/students/{id}/profile-picture | Persistent storage |
| Get Student Profile | GET /api/students/{id}/profile | Load profile data |
| Email History | GET /api/notifications/history | Track sent emails |

---

## 📞 Support

### For Issues
1. Check browser console (F12 Developer Tools) for errors
2. Check localStorage data (see testing section above)
3. Refer to `FRONTEND_EMAIL_SETUP.md` for backend requirements
4. Refer to `IMPLEMENTATION_SUMMARY.md` for technical details

### For Backend Setup
See `FRONTEND_EMAIL_SETUP.md` - Contains:
- Complete SQL schema
- API endpoint specifications
- Request/response formats
- Email service integration steps
- Security considerations

---

## 📚 Additional Resources

- `IMPLEMENTATION_SUMMARY.md` - Full technical documentation
- `FRONTEND_EMAIL_SETUP.md` - Backend integration guide
- `src/utils/emailNotificationService.js` - Email service code
- `src/pages/Profile.jsx` - Student profile with uploads
- `src/pages/EmployerDashboard.jsx` - Recruiter dashboard
- `src/contexts/NotificationContext.jsx` - Email + in-app notifications

---

Last Updated: April 6, 2026
