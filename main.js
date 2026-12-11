

// ===================================
// GOZZIE TECH - MAIN JAVASCRIPT
// ===================================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const expanded = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", expanded);

        menuToggle.innerHTML = expanded
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// SCROLL ANIMATIONS

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-element");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(
    ".section-heading, .skill-card, .project-card, .about-content"
).forEach(element => {
    element.classList.add("reveal-element");
    observer.observe(element);
});

// WHATSAPP CONTACT FORM

const contactForm = document.getElementById("contactForm");

// Replace with your correct WhatsApp number.
const whatsappNumber = "2348147744514";

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const inputs = contactForm.querySelectorAll("input");

        const name = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const subject = inputs[2].value.trim();
        const message = contactForm.querySelector("textarea").value.trim();

        if (!name || !email || !subject || !message) {
            alert("Please complete all fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        const whatsappMessage = `Hello GOZZIE TECH!

My Name: ${name}
My Email: ${email}
Subject: ${subject}

Message:
${message}

I contacted you through your website.`;

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");
    });
}

// AUTOMATIC COPYRIGHT YEAR

const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        "© " + new Date().getFullYear() +
        " GOZZIE-TECH. All Rights Reserved.";
}
