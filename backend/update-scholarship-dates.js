const mongoose = require('mongoose');
const Scholarship = require('./models/Scholarship');
require('dotenv').config();

// Generate random date in May 2026
function getRandomMay2026Date() {
    const year = 2026;
    const month = 4; // May (0-indexed, so 4 = May)
    const day = Math.floor(Math.random() * 31) + 1; // Random day 1-31
    
    const date = new Date(year, month, day);
    return date;
}

async function updateScholarshipDates() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/university-guidance');
        console.log('Connected to MongoDB');

        // Get all scholarships
        const scholarships = await Scholarship.find({});
        console.log(`Found ${scholarships.length} scholarships`);

        // Update each scholarship with random May 2026 date
        for (const scholarship of scholarships) {
            const newDeadline = getRandomMay2026Date();
            scholarship.deadline = newDeadline;
            
            await scholarship.save();
            console.log(`Updated "${scholarship.name}" - New deadline: ${newDeadline.toDateString()}`);
        }

        console.log(`Successfully updated ${scholarships.length} scholarship deadlines to May 2026`);
        
    } catch (error) {
        console.error('Error updating scholarship dates:', error);
    } finally {
        await mongoose.disconnect();
    }
}

updateScholarshipDates();
