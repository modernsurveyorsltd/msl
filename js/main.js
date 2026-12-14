/* =========================================
   MODERN SURVEYORS LTD.
   MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       1. PROJECT CATEGORY FILTER
    ===================================== */

    const projectFilter = document.getElementById("projectFilter");

    if (projectFilter) {

        const filterButtons = projectFilter.querySelectorAll(".filter-btn");
        const projectCards = document.querySelectorAll(".portfolio-card");

        filterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                // Update active button
                filterButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });

                this.classList.add("active");

                // Selected category
                const selectedFilter = this.dataset.filter;

                // Filter projects
                projectCards.forEach(function (card) {

                    const category = card.dataset.category;

                    if (
                        selectedFilter === "all" ||
                        selectedFilter === category
                    ) {
                        card.classList.remove("hidden");
                    } else {
                        card.classList.add("hidden");
                    }

                });

            });

        });

    }


    /* =====================================
       2. CONTACT FORM - WHATSAPP
    ===================================== */

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        const formStatus = document.getElementById("contactFormStatus");

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Read form values
            const name = document.getElementById("contactName").value.trim();

            const email = document.getElementById("contactEmail").value.trim();

            const phone = document.getElementById("contactPhone").value.trim();

            const subject = document.getElementById("contactSubject").value.trim();

            const message = document.getElementById("contactMessage").value.trim();


            // Clear previous status
            if (formStatus) {
                formStatus.textContent = "";
                formStatus.style.color = "";
            }


            // Required field validation
            if (!name || !email || !subject || !message) {

                if (formStatus) {
                    formStatus.textContent =
                        "Please fill in all required fields.";

                    formStatus.style.color = "#dc2626";
                }

                return;

            }


            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                if (formStatus) {
                    formStatus.textContent =
                        "Please enter a valid email address.";

                    formStatus.style.color = "#dc2626";
                }

                return;

            }


            // Minimum message length
            if (message.length < 10) {

                if (formStatus) {
                    formStatus.textContent =
                        "Please write a message with at least 10 characters.";

                    formStatus.style.color = "#dc2626";
                }

                return;

            }


            // Prepare WhatsApp message
            const whatsappMessage =
`Hello Modern Surveyors LTD.,
I would like to make an inquiry.

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Subject: ${subject}

Message: 
${message}

Thank you.`;


            // Official WhatsApp number
            const whatsappNumber = "8801713332404";


            // Generate WhatsApp URL
            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


            // Open WhatsApp
            const whatsappWindow = window.open(
                whatsappURL,
                "_blank"
            );


            // Popup blocked handling
            if (!whatsappWindow) {

                if (formStatus) {
                    formStatus.textContent =
                        "WhatsApp could not be opened. Please allow pop-ups and try again.";

                    formStatus.style.color = "#dc2626";
                }

                return;

            }


            // Success guidance
            if (formStatus) {
                formStatus.textContent =
                    "WhatsApp opened with your message. Please press Send to complete your inquiry.";

                formStatus.style.color = "#16865b";
            }

        });

    }


    /* =====================================
       3. HOME HERO IMAGE SLIDER
    ===================================== */

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");

    if (slides.length && dots.length) {

        let currentSlide = 0;
        let sliderInterval;

        function showSlide(index) {

            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === index);
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === index);
            });

            currentSlide = index;

        }


        function nextSlide() {

            const next = (currentSlide + 1) % slides.length;

            showSlide(next);

        }


        function startSlider() {

            clearInterval(sliderInterval);

            sliderInterval = setInterval(nextSlide, 5000);

        }


        dots.forEach((dot, index) => {

            dot.addEventListener("click", function () {

                showSlide(index);

                startSlider();

            });

        });


        showSlide(0);

        startSlider();

    }

});

/* =====================================
   HASH FILTER (e.g. projects.html#marine, clients.html#banking)
===================================== */
window.addEventListener("load", function () {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (!hash) return;
    const btn = document.querySelector(
        '.filter-btn[data-filter="' + hash + '"], .client-filter-btn[data-filter="' + hash + '"]'
    );
    if (btn) btn.click();
});

