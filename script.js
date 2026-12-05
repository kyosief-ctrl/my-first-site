
const button = document.querySelector("#showmore");

button.addEventListener("click", () => {

    const more = document.querySelector("#more");

    if (more.hidden) {
        more.hidden = false;
        button.textContent = "Show Less";
    } else {
        more.hidden = true;
        button.textContent = "Learn More About Me";
    }

});




const form = document.querySelector("#contact-form");

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = document.querySelector("#email");
    const emailError = document.querySelector("#email-error");
    const successMessage = document.querySelector("#success-message");

    // Clear old messages
    emailError.textContent = "";
    successMessage.textContent = "";

    
    if (email.value.trim() === "") {

        emailError.textContent = "Please enter your email address.";
        email.setAttribute("aria-invalid", "true");

    } 
    
    else if (!email.validity.valid) {

        emailError.textContent = "Please enter a valid email address.";
        email.setAttribute("aria-invalid", "true");

    } 
    else {

        email.removeAttribute("aria-invalid");

        successMessage.textContent = "Thank you! Your email was entered successfully.";

        form.reset();

    }

});


const emailInput = document.querySelector("#email");

emailInput.addEventListener("input", () => {

    document.querySelector("#email-error").textContent = "";

    emailInput.removeAttribute("aria-invalid");

});
