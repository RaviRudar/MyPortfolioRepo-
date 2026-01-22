// Three dots menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const threeDots = document.querySelector('.three-dots');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.getElementById('nav-links');

    // Three dots click handler
    threeDots.addEventListener('click', function() {
        navLinks.classList.toggle('open');
        
        // Change icon based on menu state
        const icon = threeDots.querySelector('i');
        if (navLinks.classList.contains('open')) {
            icon.className = 'bx bx-x';
        } else {
            icon.className = 'bx bx-dots-vertical-rounded';
        }
    });

    // Hamburger menu click handler (for mobile)
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('open');
        
        // Change icon based on menu state
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('open')) {
            icon.className = 'bx bx-x';
        } else {
            icon.className = 'bx bx-menu';
        }
    });

    // Close menu when clicking on nav links
    const navItems = navLinks.querySelectorAll('a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navLinks.classList.remove('open');
            
            // Reset icons
            threeDots.querySelector('i').className = 'bx bx-dots-vertical-rounded';
            hamburger.querySelector('i').className = 'bx bx-menu';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navLinks.contains(e.target) && !threeDots.contains(e.target) && !hamburger.contains(e.target)) {
            navLinks.classList.remove('open');
            
            // Reset icons
            threeDots.querySelector('i').className = 'bx bx-dots-vertical-rounded';
            hamburger.querySelector('i').className = 'bx bx-menu';
        }
    });
});