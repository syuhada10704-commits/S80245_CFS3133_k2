/* ==========================================================================
   FutureTech Solutions - Interactive JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Auto-select service in Contact Form if coming from Services page
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedService = urlParams.get('service');
    const serviceDropdown = document.getElementById('serviceTopic');

    if (preselectedService && serviceDropdown) {
        serviceDropdown.value = preselectedService;
    }

    // 2. Contact Form Validation & Green Confirmation Alert
    const contactForm = document.getElementById('contactForm');
    const formSuccessAlert = document.getElementById('formSuccessAlert');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (!contactForm.checkValidity()) {
                contactForm.classList.add('was-validated');
            } else {
                formSuccessAlert.classList.remove('d-none');
                contactForm.reset();
                contactForm.classList.remove('was-validated');
            }
        });
    }
});
