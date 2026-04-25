document.addEventListener('DOMContentLoaded', function() {
    const notification = document.getElementById('notification');
    const logoutBtn = document.getElementById('logoutBtn');
    const searchBtn = document.getElementById('searchBtn');
    const applyFiltersBtn = document.getElementById('applyFilters');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const sortBy = document.getElementById('sortBy');
    const modal = document.getElementById('universityModal');
    const closeModal = document.getElementById('closeModal');

    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'signin.html';
        return;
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

    // Wishlist functionality
    function getWishlist() {
        const wishlist = localStorage.getItem('universityWishlist');
        return wishlist ? JSON.parse(wishlist) : [];
    }

    function saveWishlist(wishlist) {
        localStorage.setItem('universityWishlist', JSON.stringify(wishlist));
    }

    function isWishlisted(universityId) {
        const wishlist = getWishlist();
        return wishlist.includes(universityId);
    }

    window.toggleWishlist = function(universityId) {
        const wishlist = getWishlist();
        const index = wishlist.indexOf(universityId);
        
        if (index > -1) {
            // Remove from wishlist
            wishlist.splice(index, 1);
            showNotification('Removed from wishlist', 'info');
        } else {
            // Add to wishlist
            wishlist.push(universityId);
            showNotification('Added to wishlist', 'success');
        }
        
        saveWishlist(wishlist);
        
        // Reload universities to update wishlist buttons
        loadUniversities(getCurrentFilters());
    };

    function getCurrentFilters() {
        return {
            search: document.getElementById('searchInput').value,
            country: document.getElementById('countryFilter').value,
            degree: document.getElementById('degreeFilter').value,
            field: document.getElementById('fieldFilter').value,
            cgpa: document.getElementById('cgpaFilter').value,
            wishlist: document.getElementById('wishlistFilter').value
        };
    }

    // Load universities and colleges
    async function loadUniversities(filters = {}) {
        try {
            const container = document.getElementById('universitiesList');
            container.innerHTML = `
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Loading educational institutions...</p>
                </div>
            `;

            // Fetch universities from MongoDB backend API
            const token = localStorage.getItem('token');
            console.log('Loading universities with token:', token ? 'exists' : 'missing');
            
            const response = await fetch('/api/universities', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);
            
            if (!response.ok) {
                throw new Error('Failed to fetch universities from database');
            }
            const universities = await response.json();
            console.log('Universities loaded:', universities.length);
            console.log('First university:', universities[0]);
            
            // Use only MongoDB data for deployment-ready application
            let allInstitutions = universities;
            
            // Apply filters
            if (filters.search) {
                const searchTerm = filters.search.toLowerCase();
                allInstitutions = allInstitutions.filter(inst => 
                    inst.name.toLowerCase().includes(searchTerm) ||
                    inst.location.toLowerCase().includes(searchTerm) ||
                    inst.courses.some(course => course.toLowerCase().includes(searchTerm))
                );
            }
            
            if (filters.country) {
                allInstitutions = allInstitutions.filter(inst => inst.country === filters.country);
            }
            
            if (filters.degreeType) {
                allInstitutions = allInstitutions.filter(inst => inst.degreeType === filters.degreeType);
            }
            
            if (filters.cgpa) {
                allInstitutions = allInstitutions.filter(inst => 
                    parseFloat(inst.minimumCGPA) <= parseFloat(filters.cgpa)
                );
            }
            
            // Apply wishlist filter
            if (filters.wishlist === 'wishlist') {
                const wishlist = getWishlist();
                allInstitutions = allInstitutions.filter(inst => 
                    wishlist.includes(inst._id)
                );
            }

            // Apply sorting
            if (filters.sortBy) {
                switch(filters.sortBy) {
                    case 'ranking':
                        allInstitutions.sort((a, b) => (a.ranking || 999) - (b.ranking || 999));
                        break;
                    case 'fees':
                        allInstitutions.sort((a, b) => a.tuitionFeesPerYear - b.tuitionFeesPerYear);
                        break;
                    case 'fees-desc':
                        allInstitutions.sort((a, b) => b.tuitionFeesPerYear - a.tuitionFeesPerYear);
                        break;
                    case 'name':
                        allInstitutions.sort((a, b) => a.name.localeCompare(b.name));
                        break;
                }
            }

            displayInstitutions(allInstitutions);
        } catch (error) {
            console.error('Error loading institutions:', error);
            document.getElementById('universitiesList').innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Failed to load educational institutions. Please try again.</p>
                </div>
            `;
        }
    }

    // Display universities and colleges
    function displayInstitutions(institutions) {
        const container = document.getElementById('universitiesList');
        const resultsCount = document.getElementById('resultsCount');
        
        // All items from MongoDB are universities
        const universityCount = institutions.length;
        const collegeCount = 0;
        
        resultsCount.textContent = `${institutions.length} universities found`;
        
        if (institutions.length === 0) {
            container.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <p>No universities found matching your criteria.</p>
                    <button class="btn-primary" onclick="clearAllFilters()">
                        <i class="fas fa-redo"></i> Reset Search
                    </button>
                </div>
            `;
            return;
        }

        container.innerHTML = institutions.map(inst => {
            const isInWishlist = isWishlisted(inst._id);
            return `
            <div class="university-card">
                <div class="corner-decoration top-left"></div>
                <div class="corner-decoration bottom-right"></div>
                <div class="gradient-overlay"></div>
                <div class="university-header">
                    <h3>${inst.name}</h3>
                    <div class="header-actions">
                        <span class="university-ranking">#${inst.ranking || 'N/A'}</span>
                        <button class="wishlist-btn ${isInWishlist ? 'wishlisted' : ''}" onclick="toggleWishlist('${inst._id}')" title="${isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
                <div class="institution-type-badge">
                    <span class="institution-type">University</span>
                </div>
                <div class="university-details">
                    <div class="detail-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${inst.location}, ${inst.country}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-graduation-cap"></i>
                        <span>${inst.degreeType}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-laptop-code"></i>
                        <span>${inst.courses.join(', ')}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-dollar-sign"></i>
                        <span>$${inst.tuitionFeesPerYear.toLocaleString()}/year</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-chart-line"></i>
                        <span>Min CGPA: ${inst.minimumCGPA}</span>
                    </div>
                </div>
                <div class="university-actions">
                    <button class="btn-primary btn-sm" onclick="viewInstitutionDetails('${inst._id}')">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                    <button class="btn-secondary btn-sm" onclick="calculateCost('${inst._id}')">
                        <i class="fas fa-calculator"></i> Calculate Cost
                    </button>
                </div>
            </div>`;
        }).join('');
    }

    // View institution details
    window.viewInstitutionDetails = async function(institutionId) {
        try {
            // Fetch institution from MongoDB backend API
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/universities/${institutionId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error('Failed to fetch institution from database');
            }
            const institution = await response.json();
            
            if (institution) {
                showInstitutionModal(institution);
            } else {
                throw new Error('Institution not found');
            }
        } catch (error) {
            console.error('Error loading institution details:', error);
            showNotification('Failed to load institution details', 'error');
        }
    };

    // Show institution modal
    function showInstitutionModal(institution) {
        document.getElementById('modalUniversityName').textContent = institution.name;
        document.getElementById('modalBody').innerHTML = `
            <div class="university-detail-modal">
                <div class="detail-section">
                    <h3><i class="fas fa-info-circle"></i> Overview</h3>
                    <span class="institution-type ${institution.type.toLowerCase()}">${institution.type}</span>
                    <p>${institution.description || 'A leading institution of higher education.'}</p>
                </div>
                
                <div class="detail-grid">
                    <div class="detail-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <div>
                            <strong>Location</strong>
                            <p>${institution.location}, ${institution.country}</p>
                        </div>
                    </div>
                    
                    <div class="detail-item">
                            <strong>Tuition Fee</strong>
                            <p>$${institution.tuitionFeesPerYear.toLocaleString()} per year</p>
                        </div>
                    </div>
                    
                    <div class="detail-item">
                        <i class="fas fa-chart-line"></i>
                        <div>
                            <strong>Minimum CGPA</strong>
                            <p>${institution.minimumCGPA}</p>
                        </div>
                    </div>
                </div>
                
                <div class="modal-actions">
                    <button class="btn-primary" onclick="calculateCost('${institution._id}')">
                        <i class="fas fa-calculator"></i> Calculate Cost
                    </button>
                    <button class="btn-secondary" onclick="closeModalFunc()">
                        <i class="fas fa-times"></i> Close
                    </button>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
    }

    // Calculate cost
    window.calculateCost = function(universityId) {
        localStorage.setItem('selectedUniversity', universityId);
        window.location.href = 'calculator.html';
    };

    // Close modal
    window.closeModalFunc = function() {
        modal.style.display = 'none';
    };

    closeModal.addEventListener('click', closeModalFunc);

    // Search functionality
    searchBtn.addEventListener('click', function() {
        const searchTerm = document.getElementById('searchInput').value.trim();
        const filters = getFilters();
        
        if (searchTerm) {
            filters.search = searchTerm;
        }
        
        loadUniversities(filters);
    });

    // Apply filters
    applyFiltersBtn.addEventListener('click', function() {
        const filters = getFilters();
        loadUniversities(filters);
        showNotification('Filters applied', 'success');
    });

    // Clear filters
    clearFiltersBtn.addEventListener('click', clearAllFilters);

    function clearAllFilters() {
        document.getElementById('searchInput').value = '';
        document.getElementById('countryFilter').value = '';
        document.getElementById('degreeFilter').value = '';
        document.getElementById('fieldFilter').value = '';
        document.getElementById('cgpaFilter').value = '';
        document.getElementById('wishlistFilter').value = '';
        
        loadUniversities();
        showNotification('Filters cleared', 'info');
    }

    // Get current filters
    function getFilters() {
        return {
            country: document.getElementById('countryFilter').value,
            degreeType: document.getElementById('degreeFilter').value,
            field: document.getElementById('fieldFilter').value,
            minCGPA: document.getElementById('cgpaFilter').value,
            sortBy: document.getElementById('sortBy').value,
            wishlist: document.getElementById('wishlistFilter').value
        };
    }

    // Sort functionality
    sortBy.addEventListener('change', function() {
        const filters = getFilters();
        loadUniversities(filters);
    });

    // Wishlist filter functionality
    document.getElementById('wishlistFilter').addEventListener('change', function() {
        const filters = getFilters();
        loadUniversities(filters);
        
        if (this.value === 'wishlist') {
            showNotification('Showing your wishlist', 'info');
        } else {
            showNotification('Showing all universities', 'info');
        }
    });

    // Enter key search
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });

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

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Initialize
    loadUniversities();
});
