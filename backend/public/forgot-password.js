// Forgot Password Form JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('forgotPasswordForm');
    const emailInput = document.getElementById('email');
    const notification = document.getElementById('notification');

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            sendPasswordResetEmail();
        }
    });

    // Email validation on input
    emailInput.addEventListener('input', function() {
        clearError(emailInput);
    });

    // Form validation function
    function validateForm() {
        let isValid = true;
        
        // Validate email
        const email = emailInput.value.trim();
        if (!email) {
            showError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }
        
        return isValid;
    }

    // Send password reset email
    async function sendPasswordResetEmail() {
        const email = emailInput.value.trim();
        console.log('Sending password reset to:', email);

        try {
            // Disable submit button
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            console.log('Making API call to /api/auth/forgot-password');
            const response = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });

            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);
            
            const data = await response.json();
            console.log('Response data:', data);

            if (response.ok) {
                showNotification('✅ Password reset link has been sent to your email!', 'success');
                
                // For development: show the reset link in console
                if (data.resetLink) {
                    console.log('Reset link (development):', data.resetLink);
                    console.log('Reset token:', data.resetToken);
                }
                
                // Clear the form
                form.reset();
                
                // Redirect to signin after 3 seconds
                setTimeout(() => {
                    window.location.href = 'signin.html';
                }, 3000);
            } else {
                showNotification(data.message || 'Failed to send reset link', 'error');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        } catch (error) {
            console.error('Send reset email error:', error);
            showNotification('Network error. Please try again.', 'error');
            
            // Reset button state
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Show error message
    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    // Clear error message
    function clearError(input) {
        const formGroup = input.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        input.classList.remove('error');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }

    // Show notification
    function showNotification(message, type = 'info') {
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'block';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }
});

// Add error styles dynamically
const style = document.createElement('style');
style.textContent = `
    .form-group input.error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
    
    .error-message {
        color: #ef4444;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        display: none;
    }
    
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        display: none;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .notification.success {
        background: linear-gradient(135deg, #10b981, #059669);
    }
    
    .notification.error {
        background: linear-gradient(135deg, #ef4444, #dc2626);
    }
    
    .notification.info {
        background: linear-gradient(135deg, #3b82f6, #2563eb);
    }
`;
document.head.appendChild(style);
