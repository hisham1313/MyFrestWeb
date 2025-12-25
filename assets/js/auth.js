/**
 * Authentication Logic
 * Handles login/signup switching, validation, and simulated auth flows.
 */

document.addEventListener('DOMContentLoaded', () => {

    // Selectors
    const loginView = document.getElementById('login-view');
    const signupView = document.getElementById('signup-view');
    const successView = document.getElementById('success-view');

    const showSignupBtn = document.getElementById('show-signup');
    const showLoginBtn = document.getElementById('show-login');

    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    const togglePasswordBtns = document.querySelectorAll('.toggle-password');

    // =========================================
    // 1. Switch Views
    // =========================================
    function switchView(viewToShow) {
        // Hide all views
        [loginView, signupView, successView].forEach(view => {
            view.classList.remove('active');
        });

        // Show target view
        viewToShow.classList.add('active');

        // Clear errors when switching
        removeErrors();
    }

    showSignupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(signupView);
    });

    showLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(loginView);
    });

    // =========================================
    // 2. Password Visibility Toggle
    // =========================================
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const input = this.previousElementSibling;
            const icon = this.querySelector('i');

            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // =========================================
    // 3a. Password Strength Logic
    // =========================================
    const signupPasswordInput = document.getElementById('signup-password');
    const strengthBarSpan = document.querySelector('.strength-bar span');
    const strengthText = document.querySelector('.strength-text');
    const passwordStrengthDiv = document.querySelector('.password-strength');

    function checkPasswordStrength(password) {
        let strength = 0;

        if (password.length >= 6) strength++;
        if (password.length >= 10) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        return strength;
    }

    if (signupPasswordInput) {
        signupPasswordInput.addEventListener('input', function () {
            const val = this.value;
            const strength = checkPasswordStrength(val);

            if (val.length > 0) {
                passwordStrengthDiv.classList.add('active');
            } else {
                passwordStrengthDiv.classList.remove('active');
            }

            // Remove previous classes
            passwordStrengthDiv.classList.remove('strength-weak', 'strength-medium', 'strength-strong');

            if (val.length < 6) {
                strengthText.innerText = 'Too short';
                passwordStrengthDiv.classList.add('strength-weak');
                strengthBarSpan.style.width = '20%';
                strengthBarSpan.style.backgroundColor = '#d32f2f';
            } else if (strength < 3) {
                strengthText.innerText = 'Weak';
                passwordStrengthDiv.classList.add('strength-weak');
                strengthBarSpan.style.width = '33%';
                strengthBarSpan.style.backgroundColor = '#d32f2f';
            } else if (strength < 5) {
                strengthText.innerText = 'Medium';
                passwordStrengthDiv.classList.add('strength-medium');
                strengthBarSpan.style.width = '66%';
                strengthBarSpan.style.backgroundColor = '#fbc02d';
            } else {
                strengthText.innerText = 'Strong';
                passwordStrengthDiv.classList.add('strength-strong');
                strengthBarSpan.style.width = '100%';
                strengthBarSpan.style.backgroundColor = '#388e3c';
            }
        });
    }

    // =========================================
    // 3. Form Validation
    // =========================================
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        const errorDisplay = formGroup.querySelector('.error-msg');

        formGroup.classList.add('error');
        if (errorDisplay) {
            errorDisplay.innerText = message || 'Invalid input';
        }
    }

    function removeErrors() {
        document.querySelectorAll('.form-group.error').forEach(group => {
            group.classList.remove('error');
        });
        document.querySelectorAll('.auth-alert').forEach(alert => {
            alert.classList.remove('show');
        });
    }

    function showGlobalError(form, message) {
        const alert = form.querySelector('.auth-alert');
        const msg = alert.querySelector('.alert-msg');
        alert.classList.add('show');
        msg.innerText = message;
    }

    // Input Focus Listener to remove error on typing
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', function () {
            const formGroup = this.closest('.form-group');
            if (formGroup.classList.contains('error')) {
                formGroup.classList.remove('error');
            }
        });

        // Add Blur Validation
        input.addEventListener('blur', function () {
            const val = this.value.trim();
            if (val.length === 0) return; // Don't error empty on blur, wait for submit

            // Email Validation
            if (this.type === 'email' || (this.id.includes('email') && val.includes('@'))) {
                if (!validateEmail(val)) {
                    showError(this, 'Invalid email format');
                }
            }
            // Password Length
            if (this.type === 'password' && this.id.includes('password')) {
                if (val.length < 6) {
                    showError(this, 'Too short (min 6 chars)');
                }
            }
            // Confirm Password
            if (this.id === 'signup-confirm-password') {
                const pass = document.getElementById('signup-password').value;
                if (pass && val !== pass) {
                    showError(this, 'Passwords do not match');
                }
            }
        });
    });

    // =========================================
    // 4. Handle Submissions
    // =========================================

    // Simulate API Call
    const simulateAuth = (formData, isLogin) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simple pseudo-validation logic for demo
                // In a real app, this would be a fetch() call
                if (Math.random() > 0.3) { // 70% success rate (lowered to show errors more often)
                    resolve({
                        success: true,
                        user: { name: isLogin ? 'User' : formData.get('name') || 'User' }
                    });
                } else {
                    reject({ message: 'Invalid credentials. Please try again.' });
                }
            }, 1500); // 1.5s delay
        });
    };

    const handleFormSubmit = async (e, isLogin) => {
        e.preventDefault();
        removeErrors();

        const form = e.target;
        const btn = form.querySelector('.btn-auth');
        let isValid = true;

        // Basic Client-Side Validation
        // Handle Email/Username input (could be type="text" or "email" depending on form)
        const emailOrUser = form.querySelector('input[type="email"]') || form.querySelector('input[type="text"][id*="email"]');
        const passwordInput = form.querySelector('input[type="password"]');

        // Name input is only on signup form (type="text", not email/username)
        // We need to be careful not to select the username input as name input
        const nameInput = isLogin ? null : form.querySelector('input[id="signup-name"]');
        const confirmPassInput = isLogin ? null : form.querySelector('#signup-confirm-password');
        const termsInput = isLogin ? null : form.querySelector('#signup-terms');

        if (nameInput && nameInput.value.trim().length < 2) {
            showError(nameInput, 'Name must be at least 2 characters');
            isValid = false;
        }

        if (emailOrUser) {
            const val = emailOrUser.value.trim();
            if (isLogin) {
                // If contains @, must be valid email
                if (val.includes('@')) {
                    if (!validateEmail(val)) {
                        showError(emailOrUser, 'Please enter a valid email address');
                        isValid = false;
                    }
                } else {
                    // Otherwise assume username, just check length
                    if (val.length < 3) {
                        showError(emailOrUser, 'Username must be at least 3 characters');
                        isValid = false;
                    }
                }
            } else {
                // Signup always requires valid email
                if (!validateEmail(val)) {
                    showError(emailOrUser, 'Please enter a valid email address');
                    isValid = false;
                }
            }
        }

        if (passwordInput.value.length < 6) {
            showError(passwordInput, 'Password must be at least 6 characters');
            isValid = false;
        }

        // Confirm Password Validation (Signup Only)
        if (!isLogin && confirmPassInput) {
            if (confirmPassInput.value !== passwordInput.value) {
                showError(confirmPassInput, 'Passwords do not match');
                isValid = false;
            }
        }

        // Terms Check Validation (Signup Only)
        if (!isLogin && termsInput) {
            if (!termsInput.checked) {
                // Custom error for terms (usually visual)
                const label = termsInput.closest('label');
                label.style.color = '#d32f2f';
                setTimeout(() => label.style.color = '', 2000);
                isValid = false;
            }
        }

        if (!isValid) return;

        // Proceed with simulated submission
        btn.classList.add('loading');
        btn.disabled = true;

        try {
            // Create FormData to simulate sending data
            // const formData = new FormData(form); 
            // Mock object for demo

            await simulateAuth(new FormData(), isLogin);

            // Success
            const title = document.getElementById('success-title');
            const msg = document.getElementById('success-msg');

            // Save Session (Simulated)
            const userData = {
                name: isLogin ? 'User' : (new FormData(form).get('name') || 'User'),
                loggedIn: true
            };
            localStorage.setItem('luxe_user', JSON.stringify(userData));

            if (isLogin) {
                title.innerText = 'Welcome Back!';
                msg.innerText = 'You have successfully logged in.';
            } else {
                title.innerText = 'Account Created!';
                msg.innerText = 'Your account has been successfully created. Welcome aboard!';
            }

            switchView(successView);

        } catch (error) {
            showGlobalError(form, error.message || 'Authentication failed. Please try again.');
        } finally {
            btn.classList.remove('loading');
            btn.disabled = false;
        }
    };

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => handleFormSubmit(e, true));
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => handleFormSubmit(e, false));
    }

});
