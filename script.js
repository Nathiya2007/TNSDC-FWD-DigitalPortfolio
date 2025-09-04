// Contact Form Submission (demo effect)

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault(); // stop actual form submit

  document.getElementById("formMsg").innerText = "✅ Thank you! Your message has been sent.";

  this.reset();

});

// Smooth Scroll Effect

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});