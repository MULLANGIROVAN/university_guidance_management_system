const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    highestQualification: {
        type: String,
        required: true,
        enum: ['12th', 'Diploma', 'B.Tech / BE']
    },
    cgpaPercentage: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    preferredField: {
        type: String,
        required: true,
        enum: ['CSE', 'ECE', 'Mechanical', 'Civil', 'Electrical', 'Chemical', 'Biotechnology', 'Other']
    },
    preferredCountry: {
        type: String,
        required: true,
        enum: ['Australia', 'USA', 'UK', 'Canada', 'Germany', 'Singapore', 'Ireland']
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);
