// Studio DaveDirty - Main Script

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });

    // Contact Form Handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
});

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Get form data
    const formData = {
        name: form.querySelector('#name').value,
        email: form.querySelector('#email').value,
        business: form.querySelector('#business').value,
        service: form.querySelector('#service').value,
        message: form.querySelector('#message').value,
        timestamp: new Date().toISOString()
    };

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Remove any existing messages
    const existingMessages = form.querySelectorAll('.form-success, .form-error');
    existingMessages.forEach(msg => msg.remove());

    try {
        // Send to Formspree (you'll need to replace YOUR_FORM_ID with your actual Formspree form ID)
        const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            // Success
            const successDiv = document.createElement('div');
            successDiv.className = 'form-success';
            successDiv.innerHTML = '✅ Message sent! I\'ll be in touch within 48 hours.';
            form.insertBefore(successDiv, form.firstChild);
            form.reset();
            
            // Track conversion (if analytics is set up)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'lead_form_submit', {
                    'event_category': 'Lead',
                    'event_label': formData.service || 'General'
                });
            }
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        console.error('Form error:', error);
        
        // Show error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.innerHTML = '❌ Something went wrong. Please email hello@davedirty.com directly.';
        form.insertBefore(errorDiv, form.firstChild);
    } finally {
        // Restore button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});
