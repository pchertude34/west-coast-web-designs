// Mobile navigation: the toggle button opens/closes the menu and keeps aria-expanded in sync.
const header = document.getElementById('site-header');
const toggle = header && header.querySelector('.site-header__toggle');

if (header && toggle) {
    const setOpen = (open) => {
        header.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    toggle.addEventListener('click', () => setOpen(!header.classList.contains('is-open')));

    // Close after choosing a link (matters for same-page anchors like /#work)
    header.querySelectorAll('.site-nav a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
    });

    // Escape closes the menu and returns focus to the toggle
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('is-open')) {
            setOpen(false);
            toggle.focus();
        }
    });
}
