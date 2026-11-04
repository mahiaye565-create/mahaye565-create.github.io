
// ==================================
// 1. MOBILE NAVIGATION
// ==================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function() {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", function() {
            navLinks.classList.remove("active");
        });
    });
}

// ==================================
// 2. ACTIVE NAVIGATION LINK
// ==================================

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage ||
        (currentPage === "" && linkPage === "index.html")) {
        link.classList.add("active");
    }

});

// ==================================
// 3. DARK AND LIGHT MODE
// ==================================

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
}

function updateThemeIcon() {
    if (themeBtn) {
        themeBtn.innerHTML = document.body.classList.contains("light")
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
    }
}

updateThemeIcon();

if (themeBtn) {

    themeBtn.addEventListener("click", function() {

        document.body.classList.toggle("light");

        const theme = document.body.classList.contains("light")
            ? "light"
            : "dark";

        localStorage.setItem("theme", theme);

        updateThemeIcon();

    });
}

// ==================================
// 4. TYPING ANIMATION
// ==================================

const typingElement = document.getElementById("typing");

if (typingElement) {

    const words = [
        "Web Developer",
        "Programmer",
        "Computer Science Student",
        "Software Developer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const word = words[wordIndex];

        charIndex += deleting ? -1 : 1;

        typingElement.textContent =
            word.substring(0, charIndex);

        let speed = deleting ? 60 : 100;

        if (!deleting && charIndex === word.length) {
            deleting = true;
            speed = 1500;
        }

        else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 500;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}

// ==================================
// 5. CONTACT FORM
// ==================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const receiver = "your-email@gmail.com";

        if (!name || !email || !subject || !message) {
            alert("Please fill in all fields.");
            return;
        }

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage: " + message
        );

        const mailURL =
            "mailto:" + receiver +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + body;

        window.location.href = mailURL;

    });
}
