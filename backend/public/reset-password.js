// Reset Password Form JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('resetPasswordForm');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const tokenInput = document.getElementById('resetToken');
    const notification = document.getElementById('notification');

    // Get token from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    if (!token) {
        showNotification('Invalid reset link. Please request a new password reset.', 'error');
        setTimeout(() => {
            window.location.href = 'forgot-password.html';
        }, 3000);
        return;
    }
    
    // Set token in hidden field
    tokenInput.value = token;

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            resetPassword();
        }
    });

    // Input validation on blur
    passwordInput.addEventListener('blur', function() {
        clearError(passwordInput);
        if (this.value) {
            validatePassword(this.value);
        }
    });

    confirmPasswordInput.addEventListener('blur', function() {
        clearError(confirmPasswordInput);
        if (this.value) {
            validatePasswordMatch();
        }
    });

    // Form validation function
    function validateForm() {
        let isValid = true;
        
        // Validate password
        const password = passwordInput.value.trim();
        if (!password) {
            showError(passwordInput, 'Password is required');
            isValid = false;
        } else if (!validatePassword(password)) {
            isValid = false;
        }
        
        // Validate confirm password
        const confirmPassword = confirmPasswordInput.value.trim();
        if (!confirmPassword) {
            showError(confirmPasswordInput, 'Please confirm your password');
            isValid = false;
        } else if (!validatePasswordMatch()) {
            isValid = false;
        }
        
        return isValid;
    }

    // Password validation
    function validatePassword(password) {
        if (password.length < 6) {
            showError(passwordInput, 'Password must be at least 6 characters long');
            return false;
        }
        return true;
    }

    // Password match validation
    function validatePasswordMatch() {
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();
        
        if (password !== confirmPassword) {
            showError(confirmPasswordInput, 'Passwords do not match');
            return false;
        }
        return true;
    }

    // Reset password function
    async function resetPassword() {
        const formData = {
            token: tokenInput.value,
            password: passwordInput.value.trim()
        };

        try {
            // Disable submit button
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Resetting...';
            submitBtn.disabled = true;

            const response = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                showNotification('✅ Password reset successfully! Redirecting to sign in...', 'success');
                
                // Clear form
                form.reset();
                
                // Redirect to sign in after 2 seconds
                setTimeout(() => {
                    window.location.href = 'signin.html';
                }, 2000);
            } else {
                showError(submitBtn, data.message || 'Failed to reset password');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        } catch (error) {
            console.error('Reset password error:', error);
            showNotification('Network error. Please try again.', 'error');
            
            // Reset button state
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-key"></i> Reset Password';
            submitBtn.disabled = false;
        }
    }

    // Helper functions
    function showError(input, message) {
        const errorElement = input.nextElementSibling;
        errorElement.textContent = message;
        input.classList.add('error');
    }

    function clearError(input) {
        const errorElement = input.nextElementSibling;
        errorElement.textContent = '';
        input.classList.remove('error');
    }

    function showNotification(message, type) {
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'block';

        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }
});
