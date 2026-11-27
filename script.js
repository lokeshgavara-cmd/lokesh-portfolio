
// Dynamic footer year
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// Mobile Navigation
const menu = document.getElementById("menu");
const navlinks = document.getElementById("navlinks");

menu.addEventListener("click", () => {

    navlinks.classList.toggle("open");

    const isOpen = navlinks.classList.contains("open");

    menu.setAttribute("aria-expanded", isOpen);

});


// Close navigation after clicking a link
const navItems = document.querySelectorAll(".navlinks a");

navItems.forEach((item) => {

    item.addEventListener("click", () => {

        navlinks.classList.remove("open");

        menu.setAttribute("aria-expanded", "false");

    });

});


// Scroll Reveal Animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


// Select all reveal elements
const revealElements = document.querySelectorAll(".reveal");

revealElements.forEach((element) => {

    observer.observe(element);

});
