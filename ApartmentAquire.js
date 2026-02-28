// Wait for the DOM to be fully loaded
$(document).ready(function() {
    
    // --- Authentication: Login/Sign Up Form Submission ---
    $('#authModal form').submit(function(event) {
        event.preventDefault();

        const email = $('#email').val();
        const password = $('#password').val();

        if (email === "" || password === "") {
            alert("Please fill in both email and password fields.");
            return;
        }

        // Real application: Send data to server here
        alert(`Processing login/signup for: ${email}`);
        
        $('#authModal').modal('hide');
        $('#authModal form')[0].reset();
    });

    // --- Listings Filter System ---
    $('#listings button:contains("Search")').click(function() {
        // Collect filter values
        const filters = {
            types: $('#listings input[type="checkbox"]:checked').map(function() { return this.id; }).get(),
            minBudget: $('#listings input[placeholder="Min"]').val(),
            maxBudget: $('#listings input[placeholder="Max"]').val()
        };

        alert("Searching for: " + JSON.stringify(filters));
        
        // Real application: Filter card grid items based on 'filters'
    });

    // --- View Details System ---
    // Update modal content dynamically when opened
    $('.btn[data-bs-target^="#listingModal"]').click(function() {
        const modalId = $(this).data('bs-target');
        console.log(`Opening detailed view for: ${modalId}`);
        // Real application: Fetch data from database based on card ID
    });

    // --- Action Buttons in Modals ---
    // Save to Listing Buttons
    $('.btn-outline-primary').click(function() {
        alert("Property saved to your profile!");
        $('.modal').modal('hide');
    });

    // Contact Owner Buttons
    $('.modal-footer .btn-primary').click(function() {
        alert("Navigating to contact form for the owner...");
        $('.modal').modal('hide');
        // window.location.href = 'contact-owner.html';
    });

});