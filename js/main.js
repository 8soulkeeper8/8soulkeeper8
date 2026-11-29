
document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       1. LANGUAGE SYSTEM
    ======================================== */

    const languageButton = document.getElementById("languageSwitch");

    const defaultLanguage = "ru";

    const savedLanguage = localStorage.getItem("soulkeeper-language");

    let currentLanguage =
        savedLanguage === "en" || savedLanguage === "ru"
            ? savedLanguage
            : defaultLanguage;


    /* ========================================
       2. CHANGE LANGUAGE
    ======================================== */

    function changeLanguage(language, animate = false) {

        if (typeof translations === "undefined") {
            console.error("translations.js not loaded!");
            return;
        }

        if (!translations[language]) {
            console.error("Language not found:", language);
            return;
        }

        // Update language

        currentLanguage = language;

        localStorage.setItem("soulkeeper-language", language);

        document.documentElement.lang = language;


        // Translate elements

        const elements = document.querySelectorAll("[data-i18n]");

        elements.forEach(element => {

            const key = element.getAttribute("data-i18n");

            const value = key.split(".").reduce(
                (obj, part) => obj?.[part],
                translations[language]
            );

            if (value !== undefined && value !== null) {
                element.innerHTML = value;
            }

        });


        // Update language button

        if (languageButton) {

            languageButton.textContent = language.toUpperCase();

            languageButton.setAttribute(
                "aria-label",
                language === "ru"
                    ? "Switch to English"
                    : "Switch to Russian"
            );

        }


        // Animate only Hero title and description

        if (
            animate &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {

            const animatedElements = document.querySelectorAll(
                '[data-i18n="hero.title"], [data-i18n="hero.description"]'
            );

            animatedElements.forEach(element => {

                element.classList.remove("language-animate");

                // Restart animation once

                void element.offsetWidth;

                element.classList.add("language-animate");

            });

        }

    }


    /* ========================================
       3. INITIAL LANGUAGE
    ======================================== */

    // No animation during initial loading

    changeLanguage(currentLanguage, false);


    /* ========================================
       4. LANGUAGE BUTTON
    ======================================== */

    if (languageButton) {

        languageButton.addEventListener("click", () => {

            const nextLanguage =
                currentLanguage === "ru" ? "en" : "ru";

            changeLanguage(nextLanguage, true);

        });

    } else {

        console.error("Language button not found!");

    }

    /* ========================================
       5. MOBILE MENU
    ======================================== */

    const menuToggle = document.getElementById("menuToggle");

    const navigation = document.getElementById("navigation");


    // Close mobile menu

    function closeMenu() {

        navigation?.classList.remove("active");

        menuToggle?.classList.remove("active");

        menuToggle?.setAttribute("aria-expanded", "false");

        document.body.classList.remove("menu-open");

    }


    // Toggle mobile menu

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            document.body.classList.toggle("menu-open", isOpen);

        });


        // Close after clicking navigation link

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Close with Escape

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        // Close when switching to desktop

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    /* ========================================
       6. CURRENT YEAR
    ======================================== */

    const year = document.getElementById("currentYear");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    /* ========================================
       7. SCROLL REVEAL ANIMATION
    ======================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .project-card, .service-card, .about-main, .about-details, .contact-content"
    );


    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (
        prefersReducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(element => {

            element.classList.add("is-visible");

        });

    } else {

        const revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }

        );


        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    }


    /* ========================================
       END OF SOULKEEPER.DEV MAIN.JS
    ======================================== */

});
