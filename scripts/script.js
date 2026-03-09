const main = document.querySelector("main");
const submitBtn = document.querySelector(".submitBtn");

function formValidation() {
    const userNameInput = document.querySelector('.userName');
    const emailInput = document.querySelector('.email');
    const passwordInput = document.querySelector('.password');

    // Remove existing error messages
    document.querySelectorAll('.error-message').forEach(el => el.remove());

    const userName = userNameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    console.log("Form Data:", { userName, email, password });

    let isValid = true;

    if (userName === '') {
        console.log('User Name check: Fail');
        showError(userNameInput, "Enter User Name");
        isValid = false;
    }

    if (email === '') {
        console.log('Email check: Fail');
        showError(emailInput, "Enter Email Address");
        isValid = false;
    } else if (!validateEmail(email)) {
        console.log('Email check: Invalid format');
        showError(emailInput, "Enter a valid Email Address");
        isValid = false;
    }

    if (password === '') {
        console.log('Password check: Fail');
        showError(passwordInput, "Enter Password");
        isValid = false;
    } else if (password.length < 6) {
        console.log('Password check: Too short');
        showError(passwordInput, "Password must be at least 6 characters");
        isValid = false;
    }

    if (isValid) {
        console.log('Validation: Success');
    }
    return isValid;
}

function showError(inputElement, message) {
    const error = document.createElement("span");
    error.className = "error-message";
    error.textContent = message;
    inputElement.closest(".formlabels").appendChild(error);
    inputElement.style.borderColor = "#ff4d4d";
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function onSubmit(e) {
    e.preventDefault();
    console.log("Submit button clicked");
    document.querySelectorAll('input').forEach(input => input.style.borderColor = "");

    const isValid = formValidation();
    if (isValid) {
        console.log("Form submitted successfully!");
        alert("Form submitted successfully!");
    }
}

submitBtn.addEventListener("click", onSubmit);
