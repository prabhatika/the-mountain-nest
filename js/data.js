/* =========================================
   THE MOUNTAIN NEST
   ROOM DATA
========================================= */

const roomsData = {

    "mountain-view": {
        id: "mountain-view",
        name: "Mountain View Room",
        subtitle: "Wake Up to Beautiful Mountain Views",
        shortDescription:
            "Enjoy a peaceful stay surrounded by breathtaking mountain views and the beauty of nature.",

        description: [
            "The Mountain View Room is designed for guests who love waking up to beautiful natural scenery. Its warm interiors and comfortable atmosphere make it a perfect place to relax and unwind.",
            "Enjoy your morning tea while admiring the mountains, spend a quiet afternoon surrounded by nature, and end your day in a cozy and peaceful environment."
        ],

        price: 2500,
        period: "per night",

        size: "250 sq. ft.",
        bed: "1 Double Bed",
        guests: "2 Guests",

        mainImage: "image/05_Mountain_View_Room.jpg",

        gallery: [
            "image/05_Mountain_View_Room.jpg",
            "image/16_Balcony_View.jpg",
            "image/04_Mountain_Landscape.jpg",
            "image/03_Our_Story_Interior.jpg"
        ],

        amenities: [
            "Comfortable Double Bed",
            "Mountain View",
            "Private Bathroom",
            "Free Wi-Fi",
            "Room Service",
            "Fresh Towels",
            "Hot Water",
            "Seating Area",
            "Daily Housekeeping"
        ],

        policies: [
            {
                title: "Check-in",
                description: "Check-in time is from 12:00 PM."
            },
            {
                title: "Check-out",
                description: "Check-out time is before 11:00 AM."
            },
            {
                title: "Guests",
                description: "Suitable for up to 2 guests."
            },
            {
                title: "Cancellation",
                description: "Cancellation policies will be shared during booking."
            }
        ]
    },


    "family": {
        id: "family",
        name: "Family Room",
        subtitle: "A Comfortable Space for the Whole Family",
        shortDescription:
            "A spacious and welcoming room designed to make family holidays comfortable and memorable.",

        description: [
            "The Family Room offers extra space and comfort for families travelling together. Its cozy interiors provide a relaxing environment after a day of exploring the mountains.",
            "Whether you are spending quality time together or simply enjoying a peaceful holiday, this room gives your family a comfortable place to feel at home."
        ],

        price: 3500,
        period: "per night",

        size: "350 sq. ft.",
        bed: "1 Double Bed + 1 Extra Bed",
        guests: "Up to 4 Guests",

        mainImage: "image/06_Family_Room.jpg",

        gallery: [
            "image/06_Family_Room.jpg",
            "image/03_Our_Story_Interior.jpg",
            "image/16_Balcony_View.jpg",
            "image/02_Homestay_Exterior.jpg"
        ],

        amenities: [
            "Spacious Room",
            "Double Bed",
            "Extra Bed Facility",
            "Private Bathroom",
            "Free Wi-Fi",
            "Hot Water",
            "Room Service",
            "Fresh Towels",
            "Daily Housekeeping"
        ],

        policies: [
            {
                title: "Check-in",
                description: "Check-in time is from 12:00 PM."
            },
            {
                title: "Check-out",
                description: "Check-out time is before 11:00 AM."
            },
            {
                title: "Guests",
                description: "Suitable for up to 4 guests."
            },
            {
                title: "Cancellation",
                description: "Cancellation policies will be shared during booking."
            }
        ]
    },


    "deluxe": {
        id: "deluxe",
        name: "Deluxe Room",
        subtitle: "Experience Extra Comfort and Elegance",
        shortDescription:
            "Enjoy a relaxing mountain getaway in our beautifully designed Deluxe Room with extra comfort.",

        description: [
            "The Deluxe Room combines elegant interiors with a warm mountain atmosphere. Carefully arranged furnishings and comfortable spaces make it a wonderful choice for guests looking for a special stay.",
            "Relax in your own peaceful space, enjoy the surrounding natural beauty, and create beautiful memories during your stay at The Mountain Nest."
        ],

        price: 3000,
        period: "per night",

        size: "300 sq. ft.",
        bed: "1 King Size Bed",
        guests: "2 Guests",

        mainImage: "image/07_Deluxe_Room.jpg",

        gallery: [
            "image/07_Deluxe_Room.jpg",
            "image/16_Balcony_View.jpg",
            "image/03_Our_Story_Interior.jpg",
            "image/04_Mountain_Landscape.jpg"
        ],

        amenities: [
            "King Size Bed",
            "Elegant Interiors",
            "Private Bathroom",
            "Free Wi-Fi",
            "Mountain Surroundings",
            "Hot Water",
            "Room Service",
            "Fresh Towels",
            "Daily Housekeeping"
        ],

        policies: [
            {
                title: "Check-in",
                description: "Check-in time is from 12:00 PM."
            },
            {
                title: "Check-out",
                description: "Check-out time is before 11:00 AM."
            },
            {
                title: "Guests",
                description: "Suitable for up to 2 guests."
            },
            {
                title: "Cancellation",
                description: "Cancellation policies will be shared during booking."
            }
        ]
    }

};
window.roomsData = roomsData;