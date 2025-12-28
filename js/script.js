// DOCUMENTATION:
// This script handles the mobile navigation toggle and contact form validation.

document.addEventListener('DOMContentLoaded', () => {
    
    // --- PART 1: MOBILE MENU TOGGLE ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // Toggles the 'active' class to show/hide the menu in CSS
            navLinks.classList.toggle('active');
        });
    }

    // --- PART 2: CONTACT FORM VALIDATION ---
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop actual submission for demo
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            let isValid = true;

            // Reset errors
            nameError.textContent = "";
            emailError.textContent = "";

            // Validate Name
            if (name.value.trim() === "") {
                nameError.textContent = "Name is required.";
                isValid = false;
            }

            // Validate Email
            if (!email.value.includes('@') || !email.value.includes('.')) {
                emailError.textContent = "Please enter a valid email.";
                isValid = false;
            }

            // Success feedback
            if (isValid) {
                alert("Thank you! Your message has been sent (simulated).");
                form.reset();
            }
        });
    }
});