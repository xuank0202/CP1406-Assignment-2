document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); 

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        let errors = [];

        
        if (name.length < 3) {
            errors.push("Name must be at least 3 characters.");
        }

        
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push("Please enter a valid email address.");
        }
        
        if (message.length < 10) {
            errors.push("Message must be at least 10 characters long.");
        }

        if (errors.length > 0) {
            alert(errors.join("\n"));
        } else {
            alert("Message sent successfully!");
            form.reset();
        }
    });
});