document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();
    const errorMessage = document.getElementById("error-message");

    if (name === "" || email === "" || subject === "" || message === "") {
        errorMessage.textContent = "Please fill in all required fields.";
        return;
    }

    errorMessage.textContent = "";
    alert("Thank you for contacting Saiket Systems!");

    document.getElementById("contactForm").reset();
});
