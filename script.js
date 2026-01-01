// Replace with your Google Apps Script deployment URL
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxLKlnxPU1hP1zDQsGVRL8eAPtFPj8scLswiaeXpW4rxPtvGyYvtYoqFVlFDyOaex1z/exec";

// Reveal Animation
function reveal() {
    var reveals = document.querySelectorAll(".reveal-up");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
window.onload = reveal;

// Form Logic - Submit data to Google Apps Script
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;
    
    // Get form data
    const formData = {
        name: this.querySelector('input[name="name"]').value,
        email: this.querySelector('input[name="email"]').value,
        phone: this.querySelector('input[name="phone"]').value,
        service: this.querySelector('select[name="service"]').value
    };
    
    // Send data to Google Apps Script
    fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(formData),
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(() => {
        // With no-cors mode, we assume success if fetch completes
        // Hide form and show success message
        document.getElementById('contactForm').classList.add('hidden');
        document.getElementById('successMsg').classList.remove('hidden');
        
        // Reset form for next submission
        setTimeout(() => {
            document.getElementById('contactForm').classList.remove('hidden');
            document.getElementById('successMsg').classList.add('hidden');
            document.getElementById('contactForm').reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 3000);
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to submit form. Please try again.');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
});