
// SITE — NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
});

// Close menu after selecting a section

const navLinks = document.querySelectorAll(".site-nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        siteNav.classList.remove("open");
    });
});

console.log("SITE — Speak It To Existence.");
