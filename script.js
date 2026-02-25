// Custom Cursor Logic
const cursor = document.getElementById('custom-cursor');
const blur = document.getElementById('cursor-blur');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    blur.style.left = e.clientX + 'px';
    blur.style.top = e.clientY + 'px';
});

// Cursor Hover Effects
const interactiveElements = 'a, .luxury-card, .submit-btn, input, textarea, button';
document.querySelectorAll(interactiveElements).forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(4)';
        cursor.style.background = 'rgba(198,167,94,0.2)';
    });
    link.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = '#C6A75E';
    });
});

// Reveal on Scroll Logic
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        let windowHeight = window.innerHeight;
        let elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);

// Initial check
reveal();