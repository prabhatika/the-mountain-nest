
/* =========================================
   THE MOUNTAIN NEST
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


/* =========================================
   2. ABOUT DROPDOWN
========================================= */

const aboutToggle = document.getElementById("aboutToggle");
const dropdownMenu = document.querySelector(".dropdown-menu");

if (aboutToggle && dropdownMenu) {

    aboutToggle.addEventListener("click", (event) => {

        event.preventDefault();

        const isOpen = dropdownMenu.classList.toggle("show");

        aboutToggle.setAttribute("aria-expanded", isOpen);

    });

}


/* =========================================
   3. CLOSE MENU AFTER NAVIGATION
========================================= */

document.querySelectorAll(".main-nav a").forEach(link => {

    link.addEventListener("click", () => {

        mainNav?.classList.remove("active");

        dropdownMenu?.classList.remove("show");

        menuToggle?.setAttribute("aria-expanded", "false");

        aboutToggle?.setAttribute("aria-expanded", "false");

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }

    });

});


/* =========================================
   4. CLOSE MENU WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", (event) => {

    if (
        mainNav &&
        menuToggle &&
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        mainNav.classList.remove("active");

        dropdownMenu?.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        aboutToggle?.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


/* =========================================
   5. TESTIMONIAL SLIDER
========================================= */

const testimonialTrack = document.getElementById("testimonialTrack");

const testimonialPrev = document.getElementById("testimonialPrev");

const testimonialNext = document.getElementById("testimonialNext");

if (
    testimonialTrack &&
    testimonialPrev &&
    testimonialNext
) {

    const testimonialCards = testimonialTrack.children;

    let currentTestimonial = 0;


    function getVisibleTestimonials() {

        if (window.innerWidth <= 600) {
            return 1;
        }

        if (window.innerWidth <= 900) {
            return 2;
        }

        return 3;

    }


    function updateTestimonialSlider() {

        const totalCards = testimonialCards.length;

        const visibleCards = getVisibleTestimonials();

        const maxIndex = Math.max(0, totalCards - visibleCards);

        currentTestimonial = Math.min(currentTestimonial, maxIndex);

        if (testimonialCards.length === 0) {
            return;
        }

        const cardWidth = testimonialCards[0].getBoundingClientRect().width;

        const trackStyle = window.getComputedStyle(testimonialTrack);

        const gap = parseFloat(trackStyle.columnGap) || 0;

        const moveDistance = (cardWidth + gap) * currentTestimonial;

        testimonialTrack.style.transform =
            `translateX(-${moveDistance}px)`;

        testimonialPrev.disabled = currentTestimonial === 0;

        testimonialNext.disabled = currentTestimonial >= maxIndex;

    }


    testimonialNext.addEventListener("click", () => {

        const maxIndex = Math.max(
            0,
            testimonialCards.length - getVisibleTestimonials()
        );

        if (currentTestimonial < maxIndex) {

            currentTestimonial++;

            updateTestimonialSlider();

        }

    });


    testimonialPrev.addEventListener("click", () => {

        if (currentTestimonial > 0) {

            currentTestimonial--;

            updateTestimonialSlider();

        }

    });


    window.addEventListener("resize", updateTestimonialSlider);

    updateTestimonialSlider();

}


/* =========================================
   6. CURRENT YEAR IN FOOTER
========================================= */

const copyrightYear = document.getElementById("copyrightYear");

if (copyrightYear) {

    copyrightYear.textContent = new Date().getFullYear();

}


/* =========================================
   END OF MAIN JAVASCRIPT
========================================= */
