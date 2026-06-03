document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Dynamic Menu Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            menuItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    item.style.opacity = '1';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- 2. Live Cart Simulation (To Impress the Client) ---
    let cartCount = 0;
    
    // Create a floating cart indicator in the header dynamically
    const nav = document.querySelector('nav');
    const cartBadge = document.createElement('span');
    cartBadge.style.cssText = `
        background: #fb8500; color: #1a1a1a; font-weight: bold;
        padding: 2px 8px; margin-left: 15px; border-radius: 50%; font-size: 0.9rem;
    `;
    cartBadge.textContent = '🛒 0';
    nav.appendChild(cartBadge);

    // Add click listeners to menu items to simulate "Adding to Order"
    menuItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            cartCount++;
            cartBadge.textContent = `🛒 ${cartCount}`;
            
            // Visual feedback feedback on click
            item.style.transform = 'scale(0.98)';
            setTimeout(() => item.style.transform = 'translateY(-5px)', 100);
        });
    });

    // --- 3. Premium Booking Transition ---
    const form = document.getElementById('reservationForm');
    const bookingSection = document.getElementById('booking');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const date = document.getElementById('date').value;

        // Smoothly swap the form out for a gorgeous confirmation state
        bookingSection.innerHTML = `
            <div style="animation: fadeIn 0.5s ease; padding: 40px 0;">
                <div style="font-size: 3.5rem; margin-bottom: 15px;">🎉</div>
                <h2 style="color: #ffb703; margin-bottom: 10px;">Reservation Confirmed!</h2>
                <p style="font-size: 1.1rem; max-width: 600px; margin: 0 auto 20px; color: #ddd;">
                    Thank you, <strong>${name}</strong>. A table has been held for you on <strong>${date}</strong>. 
                    A confirmation SMS and email wrapper have been generated.
                </p>
                <button class="btn" onclick="window.location.reload()">Back to Demo</button>
            </div>
        `;
    });
});