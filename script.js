// Stop N Play Zone - JavaScript

document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').classList.remove('fa-times');
            mobileToggle.querySelector('i').classList.add('fa-bars');
        });
    });

    // Dynamic Gallery Injection
    const galleryContainer = document.getElementById('gallery-container');

    // List of images we generated for the gallery
    const galleryImages = [
        { src: 'https://spotlet-files.s3.ap-south-1.amazonaws.com/prod/listings/STOPN77231/Images/sn1_320p.jpg', title: 'Multi-level Playground' },
        { src: 'https://spotlet-files.s3.ap-south-1.amazonaws.com/prod/listings/STOPN77231/Images/sn5_720p.jpg', title: 'Kids Water Play & Boating' },
        { src: 'assets/Screenshot 2026-03-04 195015.png', title: 'Carousel Rides' },
        { src: 'assets/hero_indoor_play_1772634684988.png', title: 'Massive Indoor Play Area' },
        { src: 'assets/kids friendly.png', title: 'Kids Friendly Staff' },
        { src: 'assets/parking.png', title: 'Large Parking Area' },
        { src: 'assets/gallery/ball games.jpeg', title: 'Ball Games' },
        { src: 'assets/gallery/bike playing.jpeg', title: 'Bike Games' },
        { src: 'assets/gallery/car games.jpeg', title: 'Car Games' },
        { src: 'assets/gallery/entrance.jpeg', title: 'Large Entrance' },
        { src: 'assets/gallery/outdoor swimming.jpeg', title: 'Outdoor Swimming' },
        { src: 'assets/gallery/trainplaying.jpeg', title: 'Train Games' },

    ];

    galleryImages.forEach(img => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${img.src}" alt="${img.title}" loading="lazy">
            <div class="gallery-item-overlay">
                <h4>${img.title}</h4>
            </div>
        `;
        galleryContainer.appendChild(item);
    });

    // Subtle Scroll Reveal Animations using Intersection Observer
    const animatedElements = document.querySelectorAll('.activity-card, .intro-content, .intro-image-wrapper, .e-feature');

    // Apply initial opacity 0 and transform for elements
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));

    // Modal Logic (Party Booking)
    const bookingModal = document.getElementById('booking-modal');
    const closeBtn = document.querySelector('.close-modal');

    // Select all buttons that should open the modal (Primary buttons with simple link)
    const bookBtns = document.querySelectorAll('.btn-primary');

    bookBtns.forEach(btn => {
        // Only attach if it's meant to book a party
        if (btn.textContent.includes('Book') || btn.textContent.includes('Inquire')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                bookingModal.classList.add('show');
            });
        }
    });

    closeBtn.addEventListener('click', () => {
        bookingModal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('show');
        }
    });

    // Handle form submit to WhatsApp (Party Booking)
    const bookingForm = document.getElementById("booking-form");
    if (bookingForm) {
        bookingForm.addEventListener("submit", function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById("party-name").value;
            const mobile = document.getElementById("mobile-number").value;
            const date = document.getElementById("date").value;
            const attending = document.getElementById("attending").value;
            const startTime = document.getElementById("start-time").value;
            const endTime = document.getElementById("end-time").value;
            const maxChildren = document.getElementById("max-children").value;

            // WhatsApp message
            const message = `Hello, I want to confirm my booking.

Party Holder Name: ${name}
Mobile Number: ${mobile}
Date: ${date}
Total Attending: ${attending}
Start Time: ${startTime}
End Time: ${endTime}
Maximum Children Expected: ${maxChildren}`;

            // WhatsApp link
            const whatsappURL = "https://wa.me/919849571510?text=" + encodeURIComponent(message);

            // Redirect to WhatsApp
            window.open(whatsappURL, "_blank");

            // Close modal and reset form
            bookingModal.classList.remove('show');
            bookingForm.reset();
        });
    }

    // -----------------------------------------------
    // Swim Pass Booking Modal
    // -----------------------------------------------
    const swimModal = document.getElementById('swim-booking-modal');
    const swimModalClose = document.getElementById('swim-modal-close');
    const swimForm = document.getElementById('swim-booking-form');

    if (swimModal && swimForm) {

        // Open modal when any swim plan button is clicked
        document.querySelectorAll('.open-swim-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                const plan = btn.dataset.plan || 'Swimming Pass';
                const price = btn.dataset.price || '';
                const type = btn.dataset.type || 'Kids';

                // Pre-fill modal plan header from clicked button's data attributes
                document.getElementById('swim-modal-plan-name').textContent = plan;
                document.getElementById('swim-modal-price').textContent = price;
                document.getElementById('swim-modal-type').textContent = type;

                // Reset form & hide any previous error
                swimForm.reset();
                document.getElementById('swim-form-error').style.display = 'none';

                // Open modal
                swimModal.classList.add('show');
                document.body.style.overflow = 'hidden';
            });
        });

        // Close modal helpers
        function closeSwimModal() {
            swimModal.classList.remove('show');
            document.body.style.overflow = '';
        }

        swimModalClose.addEventListener('click', closeSwimModal);

        // Click on backdrop to close
        swimModal.addEventListener('click', (e) => {
            if (e.target === swimModal) closeSwimModal();
        });

        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeSwimModal();
        });

        // Form Submit → build WhatsApp message & redirect
        swimForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('swim-name').value.trim();
            const age = document.getElementById('swim-age').value.trim();
            const mobile = document.getElementById('swim-mobile').value.trim();
            const batch = swimForm.querySelector('input[name="swim-batch"]:checked');
            const errEl = document.getElementById('swim-form-error');

            // Validation
            if (!name || !age || !mobile || mobile.length !== 10 || !batch) {
                errEl.style.display = 'flex';
                return;
            }
            errEl.style.display = 'none';

            const plan = document.getElementById('swim-modal-plan-name').textContent;
            const price = document.getElementById('swim-modal-price').textContent;

            const message =
                `Hi Stop N Play Zone! 🏊

I would like to book a *${plan} — ${price}*

Here are my details:
👤 *Name:* ${name}
🎂 *Age:* ${age}
📱 *Mobile Number:* ${mobile}
⏰ *Preferred Batch:* ${batch.value}

Please confirm my booking. Thank you! 🙏`;

            const whatsappURL = 'https://wa.me/919849571510?text=' + encodeURIComponent(message);
            window.open(whatsappURL, '_blank');
            closeSwimModal();
        });
    }

});