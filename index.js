document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectGrid = document.querySelector('.project-grid');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length === 0 || projectGrid === null) {
        // Exit if elements aren't found to prevent errors
        return; 
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Get the filter category from the button's data attribute
            const filterValue = button.getAttribute('data-filter'); 

            // 2. Update active state on buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 3. Loop through all project cards and show/hide based on the filter
            projectCards.forEach(card => {
                // If 'all' is selected, show every card
                if (filterValue === 'all') {
                    card.style.display = 'block';
                    return; 
                }

                // Check if the card's classes contain the filter category (e.g., 'design', 'code')
                if (card.classList.contains(filterValue)) {
                    card.style.display = 'block'; // Show the card
                } else {
                    card.style.display = 'none'; // Hide the card
                }
            });
            
            // Optional: Smoothly scroll to the work section when filtering
            document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
        });
    });
});