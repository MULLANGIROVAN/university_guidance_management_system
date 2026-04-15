const express = require('express');
const jwt = require('jsonwebtoken');
const Scholarship = require('../models/Scholarship');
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

// Get all scholarships
router.get('/', authenticateToken, async (req, res) => {
    try {
        const { country, field, degree, search, amount } = req.query;
        
        // Build filter
        let filter = {};
        
        if (country) {
            filter.country = country;
        }
        
        if (field) {
            filter.field = field;
        }
        
        if (degree) {
            filter.degree = degree;
        }
        
        if (search) {
            filter.name = { $regex: search, $options: 'i' };
        }
        
        // Fetch scholarships from database
        const scholarships = await Scholarship.find(filter).sort({ deadline: 1 });
        
        res.json(scholarships);
    } catch (error) {
        console.error('Error fetching scholarships:', error);
        res.status(500).json({ message: 'Error fetching scholarships' });
    }
});

// Get single scholarship by ID
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const scholarship = await Scholarship.findById(req.params.id);
        
        if (!scholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        
        res.json(scholarship);
    } catch (error) {
        console.error('Error fetching scholarship:', error);
        res.status(500).json({ message: 'Error fetching scholarship' });
    }
});

// Create new scholarship (admin only)
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { name, provider, amount, country, field, degree, deadline, eligibility, description } = req.body;
        
        // Create new scholarship
        const newScholarship = new Scholarship({
            name,
            provider,
            amount,
            country,
            field,
            degree,
            deadline,
            eligibility,
            description
        });
        
        await newScholarship.save();
        
        // Create notification for all users
        const notification = new Notification({
            title: 'New Scholarship Available',
            message: `${newScholarship.name} is now available for ${newScholarship.field} students - Amount: ${newScholarship.amount}`,
            type: 'scholarship',
            relatedId: newScholarship._id
        });
        
        await notification.save();
        console.log('Notification created for new scholarship');
        
        res.status(201).json(newScholarship);
    } catch (error) {
        console.error('Error creating scholarship:', error);
        res.status(500).json({ message: 'Error creating scholarship' });
    }
});

// Update scholarship (admin only)
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const { name, provider, amount, country, field, degree, deadline, eligibility, description } = req.body;
        
        const updatedScholarship = await Scholarship.findByIdAndUpdate(
            req.params.id,
            { name, provider, amount, country, field, degree, deadline, eligibility, description },
            { new: true, runValidators: true }
        );
        
        if (!updatedScholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        
        res.json(updatedScholarship);
    } catch (error) {
        console.error('Error updating scholarship:', error);
        res.status(500).json({ message: 'Error updating scholarship' });
    }
});

// Delete scholarship (admin only)
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const deletedScholarship = await Scholarship.findByIdAndDelete(req.params.id);
        
        if (!deletedScholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        
        res.json({ message: 'Scholarship deleted successfully' });
    } catch (error) {
        console.error('Error deleting scholarship:', error);
        res.status(500).json({ message: 'Error deleting scholarship' });
    }
});

module.exports = router;
