// Animation d'apparition smooth (Intersection Observer)
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px" // Se déclenche un peu avant
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// On cible les éléments à animer
const itemsToAnimate = document.querySelectorAll('.skill-category, .project-item, .section-title-area, .content-text');

itemsToAnimate.forEach(item => {
    // État initial en CSS via le script pour ne pas casser le site si JS est désactivé
    item.style.opacity = "0";
    item.style.transform = "translateY(30px)";
    item.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    
    observer.observe(item);
});

// Ajout de la classe visible via le CSS
const style = document.createElement('style');
style.textContent = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

const menuBtn = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');
const menuIcon = document.getElementById('menu-icon');

menuBtn.addEventListener('click', () => {
    // 1. Ouvre ou ferme le menu
    navList.classList.toggle('active');

    // 2. Change l'icône entre "menu" et "close" (la croix)
    if (navList.classList.contains('active')) {
        menuIcon.textContent = 'close';
    } else {
        menuIcon.textContent = 'menu';
    }
});

// Ferme le menu quand on clique sur un lien (optionnel mais recommandé)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
        menuIcon.textContent = 'menu';
    });
});



const form = document.querySelector('form');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    
    fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        })
        .then(async (response) => {
            if (response.ok) {
                alert("Message envoyé avec succès !");
                form.reset();
            }
        })
        .catch(error => {
            console.log(error);
            alert("Une erreur est survenue.");
        }
    );
    
});