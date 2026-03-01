// public/validations.js
const form = document.getElementById("form");
const firstname_input = document.getElementById("firstname-input");
const email_input = document.getElementById("email-input");
const password_input = document.getElementById("password-input");
const repeat_password_input = document.getElementById("repeat-password-input");
const error_message = document.getElementById("error-message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  let errors = [];

  // detect if this is signup (has firstname + repeat password)
  const isSignup = !!(firstname_input && repeat_password_input);

  if (isSignup) {
    errors = getSignupFormErrors(
      firstname_input.value.trim(),
      email_input.value.trim(),
      password_input.value,
      repeat_password_input.value
    );
  } else {
    errors = getLoginFormErrors(email_input.value.trim(), password_input.value);
  }

  if (errors.length > 0) {
    error_message.innerText = errors.join(". ");
    return;
  }

  // prepare payload
  const payload = isSignup ? {
    firstname: firstname_input.value.trim(),
    email: email_input.value.trim(),
    password: password_input.value,
    repeatPassword: repeat_password_input.value
  } : {
    email: email_input.value.trim(),
    password: password_input.value
  };

  // ✅ Static mode (works on GitHub Pages): store a flag and go to the typing page
localStorage.setItem("logged_in", "true");

// If your typing page is in /landing/index.html:
window.location.href = "landing/index.html";

// If you're already inside /landing, use:
// window.location.href = "index.html";const endpoint = isSignup ? '/api/signup' : '/api/login';

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) {
      error_message.innerText = data.error || 'Server error';
      return;
    }

    // success - redirect to landing page
    window.location.href = '/landing';
  } catch (err) {
    console.error(err);
    error_message.innerText = 'Network or server error';
  }
});

function getSignupFormErrors(firstname, email, password, repeatPassword){
  let errors = [];

  if(!firstname){
    errors.push("Firstname is required");
    firstname_input.parentElement.classList.add("incorrect");
  }

  if(!email){
    errors.push("Email is required");
    email_input.parentElement.classList.add("incorrect");
  }

  if(!password){
    errors.push("Password is required");
    password_input.parentElement.classList.add("incorrect");
  } else if(password.length < 8){
    errors.push("Password must have at least 8 characters");
    password_input.parentElement.classList.add("incorrect");
  }

  if(password !== repeatPassword){
    errors.push("Passwords do not match");
    repeat_password_input.parentElement.classList.add("incorrect");
  }

  return errors;
}

function getLoginFormErrors(email, password){
  let errors = [];

  if(!email){
    errors.push("Email is required");
    email_input.parentElement.classList.add("incorrect");
  }

  if(!password){
    errors.push("Password is required");
    password_input.parentElement.classList.add("incorrect");
  }

  return errors;
}

const allInputs = [firstname_input,email_input,password_input,repeat_password_input].filter(Boolean);

allInputs.forEach(input => {
  input.addEventListener("input",() => {
    if(input.parentElement.classList.contains("incorrect")){
      input.parentElement.classList.remove("incorrect");
      error_message.innerText = "";
    }
  });
});
