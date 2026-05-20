// Navigation mobile
const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');
    
    // Toggle Nav
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        
        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
        
        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

// Smooth scrolling pour les liens d'ancrage
const smoothScroll = () => {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Fermer le menu mobile si ouvert
                const nav = document.querySelector('.nav-links');
                if (nav.classList.contains('nav-active')) {
                    document.querySelector('.burger').click();
                }
            }
        });
    });
}

// Animation au défilement
const scrollAnimation = () => {
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        const triggerBottom = window.innerHeight * 0.8;
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            
            if (sectionTop < triggerBottom) {
                section.classList.add('show');
            }
        });
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    navSlide();
    smoothScroll();
    scrollAnimation();
    
    // Ajouter la classe CSS pour l'animation au défilement
    const style = document.createElement('style');
    style.textContent = `
        section {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        section.show {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});

// Gestion du téléchargement du CV
document.addEventListener('DOMContentLoaded', () => {
    const downloadButton = document.querySelector('a[download="CV_Arthur_Sainsard.pdf"]');
    
    if (downloadButton) {
        downloadButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Rediriger vers LinkedIn si le téléchargement ne fonctionne pas
            setTimeout(() => {
                alert("Si le téléchargement ne démarre pas automatiquement, veuillez me contacter directement pour obtenir mon CV.");
            }, 3000);
            
            // Tenter le téléchargement
            window.location.href = this.href;
        });
    }
});
