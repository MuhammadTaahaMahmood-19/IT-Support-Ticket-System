// Wait until the webpage has loaded
document.addEventListener('DOMContentLoaded', () => {

    // Find all ticket deletion forms
    const deleteForms = document.querySelectorAll('.delete-form');

    // Display confirmation before deleting a ticket
    deleteForms.forEach(form => {

        form.addEventListener('submit', event => {

            const confirmed = window.confirm(
                'Are you sure you want to delete this support ticket? This action cannot be undone.'
            );

            // Prevent deletion if the user selects Cancel
            if (!confirmed) {
                event.preventDefault();
            }

        });

    });

});