export const initializeRevealAnimations = () => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('reveal-enabled');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.16 });
    elements.forEach((element) => observer.observe(element));
};
