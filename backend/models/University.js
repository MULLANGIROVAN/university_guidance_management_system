const mongoose = require('mongoose');

const universitySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true,
        enum: ['Australia', 'USA', 'UK', 'Canada', 'Germany', 'Singapore', 'Ireland']
    },
    location: {
        type: String,
        required: true
    },
    degreeType: {
        type: String,
        required: true,
        enum: ['Bachelor', 'Master']
    },
    courses: [{
        type: String,
        enum: ['CSE', 'ECE', 'Mechanical', 'Civil', 'Electrical', 'Chemical', 'Biotechnology', 'Other']
    }],
    tuitionFeesPerYear: {
        type: Number,
        required: true
    },
    minimumCGPA: {
        type: Number,
        required: true,
        min: 0,
        max: 10
    },
    ranking: {
        type: Number,
        min: 1
    },
    description: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('University', universitySchema);
