document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signinForm');
    const notification = document.getElementById('notification');

    // Check if user is already logged in
    const token = localStorage.getItem('token');
    if (token) {
        window.location.href = 'dashboard.html';
    }

    // Form validation
    function validateForm() {
        let isValid = true;
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.textContent = '');

        // Email validation
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            showError(email, 'Please enter a valid email address');
            isValid = false;
        }

        // Password validation
        const password = document.getElementById('password');
        if (password.value.length < 1) {
            showError(password, 'Password is required');
            isValid = false;
        }

        return isValid;
    }

    function showError(input, message) {
        const errorElement = input.nextElementSibling;
        errorElement.textContent = message;
        input.classList.add('error');
    }

    function clearErrors() {
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => input.classList.remove('error'));
    }

    function showNotification(message, type) {
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'block';

        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }

    // Form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        clearErrors();

        if (!validateForm()) {
            return;
        }

        const formData = {
            email: document.getElementById('email').value,
            password: document.getElementById('password').value
        };

        try {
            showNotification('Signing in...', 'info');

            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                // Store token and user data
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // Store remember me preference
                const rememberMe = document.getElementById('rememberMe').checked;
                if (rememberMe) {
                    localStorage.setItem('rememberMe', 'true');
                } else {
                    localStorage.removeItem('rememberMe');
                }
                
                showNotification('Login successful! Redirecting to dashboard...', 'success');
                
                // Redirect admin to admin dashboard, others to regular dashboard
                setTimeout(() => {
                    if (data.user.email === 'admin@university.com') {
                        window.location.href = 'admin-dashboard.html';
                    } else {
                        window.location.href = 'dashboard.html';
                    }
                }, 2000);
            } else {
                showNotification(data.message || 'Login failed. Please check your credentials.', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            showNotification('Network error. Please check your connection and try again.', 'error');
        }
    });

    // Real-time validation
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value) {
                const errorElement = this.nextElementSibling;
                errorElement.textContent = '';
                this.classList.remove('error');
            }
        });
    });

    // Check remember me preference
    const rememberMeCheckbox = document.getElementById('rememberMe');
    if (localStorage.getItem('rememberMe') === 'true') {
        rememberMeCheckbox.checked = true;
    }

    });
