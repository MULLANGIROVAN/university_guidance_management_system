const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

const router = express.Router();

// Register
router.post('/register', [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('highestQualification').isIn(['12th', 'Diploma', 'B.Tech / BE']).withMessage('Invalid qualification'),
    body('cgpaPercentage').isFloat({ min: 0, max: 100 }).withMessage('CGPA must be between 0 and 100'),
    body('preferredField').isIn(['CSE', 'ECE', 'Mechanical', 'Civil', 'Electrical', 'Chemical', 'Biotechnology', 'Other']).withMessage('Invalid field'),
    body('preferredCountry').isIn(['Australia', 'USA', 'UK', 'Canada', 'Germany', 'Singapore', 'Ireland']).withMessage('Invalid country')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, email, password, highestQualification, cgpaPercentage, preferredField, preferredCountry } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = new User({
            name,
            email,
            password: hashedPassword,
            highestQualification,
            cgpaPercentage,
            preferredField,
            preferredCountry
        });

        await user.save();

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role || 'user' },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                highestQualification: user.highestQualification,
                preferredField: user.preferredField,
                preferredCountry: user.preferredCountry
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Login
router.post('/login', [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role || 'user' },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                highestQualification: user.highestQualification,
                cgpaPercentage: user.cgpaPercentage,
                preferredField: user.preferredField,
                preferredCountry: user.preferredCountry
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all users (admin only)
router.get('/users', async (req, res) => {
    try {
        const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
        
        if (!token) {
            return res.status(401).json({ message: 'Access token required' });
        }

        // Verify token
        jwt.verify(token, process.env.JWT_SECRET, async (err, user) => {
            if (err) {
                return res.status(403).json({ message: 'Invalid token' });
            }

            // For now, allow any authenticated user to get user count
            // TODO: Add admin role check once admin users are properly set up
            
            const users = await User.find().select('-password');
            res.json(users);
        });
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE user (admin only)
router.delete('/users/:id', async (req, res) => {
    try {
        const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
        
        if (!token) {
            return res.status(401).json({ message: 'Access token required' });
        }

        // Verify token
        jwt.verify(token, process.env.JWT_SECRET, async (err, user) => {
            if (err) {
                return res.status(403).json({ message: 'Invalid token' });
            }

            // For now, allow any authenticated user to delete users
            // TODO: Add admin role check once admin users are properly set up
            
            const userToDelete = await User.findById(req.params.id);
            
            if (!userToDelete) {
                return res.status(404).json({ message: 'User not found' });
            }
            
            // Prevent user from deleting themselves
            if (userToDelete._id.toString() === user.userId) {
                return res.status(400).json({ message: 'Cannot delete your own account' });
            }
            
            await User.findByIdAndDelete(req.params.id);
            
            res.json({ message: 'User deleted successfully' });
        });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Test endpoint to verify DELETE is working
router.delete('/test', (req, res) => {
    console.log('DELETE test endpoint called');
    res.json({ message: 'DELETE test working' });
});

module.exports = router;
