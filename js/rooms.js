/* =========================================
   THE MOUNTAIN NEST
   ROOM DETAILS PAGE JAVASCRIPT
========================================= */


document.addEventListener("DOMContentLoaded", function () {

    const roomDetailsContent =
        document.getElementById("roomDetailsContent");

    const roomNotFound =
        document.getElementById("roomNotFound");

    const roomHeroTitle =
        document.getElementById("roomHeroTitle");

    const roomHeroSubtitle =
        document.getElementById("roomHeroSubtitle");

    const breadcrumbRoomName =
        document.getElementById("breadcrumbRoomName");


    // Check whether the required HTML elements exist
    if (!roomDetailsContent || !roomNotFound) {
        return;
    }


    // Get room ID from URL
    const urlParams = new URLSearchParams(window.location.search);

    const roomId = urlParams.get("room");


    // Get selected room data
    const room = roomsData[roomId];


    // If room does not exist
    if (!room) {

        roomDetailsContent.hidden = true;
        roomNotFound.hidden = false;

        document.title = "Room Not Found | The Mountain Nest";

        return;
    }


    // Update page information
    document.title = room.name + " | The Mountain Nest";

    roomHeroTitle.textContent = room.name;

    roomHeroSubtitle.textContent = room.subtitle;

    breadcrumbRoomName.textContent = room.name;


    // Generate room gallery thumbnails
    function generateGallery() {

        return room.gallery.map(function (image, index) {

            return `
                <button
                    class="room-thumbnail ${index === 0 ? "active" : ""}"
                    type="button"
                    data-image="${image}"
                    aria-label="View room image ${index + 1}"
                    aria-pressed="${index === 0 ? "true" : "false"}">

                    <img
                        src="${image}"
                        alt="${room.name} - Image ${index + 1}"
                        loading="lazy">

                </button>
            `;

        }).join("");

    }


    // Generate room quick features
    function generateQuickFeatures() {

        const features = [
            {
                icon: "⌂",
                label: "Room Size",
                value: room.size
            },
            {
                icon: "▣",
                label: "Bed Type",
                value: room.bed
            },
            {
                icon: "♙",
                label: "Maximum Guests",
                value: room.guests
            },
            {
                icon: "✦",
                label: "Experience",
                value: "Comfort & Relaxation"
            }
        ];


        return features.map(function (feature) {

            return `
                <div class="room-quick-feature">

                    <span class="room-feature-icon">
                        ${feature.icon}
                    </span>

                    <div>
                        <strong>${feature.label}</strong>
                        <span>${feature.value}</span>
                    </div>

                </div>
            `;

        }).join("");

    }


    // Generate amenities
    function generateAmenities() {

        return room.amenities.map(function (amenity) {

            return `
                <div class="room-amenity">

                    <span class="room-amenity-icon">✦</span>

                    <span>${amenity}</span>

                </div>
            `;

        }).join("");

    }


    // Generate room policies
    function generatePolicies() {

        return room.policies.map(function (policy) {

            return `
                <div class="room-policy">

                    <strong>${policy.title}</strong>

                    <p>${policy.description}</p>

                </div>
            `;

        }).join("");

    }


    // Generate full room description
    function generateDescription() {

        return room.description.map(function (paragraph) {

            return `<p>${paragraph}</p>`;

        }).join("");

    }


    // Display room information
    function displayRoom() {

        roomDetailsContent.innerHTML = `

            <div class="room-details-layout">

                <!-- Room Gallery -->
                <div class="room-gallery">

                    <div class="room-main-image">

                        <img
                            id="roomMainImage"
                            src="${room.mainImage}"
                            alt="${room.name}"
                            fetchpriority="high">

                    </div>

                    <div class="room-thumbnail-gallery">
                        ${generateGallery()}
                    </div>

                </div>


                <!-- Room Information -->
                <div class="room-information">

                    <span class="section-eyebrow">
                        A COMFORTABLE MOUNTAIN ESCAPE
                    </span>

                    <h2>${room.name}</h2>

                    <p class="room-short-description">
                        ${room.shortDescription}
                    </p>


                    <!-- Quick Features -->
                    <div class="room-quick-features">
                        ${generateQuickFeatures()}
                    </div>


                    <!-- Room Price -->
                    <div class="room-price">

                        <span class="room-price-label">
                            Starting From
                        </span>

                        <span class="room-price-amount">
                            ₹${room.price.toLocaleString("en-IN")}
                        </span>

                        <span class="room-price-period">
                            / ${room.period}
                        </span>

                    </div>


                    <!-- Booking Button -->
                    <a
                        href="booking.html?room=${encodeURIComponent(room.id)}"
                        class="room-booking-button">

                        Book This Room

                    </a>

                </div>

            </div>


            <!-- Full Description -->
            <div class="room-description-section">

                <h3>About This Room</h3>

                ${generateDescription()}

            </div>


            <!-- Amenities -->
            <div class="room-amenities-section">

                <h3>Room Amenities</h3>

                <div class="room-amenities-grid">
                    ${generateAmenities()}
                </div>

            </div>


            <!-- Policies -->
            <div class="room-policies-section">

                <h3>Room Information & Policies</h3>

                <div class="room-policies-list">
                    ${generatePolicies()}
                </div>

            </div>

        `;


        // Activate gallery thumbnail functionality
        setupGallery();

    }


    // Gallery image switching
    function setupGallery() {

        const mainImage =
            document.getElementById("roomMainImage");

        const thumbnails =
            document.querySelectorAll(".room-thumbnail");


        thumbnails.forEach(function (thumbnail) {

            thumbnail.addEventListener("click", function () {

                const selectedImage =
                    this.getAttribute("data-image");

                mainImage.src = selectedImage;

                mainImage.alt = room.name;

                thumbnails.forEach(function (item) {

                    item.classList.remove("active");

                    item.setAttribute("aria-pressed", "false");

                });


                this.classList.add("active");

                this.setAttribute("aria-pressed", "true");

            });

        });

    }


    // Display selected room
    displayRoom();

});