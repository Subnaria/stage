document.addEventListener('DOMContentLoaded', () => {

    console.log("Le fichier JS est bien chargé !");

    window.addEventListener('load', () => {
        window.scrollTo(0, 0);
        setTimeout(() => {
            window.scrollTo(0, 0);
        }, 50);
    });

    // --- 1. CRÉATION DES PARTICULES ANIMÉES ---
    const particlesContainer = document.getElementById('particles');

    if (particlesContainer) {
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';

            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';

            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';

            particlesContainer.appendChild(particle);
        }

        console.log(`${particleCount} particules créées !`);
    } else {
        console.error('Container particles non trouvé !');
    }

    // --- 2. ANIMATION SCROLL REVEAL ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- 3. MENU ACTIF AU SCROLL ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    

    // --- 4. SMOOTH SCROLL POUR LES LIENS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- 5. ANIMATION SUPPLÉMENTAIRE AU HOVER DES CARTES ---
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // --- 6. SYSTÈME DE MODAL POUR LES RÉSUMÉS (contenu depuis HTML) ---
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.querySelector('.modal-close');
    const detailBtns = document.querySelectorAll('.detail-btn');

    const titresJours = {
        1: "Jour 1 - Création de l'Identité",
        2: "Jour 2 - Communication Visuelle",
        3: "Jour 3 - Découverte Photoshop",
        4: "Jour 4 - Mon Branding Personnel",
        5: "Jour 5 - Création du Site Web"
    };

    detailBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const day = btn.getAttribute('data-day');
            const resumeElement = document.getElementById(`resume-jour${day}`);

            if (resumeElement) {
                modalTitle.textContent = titresJours[day];
                modalBody.innerHTML = resumeElement.innerHTML;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    console.log('Système de modal chargé !');

});

document.addEventListener('DOMContentLoaded', function() {
    const logo = document.getElementById('logo');

    if (logo) {
        logo.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
