const topbar = document.querySelector('.topbar');

function updateTopbarState() {
    if (!topbar) {
        return;
    }

    topbar.classList.toggle('is-scrolled', window.scrollY > 24);
}

function initShowcaseTopbar() {
    updateTopbarState();

    let ticking = false;

    window.addEventListener(
        'scroll',
        () => {
            if (ticking) {
                return;
            }

            window.requestAnimationFrame(() => {
                updateTopbarState();
                ticking = false;
            });

            ticking = true;
        },
        { passive: true }
    );
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShowcaseTopbar);
} else {
    initShowcaseTopbar();
}