const passwordInput = document.getElementById("password");
const strengthFill = document.getElementById("strength-fill");
const strengthText = document.getElementById("strength-text");
const toggle = document.getElementById("toggle");

const lengthReq = document.getElementById("length");
const upperReq = document.getElementById("uppercase");
const lowerReq = document.getElementById("lowercase");
const numberReq = document.getElementById("number");
const specialReq = document.getElementById("special");

passwordInput.addEventListener("input", function() {
    const password = passwordInput.value;
    let strength = 0;

    // Length check
    if (password.length >= 8) {
        strength++;
        lengthReq.classList.add("valid");
    } else {
        lengthReq.classList.remove("valid");
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
        strength++;
        upperReq.classList.add("valid");
    } else {
        upperReq.classList.remove("valid");
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
        strength++;
        lowerReq.classList.add("valid");
    } else {
        lowerReq.classList.remove("valid");
    }

    // Number check
    if (/[0-9]/.test(password)) {
        strength++;
        numberReq.classList.add("valid");
    } else {
        numberReq.classList.remove("valid");
    }

    // Special character check
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        strength++;
        specialReq.classList.add("valid");
    } else {
        specialReq.classList.remove("valid");
    }

    // Update strength bar
    const width = (strength / 5) * 100;
    strengthFill.style.width = width + "%";

    if (strength <= 2) {
        strengthFill.style.background = "red";
        strengthText.textContent = "Weak";
        strengthText.style.color = "red";
    } else if (strength <= 4) {
        strengthFill.style.background = "orange";
        strengthText.textContent = "Medium";
        strengthText.style.color = "orange";
    } else {
        strengthFill.style.background = "green";
        strengthText.textContent = "Strong";
        strengthText.style.color = "green";
    }
});

// Show / Hide Password
toggle.addEventListener("click", function() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggle.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggle.textContent = "Show";
    }
});