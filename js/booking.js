
/* =========================================
   THE MOUNTAIN NEST
   BOOKING PAGE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       01. ROOM DATA
    ====================================== */

    const roomData = window.roomsData || {};

    const roomSelect = document.getElementById("roomSelect");

    const selectedRoomInfo = document.getElementById("selectedRoomInfo");

    const selectedRoomImage = document.getElementById("selectedRoomImage");

    const selectedRoomName = document.getElementById("selectedRoomName");

    const selectedRoomDescription = document.getElementById("selectedRoomDescription");

    const selectedRoomPrice = document.getElementById("selectedRoomPrice");


    /* =====================================
       02. BOOKED DATE DATA
    ====================================== */

    /*
       IMPORTANT:

       This is currently an empty demo data source.

       Later, the backend will provide booked dates
       for each room.

       Date format: YYYY-MM-DD

       Example:
       "mountain-view": [
           "2026-12-15",
           "2026-12-16"
       ]

       Do not treat this empty demo data as
       real room availability.
    */

    const bookedDates = {

        "mountain-view": [],

        "family": [],

        "deluxe": []

    };


    /* =====================================
       03. SELECT DOM ELEMENTS
    ====================================== */

    const bookingForm = document.getElementById("bookingForm");

    const calendarDays = document.getElementById("calendarDays");

    const calendarMonthYear = document.getElementById("calendarMonthYear");

    const calendarPrev = document.getElementById("calendarPrev");

    const calendarNext = document.getElementById("calendarNext");

    const calendarHelpText = document.getElementById("calendarHelpText");

    const checkInDisplay = document.getElementById("checkInDisplay");

    const checkOutDisplay = document.getElementById("checkOutDisplay");

    const dateError = document.getElementById("dateError");

    const guestCount = document.getElementById("guestCount");

    const bookingConfirmation = document.getElementById("bookingConfirmation");

    const confirmationDetails = document.getElementById("confirmationDetails");

    const newBookingButton = document.getElementById("newBookingButton");


    /* =====================================
       04. SUMMARY ELEMENTS
    ====================================== */

    const summaryRoom = document.getElementById("summaryRoom");

    const summaryCheckIn = document.getElementById("summaryCheckIn");

    const summaryCheckOut = document.getElementById("summaryCheckOut");

    const summaryNights = document.getElementById("summaryNights");

    const summaryGuests = document.getElementById("summaryGuests");

    const summaryPricePerNight = document.getElementById("summaryPricePerNight");

    const summaryTotal = document.getElementById("summaryTotal");

    const summaryRoomPreview = document.getElementById("summaryRoomPreview");


    /* =====================================
       05. FORM ERROR ELEMENTS
    ====================================== */

    const guestName = document.getElementById("guestName");

    const guestEmail = document.getElementById("guestEmail");

    const guestPhone = document.getElementById("guestPhone");

    const specialRequest = document.getElementById("specialRequest");


    /* =====================================
       06. STATE VARIABLES
    ====================================== */

    let selectedRoomId = "";

    let selectedRoom = null;

    let checkInDate = null;

    let checkOutDate = null;

    let calendarDate = new Date();

    calendarDate = new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth(),
        1
    );


    /* =====================================
       07. HELPER FUNCTIONS
    ====================================== */

    function formatDate(date) {

        if (!date) {
            return "—";
        }

        return date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });

    }


    function toDateKey(date) {

        const year = date.getFullYear();

        const month = String(date.getMonth() + 1).padStart(2, "0");

        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    function parseDateKey(dateString) {

        const parts = dateString.split("-").map(Number);

        return new Date(
            parts[0],
            parts[1] - 1,
            parts[2]
        );

    }


    function startOfDay(date) {

        return new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
        );

    }


    function formatCurrency(amount) {

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount);

    }


    function getRoomPrice(room) {

        return Number(room?.price || 0);

    }


    function getRoomImage(room) {

        return (
            room?.image ||
            room?.mainImage ||
            "image/02_Homestay_Exterior.jpg"
        );

    }


    function getRoomName(room) {

        return room?.name || room?.title || "Selected Room";

    }


    function getRoomDescription(room) {

        return room?.description || "Enjoy a comfortable stay at The Mountain Nest.";

    }


    function getRoomGuestLimit(room) {

        return Number(
            room?.maxGuests ||
            room?.guests ||
            room?.capacity ||
            6
        );

    }


    function getBookedDatesForRoom() {

        if (!selectedRoomId) {
            return [];
        }

        return bookedDates[selectedRoomId] || [];

    }


    function isBooked(date) {

        const dateKey = toDateKey(date);

        return getBookedDatesForRoom().includes(dateKey);

    }


    function getNights() {

        if (!checkInDate || !checkOutDate) {
            return 0;
        }

        const difference =
            checkOutDate.getTime() - checkInDate.getTime();

        return Math.round(
            difference / (1000 * 60 * 60 * 24)
        );

    }


    /* =====================================
       08. POPULATE ROOM OPTIONS
    ====================================== */

    function populateRooms() {

        Object.entries(roomData).forEach(function ([roomId, room]) {

            const option = document.createElement("option");

            option.value = roomId;

            option.textContent =
                `${getRoomName(room)} — ${formatCurrency(getRoomPrice(room))} / night`;

            roomSelect.appendChild(option);

        });


        // Support room selection from URL.

        const urlParams = new URLSearchParams(window.location.search);

        const requestedRoom = urlParams.get("room");

        if (requestedRoom && roomData[requestedRoom]) {

            roomSelect.value = requestedRoom;

            selectRoom(requestedRoom);

        }

    }


    /* =====================================
       09. SELECT ROOM
    ====================================== */

    function selectRoom(roomId) {

        selectedRoomId = roomId;

        selectedRoom = roomData[roomId] || null;


        if (!selectedRoom) {

            selectedRoomInfo.hidden = true;

            selectedRoom = null;

            checkInDate = null;

            checkOutDate = null;

            updateCalendar();

            updateDateDisplays();

            updateSummary();

            return;

        }


        selectedRoomInfo.hidden = false;

        selectedRoomImage.src = getRoomImage(selectedRoom);

        selectedRoomImage.alt = getRoomName(selectedRoom);

        selectedRoomName.textContent = getRoomName(selectedRoom);

        selectedRoomDescription.textContent = getRoomDescription(selectedRoom);

        selectedRoomPrice.textContent =
            `${formatCurrency(getRoomPrice(selectedRoom))} per night`;


        // Clear previous date selections when room changes.

        checkInDate = null;

        checkOutDate = null;


        // Update calendar and summary.

        updateCalendar();

        updateDateDisplays();

        updateSummary();

    }


    roomSelect.addEventListener("change", function () {

        selectRoom(this.value);

        clearError("roomError");

    });


    /* =====================================
       10. DATE VALIDATION
    ====================================== */

    function hasBookedDateInRange(startDate, endDate) {

        const booked = getBookedDatesForRoom();

        const current = new Date(
            startDate.getFullYear(),
            startDate.getMonth(),
            startDate.getDate()
        );


        // Checkout date is not included in the stay.

        while (current < endDate) {

            if (booked.includes(toDateKey(current))) {

                return true;

            }

            current.setDate(current.getDate() + 1);

        }

        return false;

    }


    /* =====================================
       11. SELECT CALENDAR DATE
    ====================================== */

    function selectDate(date) {

        if (!selectedRoom) {

            calendarHelpText.textContent =
                "Please select a room before choosing your dates.";

            return;

        }


        if (startOfDay(date) < startOfDay(new Date())) {
            return;
        }


        if (isBooked(date)) {

            calendarHelpText.textContent =
                "This date is already booked. Please choose another date.";

            return;

        }


        if (!checkInDate || checkOutDate) {

            checkInDate = date;

            checkOutDate = null;

            calendarHelpText.textContent =
                "Now select your check-out date.";

        } else {

            if (date <= checkInDate) {

                checkInDate = date;

                checkOutDate = null;

                calendarHelpText.textContent =
                    "Check-in date updated. Now select your check-out date.";

            } else if (hasBookedDateInRange(checkInDate, date)) {

                calendarHelpText.textContent =
                    "Your selected stay includes a booked date. Please choose another date range.";

                return;

            } else {

                checkOutDate = date;

                calendarHelpText.textContent =
                    "Your dates have been selected successfully.";

            }

        }


        clearError("dateError");

        updateCalendar();

        updateDateDisplays();

        updateSummary();

    }


    /* =====================================
       12. CALENDAR RENDERING
    ====================================== */

    function updateCalendar() {

        if (!calendarDays) {
            return;
        }


        calendarDays.innerHTML = "";


        const year = calendarDate.getFullYear();

        const month = calendarDate.getMonth();


        calendarMonthYear.textContent =
            calendarDate.toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric"
            });


        const firstDay = new Date(year, month, 1).getDay();

        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const today = startOfDay(new Date());


        calendarPrev.disabled =
            year === today.getFullYear() &&
            month === today.getMonth();


        // Empty spaces before the first day.

        for (let i = 0; i < firstDay; i++) {

            const emptyCell = document.createElement("div");

            emptyCell.className = "calendar-empty";

            calendarDays.appendChild(emptyCell);

        }


        // Render calendar dates.

        for (let day = 1; day <= daysInMonth; day++) {

            const date = new Date(year, month, day);

            const dateKey = toDateKey(date);

            const isPast = startOfDay(date) < today;

            const booked = isBooked(date);

            const isCheckIn =
                checkInDate &&
                dateKey === toDateKey(checkInDate);

            const isCheckOut =
                checkOutDate &&
                dateKey === toDateKey(checkOutDate);

            const isSelected = isCheckIn || isCheckOut;


            const isInRange =
                checkInDate &&
                checkOutDate &&
                date > checkInDate &&
                date < checkOutDate;


            const dayButton = document.createElement("button");

            dayButton.type = "button";

            dayButton.className = "calendar-day";

            dayButton.textContent = day;


            if (dateKey === toDateKey(today)) {

                dayButton.classList.add("today");

            }


            if (booked) {

                dayButton.classList.add("booked");

                dayButton.disabled = true;

                dayButton.setAttribute(
                    "aria-label",
                    `${formatDate(date)}, booked`
                );

            } else if (isPast) {

                dayButton.classList.add("past");

                dayButton.disabled = true;

                dayButton.setAttribute(
                    "aria-label",
                    `${formatDate(date)}, unavailable because it is in the past`
                );

            } else {

                dayButton.setAttribute(
                    "aria-label",
                    formatDate(date)
                );

                dayButton.addEventListener("click", function () {

                    selectDate(date);

                });

            }


            if (isSelected) {

                dayButton.classList.add("selected");

            }


            if (isInRange) {

                dayButton.classList.add("in-range");

            }


            if (!selectedRoom) {

                dayButton.disabled = true;

            }


            calendarDays.appendChild(dayButton);

        }

    }


    /* =====================================
       13. CALENDAR MONTH NAVIGATION
    ====================================== */

    calendarPrev.addEventListener("click", function () {

        const today = new Date();

        const previousMonth = new Date(
            calendarDate.getFullYear(),
            calendarDate.getMonth() - 1,
            1
        );


        if (
            previousMonth.getFullYear() < today.getFullYear() ||
            (
                previousMonth.getFullYear() === today.getFullYear() &&
                previousMonth.getMonth() < today.getMonth()
            )
        ) {

            return;

        }


        calendarDate = previousMonth;

        updateCalendar();

    });


    calendarNext.addEventListener("click", function () {

        calendarDate = new Date(
            calendarDate.getFullYear(),
            calendarDate.getMonth() + 1,
            1
        );

        updateCalendar();

    });


    /* =====================================
       14. UPDATE DATE DISPLAY
    ====================================== */

    function updateDateDisplays() {

        checkInDisplay.textContent =
            checkInDate ? formatDate(checkInDate) : "Select date";


        checkOutDisplay.textContent =
            checkOutDate ? formatDate(checkOutDate) : "Select date";


        summaryCheckIn.textContent =
            checkInDate ? formatDate(checkInDate) : "—";


        summaryCheckOut.textContent =
            checkOutDate ? formatDate(checkOutDate) : "—";


        summaryNights.textContent = getNights();

    }


    /* =====================================
       15. UPDATE BOOKING SUMMARY
    ====================================== */

    function updateSummary() {

        const roomName = selectedRoom
            ? getRoomName(selectedRoom)
            : "Not selected";


        const price = selectedRoom
            ? getRoomPrice(selectedRoom)
            : 0;


        const nights = getNights();

        const total = price * nights;


        summaryRoom.textContent = roomName;

        summaryPricePerNight.textContent = formatCurrency(price);

        summaryTotal.textContent = formatCurrency(total);

        summaryGuests.textContent = guestCount.value;


        if (selectedRoom) {

            const previewImage = summaryRoomPreview.querySelector("img");

            const previewTitle = summaryRoomPreview.querySelector("h3");

            const previewDescription = summaryRoomPreview.querySelector("p");


            previewImage.src = getRoomImage(selectedRoom);

            previewImage.alt = getRoomName(selectedRoom);

            previewTitle.textContent = getRoomName(selectedRoom);

            previewDescription.textContent =
                `${formatCurrency(price)} per night`;

        } else {

            const previewImage = summaryRoomPreview.querySelector("img");

            const previewTitle = summaryRoomPreview.querySelector("h3");

            const previewDescription = summaryRoomPreview.querySelector("p");


            previewImage.src = "image/02_Homestay_Exterior.jpg";

            previewImage.alt = "The Mountain Nest homestay";

            previewTitle.textContent = "The Mountain Nest";

            previewDescription.textContent = "Your home in the hills";

        }

    }


    guestCount.addEventListener("change", updateSummary);


    /* =====================================
       16. FORM ERROR HELPERS
    ====================================== */

    function showError(elementId, message) {

        const errorElement = document.getElementById(elementId);

        if (errorElement) {

            errorElement.textContent = message;

        }

    }


    function clearError(elementId) {

        const errorElement = document.getElementById(elementId);

        if (errorElement) {

            errorElement.textContent = "";

        }

    }


    function clearAllErrors() {

        [
            "roomError",
            "dateError",
            "nameError",
            "emailError",
            "phoneError",
            "guestError"
        ].forEach(clearError);

    }


    /* =====================================
       17. FORM VALIDATION
    ====================================== */

    function validateBookingForm() {

        clearAllErrors();

        let isValid = true;


        // Room validation.

        if (!selectedRoom) {

            showError(
                "roomError",
                "Please select a room."
            );

            isValid = false;

        }


        // Date validation.

        if (!checkInDate || !checkOutDate) {

            showError(
                "dateError",
                "Please select both check-in and check-out dates."
            );

            isValid = false;

        } else if (checkOutDate <= checkInDate) {

            showError(
                "dateError",
                "Check-out must be after check-in."
            );

            isValid = false;

        } else if (
            hasBookedDateInRange(checkInDate, checkOutDate)
        ) {

            showError(
                "dateError",
                "Your selected dates include a booked date."
            );

            isValid = false;

        }


        // Name validation.

        if (guestName.value.trim().length < 2) {

            showError(
                "nameError",
                "Please enter your full name."
            );

            isValid = false;

        }


        // Email validation.

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(guestEmail.value.trim())) {

            showError(
                "emailError",
                "Please enter a valid email address."
            );

            isValid = false;

        }


        // Phone validation.

        const phoneDigits =
            guestPhone.value.replace(/\D/g, "");


        if (phoneDigits.length < 7 || phoneDigits.length > 15) {

            showError(
                "phoneError",
                "Please enter a valid phone number."
            );

            isValid = false;

        }


        // Guest count validation.

        const numberOfGuests = Number(guestCount.value);

        if (
            !numberOfGuests ||
            numberOfGuests < 1 ||
            numberOfGuests > getRoomGuestLimit(selectedRoom)
        ) {

            showError(
                "guestError",
                "The selected room cannot accommodate this number of guests."
            );

            isValid = false;

        }


        return isValid;

    }


    /* =====================================
       18. BOOKING FORM SUBMISSION
    ====================================== */

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();


        if (!validateBookingForm()) {

            const firstError = document.querySelector(
                ".field-error:not(:empty)"
            );

            if (firstError) {

                firstError.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }

            return;

        }


        const bookingDetails = {

            roomId: selectedRoomId,

            roomName: getRoomName(selectedRoom),

            checkIn: toDateKey(checkInDate),

            checkOut: toDateKey(checkOutDate),

            nights: getNights(),

            guests: Number(guestCount.value),

            guestName: guestName.value.trim(),

            guestEmail: guestEmail.value.trim(),

            guestPhone: guestPhone.value.trim(),

            specialRequest: specialRequest.value.trim(),

            pricePerNight: getRoomPrice(selectedRoom),

            estimatedTotal:
                getRoomPrice(selectedRoom) * getNights()

        };


        /*
           FRONTEND DEMO ONLY.

           No database request is made here.

           Later, bookingDetails can be sent to a
           backend API using fetch().

           The backend must recheck room availability
           before confirming a real reservation.
        */


        confirmationDetails.textContent =
            `${bookingDetails.roomName} | ` +
            `${bookingDetails.nights} night(s) | ` +
            `${formatCurrency(bookingDetails.estimatedTotal)} estimated`;


        bookingConfirmation.hidden = false;

        bookingConfirmation.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


        console.log(
            "Demo Booking Details:",
            bookingDetails
        );

    });


    /* =====================================
       19. RESET FOR ANOTHER BOOKING
    ====================================== */

    newBookingButton.addEventListener("click", function () {

        bookingForm.reset();

        bookingConfirmation.hidden = true;

        selectedRoomId = "";

        selectedRoom = null;

        checkInDate = null;

        checkOutDate = null;

        calendarDate = new Date(
            new Date().getFullYear(),
            new Date().getMonth(),
            1
        );


        selectedRoomInfo.hidden = true;

        calendarHelpText.textContent =
            "First select your check-in date, then select your check-out date.";


        updateCalendar();

        updateDateDisplays();

        updateSummary();

        clearAllErrors();


        bookingForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });


    /* =====================================
       20. INITIALIZE BOOKING PAGE
    ====================================== */

    populateRooms();

    updateCalendar();

    updateDateDisplays();

    updateSummary();


    console.log(
        "The Mountain Nest Booking Page Loaded Successfully."
    );

});
