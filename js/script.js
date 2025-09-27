welcomeMessage();

/// Welcome Message
function welcomeMessage() {
  /// Prompt user for their name
  let username = prompt("Masukkan nama Anda:");
  /// If a name is entered, display it in the header; otherwise, show a default message
  if (username) {
    /// Display the username in the header
    document.getElementById("username").innerHTML = username;
  } else {
    /// If no name is entered, show a default welcome message
    alert("Welcome to my portfolio!");
  }
}

// form validation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  function setError(element, message) {
    element.textContent = message;
    element.style.color = "red";
  }

  function clearError(element) {
    element.textContent = "";
  }

  // Validation text input
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const textinput = document.getElementById("text");
    const textError = document.getElementById("text-error");

    if (textinput.value.trim() === "") {
      isValid = false;
      setError(textError, "This field is required.");
    } else {
      clearError(textError);
    }

    console.log("Form submitted, isValid:", isValid);
  });

  // Validation email input
  function isValidEmail(email) {
    // regex sederhana 
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const emailInput = document.getElementById("email");
    const emailError = document.getElementById("email-error");

    if (emailInput.value.trim() === "") {
      isValid = false;
      setError(emailError, "Email is required.");
    } else if (!isValidEmail(emailInput.value.trim())) {
      isValid = false;
      setError(emailError, "Please enter a valid email.");
    } else {
      clearError(emailError);
    }

    if (isValid) {
      console.log("Form submitted successfully:", emailInput.value);

    }
  });

  // Validation textarea input
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const messageInput = document.getElementById("pesan");
    const messageError = document.getElementById("pesan-error");

    // validasi textarea
    if (messageInput.value.trim() === "") {
      isValid = false;
      setError(messageError, "This field is required.");
    } else if (messageInput.value.trim().length < 10) {
      isValid = false;
      setError(messageError, "Message must be at least 10 characters.");
    } else {
      clearError(messageError);
    }

    if (isValid) {
      console.log("Form submitted successfully:", messageInput.value);
   
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const messageInput = document.getElementById("number");
    const messageError = document.getElementById("number-error");

    // validasi textarea
    if (messageInput.value.trim() === "") {
      isValid = false;
      setError(messageError, "This field is required.");
    } else if (messageInput.value.trim().length < 10) {
      isValid = false;
      setError(messageError, "Message must be at least 10 characters.");
    } else {
      clearError(messageError);
    }

    if (isValid) {
      console.log("Form submitted successfully:", messageInput.value);
    }
  });
});

// Navbar Toggle Menu
const navlikns = document.querySelector(".nav-links");
// close menu
function onToggleMenu(e) {
  e.name = e.name === "menu" ? "close" : "menu";
  navlikns.classList.toggle("top-[11%]");
}
