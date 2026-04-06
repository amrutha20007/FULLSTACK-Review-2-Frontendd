/**
 * Email Notification Service
 * This utility handles email notifications for real-time updates
 * Format notifications for backend API integration with Spring Boot
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

/**
 * Send email notification to user
 * @param {Object} emailData - Email notification data
 * @param {string} emailData.recipientEmail - Recipient email address
 * @param {string} emailData.subject - Email subject
 * @param {string} emailData.message - Email message body
 * @param {string} emailData.type - Notification type: 'success', 'info', 'warning', 'error', 'application', 'interview', 'offer'
 * @param {Object} emailData.metadata - Additional email metadata
 * @returns {Promise} Response from backend
 */
export const sendEmailNotification = async (emailData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/notifications/email`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${sessionStorage.getItem('authToken')}`
            },
            body: JSON.stringify(emailData)
        });

        if (!response.ok) {
            throw new Error('Failed to send email notification');
        }

        return await response.json();
    } catch (error) {
        console.error('Email notification error:', error);
        throw error;
    }
};

/**
 * Format application notification email
 * @param {Object} applicationData - Application details
 * @returns {Object} Formatted email data
 */
export const formatApplicationNotification = (applicationData) => {
    const {
        studentEmail,
        studentName,
        jobTitle,
        companyName,
        applicationId,
        jobId
    } = applicationData;

    return {
        recipientEmail: studentEmail,
        subject: `Application Received - ${jobTitle} at ${companyName}`,
        message: `Hi ${studentName},\n\nThank you for submitting your application for the ${jobTitle} position at ${companyName}. We've received your application and will review it shortly.\n\nWe'll keep you updated about the status of your application.\n\nBest regards,\nThe NexStep Team`,
        type: 'application',
        metadata: {
            applicationId,
            jobId,
            studentEmail,
            studentName,
            jobTitle,
            companyName,
            timestamp: new Date().toISOString()
        }
    };
};

/**
 * Format status update notification email
 * @param {Object} statusData - Application status update details
 * @returns {Object} Formatted email data
 */
export const formatStatusUpdateNotification = (statusData) => {
    const {
        studentEmail,
        studentName,
        jobTitle,
        newStatus,
        applicationId,
        companyName
    } = statusData;

    let subject = '';
    let message = '';

    switch (newStatus) {
        case 'Shortlisted':
            subject = `Great News! You've been Shortlisted - ${jobTitle}`;
            message = `Hi ${studentName},\n\nCongratulations! Your application for the ${jobTitle} position at ${companyName} has been shortlisted.\n\nWe'll contact you soon with the next steps.\n\nBest regards,\nThe NexStep Team`;
            break;
        case 'Interview Scheduled':
            subject = `Interview Scheduled - ${jobTitle} at ${companyName}`;
            message = `Hi ${studentName},\n\nExciting news! You've been selected for an interview for the ${jobTitle} position at ${companyName}.\n\nPlease check your dashboard for interview details and date/time.\n\nBest regards,\nThe NexStep Team`;
            break;
        case 'Offer Sent':
            subject = `Offer Received - ${jobTitle} at ${companyName}`;
            message = `Hi ${studentName},\n\nCongratulations! We're pleased to extend an offer for the ${jobTitle} position at ${companyName}.\n\nPlease visit your dashboard to view the offer details.\n\nBest regards,\nThe NexStep Team`;
            break;
        case 'Rejected':
            subject = `Application Update - ${jobTitle}`;
            message = `Hi ${studentName},\n\nThank you for your interest in the ${jobTitle} position at ${companyName}. While your profile was impressive, we've decided to move forward with other candidates.\n\nWe encourage you to apply for other positions in the future.\n\nBest regards,\nThe NexStep Team`;
            break;
        case 'Under Review':
            subject = `Application Under Review - ${jobTitle}`;
            message = `Hi ${studentName},\n\nYour application for the ${jobTitle} position at ${companyName} is currently under review.\n\nWe'll update you soon about the status.\n\nBest regards,\nThe NexStep Team`;
            break;
        default:
            subject = `Application Status Update - ${jobTitle}`;
            message = `Hi ${studentName},\n\nYour application status for ${jobTitle} at ${companyName} has been updated to: ${newStatus}\n\nBest regards,\nThe NexStep Team`;
    }

    return {
        recipientEmail: studentEmail,
        subject,
        message,
        type: 'application',
        metadata: {
            applicationId,
            studentEmail,
            studentName,
            jobTitle,
            companyName,
            newStatus,
            timestamp: new Date().toISOString()
        }
    };
};

/**
 * Format interview notification email
 * @param {Object} interviewData - Interview details
 * @returns {Object} Formatted email data
 */
export const formatInterviewNotification = (interviewData) => {
    const {
        studentEmail,
        studentName,
        jobTitle,
        interviewDate,
        interviewTime,
        interviewMode,
        companyName,
        interviewRound
    } = interviewData;

    return {
        recipientEmail: studentEmail,
        subject: `Interview Scheduled - ${interviewRound || 'Round 1'} - ${jobTitle}`,
        message: `Hi ${studentName},\n\nYou have an interview scheduled for the ${jobTitle} position at ${companyName}.\n\nInterview Details:\nDate: ${interviewDate}\nTime: ${interviewTime}\nMode: ${interviewMode}\nRound: ${interviewRound || 'Round 1'}\n\nPlease make sure you're prepared and available at the scheduled time.\n\nBest regards,\nThe NexStep Team`,
        type: 'interview',
        metadata: {
            studentEmail,
            studentName,
            jobTitle,
            companyName,
            interviewDate,
            interviewTime,
            interviewMode,
            interviewRound,
            timestamp: new Date().toISOString()
        }
    };
};

/**
 * Format saved job notification email (for recruiters)
 * @param {Object} jobSaveData - Job saved details
 * @returns {Object} Formatted email data
 */
export const formatJobSavedNotification = (jobSaveData) => {
    const {
        recruiterEmail,
        recruiterName,
        studentName,
        studentEmail,
        jobTitle
    } = jobSaveData;

    return {
        recipientEmail: recruiterEmail,
        subject: `Student Interested - ${studentName} saved your ${jobTitle} posting`,
        message: `Hi ${recruiterName},\n\n${studentName} (${studentEmail}) has saved your ${jobTitle} job posting.\n\nThis indicates their interest in the position. You can view their profile and application details on the recruiter dashboard.\n\nBest regards,\nThe NexStep Team`,
        type: 'info',
        metadata: {
            recruiterEmail,
            recruiterName,
            studentName,
            studentEmail,
            jobTitle,
            timestamp: new Date().toISOString()
        }
    };
};

/**
 * Format job posting notification email (for students)
 * @param {Object} jobPostData - Job posting details
 * @returns {Object} Formatted email data
 */
export const formatJobPostingNotification = (jobPostData) => {
    const {
        studentEmail,
        studentName,
        jobTitle,
        companyName,
        jobDescription,
        location,
        postedDate
    } = jobPostData;

    return {
        recipientEmail: studentEmail,
        subject: `New Job Opportunity - ${jobTitle} at ${companyName}`,
        message: `Hi ${studentName},\n\nA new job opportunity has been posted that matches your interests!\n\nPosition: ${jobTitle}\nCompany: ${companyName}\nLocation: ${location}\n\nCheck the job details on your dashboard and apply if interested.\n\nBest regards,\nThe NexStep Team`,
        type: 'info',
        metadata: {
            studentEmail,
            studentName,
            jobTitle,
            companyName,
            location,
            postedDate,
            timestamp: new Date().toISOString()
        }
    };
};

/**
 * Queue email notification to be sent (for local storage as fallback)
 * @param {Object} emailData - Email data to queue
 */
export const queueEmailNotification = (emailData) => {
    try {
        const queue = JSON.parse(localStorage.getItem('emailNotificationQueue') || '[]');
        queue.push({
            ...emailData,
            queuedAt: new Date().toISOString(),
            status: 'pending'
        });
        localStorage.setItem('emailNotificationQueue', JSON.stringify(queue));
    } catch (error) {
        console.error('Error queuing email notification:', error);
    }
};

/**
 * Get all queued email notifications
 * @returns {Array} Array of queued email notifications
 */
export const getQueuedEmailNotifications = () => {
    try {
        return JSON.parse(localStorage.getItem('emailNotificationQueue') || '[]');
    } catch (error) {
        console.error('Error retrieving queued notifications:', error);
        return [];
    }
};

/**
 * Process queued email notifications when backend is available
 * @returns {Promise} Promise resolving after processing queue
 */
export const processEmailNotificationQueue = async () => {
    try {
        const queue = getQueuedEmailNotifications();
        if (queue.length === 0) return;

        const pendingNotifications = queue.filter(n => n.status === 'pending');
        
        for (const notification of pendingNotifications) {
            try {
                await sendEmailNotification(notification);
                // Mark as sent
                const updatedQueue = queue.map(n =>
                    n.queuedAt === notification.queuedAt ? { ...n, status: 'sent' } : n
                );
                localStorage.setItem('emailNotificationQueue', JSON.stringify(updatedQueue));
            } catch (error) {
                console.error('Failed to send queued notification:', error);
            }
        }
    } catch (error) {
        console.error('Error processing email notification queue:', error);
    }
};

export default {
    sendEmailNotification,
    formatApplicationNotification,
    formatStatusUpdateNotification,
    formatInterviewNotification,
    formatJobSavedNotification,
    formatJobPostingNotification,
    queueEmailNotification,
    getQueuedEmailNotifications,
    processEmailNotificationQueue
};
