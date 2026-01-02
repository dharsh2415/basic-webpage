document.addEventListener('DOMContentLoaded', () => {
    const signinForm = document.getElementById('signinForm');
    const signupForm = document.getElementById('signupForm');


    // Regex patterns
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPattern = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/; // Min 8, 1 number, 1 special


    // Helper: Show Error
    const showError = (input, messageElement, show = true) => {
        if (show) {
            input.classList.add('error');
            input.classList.remove('success');
            messageElement.style.display = 'flex';
        } else {
            input.classList.remove('error');
            input.classList.add('success');
            messageElement.style.display = 'none';
        }
    };


    // Helper: Validate Input
    const validateInput = (input, type) => {
        const value = input.value.trim();
        const formGroup = input.closest('.form-group');
        const errorMsg = formGroup.querySelector('.error-msg');
        let isValid = true;


        if (type === 'required' && value === '') {
            isValid = false;
        } else if (type === 'email' && !emailPattern.test(value)) {
            isValid = false;
        } else if (type === 'password-strength') {
            // Only check strength for signup
            if (!passwordPattern.test(value)) {
                isValid = false;
            }
        } else if (type === 'min-length' && value.length < 3) {
            isValid = false;
        }


        showError(input, errorMsg, !isValid);
        return isValid;
    };


    // Handle Sign In
    if (signinForm) {
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');


        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();


            const isEmailValid = validateInput(emailInput, 'email');
            const isPasswordValid = validateInput(passwordInput, 'required');


            if (isEmailValid && isPasswordValid) {
                // Simulate API call
                const btn = signinForm.querySelector('.btn');
                const originalText = btn.innerText;
                btn.innerText = 'Signing In...';
                btn.style.opacity = '0.7';


                setTimeout(() => {
                    alert('Sign In Successful!');
                    btn.innerText = originalText;
                    btn.style.opacity = '1';
                    signinForm.reset();
                    // Remove success classes
                    document.querySelectorAll('.success').forEach(el => el.classList.remove('success'));
                }, 1500);
            }
        });


        // Real-time validation
        emailInput.addEventListener('input', () => validateInput(emailInput, 'email'));
        passwordInput.addEventListener('input', () => validateInput(passwordInput, 'required'));
    }


    // Handle Sign Up
    if (signupForm) {
        const fullnameInput = document.getElementById('fullname');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirmPassword');


        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();


            const isNameValid = validateInput(fullnameInput, 'min-length');
            const isEmailValid = validateInput(emailInput, 'email');
            const isPasswordValid = validateInput(passwordInput, 'password-strength');


            let isConfirmValid = true;
            const confirmMsg = confirmPasswordInput.closest('.form-group').querySelector('.error-msg');


            if (confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === '') {
                isConfirmValid = false;
                showError(confirmPasswordInput, confirmMsg, true);
            } else {
                showError(confirmPasswordInput, confirmMsg, false);
            }


            if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
                // Simulate API call
                const btn = signupForm.querySelector('.btn');
                const originalText = btn.innerText;
                btn.innerText = 'Creating Account...';
                btn.style.opacity = '0.7';


                setTimeout(() => {
                    alert('Account Created Successfully!');
                    btn.innerText = originalText;
                    btn.style.opacity = '1';
                    signupForm.reset();
                    document.querySelectorAll('.success').forEach(el => el.classList.remove('success'));
                }, 1500);
            }
        });


        // Real-time validation
        fullnameInput.addEventListener('input', () => validateInput(fullnameInput, 'min-length'));
        emailInput.addEventListener('input', () => validateInput(emailInput, 'email'));


        passwordInput.addEventListener('input', () => {
            validateInput(passwordInput, 'password-strength');
            // Re-validate confirm if it has value
            if (confirmPasswordInput.value) {
                const confirmMsg = confirmPasswordInput.closest('.form-group').querySelector('.error-msg');
                if (confirmPasswordInput.value !== passwordInput.value) {
                    showError(confirmPasswordInput, confirmMsg, true);
                } else {
                    showError(confirmPasswordInput, confirmMsg, false);
                }
            }
        });


        confirmPasswordInput.addEventListener('input', () => {
            const confirmMsg = confirmPasswordInput.closest('.form-group').querySelector('.error-msg');
            if (confirmPasswordInput.value !== passwordInput.value) {
                showError(confirmPasswordInput, confirmMsg, true);
            } else {
                showError(confirmPasswordInput, confirmMsg, false);
            }
        });
    }
});
