// Admin Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication and admin role
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!token) {
        window.location.href = 'signin.html';
        return;
    }

    // Initialize dashboard
    initializeDashboard();
    setupEventListeners();
    loadDashboardData();
});

// Initialize dashboard
function initializeDashboard() {
    // Set admin name
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    console.log('Current user:', user);
    console.log('User role:', user.role);
    document.getElementById('adminName').textContent = user.name || 'Admin';
    
    // Setup navigation switching
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'signin.html';
    });

    // Form submissions
    document.getElementById('addUniversityForm').addEventListener('submit', handleAddUniversity);
    document.getElementById('addScholarshipForm').addEventListener('submit', handleAddScholarship);

    // Search and filter
    document.getElementById('universitySearch').addEventListener('input', filterUniversities);
    document.getElementById('universityCountryFilter').addEventListener('change', filterUniversities);
    document.getElementById('scholarshipSearch').addEventListener('input', filterScholarships);
    document.getElementById('scholarshipCountryFilter').addEventListener('change', filterScholarships);
    document.getElementById('userSearch').addEventListener('input', filterUsers);
}

// Switch tab
function switchTab(tabName) {
    // Update navigation links
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');
    
    // Load data for specific tabs
    if (tabName === 'universities') {
        loadUniversities();
    } else if (tabName === 'scholarships') {
        loadScholarships();
    } else if (tabName === 'users') {
        loadUsers();
    }
}

// Load dashboard data
async function loadDashboardData() {
    try {
        const token = localStorage.getItem('token');
        console.log('Token from localStorage:', token ? token.substring(0, 20) + '...' : 'null');
        
        // Load statistics
        const [universityResponse, scholarshipResponse, userResponse, applicationResponse] = await Promise.all([
            fetch('/api/universities', { headers: { 'Authorization': `Bearer ${token}` } }),
            fetch('/api/scholarships', { headers: { 'Authorization': `Bearer ${token}` } }),
            fetch('/api/auth/users', { headers: { 'Authorization': `Bearer ${token}` } }),
            fetch('/api/applications/stats', { headers: { 'Authorization': `Bearer ${token}` } })
        ]);
        
        if (universityResponse.ok) {
            const universities = await universityResponse.json();
            document.getElementById('universityCount').textContent = universities.length;
        }
        
        if (scholarshipResponse.ok) {
            const scholarships = await scholarshipResponse.json();
            document.getElementById('scholarshipCount').textContent = scholarships.length;
        }
        
        if (userResponse.ok) {
            const users = await userResponse.json();
            console.log('Users loaded:', users.length);
            console.log('Users array:', users);
            document.getElementById('userCount').textContent = users.length;
        } else {
            console.log('User response not ok:', userResponse.status);
            console.log('User response headers:', userResponse.headers);
            try {
                const errorData = await userResponse.json();
                console.log('Error data:', errorData);
            } catch (e) {
                console.log('Could not parse error as JSON');
            }
        }
        
        if (applicationResponse.ok) {
            const applications = await applicationResponse.json();
            console.log('Applications loaded:', applications);
            document.getElementById('applicationCount').textContent = applications.total || 0;
        } else {
            console.log('Application response not ok:', applicationResponse.status);
            document.getElementById('applicationCount').textContent = '0';
        }
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showNotification('Error loading dashboard data', 'error');
    }
}

// Load universities
async function loadUniversities() {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/universities', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!response.ok) throw new Error('Failed to load universities');
        
        const universities = await response.json();
        displayUniversities(universities);
        window.currentUniversities = universities;
    } catch (error) {
        console.error('Error loading universities:', error);
        showNotification('Error loading universities', 'error');
    }
}

// Display universities
function displayUniversities(universities) {
    const container = document.getElementById('universitiesList');
    
    if (universities.length === 0) {
        container.innerHTML = '<div class="no-results">No universities found</div>';
        return;
    }
    
    container.innerHTML = universities.map(university => `
        <div class="data-item">
            <div class="data-header">
                <h3>${university.name}</h3>
                <div class="data-actions">
                    <button class="btn-edit" onclick="editUniversity('${university._id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" onclick="deleteUniversity('${university._id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="data-details">
                <p><strong>Location:</strong> ${university.location}, ${university.country}</p>
                <p><strong>Degree:</strong> ${university.degreeType}</p>
                <p><strong>Tuition:</strong> $${university.tuitionFeesPerYear.toLocaleString()}/year</p>
                <p><strong>Min CGPA:</strong> ${university.minimumCGPA}</p>
                <p><strong>Courses:</strong> ${university.courses.join(', ')}</p>
                ${university.ranking ? `<p><strong>Ranking:</strong> #${university.ranking}</p>` : ''}
                ${university.description ? `<p><strong>Description:</strong> ${university.description}</p>` : ''}
            </div>
        </div>
    `).join('');
}

// Load scholarships
async function loadScholarships() {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/scholarships', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!response.ok) throw new Error('Failed to load scholarships');
        
        const scholarships = await response.json();
        displayScholarships(scholarships);
        window.currentScholarships = scholarships;
    } catch (error) {
        console.error('Error loading scholarships:', error);
        showNotification('Error loading scholarships', 'error');
    }
}

// Display scholarships
function displayScholarships(scholarships) {
    const container = document.getElementById('scholarshipsList');
    
    if (scholarships.length === 0) {
        container.innerHTML = '<div class="no-results">No scholarships found</div>';
        return;
    }
    
    container.innerHTML = scholarships.map(scholarship => `
        <div class="data-item">
            <div class="data-header">
                <h3>${scholarship.name}</h3>
                <div class="data-actions">
                    <button class="btn-edit" onclick="editScholarship('${scholarship._id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" onclick="deleteScholarship('${scholarship._id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="data-details">
                <p><strong>Provider:</strong> ${scholarship.provider}</p>
                <p><strong>Amount:</strong> ${scholarship.amount}</p>
                <p><strong>Country:</strong> ${scholarship.country}</p>
                <p><strong>Field:</strong> ${scholarship.field}</p>
                <p><strong>Degree:</strong> ${scholarship.degree}</p>
                <p><strong>Deadline:</strong> ${new Date(scholarship.deadline).toLocaleDateString()}</p>
                ${scholarship.eligibility ? `<p><strong>Eligibility:</strong> ${scholarship.eligibility}</p>` : ''}
                <p><strong>Description:</strong> ${scholarship.description}</p>
            </div>
        </div>
    `).join('');
}

// Load users
async function loadUsers() {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/auth/users', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!response.ok) throw new Error('Failed to load users');
        
        const users = await response.json();
        displayUsers(users);
        window.currentUsers = users;
    } catch (error) {
        console.error('Error loading users:', error);
        showNotification('Error loading users', 'error');
    }
}

// Display users
function displayUsers(users) {
    const container = document.getElementById('usersList');
    
    if (users.length === 0) {
        container.innerHTML = '<div class="no-results">No users found</div>';
        return;
    }
    
    container.innerHTML = users.map(user => `
        <div class="data-item">
            <div class="data-header">
                <h3>${user.name}</h3>
                <div class="data-actions">
                    <button class="btn-delete" onclick="deleteUser('${user._id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="data-details">
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Qualification:</strong> ${user.highestQualification}</p>
                <p><strong>CGPA:</strong> ${user.cgpaPercentage}%</p>
                <p><strong>Preferred Field:</strong> ${user.preferredField}</p>
                <p><strong>Preferred Country:</strong> ${user.preferredCountry}</p>
                <p><strong>Joined:</strong> ${new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
        </div>
    `).join('');
}

// Handle add university
async function handleAddUniversity(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const courses = Array.from(formData.getAll('courses'));
    
    const universityData = {
        name: formData.get('name'),
        country: formData.get('country'),
        location: formData.get('location'),
        degreeType: formData.get('degreeType'),
        courses: courses.length > 0 ? courses : ['Other'],
        tuitionFeesPerYear: parseInt(formData.get('tuitionFeesPerYear')),
        minimumCGPA: parseFloat(formData.get('minimumCGPA')),
        ranking: formData.get('ranking') ? parseInt(formData.get('ranking')) : null,
        description: formData.get('description')
    };
    
    console.log('Adding university with data:', universityData);
    
    try {
        const token = localStorage.getItem('token');
        console.log('Token:', token ? 'exists' : 'missing');
        
        const response = await fetch('/api/universities', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(universityData)
        });
        
        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);
        
        const responseData = await response.json();
        console.log('Response data:', responseData);
        
        if (!response.ok) {
            throw new Error(responseData.message || 'Failed to add university');
        }
        
        showNotification('University added successfully', 'success');
        closeModal('addUniversityModal');
        e.target.reset();
        
        // Refresh universities list if on universities tab
        if (document.getElementById('universities').classList.contains('active')) {
            loadUniversities();
        }
        
        // Refresh dashboard stats
        loadDashboardData();
        
    } catch (error) {
        console.error('Error adding university:', error);
        showNotification('Error adding university', 'error');
    }
}

// Handle add scholarship
async function handleAddScholarship(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    
    const scholarshipData = {
        name: formData.get('name'),
        provider: formData.get('provider'),
        amount: formData.get('amount'),
        country: formData.get('country'),
        field: formData.get('field'),
        degree: formData.get('degree'),
        deadline: formData.get('deadline'),
        eligibility: formData.get('eligibility'),
        description: formData.get('description')
    };
    
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/scholarships', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(scholarshipData)
        });
        
        if (!response.ok) throw new Error('Failed to add scholarship');
        
        showNotification('Scholarship added successfully', 'success');
        closeModal('addScholarshipModal');
        e.target.reset();
        
        // Refresh scholarships list if on scholarships tab
        if (document.getElementById('scholarships').classList.contains('active')) {
            loadScholarships();
        }
        
        // Refresh dashboard stats
        loadDashboardData();
        
    } catch (error) {
        console.error('Error adding scholarship:', error);
        showNotification('Error adding scholarship', 'error');
    }
}

// Delete university
async function deleteUniversity(id) {
    if (!confirm('Are you sure you want to delete this university?')) return;
    
    try {
        const token = localStorage.getItem('token');
        console.log('Token:', token ? 'exists' : 'missing');
        console.log('Deleting university with ID:', id);
        
        const response = await fetch(`/api/universities/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);
        
        const responseData = await response.json();
        console.log('Response data:', responseData);
        
        if (!response.ok) {
            throw new Error(responseData.message || 'Failed to delete university');
        }
        
        showNotification('University deleted successfully', 'success');
        loadUniversities();
        loadDashboardData();
        
    } catch (error) {
        console.error('Error deleting university:', error);
        showNotification(`Error: ${error.message}`, 'error');
    }
}

// Delete scholarship
async function deleteScholarship(id) {
    if (!confirm('Are you sure you want to delete this scholarship?')) return;
    
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/api/scholarships/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!response.ok) throw new Error('Failed to delete scholarship');
        
        showNotification('Scholarship deleted successfully', 'success');
        loadScholarships();
        loadDashboardData();
        
    } catch (error) {
        console.error('Error deleting scholarship:', error);
        showNotification('Error deleting scholarship', 'error');
    }
}

// Delete user
async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
        const token = localStorage.getItem('token');
        console.log('Attempting to delete user:', id);
        
        // First test if DELETE requests work at all
        const testResponse = await fetch('/api/auth/test', {
            method: 'DELETE'
        });
        console.log('Test DELETE response:', testResponse.status);
        
        const response = await fetch(`/api/auth/users/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        console.log('User delete response:', response.status);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.log('Error:', errorText);
            throw new Error('Failed to delete user');
        }
        
        showNotification('User deleted successfully', 'success');
        loadUsers();
        loadDashboardData();
        
    } catch (error) {
        console.error('Error deleting user:', error);
        showNotification('Error deleting user', 'error');
    }
}

// Filter functions
function filterUniversities() {
    const searchTerm = document.getElementById('universitySearch').value.toLowerCase();
    const countryFilter = document.getElementById('universityCountryFilter').value;
    
    if (!window.currentUniversities) return;
    
    const filtered = window.currentUniversities.filter(university => {
        const matchesSearch = university.name.toLowerCase().includes(searchTerm) ||
                             university.location.toLowerCase().includes(searchTerm);
        const matchesCountry = !countryFilter || university.country === countryFilter;
        return matchesSearch && matchesCountry;
    });
    
    displayUniversities(filtered);
}

function filterScholarships() {
    const searchTerm = document.getElementById('scholarshipSearch').value.toLowerCase();
    const countryFilter = document.getElementById('scholarshipCountryFilter').value;
    
    if (!window.currentScholarships) return;
    
    const filtered = window.currentScholarships.filter(scholarship => {
        const matchesSearch = scholarship.name.toLowerCase().includes(searchTerm) ||
                             scholarship.provider.toLowerCase().includes(searchTerm);
        const matchesCountry = !countryFilter || scholarship.country === countryFilter;
        return matchesSearch && matchesCountry;
    });
    
    displayScholarships(filtered);
}

function filterUsers() {
    const searchTerm = document.getElementById('userSearch').value.toLowerCase();
    
    if (!window.currentUsers) return;
    
    const filtered = window.currentUsers.filter(user => {
        return user.name.toLowerCase().includes(searchTerm) ||
               user.email.toLowerCase().includes(searchTerm);
    });
    
    displayUsers(filtered);
}

// Modal functions
function showAddUniversityModal() {
    document.getElementById('addUniversityModal').style.display = 'block';
}

function showAddScholarshipModal() {
    document.getElementById('addScholarshipModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Refresh data
function refreshData() {
    loadDashboardData();
    
    if (document.getElementById('universities').classList.contains('active')) {
        loadUniversities();
    } else if (document.getElementById('scholarships').classList.contains('active')) {
        loadScholarships();
    } else if (document.getElementById('users').classList.contains('active')) {
        loadUsers();
    }
    
    showNotification('Data refreshed successfully', 'success');
}

// Show notification
function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});
