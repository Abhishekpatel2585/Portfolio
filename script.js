/**
 * Abhishek Ramani - Java Backend Developer Portfolio Scripts
 * Handles page interactions: navbar scroll states, project detail expansion, 
 * case study timelines, and contact form API communication.
 */

document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Transition Effect
    const navbar = document.querySelector('.navbar-custom');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.backgroundColor = 'rgba(8, 8, 10, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.backgroundColor = 'rgba(10, 10, 12, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Expandable Project Detail Accordions
    const toggleButtons = document.querySelectorAll('.btn-project-toggle');

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            
            if (!targetContent) return;

            const isExpanded = targetContent.classList.contains('show');

            if (isExpanded) {
                targetContent.classList.remove('show');
                button.innerHTML = 'Show Details <i class="bi bi-chevron-down ms-1"></i>';
                button.classList.remove('btn-custom-primary');
                button.classList.add('btn-custom-outline');
            } else {
                targetContent.classList.add('show');
                button.innerHTML = 'Hide Details <i class="bi bi-chevron-up ms-1"></i>';
                button.classList.remove('btn-custom-outline');
                button.classList.add('btn-custom-primary');
            }
        });
    });

    // "How I Think" Case Studies Switcher
    const tabButtons = document.querySelectorAll('.think-tab-btn');
    const contentPanes = document.querySelectorAll('.think-content-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            contentPanes.forEach(pane => pane.classList.remove('active'));

            button.classList.add('active');
            
            const activePane = document.getElementById(tabId);
            if (activePane) {
                activePane.classList.add('active');
                triggerTimelineAnimation(activePane);
            }
        });
    });

    // Staggered highlights for vertical timeline step markers
    function triggerTimelineAnimation(pane) {
        const steps = pane.querySelectorAll('.process-step');
        steps.forEach((step, idx) => {
            step.classList.remove('active-step');
            setTimeout(() => {
                step.classList.add('active-step');
            }, (idx + 1) * 150);
        });
    }

    // Initialize default active case study timeline
    const initialPane = document.querySelector('.think-content-pane.active');
    if (initialPane) {
        triggerTimelineAnimation(initialPane);
    }

    // Contact Form Input Sanitization & Async Submission API
    const form = document.getElementById('contact-form');
    const statusMsg = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        
        let isValid = true;
        
        const nameField = document.getElementById('form-name');
        const emailField = document.getElementById('form-email');
        const subjField = document.getElementById('form-subject');
        const msgField = document.getElementById('form-message');

        const fields = [nameField, emailField, subjField, msgField];
        fields.forEach(field => {
            field.classList.remove('is-invalid');
            const errDiv = document.getElementById(`err-${field.id.split('-')[1]}`);
            if (errDiv) errDiv.style.display = 'none';
        });

        // Field Validation Check
        if (nameField.value.trim() === '') {
            nameField.classList.add('is-invalid');
            document.getElementById('err-name').style.display = 'block';
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailField.value.trim())) {
            emailField.classList.add('is-invalid');
            document.getElementById('err-email').style.display = 'block';
            isValid = false;
        }

        if (subjField.value.trim() === '') {
            subjField.classList.add('is-invalid');
            document.getElementById('err-subject').style.display = 'block';
            isValid = false;
        }

        if (msgField.value.trim() === '') {
            msgField.classList.add('is-invalid');
            document.getElementById('err-message').style.display = 'block';
            isValid = false;
        }

        if (!isValid) return;

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
        statusMsg.style.display = 'none';

        try {
            // Replace endpoint with Formspree, Web3Forms, or custom Java servlet API context path in production
            const endpoint = 'https://formspree.io/f/placeholder-id';
            
            // Simulating API response delay for local testing
            await new Promise(resolve => setTimeout(resolve, 800));

            // Standard AJAX dispatch
            /*
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({
                    name: nameField.value.trim(),
                    email: emailField.value.trim(),
                    subject: subjField.value.trim(),
                    message: msgField.value.trim()
                })
            });
            if (!response.ok) throw new Error('API Request Failed');
            */

            statusMsg.className = 'submit-status-message success';
            statusMsg.textContent = 'Thank you! Your message has been sent successfully. I will get back to you soon.';
            statusMsg.style.display = 'block';
            form.reset();

        } catch (error) {
            statusMsg.className = 'submit-status-message error';
            statusMsg.textContent = 'Something went wrong while sending your message. Please try again or email me directly.';
            statusMsg.style.display = 'block';
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Send Message';
        }
    });

    // Clear form error styling on focus input
    inputs = [
        document.getElementById('form-name'),
        document.getElementById('form-email'),
        document.getElementById('form-subject'),
        document.getElementById('form-message')
    ];

    inputs.forEach(input => {
        if (!input) return;
        input.addEventListener('blur', () => {
            if (input.value.trim() !== '') {
                input.classList.remove('is-invalid');
                const errDiv = document.getElementById(`err-${input.id.split('-')[1]}`);
                if (errDiv) errDiv.style.display = 'none';
            }
        });
    });
});
