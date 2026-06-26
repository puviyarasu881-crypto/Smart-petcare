// Welcome Message
window.onload = function () {
    console.log("Welcome to PetCare Website");
};

// Smooth Scroll for Buttons
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Contact Form Validation
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {

        const inputs = form.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {
                valid = false;
            }

        });

        if (!valid) {
            e.preventDefault();
            alert("Please fill all fields.");
        } else {
            alert("Form submitted successfully!");
        }

    });
}