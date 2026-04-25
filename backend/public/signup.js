document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signupForm');
    const notification = document.getElementById('notification');

    // Form validation
    function validateForm() {
        let isValid = true;
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.textContent = '');

        // Name validation
        const name = document.getElementById('name');
        if (name.value.trim().length < 2) {
            showError(name, 'Name must be at least 2 characters long');
            isValid = false;
        }

        // Email validation
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            showError(email, 'Please enter a valid email address');
            isValid = false;
        }

        // Password validation
        const password = document.getElementById('password');
        if (password.value.length < 6) {
            showError(password, 'Password must be at least 6 characters long');
            isValid = false;
        }

        // Confirm password validation
        const confirmPassword = document.getElementById('confirmPassword');
        if (password.value !== confirmPassword.value) {
            showError(confirmPassword, 'Passwords do not match');
            isValid = false;
        }

        // Qualification validation
        const qualification = document.getElementById('highestQualification');
        if (!qualification.value) {
            showError(qualification, 'Please select your highest qualification');
            isValid = false;
        }

        // CGPA validation
        const cgpa = document.getElementById('cgpaPercentage');
        const cgpaValue = parseFloat(cgpa.value);
        if (isNaN(cgpaValue) || cgpaValue < 0 || cgpaValue > 100) {
            showError(cgpa, 'CGPA/Percentage must be between 0 and 100');
            isValid = false;
        }

        // Field validation
        const field = document.getElementById('preferredField');
        if (!field.value) {
            showError(field, 'Please select your preferred field');
            isValid = false;
        }

        // Country validation
        const country = document.getElementById('preferredCountry');
        if (!country.value) {
            showError(country, 'Please select your preferred country');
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
        const inputs = form.querySelectorAll('input, select');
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
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            password: document.getElementById('password').value,
            highestQualification: document.getElementById('highestQualification').value,
            cgpaPercentage: parseFloat(document.getElementById('cgpaPercentage').value),
            preferredField: document.getElementById('preferredField').value,
            preferredCountry: document.getElementById('preferredCountry').value
        };

        try {
            showNotification('Creating your account...', 'info');

            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                // Store token and user data in localStorage
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                showNotification('✅ Account created successfully! Redirecting to dashboard...', 'success');
                
                // Redirect to dashboard after 2 seconds
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 2000);
            } else {
                showNotification(data.message || 'Registration failed. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            showNotification('Network error. Please check your connection and try again.', 'error');
        }
    });

    // Real-time validation
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value) {
                const errorElement = this.nextElementSibling;
                errorElement.textContent = '';
                this.classList.remove('error');
            }
        });
    });
});
