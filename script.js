document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    let valid = true;
  
    // Get values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
  
    // Error fields
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");
    let successMessage = document.getElementById("successMessage");
  
    // Reset errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";
  
    // Name validation
    if (name === "") {
      nameError.textContent = "Please enter your name.";
      valid = false;
    }
  
    // Email validation (regex)
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email === "") {
      emailError.textContent = "Please enter your email.";
      valid = false;
    } else if (!emailPattern.test(email)) {
      emailError.textContent = "Please enter a valid email address.";
      valid = false;
    }
  
    // Message validation
    if (message === "") {
      messageError.textContent = "Please enter your message.";
      valid = false;
    }
  
    // Show success
    if (valid) {
      successMessage.textContent = "✅ Your message has been sent successfully!";
      document.getElementById("contactForm").reset();
    }
  });
  