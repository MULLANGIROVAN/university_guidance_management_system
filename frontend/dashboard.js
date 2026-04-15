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
            // Show sample universities when database is empty
            const sampleUniversities = [
                {
                    _id: 'sample1',
                    name: 'Massachusetts Institute of Technology (MIT)',
                    ranking: 1,
                    location: 'Cambridge',
                    country: 'USA',
                    degreeType: 'Master',
                    courses: ['Computer Science', 'Engineering', 'Business'],
                    tuitionFeesPerYear: 55000,
                    minimumCGPA: 3.5
                },
                {
                    _id: 'sample2',
                    name: 'Stanford University',
                    ranking: 2,
                    location: 'Stanford',
                    country: 'USA',
                    degreeType: 'Master',
                    courses: ['Computer Science', 'Engineering', 'Medicine'],
                    tuitionFeesPerYear: 58000,
                    minimumCGPA: 3.7
                },
                {
                    _id: 'sample3',
                    name: 'Harvard University',
                    ranking: 3,
                    location: 'Cambridge',
                    country: 'USA',
                    degreeType: 'Master',
                    courses: ['Business', 'Law', 'Medicine'],
                    tuitionFeesPerYear: 54000,
                    minimumCGPA: 3.6
                }
            ];
            
            displayUniversities(sampleUniversities);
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

    // Load dashboard notifications
    async function loadDashboardNotifications() {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/notifications', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to load notifications');
            }

            const notifications = await response.json();
            displayNotifications(notifications);

        } catch (error) {
            console.error('Error loading notifications:', error);
            const notificationsContent = document.getElementById('notificationsContent');
            notificationsContent.innerHTML = `
                <div class="no-notifications">
                    <p>Unable to load notifications</p>
                </div>
            `;
        }
    }

    // Display notifications
    function displayNotifications(notifications) {
        const notificationsContent = document.getElementById('notificationsContent');

        if (notifications.length === 0) {
            notificationsContent.innerHTML = `
                <div class="no-notifications">
                    <p>No new updates</p>
                </div>
            `;
            return;
        }

        notificationsContent.innerHTML = notifications.map(notification => {
            const iconConfig = getNotificationConfig(notification.type);
            return `
                <div class="dashboard-notification-item">
                    <div class="notification-icon" style="color: ${iconConfig.color};">
                        <i class="fas ${iconConfig.icon}"></i>
                    </div>
                    <div class="notification-details">
                        <h4>${notification.title}</h4>
                        <p>${notification.message}</p>
                        <small>${formatTime(notification.createdAt)}</small>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Get notification configuration
    function getNotificationConfig(type) {
        const configs = {
            university: { icon: 'fa-university', color: '#007bff' },
            scholarship: { icon: 'fa-money-bill-wave', color: '#28a745' },
            application: { icon: 'fa-file-alt', color: '#ffc107' },
            system: { icon: 'fa-cog', color: '#6c757d' }
        };
        return configs[type] || configs.system;
    }

    // Format time
    function formatTime(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} minutes ago`;
        if (diffHours < 24) return `${diffHours} hours ago`;
        if (diffDays < 7) return `${diffDays} days ago`;
        
        return date.toLocaleDateString();
    }

    // Clear notifications
    window.clearNotifications = async function() {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/notifications/clear', {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const notificationsContent = document.getElementById('notificationsContent');
                notificationsContent.innerHTML = `
                    <div class="no-notifications">
                        <p>No new updates</p>
                    </div>
                `;
                showNotification('Notifications cleared', 'success');
            } else {
                throw new Error('Failed to clear notifications');
            }
        } catch (error) {
            console.error('Error clearing notifications:', error);
            showNotification('Failed to clear notifications', 'error');
        }
    };

    // Initialize
    loadUserData();
    loadRecommendedUniversities();
    loadDashboardNotifications();
});
