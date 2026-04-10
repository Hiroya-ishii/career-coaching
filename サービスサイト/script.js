// Intersection Observer for scroll animations
document.addEventListener("DOMContentLoaded", () => {
    // Select all elements with the class 'fade-in-up'
    const fadeElements = document.querySelectorAll('.fade-in-up');

    // Create a new Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If the element is visible
            if (entry.isIntersecting) {
                // Add the 'active' class to trigger the animation
                entry.target.classList.add('active');
                // Optional: Stop observing the element once it has animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Adjust the settings as needed
        root: null, // use the viewport as the root
        rootMargin: '0px', 
        threshold: 0.15 // trigger when 15% of the element is visible
    });

    // Observe each element
    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.padding = '10px 0';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.padding = '20px 0';
        }
    });
});
