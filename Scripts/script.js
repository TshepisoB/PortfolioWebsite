$(document).ready(function () {
    
    console.log("Welcome to Malesa Tshepiso Brian's Engineering Portfolio.");

    // 1. Hover events for About Cards
    $(".about-card").mouseover(function() {
        $(this).css("border-color", "#00f5d4");
    });
    
    $(".about-card").mouseout(function() {
        $(this).css("border-color", "#1f1f23");
    });

    // 2. Click effect on project images
    $(".project-card").click(function() {
        $(this).fadeOut(100).fadeIn(100);
    });

    // 3. Form intercept submission handler
    $("form").submit(function(event) {
        var clientName = $("#firstname").val();
        if (clientName !== "") {
            alert("Thank you " + clientName + "! Your email is opening so you can send your details.");
            $("#feedbackMessage").html("<p>Your email has been prepared. Please review and send the email to complete the process.</p>");
        }
    });

    // 4. FIXED MOBILE MENU: Open/Close Drawer + Toggles ≡ and ✕ icon transformations
    $(".mobile-menu-btn").click(function () {
        var navLinks = $(".nav-links");
        navLinks.toggleClass("active");
        
        // Find the inner text span component and swap the symbol safely
        if (navLinks.hasClass("active")) {
            $(".mobile-menu-btn span").text("✕"); // Displays close cross indicator
        } else {
            $(".mobile-menu-btn span").text("≡"); // Reverts back to burger lines icon
        }
    });

    // Close mobile selector drawer cleanly when link anchors are selected
    $(".nav-links a").click(function() {
        if ($(window).width() <= 800) {
            $(".nav-links").removeClass("active");
            $(".mobile-menu-btn span").text("≡"); // Always ensure it switches back to ≡ lines
        }
    });

    // 5. Image Profile Circle Scale
    $(".profile-frame").mouseover(function() {
        $(this).css("transform", "scale(1.05)");
    });

    $(".profile-frame").mouseout(function() {
        $(this).css("transform", "scale(1.0)");
    });
});