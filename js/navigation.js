const nav = document.querySelector(".nav-links-container");
const navToggle = document.querySelector(".mobile-nav-toggle");

navToggle.addEventListener("click", () => {
    const visibility = nav.getAttribute("data-visible");

    if (visibility === "false") {
        nav.setAttribute("data-visible", "true");
        navToggle.setAttribute("aria-expanded", "true");
        navToggle.style.backgroundImage = "url('./assets/shared/icon-close.svg')";
    } else {
        nav.setAttribute("data-visible", "false");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.style.backgroundImage = "url('./assets/shared/icon-hamburger.svg')";
    }
});

// Fecha o menu automaticamente se a tela for redimensionada para desktop
window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
        nav.setAttribute("data-visible", "false");
        navToggle.style.backgroundImage = "url('./assets/shared/icon-hamburger.svg')";
    }
});