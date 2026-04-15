const mongoose = require('mongoose');

const scholarshipSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    provider: {
        type: String,
        required: true
    },
    amount: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true,
        enum: ['Australia', 'USA', 'UK', 'Canada', 'Germany', 'Singapore', 'Ireland']
    },
    field: {
        type: String,
        required: true,
        enum: ['All Fields', 'CSE', 'ECE', 'Mechanical', 'Civil', 'Electrical', 'Chemical', 'Biotechnology']
    },
    degree: {
        type: String,
        required: true,
        enum: ['All Degrees', 'Bachelor', 'Master', 'PhD']
    },
    deadline: {
        type: Date,
        required: true
    },
    eligibility: {
        type: String
    },
    description: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Scholarship', scholarshipSchema);
