// Scholarship Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'signin.html';
        return;
    }

    // Initialize page
    initializeScholarshipPage();
    loadScholarships();
    loadRecommendedScholarships();
    setupEventListeners();
});

// Initialize scholarship page
function initializeScholarshipPage() {
    // Load user profile for personalized recommendations
    loadUserProfile();
    
    // Set current year in footer if exists
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('[data-year]');
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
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
            // Store user data for filtering
            localStorage.setItem('userProfile', JSON.stringify(user));
        }
    } catch (error) {
        console.error('Error loading user profile:', error);
    }
}

// Load scholarships
async function loadScholarships(filters = {}) {
    try {
        const token = localStorage.getItem('token');
        const queryString = new URLSearchParams(filters).toString();
        const response = await fetch(`/api/scholarships?${queryString}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to fetch scholarships from database');
        }
        
        const scholarships = await response.json();
        displayScholarships(scholarships);
        updateResultsCount(scholarships.length);
    } catch (error) {
        console.error('Error loading scholarships:', error);
        showNotification('Failed to load scholarships from database', 'error');
        displayScholarships([]);
        updateResultsCount(0);
    }
}

// Filter scholarships based on criteria
function filterScholarships(scholarships, filters) {
    return scholarships.filter(scholarship => {
        // Search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            const matchesSearch = scholarship.name.toLowerCase().includes(searchTerm) ||
                                 scholarship.provider.toLowerCase().includes(searchTerm) ||
                                 scholarship.country.toLowerCase().includes(searchTerm) ||
                                 scholarship.field.toLowerCase().includes(searchTerm) ||
                                 scholarship.description.toLowerCase().includes(searchTerm);
            if (!matchesSearch) return false;
        }
        
        // Country filter
        if (filters.country && scholarship.country !== filters.country) {
            return false;
        }
        
        // Field filter
        if (filters.field && scholarship.field !== filters.field) {
            return false;
        }
        
        // Degree filter
        if (filters.degree && scholarship.degree !== filters.degree) {
            return false;
        }
        
        // Amount filter
        if (filters.amount) {
            const amountRange = filters.amount;
            const amount = scholarship.amount;
            
            switch (amountRange) {
                case '1000-5000':
                    if (!amount.includes('$1,000') && !amount.includes('$2,000') && !amount.includes('$3,000') && !amount.includes('$4,000') && !amount.includes('$5,000')) {
                        return false;
                    }
                    break;
                case '5000-10000':
                    if (!amount.includes('$5,000') && !amount.includes('$6,000') && !amount.includes('$7,000') && !amount.includes('$8,000') && !amount.includes('$9,000') && !amount.includes('$10,000')) {
                        return false;
                    }
                    break;
                case '10000-20000':
                    if (!amount.includes('$10,000') && !amount.includes('$15,000') && !amount.includes('$20,000')) {
                        return false;
                    }
                    break;
                case '20000+':
                    if (!amount.includes('$25,000') && !amount.includes('$50,000')) {
                        return false;
                    }
                    break;
            }
        }
        
        return true;
    });
}

// Load recommended scholarships
async function loadRecommendedScholarships() {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/scholarships', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch scholarships from database');
        }

        const scholarships = await response.json();
        // Get first 4 scholarships as recommendations (can be enhanced with actual recommendation logic)
        const recommended = scholarships.slice(0, 4);
        displayRecommendedScholarships(recommended);
    } catch (error) {
        console.error('Error loading recommended scholarships:', error);
        displayRecommendedScholarships([]);
    }
}

// Display scholarships
function displayScholarships(scholarships) {
    const scholarshipList = document.getElementById('scholarshipList');
    
    if (scholarships.length === 0) {
        scholarshipList.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No scholarships found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }

    scholarshipList.innerHTML = scholarships.map(scholarship => {
        const hasApplied = hasAppliedForScholarship(scholarship.id);
        const isEligible = isEligibleForScholarship(scholarship);
        const appliedBadge = hasApplied ? '<div class="applied-badge"><i class="fas fa-check"></i> Applied</div>' : '';
        
        return `
        <div class="scholarship-card ${hasApplied ? 'applied' : ''}" data-scholarship-id="${scholarship.id}">
            <div class="scholarship-header">
                <div class="scholarship-logo">
                    <i class="fas fa-graduation-cap"></i>
                </div>
                <div class="scholarship-info">
                    <h3>${scholarship.name}</h3>
                    <p class="scholarship-provider">${scholarship.provider}</p>
                </div>
                <div class="scholarship-amount">
                    <span class="amount">${scholarship.amount}</span>
                </div>
                ${appliedBadge}
            </div>
            <div class="scholarship-body">
                <p class="scholarship-description">${scholarship.description}</p>
                <div class="scholarship-details">
                    <span class="detail-item">
                        <i class="fas fa-globe"></i> ${scholarship.country}
                    </span>
                    <span class="detail-item">
                        <i class="fas fa-book"></i> ${scholarship.field}
                    </span>
                    <span class="detail-item">
                        <i class="fas fa-graduation-cap"></i> ${scholarship.degree}
                    </span>
                </div>
                <div class="scholarship-footer">
                    <span class="deadline">
                        <i class="fas fa-calendar-alt"></i> 
                        Deadline: ${formatDate(scholarship.deadline)}
                    </span>
                    <div class="action-buttons">
                        <button class="btn-apply" onclick="goToApplicationForm('${scholarship._id}')">
                            Apply Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}).join('');
}

// Check if user is eligible for scholarship
function isEligibleForScholarship(scholarship) {
    // For now, make all scholarships eligible
    // TODO: Add proper eligibility logic based on user profile and scholarship requirements
    return true;
}

// Get user profile (mock data for demo)
function getUserProfile() {
    // Mock user profile - in real app this would come from API
    return {
        degree: 'Master',
        field: 'CSE',
        gpa: '3.8',
        country: 'USA'
    };
}

// Display recommended scholarships
function displayRecommendedScholarships(scholarships) {
    const recommendedContainer = document.getElementById('recommendedScholarships');
    
    recommendedContainer.innerHTML = scholarships.map(scholarship => `
        <div class="scholarship-card recommended" data-scholarship-id="${scholarship.id}">
            <div class="recommended-badge">
                <i class="fas fa-star"></i> Recommended
            </div>
            <div class="scholarship-header">
                <div class="scholarship-logo">
                    <i class="fas fa-graduation-cap"></i>
                </div>
                <div class="scholarship-info">
                    <h3>${scholarship.name}</h3>
                    <p class="scholarship-provider">${scholarship.provider}</p>
                </div>
                <div class="scholarship-amount">
                    <span class="amount">${scholarship.amount}</span>
                </div>
            </div>
            <div class="scholarship-body">
                <p class="scholarship-description">${scholarship.description}</p>
                <div class="scholarship-footer">
                    <span class="deadline">
                        <i class="fas fa-calendar-alt"></i> 
                        Deadline: ${formatDate(scholarship.deadline)}
                    </span>
                    <div class="action-buttons">
                        <button class="btn-apply" onclick="goToApplicationForm('${scholarship._id}')">
                            Apply Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Go to application form
function goToApplicationForm(scholarshipId) {
    console.log('Navigating to application form for scholarship:', scholarshipId);
    window.location.href = `scholarship-application.html?scholarship=${scholarshipId}`;
}

// View scholarship details
function viewScholarshipDetails(scholarshipId) {
    const scholarship = findScholarshipById(scholarshipId);
    if (!scholarship) return;

    // Populate modal with scholarship details
    document.getElementById('modalScholarshipName').textContent = scholarship.name;
    document.getElementById('modalDescription').textContent = scholarship.description;
    document.getElementById('modalAmount').textContent = scholarship.amount;
    document.getElementById('modalCountry').textContent = scholarship.country;
    document.getElementById('modalField').textContent = scholarship.field;
    document.getElementById('modalDegree').textContent = scholarship.degree;
    document.getElementById('modalDeadline').textContent = formatDate(scholarship.deadline);
    document.getElementById('modalEligibility').textContent = scholarship.eligibility;
    document.getElementById('modalApplicationProcess').textContent = scholarship.applicationProcess;

    // Populate requirements
    const requirementsList = document.getElementById('modalRequirements');
    requirementsList.innerHTML = scholarship.requirements.map(req => `<li>${req}</li>`).join('');

    // Show modal
    document.getElementById('scholarshipModal').style.display = 'block';
}

// Find scholarship by ID
function findScholarshipById(id) {
    const scholarships = getMockScholarships();
    return scholarships.find(s => s.id === id);
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('scholarshipSearch');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Filter functionality - only apply when Apply Filters button is clicked
    // Remove automatic filtering on change

    // Apply and Clear filter buttons
    document.getElementById('applyFilters').addEventListener('click', performSearch);
    document.getElementById('clearFilters').addEventListener('click', clearFilters);

    // Sort functionality
    document.getElementById('sortBy').addEventListener('change', performSearch);

    // Refresh recommendations
    document.getElementById('refreshRecommendations').addEventListener('click', function() {
        loadRecommendedScholarships();
        showNotification('Recommendations refreshed!', 'success');
    });

    // Modal functionality
    setupModalListeners();

    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Save button in modal
    document.getElementById('saveBtn').addEventListener('click', saveScholarship);
}

// Setup modal listeners
function setupModalListeners() {
    const modal = document.getElementById('scholarshipModal');
    const closeBtn = modal.querySelector('.close');

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Perform search
function performSearch() {
    const searchQuery = document.getElementById('scholarshipSearch').value;
    const country = document.getElementById('countryFilter').value;
    const field = document.getElementById('fieldFilter').value;
    const degree = document.getElementById('degreeFilter').value;
    const amount = document.getElementById('amountFilter').value;
    const sortBy = document.getElementById('sortBy').value;

    const filters = {
        search: searchQuery,
        country,
        field,
        degree,
        amount,
        sortBy
    };

    Object.keys(filters).forEach(key => {
        if (!filters[key]) {
            delete filters[key];
        }
    });

    loadScholarships(filters);
}

// Clear filters
function clearFilters() {
    document.getElementById('scholarshipSearch').value = '';
    document.getElementById('countryFilter').value = '';
    document.getElementById('fieldFilter').value = '';
    document.getElementById('degreeFilter').value = '';
    document.getElementById('amountFilter').value = '';
    document.getElementById('sortBy').value = 'relevance';
    
    loadScholarships();
    showNotification('Filters cleared!', 'info');
}

// Apply for scholarship
function applyForScholarship(scholarshipId) {
    console.log('applyForScholarship called with ID:', scholarshipId);
    
    const scholarship = findScholarshipById(scholarshipId);
    console.log('Found scholarship:', scholarship);
    
    if (!scholarship) {
        console.log('Scholarship not found');
        showNotification('Scholarship not found', 'error');
        return;
    }
    
    console.log('Scholarship name:', scholarship.name);
    console.log('Scholarship deadline:', scholarship.deadline);
    
    // Check eligibility
    const isEligible = isEligibleForScholarship(scholarship);
    console.log('Is eligible:', isEligible);
    
    if (!isEligible) {
        showNotification('You are not eligible for this scholarship. Please check the eligibility criteria.', 'error');
        return;
    }
    
    // Check if already applied
    const hasApplied = hasAppliedForScholarship(scholarshipId);
    console.log('Has already applied:', hasApplied);
    
    if (hasApplied) {
        showNotification('You have already applied for this scholarship.', 'info');
        return;
    }
    
    console.log('All checks passed, opening application modal for:', scholarship.name);
    // Open application form
    openApplicationModal(scholarship);
}

// Open application modal
function openApplicationModal(scholarship) {
    console.log('openApplicationModal called with:', scholarship.name);
    
    const modal = document.getElementById('applicationModal');
    const title = document.getElementById('applicationModalTitle');
    
    console.log('Modal element found:', !!modal);
    console.log('Title element found:', !!title);
    console.log('Modal current display style:', modal.style.display);
    console.log('Modal computed style:', window.getComputedStyle(modal).display);
    
    title.textContent = `Application for ${scholarship.name}`;
    modal.style.display = 'block';
    modal.style.visibility = 'visible';
    modal.style.opacity = '1';
    modal.style.zIndex = '1000';
    modal.style.position = 'fixed';
    modal.style.top = '50%';
    modal.style.left = '50%';
    modal.style.transform = 'translate(-50%, -50%)';
    modal.style.backgroundColor = 'white';
    modal.style.border = '2px solid red';
    modal.style.padding = '20px';
    modal.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';
    
    console.log('Modal display set to block');
    console.log('Modal new display style:', modal.style.display);
    
    // Store current scholarship for submission
    window.currentApplicationScholarship = scholarship;
    console.log('Scholarship stored in window.currentApplicationScholarship');
    
    // Pre-fill form with user data if available
    prefillApplicationForm();
    
    // Force modal to show
    setTimeout(() => {
        console.log('Modal final display check:', modal.style.display);
        console.log('Modal final visibility:', modal.style.visibility);
    }, 100);
}

// Close application modal
function closeApplicationModal() {
    const modal = document.getElementById('applicationModal');
    modal.style.display = 'none';
    
    // Clear form
    document.getElementById('applicationForm').reset();
    window.currentApplicationScholarship = null;
}

// Pre-fill application form with user data
function prefillApplicationForm() {
    const userProfile = getUserProfile();
    if (!userProfile) return;
    
    // Pre-fill known data
    if (userProfile.name) document.getElementById('applicantName').value = userProfile.name;
    if (userProfile.email) document.getElementById('applicantEmail').value = userProfile.email;
    if (userProfile.field) document.getElementById('fieldOfStudy').value = userProfile.field;
    if (userProfile.gpa) document.getElementById('currentGPA').value = userProfile.gpa;
    if (userProfile.degree) {
        const degreeMap = {
            'Bachelor': 'bachelor',
            'Master': 'master',
            'PhD': 'phd'
        };
        document.getElementById('currentEducation').value = degreeMap[userProfile.degree] || '';
    }
}

// Submit application
function submitApplication() {
    const form = document.getElementById('applicationForm');
    const scholarship = window.currentApplicationScholarship;
    
    if (!scholarship) {
        showNotification('No scholarship selected for application.', 'error');
        return;
    }
    
    // Manual validation of required fields
    const requiredFields = ['applicantName', 'applicantEmail', 'applicantNationality', 'currentEducation', 'currentGPA', 'fieldOfStudy', 'personalStatement', 'termsAgree'];
    let isValid = true;
    let missingField = '';
    
    for (const fieldId of requiredFields) {
        const field = document.getElementById(fieldId);
        if (!field || !field.value.trim()) {
            isValid = false;
            missingField = fieldId;
            break;
        }
    }
    
    // Special check for checkbox
    const termsCheckbox = document.getElementById('termsAgree');
    if (!termsCheckbox || !termsCheckbox.checked) {
        isValid = false;
        missingField = 'termsAgree';
    }
    
    // Email validation
    const emailField = document.getElementById('applicantEmail');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField && !emailRegex.test(emailField.value)) {
        isValid = false;
        missingField = 'valid email';
    }
    
    if (!isValid) {
        showNotification(`Please fill in all required fields. Missing: ${missingField}`, 'error');
        return;
    }
    
    // Collect form data
    const formData = new FormData(form);
    const applicationData = {
        scholarshipId: scholarship.id,
        scholarshipName: scholarship.name,
        applicationDate: new Date().toISOString(),
        status: 'submitted',
        ...Object.fromEntries(formData)
    };
    
    // Save application to localStorage
    saveApplication(applicationData);
    
    // Close modal and show success message
    closeApplicationModal();
    showNotification(`Application submitted successfully for ${scholarship.name}!`, 'success');
    
    // Refresh scholarship list to show applied status
    loadScholarships();
}

// Save application to localStorage
function saveApplication(applicationData) {
    let applications = JSON.parse(localStorage.getItem('scholarshipApplications') || '[]');
    applications.push(applicationData);
    localStorage.setItem('scholarshipApplications', JSON.stringify(applications));
}

// Check if user has applied for scholarship
function hasAppliedForScholarship(scholarshipId) {
    const applications = JSON.parse(localStorage.getItem('scholarshipApplications') || '[]');
    return applications.some(app => app.scholarshipId === scholarshipId);
}

// Get applied scholarship IDs
function getAppliedScholarshipIds() {
    const applications = JSON.parse(localStorage.getItem('scholarshipApplications') || '[]');
    return applications.map(app => app.scholarshipId);
}

// Save scholarship for later
function saveScholarship() {
    showNotification('Scholarship saved to your list!', 'success');
    // In a real implementation, this would save to user's saved scholarships
}

// Update results count
function updateResultsCount(count) {
    const resultsCount = document.getElementById('resultsCount');
    resultsCount.textContent = `Showing ${count} scholarship${count !== 1 ? 's' : ''}`;
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';

    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Logout function
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userProfile');
    window.location.href = 'signin.html';
}
