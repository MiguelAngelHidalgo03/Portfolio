const appState = {
    language: 'es',
};

const navbar = document.querySelector('.navbar');
const navMenu = document.querySelector('.nav-menu');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const hamburger = document.querySelector('.hamburger');
const langToggle = document.getElementById('langToggle');
const contactForm = document.querySelector('.contact-form');

function getTranslation(node) {
    return appState.language === 'es' ? node.getAttribute('data-es') : node.getAttribute('data-en');
}

function applyTranslation(node) {
    const translation = getTranslation(node);

    if (!translation) {
        return;
    }

    if (translation.includes('<')) {
        node.innerHTML = translation;
        return;
    }

    node.textContent = translation;
}

function updateLanguage() {
    document.documentElement.lang = appState.language;
    document.querySelectorAll('[data-es][data-en]').forEach(applyTranslation);

    if (langToggle) {
        langToggle.textContent = appState.language === 'es' ? 'EN' : 'ES';
        langToggle.setAttribute(
            'aria-label',
            appState.language === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'
        );
    }
}

function setMenuState(isOpen) {
    if (!navMenu || !hamburger) {
        return;
    }

    navMenu.classList.toggle('is-open', isOpen);
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
}

function updateActiveSection() {
    const sections = Array.from(document.querySelectorAll('main section[id]'))
        .filter((section) => section.offsetParent !== null)
        .sort((first, second) => first.offsetTop - second.offsetTop);
    const marker = window.scrollY + 140;

    let currentSectionId = sections[0]?.id || '';

    sections.forEach((section) => {
        if (marker >= section.offsetTop) {
            currentSectionId = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${currentSectionId}`);
    });
}

function updateNavbarState() {
    if (navbar) {
        navbar.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    updateActiveSection();
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    requestAnimationFrame(() => {
        notification.classList.add('is-visible');
    });

    window.setTimeout(() => {
        notification.classList.remove('is-visible');
        window.setTimeout(() => {
            notification.remove();
        }, 250);
    }, 3200);
}

function translateCopy(spanishText, englishText) {
    return appState.language === 'es' ? spanishText : englishText;
}

function initRevealObserver() {
    const revealNodes = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
        revealNodes.forEach((node) => node.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.16,
            rootMargin: '0px 0px -40px 0px',
        }
    );

    revealNodes.forEach((node, index) => {
        node.style.transitionDelay = `${(index % 4) * 70}ms`;
        observer.observe(node);
    });
}

function bindEvents() {
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu?.classList.contains('is-open');
            setMenuState(!isOpen);
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            setMenuState(false);
        });
    });

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            appState.language = appState.language === 'es' ? 'en' : 'es';
            updateLanguage();
        });
    }

    let ticking = false;

    window.addEventListener(
        'scroll',
        () => {
            if (ticking) {
                return;
            }

            window.requestAnimationFrame(() => {
                updateNavbarState();
                ticking = false;
            });

            ticking = true;
        },
        { passive: true }
    );

    window.addEventListener('resize', () => {
        if (window.innerWidth > 860) {
            setMenuState(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setMenuState(false);
        }
    });

    if (contactForm) {
        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const submitButton = contactForm.querySelector('button[type="submit"]');
            const previousButtonText = submitButton ? submitButton.textContent : '';

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = translateCopy('Enviando...', 'Sending...');
            }

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: {
                        Accept: 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error('Request failed');
                }

                contactForm.reset();
                showNotification(
                    translateCopy(
                        'Mensaje enviado correctamente. Te contactaré pronto.',
                        'Message sent successfully. I will get back to you soon.'
                    ),
                    'success'
                );
            } catch (error) {
                showNotification(
                    translateCopy(
                        'No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.',
                        'The message could not be sent. Please try again in a few minutes.'
                    ),
                    'error'
                );
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = previousButtonText;
                }
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateLanguage();
    updateNavbarState();
    initRevealObserver();
    bindEvents();
});