// Form validation and interactivity
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('reservationForm');
    const successMessage = document.getElementById('successMessage');

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;

    // Form validation rules
    const validationRules = {
        firstName: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/,
            message: 'First name must be at least 2 characters and contain only letters'
        },
        lastName: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/,
            message: 'Last name must be at least 2 characters and contain only letters'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        phone: {
            required: true,
            pattern: /^[\+]?[1-9][\d]{0,15}$/,
            message: 'Please enter a valid phone number'
        },
        date: {
            required: true,
            message: 'Please select a reservation date'
        },
        time: {
            required: true,
            message: 'Please select a reservation time'
        },
        partySize: {
            required: true,
            message: 'Please select party size'
        },
        terms: {
            required: true,
            message: 'You must agree to the terms and conditions'
        }
    };

    // Real-time validation
    function validateField(fieldName, value) {
        const rules = validationRules[fieldName];
        if (!rules) return true;

        const errorElement = document.getElementById(fieldName + 'Error');
        const inputElement = document.getElementById(fieldName);

        // Clear previous errors
        errorElement.classList.remove('show');
        inputElement.classList.remove('error');

        // Check if required field is empty
        if (rules.required && (!value || value.trim() === '')) {
            showError(fieldName, rules.message);
            return false;
        }

        // Check minimum length
        if (rules.minLength && value.length < rules.minLength) {
            showError(fieldName, rules.message);
            return false;
        }

        // Check pattern
        if (rules.pattern && !rules.pattern.test(value)) {
            showError(fieldName, rules.message);
            return false;
        }

        // Special validation for date
        if (fieldName === 'date' && value) {
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                showError(fieldName, 'Please select a future date');
                return false;
            }
        }

        return true;
    }

    function showError(fieldName, message) {
        const errorElement = document.getElementById(fieldName + 'Error');
        const inputElement = document.getElementById(fieldName);

        errorElement.textContent = message;
        errorElement.classList.add('show');
        inputElement.classList.add('error');
    }

    // Add event listeners for real-time validation
    Object.keys(validationRules).forEach(fieldName => {
        const input = document.getElementById(fieldName);
        if (input) {
            input.addEventListener('blur', function () {
                validateField(fieldName, this.value);
            });

            input.addEventListener('input', function () {
                // Clear error on input for better UX
                const errorElement = document.getElementById(fieldName + 'Error');
                const inputElement = document.getElementById(fieldName);
                errorElement.classList.remove('show');
                inputElement.classList.remove('error');
            });
        }
    });

    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 6) {
            value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
        } else if (value.length >= 3) {
            value = value.replace(/(\d{3})(\d{0,3})/, '($1) $2');
        }
        e.target.value = value;
    });

    // Form submission
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Validate all fields
        let isValid = true;
        const formData = new FormData(form);

        Object.keys(validationRules).forEach(fieldName => {
            const value = formData.get(fieldName);
            if (!validateField(fieldName, value)) {
                isValid = false;
            }
        });

        if (isValid) {
            // Simulate form submission
            submitReservation(formData);
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });

    function submitReservation(formData) {
        // Show loading state
        const submitBtn = document.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Hide form and show success message
            form.style.display = 'none';
            successMessage.style.display = 'block';

            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Reset form for potential new reservation
            setTimeout(() => {
                form.reset();
                form.style.display = 'block';
                successMessage.style.display = 'none';
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Clear all errors
                document.querySelectorAll('.error-message').forEach(error => {
                    error.classList.remove('show');
                });
                document.querySelectorAll('.error').forEach(input => {
                    input.classList.remove('error');
                });
            }, 5000);
        }, 2000);
    }

    // Add smooth scrolling for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation to form elements
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';

        setTimeout(() => {
            group.style.transition = 'all 0.6s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Add hover effects to info cards
    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add keyboard navigation support
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
            const focusedElement = document.activeElement;
            if (focusedElement && focusedElement.classList.contains('form-group')) {
                focusedElement.style.outline = '2px solid #ff6b35';
                focusedElement.style.outlineOffset = '2px';
            }
        }
    });

    // Add form auto-save functionality (localStorage)
    const formInputs = form.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        // Load saved data
        const savedValue = localStorage.getItem(`reservation_${input.name}`);
        if (savedValue && input.type !== 'checkbox') {
            input.value = savedValue;
        } else if (input.type === 'checkbox' && savedValue === 'true') {
            input.checked = true;
        }

        // Save data on change
        input.addEventListener('change', function () {
            if (this.type === 'checkbox') {
                localStorage.setItem(`reservation_${this.name}`, this.checked);
            } else {
                localStorage.setItem(`reservation_${this.name}`, this.value);
            }
        });
    });

    // Clear saved data on successful submission
    form.addEventListener('submit', function () {
        formInputs.forEach(input => {
            localStorage.removeItem(`reservation_${input.name}`);
        });
    });
});
