const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

async function createTestUsers() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/university-guidance');
        console.log('Connected to MongoDB');

        // Create test users
        const testUsers = [
            {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                highestQualification: 'B.Tech / BE',
                cgpaPercentage: 85,
                preferredField: 'CSE',
                preferredCountry: 'USA'
            },
            {
                name: 'Jane Smith',
                email: 'jane@example.com',
                password: 'password123',
                highestQualification: '12th',
                cgpaPercentage: 92,
                preferredField: 'ECE',
                preferredCountry: 'UK'
            },
            {
                name: 'Mike Johnson',
                email: 'mike@example.com',
                password: 'password123',
                highestQualification: 'Diploma',
                cgpaPercentage: 78,
                preferredField: 'Mechanical',
                preferredCountry: 'Canada'
            },
            {
                name: 'Sarah Wilson',
                email: 'sarah@example.com',
                password: 'password123',
                highestQualification: 'B.Tech / BE',
                cgpaPercentage: 88,
                preferredField: 'Civil',
                preferredCountry: 'Australia'
            },
            {
                name: 'Admin User',
                email: 'admin@university.com',
                password: 'admin123',
                highestQualification: 'B.Tech / BE',
                cgpaPercentage: 90,
                preferredField: 'CSE',
                preferredCountry: 'USA',
                role: 'admin'
            }
        ];

        for (const userData of testUsers) {
            // Check if user already exists
            const existingUser = await User.findOne({ email: userData.email });
            
            if (existingUser) {
                console.log(`User ${userData.email} already exists, updating role if needed...`);
                if (userData.role && existingUser.role !== userData.role) {
                    existingUser.role = userData.role;
                    await existingUser.save();
                    console.log(`Updated role for ${userData.email} to ${userData.role}`);
                }
                continue;
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(userData.password, salt);

            // Create user
            const user = new User({
                ...userData,
                password: hashedPassword
            });

            await user.save();
            console.log(`Created user: ${userData.email}`);
        }

        // Count total users
        const totalUsers = await User.countDocuments();
        console.log(`\nTotal users in database: ${totalUsers}`);
        
    } catch (error) {
        console.error('Error creating test users:', error);
    } finally {
        await mongoose.disconnect();
    }
}

createTestUsers();
