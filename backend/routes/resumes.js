const express = require('express');
const jwt = require('jsonwebtoken');
const Resume = require('../models/Resume');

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

// Save or update resume
router.post('/save', authenticateToken, async (req, res) => {
    try {
        const { personalDetails, education, skills, projects, experience, resumeContent } = req.body;
        
        // Check if resume already exists for this user
        let resume = await Resume.findOne({ userId: req.user.userId });
        
        if (resume) {
            // Update existing resume
            resume.personalDetails = personalDetails;
            resume.education = education;
            resume.skills = skills;
            resume.projects = projects;
            resume.experience = experience;
            resume.resumeContent = resumeContent;
        } else {
            // Create new resume
            resume = new Resume({
                userId: req.user.userId,
                personalDetails,
                education,
                skills,
                projects,
                experience,
                resumeContent
            });
        }
        
        await resume.save();
        
        res.json({
            message: 'Resume saved successfully',
            resume
        });
    } catch (error) {
        console.error('Error saving resume:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get user's resume
router.get('/my', authenticateToken, async (req, res) => {
    try {
        const resume = await Resume.findOne({ userId: req.user.userId });
        
        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }
        
        res.json(resume);
    } catch (error) {
        console.error('Error fetching resume:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
