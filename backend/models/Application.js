const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    scholarship: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Scholarship',
        required: true
    },
    applicant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    applicantName: {
        type: String,
        required: true
    },
    applicantEmail: {
        type: String,
        required: true
    },
    applicantPhone: {
        type: String,
        required: true
    },
    applicantNationality: {
        type: String,
        required: true
    },
    currentEducation: {
        type: String,
        required: true
    },
    currentGPA: {
        type: String,
        required: true
    },
    fieldOfStudy: {
        type: String,
        required: true
    },
    personalStatement: {
        type: String,
        required: true
    },
    additionalDocuments: {
        type: String
    },
    status: {
        type: String,
        enum: ['pending', 'under_review', 'accepted', 'rejected'],
        default: 'pending'
    },
    appliedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Application', applicationSchema);
