/* =========================
   Mobile Navigation
   ========================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
});


/* =========================
   Smooth Scrolling
   ========================= */

const navigationLinks = document.querySelectorAll(
    '#nav-links a[href^="#"]'
);

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

        // Close mobile menu
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* =========================
   Project Filtering
   ========================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projects =
    document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const category =
            this.getAttribute("data-filter");

        // Update active button
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        // Filter projects
        projects.forEach(function (project) {

            const projectCategory =
                project.getAttribute("data-category");

            if (
                category === "all" ||
                projectCategory === category
            ) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }

        });
    });
});


/* =========================
   Project Interaction
   ========================= */

const projectCards =
    document.querySelectorAll(".project-card");

projectCards.forEach(function (card) {

    card.addEventListener("click", function () {

        console.log(
            "Selected project:",
            card.querySelector("h3").textContent
        );

    });
});


/* =========================
   Contact Form Validation
   ========================= */

const contactForm =
    document.getElementById("contact-form");

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const messageInput =
    document.getElementById("message");

const nameError =
    document.getElementById("name-error");

const emailError =
    document.getElementById("email-error");

const messageError =
    document.getElementById("message-error");

const formSuccess =
    document.getElementById("form-success");


/* Name Validation */

nameInput.addEventListener("input", function () {

    if (nameInput.value.trim() === "") {

        nameError.textContent =
            "Please enter your name.";

    } else {

        nameError.textContent = "";
    }
});


/* Email Validation */

emailInput.addEventListener("input", function () {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {

        emailError.textContent =
            "Please enter your email.";

    } else if (!emailPattern.test(emailInput.value)) {

        emailError.textContent =
            "Please enter a valid email address.";

    } else {

        emailError.textContent = "";
    }
});


/* Message Validation */

messageInput.addEventListener("input", function () {

    if (messageInput.value.trim() === "") {

        messageError.textContent =
            "Please enter a message.";

    } else {

        messageError.textContent = "";
    }
});


/* Form Submission */

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let isValid = true;


    // Validate name
    if (nameInput.value.trim() === "") {

        nameError.textContent =
            "Please enter your name.";

        isValid = false;

    } else {

        nameError.textContent = "";
    }


    // Validate email
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {

        emailError.textContent =
            "Please enter your email.";

        isValid = false;

    } else if (!emailPattern.test(emailInput.value)) {

        emailError.textContent =
            "Please enter a valid email address.";

        isValid = false;

    } else {

        emailError.textContent = "";
    }


    // Validate message
    if (messageInput.value.trim() === "") {

        messageError.textContent =
            "Please enter a message.";

        isValid = false;

    } else {

        messageError.textContent = "";
    }


    // Successful submission
    if (isValid) {

        formSuccess.textContent =
            "Thank you! Your message has been submitted.";

        contactForm.reset();

        console.log("Form submitted successfully.");

    } else {

        formSuccess.textContent = "";
    }

});