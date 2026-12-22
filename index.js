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

    node.textContent = translation;
}

function updateLanguage() {
    document.documentElement.lang = appState.language;
    document.querySelector(".portrait-image").alt = translateCopy("Retrato de Miguel Ángel Hidalgo", "Portrait of Miguel Ángel Hidalgo");
    translateNavigation();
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
    translateNavigation();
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
    notification.setAttribute('role', type === 'error' ? 'alert' : 'status');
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
        if (window.innerWidth > 1020) {
            setMenuState(false);
        }
    });


    if (contactForm) {
        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const submitButton = contactForm.querySelector('button[type="submit"]');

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
                    applyTranslation(submitButton);
                }
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setupProjects();
    updateLanguage();
    updateNavbarState();
    bindEvents();
});
function translateNavigation() {
    const english = appState.language === 'en';
    const open = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-label', english ? (open ? 'Close menu' : 'Open menu') : (open ? 'Cerrar menú' : 'Abrir menú'));
    document.querySelector('.nav-brand').setAttribute('aria-label', english ? 'Home' : 'Ir al inicio');
}
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMenuState(false);
        hamburger.focus();
    }
});
document.querySelector('.nav-brand').addEventListener('click', () => setMenuState(false));

// Illustrative cabinet drawn locally, independent of the company software.
const widthControl = document.getElementById('width');
function drawModule() {
    const cm = Number(widthControl.value);
    const w = cm * 2;
    const x = 150 - w / 2;
    const count = cm > 65 ? 2 : 1;
    const door = w / count;
    let paths = '';
    for (let i = 0; i < count; i++) {
        const pos = i * door;
        const handle = i === 0 ? door - 12 : pos + 12;
        paths += '<rect x="'+(pos+2)+'" y="6" width="'+(door-4)+'" height="132" rx="2" fill="#46638b"/>'+
            '<path d="M'+handle+' 20v26" stroke="#f4d18a" stroke-width="4" stroke-linecap="round"/>';
    }
    const group = document.getElementById('cabinet');
    group.setAttribute('transform','translate('+x+' 46)');
    group.innerHTML = '<g stroke="#c7ddf6" stroke-width="1.3" stroke-linejoin="round">'+
        '<path fill="#213956" d="M5 130h'+(w-10)+'l50 -30v22l-50 30H5Z"/>'+
        '<path fill="#304966" d="M'+w+' 0l54 -32v140l-54 32Z"/>'+
        '<rect width="'+w+'" height="140" fill="#122843"/>'+paths+
        '<path fill="#efd5a8" d="M-5 -3l55 -32h'+(w+10)+'l-55 32Z"/>'+
        '<path fill="#b78c51" d="M-5 -3h'+(w+10)+'l55 -32v6l-55 32H-5Z"/>'+
        '<path stroke="#f4d18a" d="M0 164v14m0 -7h'+w+'m0 -7v14"/></g>';
    document.getElementById('measure').value = cm + ' cm';
}
widthControl.addEventListener('input', drawModule);
drawModule();
widthControl.closest('figure').hidden = false;
function setupProjects() {
    document.querySelectorAll('[data-project]').forEach(project => {
        const url = proyectos[project.dataset.project].trim();
        if (!/^https?:\/\//i.test(url)) return;
        const link = document.createElement('a');
        link.href = url;
        link.rel = 'noopener noreferrer';
        link.target = '_blank';
        link.className = 'visit';
        link.dataset.es = 'Ver proyecto ↗';
        link.dataset.en = 'View project ↗';
        project.append(link);
    });
}
