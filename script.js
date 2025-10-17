document.addEventListener('DOMContentLoaded', () => {
    const registerBtn = document.getElementById('register-btn');
    const navRegisterBtn = document.getElementById('nav-register-btn'); 
    const closeBtn = document.getElementById('close-btn');
    const dialog = document.getElementById('registration-dialog');
    const form = document.getElementById('registration-form');
    const messageArea = document.getElementById('message-area');

    // Function to show the modal (form)
    const openModal = () => {
        dialog.showModal();
        messageArea.textContent = ''; 
        form.reset(); 
    };

    registerBtn.onclick = openModal;
    navRegisterBtn.onclick = openModal; 

    // Function to close the modal
    closeBtn.onclick = function() {
        dialog.close();
    }
    
    // Form Submission Handling
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        // Basic Validation Check (minlength="8" is handled in HTML, but we check here too)
        const password = document.getElementById('password').value;
        if (password.length < 8) {
            messageArea.textContent = 'SYSTEM WARNING: PASSWORD MUST BE 8+ CHARACTERS.';
            // Use CSS variables defined in styles.css for error color
            messageArea.style.color = 'var(--error-color)'; 
            return;
        }

        // Simulate successful data logging
        console.log("Registration Data Ready for Transmission.");

        // Display Success Message
        messageArea.textContent = 'ACCESS GRANTED. BOOKING INTERFACE LOADING...';
        // Use CSS variables defined in styles.css for success color (green/cyan)
        messageArea.style.color = 'var(--accent-blue)'; 

        // Simulate API call delay and then close the dialog
        setTimeout(() => {
            dialog.close(); 
        }, 3000); 
    });
});