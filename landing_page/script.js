document.addEventListener('DOMContentLoaded', () => {
    const waitlistForm = document.getElementById('waitlist-form');
    const formMessage = document.getElementById('form-message');

    if (waitlistForm) {
        waitlistForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real application, you would send this data to a server.
            // For this example, we'll just show a success message.
            const emailInput = waitlistForm.querySelector('input[type="email"]');
            console.log(`Waitlist signup with email: ${emailInput.value}`);

            formMessage.classList.remove('hidden');
            emailInput.value = ''; // Clear the input field

            // Optionally hide the form after submission
            // waitlistForm.classList.add('hidden');
        });
    }
});
