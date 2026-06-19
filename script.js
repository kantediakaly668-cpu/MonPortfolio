document.addEventListener('DOMContentLoaded', () => {
    /* ==================== MOBILE MENU TOGGLE ==================== */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');

    // Show Mobile Menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    // Hide Mobile Menu
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Hide Mobile Menu on Navigation Link Click
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });

    /* ==================== CHANGE HEADER BACKGROUND ON SCROLL ==================== */
    const header = document.getElementById('header');
    const scrollHeader = () => {
        if (window.scrollY >= 50) {
            header.classList.add('header-scroll');
        } else {
            header.classList.remove('header-scroll');
        }
    };
    window.addEventListener('scroll', scrollHeader);
    scrollHeader(); // Trigger initially in case of reload on scroll position

    /* ==================== ACTIVE NAV LINK ON SCROLL (SCROLL SPY) ==================== */
    const sections = document.querySelectorAll('section[id]');
    
    const scrollActive = () => {
        const scrollY = window.scrollY;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 58; // Adjust offset for header height
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active-link');
                } else {
                    navLink.classList.remove('active-link');
                }
            }
        });
    };
    window.addEventListener('scroll', scrollActive);
    scrollActive();

    /* ==================== INTERSECTION OBSERVER SCROLL REVEAL ==================== */
    // Add reveal class to main sections, cards, and columns for animated entry
    const animatedElements = [
        ...document.querySelectorAll('.hero-content'),
        ...document.querySelectorAll('.hero-visual'),
        ...document.querySelectorAll('.about-img'),
        ...document.querySelectorAll('.about-content'),
        ...document.querySelectorAll('.skill-box'),
        ...document.querySelectorAll('.project-card'),
        ...document.querySelectorAll('.contact-info-panel'),
        ...document.querySelectorAll('.contact-form-panel'),
        ...document.querySelectorAll('.section-header')
    ];

    // Add .reveal class to these elements initially
    animatedElements.forEach(el => {
        el.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once it is revealed, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Reveal when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Adjust trigger zone slightly above bottom of screen
    });

    animatedElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==================== CONTACT FORM HANDLER ==================== */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = contactForm.querySelector('.btn-submit');
    const submitBtnText = submitBtn.querySelector('span');
    const submitBtnIcon = submitBtn.querySelector('i');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous statuses
            formStatus.className = 'form-status';
            formStatus.textContent = '';

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !subject || !message) {
                formStatus.classList.add('error');
                formStatus.textContent = 'Veuillez remplir tous les champs obligatoires.';
                return;
            }

            // Set sending state on button
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Envoi en cours...';
            submitBtnIcon.className = 'fa-solid fa-spinner fa-spin icon-right';

            // Simulate server network request delay
            setTimeout(() => {
                // Successful send simulation
                formStatus.classList.add('success');
                formStatus.textContent = 'Message envoyé avec succès ! Je vous répondrai sous 24 heures.';
                
                // Reset form inputs
                contactForm.reset();

                // Restore button state
                submitBtn.disabled = false;
                submitBtnText.textContent = 'Envoyer le message';
                submitBtnIcon.className = 'fa-solid fa-paper-plane icon-right';
            }, 1500);
        });
    }
});
