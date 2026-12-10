
/* =========================================
   THE MOUNTAIN NEST
   GALLERY PAGE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       01. SELECT ELEMENTS
    ====================================== */

    const galleryGrid = document.getElementById("galleryGrid");

    const galleryItems = Array.from(
        document.querySelectorAll(".gallery-item")
    );

    const filterButtons = document.querySelectorAll(".gallery-filter");

    const lightbox = document.getElementById("galleryLightbox");

    const lightboxImage = document.getElementById("lightboxImage");

    const lightboxTitle = document.getElementById("lightboxTitle");

    const lightboxCategory = document.getElementById("lightboxCategory");

    const lightboxCounter = document.getElementById("lightboxCounter");

    const lightboxClose = document.getElementById("lightboxClose");

    const lightboxPrev = document.getElementById("lightboxPrev");

    const lightboxNext = document.getElementById("lightboxNext");


    /* =====================================
       02. GALLERY IMAGE DATA
    ====================================== */

    const galleryImages = galleryItems.map(function (item) {

        const imageButton = item.querySelector(".gallery-image-button");

        const image = imageButton.querySelector("img");

        const title = item.querySelector(".gallery-image-title");

        const category = item.querySelector(".gallery-image-category");

        return {
            element: item,
            button: imageButton,
            image: image,
            src: image.getAttribute("src"),
            alt: image.getAttribute("alt"),
            title: title ? title.textContent.trim() : "",
            category: category ? category.textContent.trim() : "",
            filterCategory: item.dataset.category
        };

    });


    /* =====================================
       03. STATE VARIABLES
    ====================================== */

    let activeFilter = "all";

    let visibleImages = [];

    let currentImageIndex = 0;

    let previousFocusedElement = null;

    let lastFocusedElement = null;

    let touchStartX = 0;

    let touchEndX = 0;


    /* =====================================
       04. GET VISIBLE IMAGES
    ====================================== */

    function updateVisibleImages() {

        visibleImages = galleryImages.filter(function (image) {

            return (
                activeFilter === "all" ||
                image.filterCategory === activeFilter
            );

        });

    }


    /* =====================================
       05. CATEGORY FILTER
    ====================================== */

    function filterGallery(category) {

        activeFilter = category;

        galleryItems.forEach(function (item) {

            const itemCategory = item.dataset.category;

            if (
                category === "all" ||
                itemCategory === category
            ) {

                item.classList.remove("hidden");

            } else {

                item.classList.add("hidden");

            }

        });

        updateVisibleImages();

    }


    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (filterButton) {

                filterButton.classList.remove("active");

                filterButton.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });


            button.classList.add("active");

            button.setAttribute(
                "aria-pressed",
                "true"
            );


            filterGallery(selectedCategory);

        });

    });


    /* =====================================
       06. UPDATE LIGHTBOX CONTENT
    ====================================== */

    function updateLightbox() {

        if (!visibleImages.length) {
            return;
        }

        const selectedImage = visibleImages[currentImageIndex];

        lightboxImage.src = selectedImage.src;

        lightboxImage.alt = selectedImage.alt;

        lightboxTitle.textContent = selectedImage.title;

        lightboxCategory.textContent = selectedImage.category;

        lightboxCounter.textContent =
            (currentImageIndex + 1) +
            " / " +
            visibleImages.length;


        // Hide navigation arrows when only one image exists.

        const showNavigation = visibleImages.length > 1;

        lightboxPrev.hidden = !showNavigation;

        lightboxNext.hidden = !showNavigation;

    }


    /* =====================================
       07. OPEN LIGHTBOX
    ====================================== */

    function openLightbox(index) {

        if (!visibleImages.length) {
            return;
        }

        currentImageIndex = index;

        previousFocusedElement = document.activeElement;

        lastFocusedElement = visibleImages[index].button;

        updateLightbox();

        lightbox.hidden = false;

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        lightboxClose.focus();

    }


    /* =====================================
       08. CLOSE LIGHTBOX
    ====================================== */

    function closeLightbox() {

        if (lightbox.hidden) {
            return;
        }

        lightbox.hidden = true;

        lightbox.setAttribute("aria-hidden", "true");

        lightboxImage.src = "";

        document.body.style.overflow = "";

        if (
            previousFocusedElement &&
            document.contains(previousFocusedElement)
        ) {

            previousFocusedElement.focus();

        } else if (
            lastFocusedElement &&
            document.contains(lastFocusedElement)
        ) {

            lastFocusedElement.focus();

        }

    }


    /* =====================================
       09. NEXT IMAGE
    ====================================== */

    function showNextImage() {

        if (visibleImages.length <= 1) {
            return;
        }

        currentImageIndex++;

        if (currentImageIndex >= visibleImages.length) {

            currentImageIndex = 0;

        }

        updateLightbox();

    }


    /* =====================================
       10. PREVIOUS IMAGE
    ====================================== */

    function showPreviousImage() {

        if (visibleImages.length <= 1) {
            return;
        }

        currentImageIndex--;

        if (currentImageIndex < 0) {

            currentImageIndex = visibleImages.length - 1;

        }

        updateLightbox();

    }


    /* =====================================
       11. GALLERY IMAGE CLICK
    ====================================== */

    galleryItems.forEach(function (item) {

        const imageButton = item.querySelector(
            ".gallery-image-button"
        );

        imageButton.addEventListener("click", function () {

            const clickedIndex = visibleImages.findIndex(
                function (image) {
                    return image.element === item;
                }
            );

            if (clickedIndex !== -1) {

                openLightbox(clickedIndex);

            }

        });

    });


    /* =====================================
       12. LIGHTBOX BUTTON EVENTS
    ====================================== */

    lightboxClose.addEventListener(
        "click",
        closeLightbox
    );


    lightboxNext.addEventListener(
        "click",
        showNextImage
    );


    lightboxPrev.addEventListener(
        "click",
        showPreviousImage
    );


    // Close lightbox by clicking outside the image.

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    /* =====================================
       13. KEYBOARD NAVIGATION
    ====================================== */

    document.addEventListener("keydown", function (event) {

        if (lightbox.hidden) {
            return;
        }

        switch (event.key) {

            case "Escape":

                closeLightbox();

                break;


            case "ArrowRight":

                event.preventDefault();

                showNextImage();

                break;


            case "ArrowLeft":

                event.preventDefault();

                showPreviousImage();

                break;

        }

    });


    /* =====================================
       14. TOUCH / SWIPE NAVIGATION
    ====================================== */

    lightboxImage.addEventListener("touchstart", function (event) {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });


    lightboxImage.addEventListener("touchend", function (event) {

        touchEndX = event.changedTouches[0].screenX;

        const swipeDistance = touchEndX - touchStartX;

        const minimumSwipeDistance = 50;

        if (swipeDistance < -minimumSwipeDistance) {

            showNextImage();

        } else if (swipeDistance > minimumSwipeDistance) {

            showPreviousImage();

        }

    }, { passive: true });


    /* =====================================
       15. INITIALIZE GALLERY
    ====================================== */

    updateVisibleImages();

    filterGallery("all");


    console.log("The Mountain Nest Gallery Loaded Successfully.");

});
