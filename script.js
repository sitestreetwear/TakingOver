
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


// SITE — SMOOTH SCROLL
// Animate anchor links instead of jumping straight to the target

function smoothScrollTo(targetY, duration = 1200) {
    const startY = window.scrollY;
    const distance = targetY - startY;

    if (Math.abs(distance) < 1) return;

    let startTime = null;

    function easeInOutCubic(t) {
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp) {
        if (!startTime) startTime = timestamp;

        const progress = Math.min((timestamp - startTime) / duration, 1);

        window.scrollTo(0, startY + distance * easeInOutCubic(progress));

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(link => {
    link.addEventListener("click", event => {
        const target = document.querySelector(link.getAttribute("href"));

        if (!target) return;

        event.preventDefault();

        smoothScrollTo(target.getBoundingClientRect().top + window.scrollY);
    });
});
