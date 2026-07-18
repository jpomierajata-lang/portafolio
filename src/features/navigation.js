export const initializeNavigation = () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!(menuToggle instanceof HTMLButtonElement) || !(navLinks instanceof HTMLElement)) return;

    const setMenuOpen = (isOpen) => {
        navLinks.classList.toggle('open', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    };

    menuToggle.addEventListener('click', () => {
        setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    navLinks.addEventListener('click', (event) => {
        if (event.target instanceof HTMLAnchorElement) setMenuOpen(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });
    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Node)) return;
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) setMenuOpen(false);
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth > 860) setMenuOpen(false);
    });
};
