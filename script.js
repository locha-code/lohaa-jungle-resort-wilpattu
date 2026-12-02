// 1. Switch Room Photos & Update SEO Alt Text Dynamically
function switchRoomPhoto(roomId, imgPath, seoAltText, clickedBtn) {
    const imgElement = document.getElementById(`${roomId}-img`);
    
    // Smooth fade transition
    imgElement.style.opacity = '0.4';
    setTimeout(() => {
        imgElement.src = imgPath;
        imgElement.alt = seoAltText;
        imgElement.style.opacity = '1';
    }, 120);

    // Update active button state
    const buttons = clickedBtn.parentElement.querySelectorAll('.toggle-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    clickedBtn.classList.add('active');
}

// 2. Auto-Shift Room Photos Every 3 Seconds
document.addEventListener('DOMContentLoaded', function() {
    const toggleContainers = document.querySelectorAll('.photo-toggle');

    toggleContainers.forEach(container => {
        const buttons = container.querySelectorAll('.toggle-btn');
        if (buttons.length <= 1) return;

        let isPaused = false;
        const card = container.closest('.card');

        // Pause auto-shift when mouse hovers over the room card
        if (card) {
            card.addEventListener('mouseenter', () => isPaused = true);
            card.addEventListener('mouseleave', () => isPaused = false);
        }

        setInterval(() => {
            if (isPaused) return;
            const activeIndex = Array.from(buttons).findIndex(btn => btn.classList.contains('active'));
            const nextIndex = (activeIndex + 1) % buttons.length;
            buttons[nextIndex].click();
        }, 3000); // තත්පර 3කට වරක් පින්තූර මාරු වේ
    });
});

// 3. Automatically select the room when user clicks "Select Room" button
function selectRoom(roomName) {
    document.getElementById('roomType').value = roomName;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// 4. Handle Form Submission and redirect to WhatsApp
document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Stop page from refreshing

    // Lohaa Jungle Resort WhatsApp number (0743462059 -> 94743462059)
    const resortWhatsAppNumber = "94743462059";

    // Get values typed by the guest
    const name = document.getElementById('guestName').value;
    const room = document.getElementById('roomType').value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const guests = document.getElementById('guests').value;

    // Create formatted WhatsApp message
    const message = `Hello Lohaa Jungle Resort!%0A%0A` +
                    `I would like to check room availability:%0A` +
                    `*Name:* ${name}%0A` +
                    `*Room:* ${room}%0A` +
                    `*Check-In:* ${checkIn}%0A` +
                    `*Check-Out:* ${checkOut}%0A` +
                    `*Guests:* ${guests}`;

    // Open WhatsApp in a new tab
    const whatsappURL = `https://wa.me/${resortWhatsAppNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
});