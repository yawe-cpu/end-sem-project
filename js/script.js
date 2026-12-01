
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();

            document.getElementById("formResponse").textContent =
                "Thank you, " + name +
                "! Your message has been received in this demonstration.";

            contactForm.reset();
        });
    }
});
