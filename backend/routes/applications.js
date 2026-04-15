const express = require('express');
const jwt = require('jsonwebtoken');
const Application = require('../models/Application');
const Scholarship = require('../models/Scholarship');
const User = require('../models/User');

const router = express.Router();

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

// Submit scholarship application
router.post('/', authenticateToken, async (req, res) => {
    try {
        const {
            scholarshipId,
            applicantName,
            applicantEmail,
            applicantPhone,
            applicantNationality,
            currentEducation,
            currentGPA,
            fieldOfStudy,
            personalStatement,
            additionalDocuments
        } = req.body;

        // Check if scholarship exists
        const scholarship = await Scholarship.findById(scholarshipId);
        if (!scholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }

        // Check if user has already applied for this scholarship
        const existingApplication = await Application.findOne({
            scholarship: scholarshipId,
            applicant: req.user.userId
        });

        if (existingApplication) {
            return res.status(400).json({ message: 'You have already applied for this scholarship' });
        }

        // Create new application
        const application = new Application({
            scholarship: scholarshipId,
            applicant: req.user.userId,
            applicantName,
            applicantEmail,
            applicantPhone,
            applicantNationality,
            currentEducation,
            currentGPA,
            fieldOfStudy,
            personalStatement,
            additionalDocuments
        });

        await application.save();
        await application.populate('scholarship', 'name provider amount');

        res.status(201).json({
            message: 'Application submitted successfully',
            application
        });

    } catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all applications (for admin)
router.get('/', authenticateToken, async (req, res) => {
    try {
        // For now, allow any authenticated user to view applications
        // TODO: Add admin role check
        const applications = await Application.find()
            .populate('scholarship', 'name provider amount country')
            .populate('applicant', 'name email')
            .sort({ appliedAt: -1 });

        res.json(applications);

    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get application statistics (for admin dashboard)
router.get('/stats', authenticateToken, async (req, res) => {
    try {
        // For now, allow any authenticated user to view stats
        // TODO: Add admin role check
        
        const totalApplications = await Application.countDocuments();
        const pendingApplications = await Application.countDocuments({ status: 'pending' });
        const underReviewApplications = await Application.countDocuments({ status: 'under_review' });
        const acceptedApplications = await Application.countDocuments({ status: 'accepted' });
        const rejectedApplications = await Application.countDocuments({ status: 'rejected' });

        res.json({
            total: totalApplications,
            pending: pendingApplications,
            underReview: underReviewApplications,
            accepted: acceptedApplications,
            rejected: rejectedApplications
        });

    } catch (error) {
        console.error('Error fetching application stats:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get user's applications
router.get('/my-applications', authenticateToken, async (req, res) => {
    try {
        const applications = await Application.find({ applicant: req.user.userId })
            .populate('scholarship', 'name provider amount country deadline')
            .sort({ appliedAt: -1 });

        res.json(applications);

    } catch (error) {
        console.error('Error fetching user applications:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
