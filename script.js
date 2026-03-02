document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.compact-card');
    const modalOverlay = document.getElementById('skill-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = document.getElementById('close-modal');

    // Trigger staggered entrance animations immediately on load
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('visible');
        }, 200 + (index * 150)); // Short delay before starting, then stagger

        // Add Click Event for Modal
        card.addEventListener('click', () => {
            const skill = card.getAttribute('data-skill');
            const dataElement = document.getElementById(`data-${skill}`);

            if (dataElement) {
                // Determine title based on skill
                let title = '';
                if (skill === 'web') title = 'Web Developer';
                else if (skill === 'graphic') title = 'Graphic Designer';
                else if (skill === 'meta') title = 'Meta Marketer';

                document.getElementById('modal-title').innerText = title;

                // Inject HTML into modal body
                modalBody.innerHTML = dataElement.innerHTML;

                // Show modal
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    });

    // Close Modal Functions
    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling

        // Clear content slightly after animation finishes to prevent sudden jump
        setTimeout(() => {
            modalBody.innerHTML = '';
        }, 400);
    };

    closeModalBtn.addEventListener('click', closeModal);

    // Close when clicking outside the modal content
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
});
