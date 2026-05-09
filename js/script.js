document.addEventListener('DOMContentLoaded', () => {
    const blob = document.getElementById('blob');
    const revealElements = document.querySelectorAll('.reveal');

    // Subtle background glow movement
    document.addEventListener('mousemove', (e) => {
        // Glow blob movement (slight delay for smoothness)
        setTimeout(() => {
            blob.style.left = e.clientX - 250 + 'px';
            blob.style.top = e.clientY - 250 + 'px';
        }, 100);
    });

    // Scroll Reveal Intersection Observer
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));

    // Smooth background parallax on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.getElementById('hero');
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    });
});
