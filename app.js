// Mobile hamburger menu and three dots functionality
const hamburger = document.querySelector('.hamburger');
const threeDots = document.querySelector('.three-dots');
const navLinks = document.querySelector('#nav-links');

// Hamburger menu click handler
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const icon = hamburger.querySelector('i');

        if (navLinks.classList.contains('open')) {
            icon.className = 'bx bx-x';
        } else {
            icon.className = 'bx bx-menu';
        }
    });
}

// Three dots menu click handler
if (threeDots) {
    threeDots.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const icon = threeDots.querySelector('i');

        if (navLinks.classList.contains('open')) {
            icon.className = 'bx bx-x';
        } else {
            icon.className = 'bx bx-dots-vertical-rounded';
        }
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        // Close mobile menu after clicking
        navLinks.classList.remove('open');
        if (hamburger) hamburger.querySelector('i').className = 'bx bx-menu';
        if (threeDots) threeDots.querySelector('i').className = 'bx bx-dots-vertical-rounded';
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.123)';
    }
});

// Contact button functionality
document.querySelector('.hero-info button').addEventListener('click', () => {
    document.querySelector('#contact-section').scrollIntoView({
        behavior: 'smooth'
    });
});

// Project video hover effects
document.querySelectorAll('.project-vidbox video').forEach(video => {
    video.addEventListener('mouseenter', () => {
        video.play();
    });

    video.addEventListener('mouseleave', () => {
        video.pause();
    });
});

console.log('RaviCoding Portfolio - JavaScript Loaded Successfully!');