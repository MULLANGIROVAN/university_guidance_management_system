// Scholarship Application Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'signin.html';
        return;
    }

    // Initialize page
    initializeApplicationPage();
    loadScholarshipDetails();
    setupEventListeners();
});

// Initialize application page
function initializeApplicationPage() {
    // Get scholarship ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const scholarshipId = urlParams.get('scholarship');
    
    if (!scholarshipId) {
        showNotification('No scholarship selected', 'error');
        setTimeout(() => {
            window.location.href = 'scholarship.html';
        }, 2000);
        return;
    }
    
    // Store scholarship ID
    window.currentScholarshipId = scholarshipId;
    
    // Pre-fill user data if available
    loadUserProfile();
}

// Load scholarship details
async function loadScholarshipDetails() {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/api/scholarships`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to load scholarships');
        }
        
        const scholarships = await response.json();
        const scholarship = scholarships.find(s => s._id === window.currentScholarshipId);
        
        if (!scholarship) {
            showNotification('Scholarship not found', 'error');
            return;
        }
        
        // Update scholarship information
        document.getElementById('scholarshipName').textContent = `Application for ${scholarship.name}`;
        document.getElementById('scholarshipTitle').textContent = scholarship.name;
        document.getElementById('scholarshipProvider').textContent = scholarship.provider;
        document.getElementById('scholarshipAmount').textContent = scholarship.amount;
        document.getElementById('scholarshipDeadline').textContent = formatDate(scholarship.deadline);
        
        // Store scholarship data
        window.currentScholarship = scholarship;
        
    } catch (error) {
        console.error('Error loading scholarship details:', error);
        showNotification('Error loading scholarship details', 'error');
    }
}

// Load user profile
async function loadUserProfile() {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/auth/profile', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            const user = await response.json();
            
            // Pre-fill form with user data
            if (user.name) document.getElementById('fullName').value = user.name;
            if (user.email) document.getElementById('email').value = user.email;
            if (user.phone) document.getElementById('phone').value = user.phone;
            if (user.nationality) document.getElementById('nationality').value = user.nationality;
            if (user.education) document.getElementById('currentEducation').value = user.education;
            if (user.gpa) document.getElementById('currentGPA').value = user.gpa;
            if (user.field) document.getElementById('fieldOfStudy').value = user.field;
            if (user.university) document.getElementById('university').value = user.university;
        }
    } catch (error) {
        console.error('Error loading user profile:', error);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Form submission
    const form = document.getElementById('scholarshipApplicationForm');
    form.addEventListener('submit', handleFormSubmit);
    
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('token');
        window.location.href = 'signin.html';
    });
    
    // Character counter for personal statement
    const personalStatement = document.getElementById('personalStatement');
    personalStatement.addEventListener('input', function() {
        const wordCount = this.value.trim().split(/\s+/).filter(word => word.length > 0).length;
        const small = this.nextElementSibling;
        if (small) {
            small.textContent = `Word count: ${wordCount} (Minimum 5 words)`;
            if (wordCount < 5) {
                small.style.color = 'red';
            } else {
                small.style.color = 'green';
            }
        }
    });
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Get form data
    const formData = new FormData(e.target);
    const applicationData = {
        scholarshipId: window.currentScholarshipId,
        applicantName: formData.get('fullName'),
        applicantEmail: formData.get('email'),
        applicantPhone: formData.get('phone'),
        applicantNationality: formData.get('nationality'),
        currentEducation: formData.get('currentEducation'),
        currentGPA: formData.get('currentGPA'),
        fieldOfStudy: formData.get('fieldOfStudy'),
        personalStatement: formData.get('personalStatement'),
        additionalDocuments: formData.get('additionalInfo')
    };
    
    try {
        console.log('Submitting application data:', applicationData);
        
        // Get submit button
        const submitBtn = e.target.querySelector('button[type="submit"]');
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;
        
        // Submit application
        const token = localStorage.getItem('token');
        console.log('Token exists:', !!token);
        
        const response = await fetch('/api/applications', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(applicationData)
        });
        
        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.log('Error response:', errorText);
            let errorData;
            try {
                errorData = await response.json();
            } catch (e) {
                errorData = { message: errorText };
            }
            throw new Error(errorData.message || 'Failed to submit application');
        }
        
        const result = await response.json();
        console.log('Submission result:', result);
        
        // Show prominent success message
        showNotification('✅ Application Submitted Successfully!', 'success');
        
        // Clear all form fields
        e.target.reset();
        
        // Update button state to show success
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Submitted';
        submitBtn.style.backgroundColor = '#28a745';
        submitBtn.disabled = true;
        
        // Show additional success message in form area
        const formSection = document.querySelector('.application-form-section');
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = `
            <div style="
                background: #d4edda; 
                color: #155724; 
                padding: 20px; 
                border-radius: 8px; 
                border: 2px solid #28a745;
                margin: 20px 0;
                text-align: center;
                font-size: 18px;
                font-weight: bold;
            ">
                <i class="fas fa-check-circle" style="font-size: 24px; margin-bottom: 10px;"></i><br>
                Your application has been submitted successfully!<br>
                <small style="font-weight: normal;">Redirecting to scholarships page...</small>
            </div>
        `;
        formSection.insertBefore(successDiv, formSection.firstChild);
        
        // Redirect to scholarships page after delay (give user time to see success message)
        setTimeout(() => {
            window.location.href = 'scholarship.html';
        }, 3000);
        
    } catch (error) {
        console.error('Error submitting application:', error);
        showNotification(`Error: ${error.message}`, 'error');
        
        // Reset button state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Application';
        submitBtn.disabled = false;
    }
}

// Validate form
function validateForm() {
    const form = document.getElementById('scholarshipApplicationForm');
    const requiredFields = ['fullName', 'email', 'phone', 'nationality', 'currentEducation', 'currentGPA', 'fieldOfStudy', 'personalStatement'];
    
    for (const fieldId of requiredFields) {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            showNotification(`Please fill in all required fields`, 'error');
            field.focus();
            return false;
        }
    }
    
    // Validate email
    const email = document.getElementById('email').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        document.getElementById('email').focus();
        return false;
    }
    
    // Validate personal statement word count
    const personalStatement = document.getElementById('personalStatement').value.trim();
    const wordCount = personalStatement.split(/\s+/).filter(word => word.length > 0).length;
    if (wordCount < 5) {
        showNotification('Personal statement must be at least 5 words', 'error');
        document.getElementById('personalStatement').focus();
        return false;
    }
    
    // Check terms agreement
    const termsAgree = document.getElementById('termsAgree').checked;
    if (!termsAgree) {
        showNotification('Please agree to the terms and conditions', 'error');
        document.getElementById('termsAgree').focus();
        return false;
    }
    
    return true;
}

// Go back to scholarships page
function goBack() {
    window.location.href = 'scholarship.html';
}

// Format date
function formatDate(dateString) {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 5000);
}
