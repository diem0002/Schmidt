import { artworks } from './data/artworks.js';
import { translations } from './utils/language.js';
import './style.css';

// STATE
let currentLang = 'es'; // Start with Spanish or English based on preference, user said "web in english", maybe default EN? User said "explanation in spanish, web in english". Let's default to EN? Or ES? I'll stick to ES default but easy switch. Actually, user said "la que tiene q estar en ingles es la web", so default 'en'.
// Update: Making default 'en' based on user request "la que tiene q estar en ingles es la web".
currentLang = 'en';

const PHONE_NUMBER = '61423773410'; // Matias Schmidt

// DOM ELEMENTS
const app = document.getElementById('app');
const galleryGrid = document.getElementById('gallery-grid');
const langToggle = document.getElementById('lang-toggle');

// LIGHTBOX ELEMENTS
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

// INIT
function init() {
    render();
    updateStaticText();
    setupLightbox();
}

// RENDER GALLERY
function render() {
    galleryGrid.innerHTML = '';

    artworks.forEach(art => {
        const card = document.createElement('div');
        card.classList.add('art-card');

        // Description based on lang
        const description = art.description[currentLang];

        // Button Logic
        let actionButton = '';
        const t = translations[currentLang];

        if (art.sold) {
            actionButton = `<span class="sold-badge">${t.sold}</span>`;
        } else {
            const message = generateWhatsAppMessage(art);
            const waLink = `https://wa.me/${PHONE_NUMBER}?text=${message}`;
            actionButton = `<a href="${waLink}" target="_blank" class="buy-btn">${t.contactBtn}</a>`;
        }

        // Image logic
        const trueImagePath = `./images/${art.image.split('/').pop()}`; // relative path for GitHub Pages compatibility

        card.innerHTML = `
      <div class="image-container" onclick="openLightbox('${trueImagePath}')" style="cursor: pointer;">
        <img src="${trueImagePath}" alt="${art.title}" class="art-image" onerror="this.src='https://placehold.co/600x600/111/FFF?text=ART'">
      </div>
      <div class="card-details">
        <h2 class="art-title">${art.title}</h2>
        <p class="art-desc">${description}</p>
        <div class="card-footer ${art.sold ? 'is-sold' : ''}">
          <span class="art-price">$${art.price}</span>
          ${actionButton}
        </div>
      </div>
    `;

        galleryGrid.appendChild(card);
    });
}

// LIGHTBOX LOGIC
function setupLightbox() {
    // Close on button click
    lightboxClose.addEventListener('click', closeLightbox);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });

    // Expose open function to window so onclick works
    window.openLightbox = (src) => {
        lightboxImg.src = src;
        lightbox.classList.add('active');
    };
}

function closeLightbox() {
    lightbox.classList.remove('active');
    setTimeout(() => {
        lightboxImg.src = ''; // Clear source after fade out
    }, 300);
}

// GENERATE MESSAGE
function generateWhatsAppMessage(art) {
    if (currentLang === 'es') {
        return `Hola, me interesa el cuadro '${art.title}' (ID: ${art.id}). ¿Aún está disponible?`;
    } else {
        return `Hello, I'm interested in the artwork '${art.title}' (ID: ${art.id}). Is it still available?`;
    }
}

// UPDATE STATIC TEXT
function updateStaticText() {
    const t = translations[currentLang];

    document.getElementById('header-title').textContent = t.headerTitle;
    document.getElementById('header-subtitle').textContent = t.headerSubtitle;
    document.getElementById('footer-text').textContent = t.footer;
    document.getElementById('lang-toggle').textContent = t.langSwitch;
    document.documentElement.lang = currentLang;
}

// EVENTS
langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    render();
    updateStaticText();
});

// START
init();
