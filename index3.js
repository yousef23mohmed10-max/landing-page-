document.addEventListener('DOMContentLoaded', () => {
    
    // Declaring UI Document Node Targets
    const hamburger = document.getElementById('hamburgerMenu');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('mainHeader');

    // 1. Toggling the active state classes for the Hamburger Sign and Nav Links Panel
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 2. Shutting down the mobile overlay menu as soon as a navigation choice is requested
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 3. Modifying the navbar to a blur-infused layout whenever the layout scrolls down
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Checking viewport limits to animate project entries as the layout moves downwards
    const projectCards = document.querySelectorAll('.project-card');
    
    const revealProjectsOnScroll = () => {
        const activationBound = window.innerHeight * 0.88;
        
        projectCards.forEach((card, index) => {
            const cardTopLocation = card.getBoundingClientRect().top;
            
            if (cardTopLocation < activationBound) {
                setTimeout(() => {
                    card.classList.add('show');
                }, index * 120);
            }
        });
    };

    window.addEventListener('scroll', revealProjectsOnScroll);
    revealProjectsOnScroll(); // Prompt initial system scan on document ready state

    // 5. Tracking scrolling milestones to refresh the active navigation button highlight status
    const targetSections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let activeSectionId = '';
        
        targetSections.forEach(section => {
            const sectionTopPos = section.offsetTop;
            if (pageYOffset >= (sectionTopPos - 220)) {
                activeSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(activeSectionId)) {
                link.classList.add('active');
            }
        });
    });
});
