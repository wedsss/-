// Simple interactivity for the restaurant website

// Function to toggle menu for mobile (since nav is flex, but for better UX)
function toggleMenu() {
    const nav = document.querySelector('nav ul');
    nav.classList.toggle('active');
}

// Add event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Add click event to nav items for active class
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            if (window.location.pathname.includes(link.getAttribute('href'))) {
                link.classList.add('active');
            }
        });
    });

    // Add animation to menu items on hover
    const menuItems = document.querySelectorAll('.menu li');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            item.style.transform = 'scale(1.05)';
            item.style.transition = 'transform 0.3s';
        });
        item.addEventListener('mouseleave', function() {
            item.style.transform = 'scale(1)';
        });
    });

    // Simple alert on contact page email click
    if (window.location.href.includes('contact.html')) {
        const email = document.querySelector('p strong');
        if (email && email.nextSibling && email.nextSibling.textContent.includes('@')) {
            const emailText = email.nextSibling;
            emailText.style.cursor = 'pointer';
            emailText.addEventListener('click', function() {
                alert('Отправьте письмо на info@ptichka-vladimir.ru');
            });
        }
    }
});

// Add active class to current page link
window.addEventListener('load', function() {
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
});
