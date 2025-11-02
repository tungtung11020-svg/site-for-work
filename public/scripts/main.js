"use strict";
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function handleReducedMotion(event) {
    if (event.matches) {
        document.documentElement.classList.add('reduce-motion');
    }
    else {
        document.documentElement.classList.remove('reduce-motion');
    }
}
handleReducedMotion(prefersReducedMotion);
prefersReducedMotion.addEventListener('change', handleReducedMotion);
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (event) {
            const href = this.getAttribute('href');
            if (!href || href === '#')
                return;
            const target = document.querySelector(href);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initSmoothScroll();
    });
}
else {
    initSmoothScroll();
}
