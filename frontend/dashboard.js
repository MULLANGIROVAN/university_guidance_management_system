document.addEventListener('DOMContentLoaded', function() {
    const notification = document.getElementById('notification');
    const logoutBtn = document.getElementById('logoutBtn');
    const refreshBtn = document.getElementById('refreshRecommendations');

    // Check authentication
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!token) {
        window.location.href = 'signin.html';
        return;
    }

    // Load user data
    function loadUserData() {
        document.getElementById('userName').textContent = user.name || 'Student';
        document.getElementById('userQualification').textContent = user.highestQualification || '-';
        document.getElementById('userCGPA').textContent = user.cgpaPercentage ? `${user.cgpaPercentage}%` : '-';
        document.getElementById('userField').textContent = user.preferredField || '-';
        document.getElementById('userCountry').textContent = user.preferredCountry || '-';
    }

    // Show notification
    function showNotification(message, type) {
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'block';

        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }

    // Load recommended universities
    async function loadRecommendedUniversities() {
        try {
            const container = document.getElementById('recommendedUniversities');
            container.innerHTML = `
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Loading recommendations...</p>
                </div>
            `;

            const response = await fetch(`/api/universities/recommended?qualification=${encodeURIComponent(user.highestQualification)}&field=${encodeURIComponent(user.preferredField)}&country=${encodeURIComponent(user.preferredCountry)}&cgpa=${user.cgpaPercentage}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const universities = await response.json();
                displayUniversities(universities);
            } else {
                throw new Error('Failed to load recommendations');
            }
        } catch (error) {
            console.error('Error loading recommendations:', error);
            document.getElementById('recommendedUniversities').innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Failed to load recommendations. Please try again.</p>
                </div>
            `;
        }
    }

    // Display universities
    function displayUniversities(universities) {
        const container = document.getElementById('recommendedUniversities');
        
        if (universities.length === 0) {
            container.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <p>No universities found matching your criteria.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = universities.map(uni => `
            <div class="university-card">
                <div class="university-header">
                    <h3>${uni.name}</h3>
                    <span class="university-ranking">#${uni.ranking || 'N/A'}</span>
                </div>
                <div class="university-details">
                    <div class="detail-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${uni.location}, ${uni.country}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-graduation-cap"></i>
                        <span>${uni.degreeType}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-laptop-code"></i>
                        <span>${uni.courses.join(', ')}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-dollar-sign"></i>
                        <span>$${uni.tuitionFeesPerYear.toLocaleString()}/year</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-chart-line"></i>
                        <span>Min CGPA: ${uni.minimumCGPA}</span>
                    </div>
                </div>
                <div class="university-actions">
                    <button class="btn-primary btn-sm" onclick="viewUniversity('${uni._id}')">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                    <button class="btn-secondary btn-sm" onclick="calculateCost('${uni._id}')">
                        <i class="fas fa-calculator"></i> Calculate Cost
                    </button>
                </div>
            </div>
        `).join('');
    }

    // View university details
    window.viewUniversity = function(universityId) {
        localStorage.setItem('selectedUniversity', universityId);
        window.location.href = 'guidance.html';
    };

    // Calculate cost
    window.calculateCost = function(universityId) {
        localStorage.setItem('selectedUniversity', universityId);
        window.location.href = 'calculator.html';
    };

    // Logout
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('rememberMe');
        showNotification('Logged out successfully', 'success');
        setTimeout(() => {
            window.location.href = 'signin.html';
        }, 1000);
    });

    // Refresh recommendations
    refreshBtn.addEventListener('click', function() {
        loadRecommendedUniversities();
        showNotification('Refreshing recommendations...', 'info');
    });

    // Initialize
    loadUserData();
    loadRecommendedUniversities();
});
