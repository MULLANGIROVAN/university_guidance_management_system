const express = require('express');
const jwt = require('jsonwebtoken');
const University = require('../models/University');
const Notification = require('../models/Notification');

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

// Get all universities
router.get('/', authenticateToken, async (req, res) => {
    try {
        const { country, degreeType, field, minCGPA, search } = req.query;
        
        // Build filter
        let filter = {};
        
        if (country) {
            filter.country = country;
        }
        
        if (degreeType) {
            filter.degreeType = degreeType;
        }
        
        if (field) {
            filter.courses = field;
        }
        
        if (minCGPA && !isNaN(parseFloat(minCGPA))) {
            filter.minimumCGPA = { $lte: parseFloat(minCGPA) };
        }
        
        if (search) {
            filter.name = { $regex: search, $options: 'i' };
        }
        
        const universities = await University.find(filter).sort({ ranking: 1 });
        
        res.json(universities);
    } catch (error) {
        console.error('Error fetching universities:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get recommended universities based on user profile
router.get('/recommended', authenticateToken, async (req, res) => {
    try {
        // This would typically fetch user profile, but for now we'll use query params
        const { qualification, field, country, cgpa } = req.query;
        
        let degreeType = 'Bachelor';
        if (qualification === 'B.Tech / BE') {
            degreeType = 'Master';
        }
        
        let filter = {
            degreeType,
            courses: field
        };
        
        // Only add CGPA filter if it's a valid number
        if (cgpa && !isNaN(parseFloat(cgpa))) {
            filter.minimumCGPA = { $lte: parseFloat(cgpa) / 10 }; // Convert percentage to CGPA scale
        }
        
        if (country && country !== 'all') {
            filter.country = country;
        }
        
        const universities = await University.find(filter).sort({ ranking: 1 }).limit(10);
        
        res.json(universities);
    } catch (error) {
        console.error('Error fetching recommended universities:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get university by ID
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const university = await University.findById(req.params.id);
        
        if (!university) {
            return res.status(404).json({ message: 'University not found' });
        }
        
        res.json(university);
    } catch (error) {
        console.error('Error fetching university:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// POST new university (admin only)
router.post('/', authenticateToken, async (req, res) => {
    try {
        console.log('POST request to create university');
        console.log('User making request:', req.user);
        console.log('User role:', req.user.role);
        
        // Temporarily allow any authenticated user to add for testing
        // TODO: Re-enable admin check after testing
        
        const {
            name,
            country,
            location,
            degreeType,
            tuitionFeesPerYear,
            minimumCGPA,
            ranking,
            courses,
            description
        } = req.body;

        // Validate required fields
        if (!name || !country || !location || !degreeType || !tuitionFeesPerYear || !minimumCGPA) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const university = new University({
            name,
            country,
            location,
            degreeType,
            tuitionFeesPerYear,
            minimumCGPA,
            ranking: ranking || null,
            courses: courses || [],
            description: description || ''
        });

        await university.save();
        console.log('University created successfully');
        
        // Create notification for all users
        const notification = new Notification({
            title: 'New University Added',
            message: `${university.name} has been added to our database with new ${university.degreeType} programs`,
            type: 'university',
            relatedId: university._id
        });
        
        await notification.save();
        console.log('Notification created for new university');
        
        res.status(201).json(university);
    } catch (error) {
        console.error('Error creating university:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE university (admin only)
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        console.log('DELETE request for university ID:', req.params.id);
        console.log('User making request:', req.user);
        console.log('User role:', req.user.role);
        
        // Temporarily allow any authenticated user to delete for testing
        // TODO: Re-enable admin check after testing
        
        const university = await University.findById(req.params.id);
        console.log('Found university:', university ? 'yes' : 'no');
        
        if (!university) {
            return res.status(404).json({ message: 'University not found' });
        }
        
        await University.findByIdAndDelete(req.params.id);
        console.log('University deleted successfully');
        
        res.json({ message: 'University deleted successfully' });
    } catch (error) {
        console.error('Error deleting university:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
