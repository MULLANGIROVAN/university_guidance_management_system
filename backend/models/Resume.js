const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    personalDetails: {
        name: String,
        email: String,
        phone: String,
        address: String,
        linkedin: String,
        github: String
    },
    education: [{
        degree: String,
        institution: String,
        year: String,
        cgpa: String
    }],
    skills: [String],
    projects: [{
        name: String,
        description: String,
        technologies: [String]
    }],
    experience: [{
        company: String,
        position: String,
        duration: String,
        description: String
    }],
    resumeContent: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Resume', resumeSchema);
