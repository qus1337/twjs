document.addEventListener('DOMContentLoaded', () => {
    // Advanced Mouse tracking for the background orb
    const orb = document.querySelector('.orb');
    let mouseX = 0;
    let mouseY = 0;
    let orbX = 0;
    let orbY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const animateOrb = () => {
        // Smooth interpolation
        orbX += (mouseX - orbX) * 0.05;
        orbY += (mouseY - orbY) * 0.05;
        
        const xOffset = (orbX / window.innerWidth - 0.5) * 100;
        const yOffset = (orbY / window.innerHeight - 0.5) * 100;
        
        if (orb) {
            orb.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        }
        requestAnimationFrame(animateOrb);
    };
    animateOrb();

    // Intersection Observer for modern reveal animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal to bento items and hero elements
    const animateElements = [
        ...document.querySelectorAll('.bento-item'),
        document.querySelector('.hero .title'),
        document.querySelector('.hero .description'),
        document.querySelector('.hero .cta-group'),
        document.querySelector('.contact-section h2'),
        document.querySelector('.friends-section')
    ];

    animateElements.forEach((el, index) => {
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px) scale(0.98)';
            el.style.transition = `opacity 1s cubic-bezier(0.23, 1, 0.32, 1), transform 1s cubic-bezier(0.23, 1, 0.32, 1)`;
            el.style.transitionDelay = `${index * 0.1}s`;
            revealObserver.observe(el);
        }
    });

    // Custom CSS for revealed state
    const style = document.createElement('style');
    style.innerHTML = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) scale(1) !important;
        }
        .bento-item:hover {
            border-color: #ff6b00 !important;
            box-shadow: 0 30px 60px -12px rgba(255, 107, 0, 0.12) !important;
        }
    `;
    document.head.appendChild(style);

    // Console signature
    console.log('%c 唐王 | 视觉重塑 ', 'background: #ff6b00; color: #fff; padding: 8px 12px; border-radius: 4px; font-weight: bold; font-family: sans-serif;');
});
