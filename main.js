
// GOZZIE TECH - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            const expanded = navLinks.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", expanded);
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".reveal-element, .reveal"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show-element");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(element => {
            element.classList.add("reveal-element");
            observer.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("show-element");
        });
    }

    // WHATSAPP CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            const inputs = contactForm.querySelectorAll("input");
            const textarea = contactForm.querySelector("textarea");

            const name = inputs[0]?.value.trim() || "";
            const email = inputs[1]?.value.trim() || "";
            const subject = inputs[2]?.value.trim() || "";
            const message = textarea?.value.trim() || "";

            if (!name || !email || !message) {
                alert("Please complete your name, email and message.");
                return;
            }

            const whatsappNumber = "2348147744514";

            const text = `Hello GOZZIE TECH!

Name: ${name}
Email: ${email}
Subject: ${subject}
Message: ${message}`;

            const whatsappURL =
                "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(text);

            window.open(whatsappURL, "_blank");
        });
    }

    // AUTOMATIC FOOTER YEAR
    const yearElements = document.querySelectorAll("#year, .year");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });

});
