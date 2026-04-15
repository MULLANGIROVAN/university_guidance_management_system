const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function setupAdmin() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/university-guidance');
        console.log('Connected to MongoDB');

        // Find or create admin user
        const adminEmail = 'admin@university.com';
        
        let adminUser = await User.findOne({ email: adminEmail });
        
        if (adminUser) {
            // Update existing user to admin
            adminUser.role = 'admin';
            await adminUser.save();
            console.log(`Updated existing user ${adminEmail} to admin role`);
        } else {
            // Create new admin user
            adminUser = new User({
                name: 'Admin User',
                email: adminEmail,
                password: 'admin123', // This should be hashed in production
                highestQualification: 'B.Tech / BE',
                cgpaPercentage: 85,
                preferredField: 'CSE',
                preferredCountry: 'USA',
                role: 'admin'
            });
            
            await adminUser.save();
            console.log(`Created new admin user: ${adminEmail}`);
        }
        
        console.log('Admin setup completed successfully!');
        console.log('Email:', adminEmail);
        console.log('Password: admin123');
        console.log('Please change the password after first login.');
        
    } catch (error) {
        console.error('Error setting up admin:', error);
    } finally {
        await mongoose.disconnect();
    }
}

setupAdmin();
