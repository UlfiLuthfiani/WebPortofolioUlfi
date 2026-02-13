// Typing Effect
const text = ["Halo, saya Ulfi Luthfiani"];
let index = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing");

function typeEffect() {
  if (charIndex < text[index].length) {
    typingElement.textContent += text[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 2000);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingElement.textContent =
      text[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index + 1) % text.length;
    setTimeout(typeEffect, 500);
  }
}

document.addEventListener("DOMContentLoaded", typeEffect);

document.addEventListener("DOMContentLoaded", function () {

  const fadeElements = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 0.2
  });

  fadeElements.forEach(el => {
    observer.observe(el);
  });

});

// Hamburger Toggle
document.addEventListener("DOMContentLoaded", function () {

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const icon = hamburger.querySelector("i");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });

  const links = document.querySelectorAll(".nav-links a");
  links.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    });
  });

});

// SKILLS ANIMATION 
document.addEventListener("DOMContentLoaded", function() {
  const skillsSection = document.querySelector('.skills');
  let animationTriggered = false;

  function animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillPercentages = document.querySelectorAll('.skill-percentage');

    skillBars.forEach((bar, index) => {
      const targetWidth = bar.getAttribute('data-width');
      const percentageElement = skillPercentages[index];
      const targetPercentage = parseInt(percentageElement.getAttribute('data-percentage'));

      setTimeout(() => {
        bar.style.width = targetWidth + '%';
      }, index * 150); 

      let currentPercentage = 0;
      const incrementTime = 1500 / targetPercentage;

      const percentageInterval = setInterval(() => {
        if (currentPercentage < targetPercentage) {
          currentPercentage++;
          percentageElement.textContent = currentPercentage + '%';
        } else {
          clearInterval(percentageInterval);
        }
      }, incrementTime);
    });
  }

  const skillsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animationTriggered) {
        animationTriggered = true;
        animateSkills();
      }
    });
  }, {
    threshold: 0.5 
  });

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  setTimeout(() => {
    if (!animationTriggered) {
      animateSkills();
      animationTriggered = true;
    }
  }, 300);
});

// CONTACT FORM
document.addEventListener("DOMContentLoaded", function() {
  const contactForm = document.getElementById("contactForm");

  function showSuccessMessage() {
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
      <i class="fas fa-check-circle"></i>
      Pesan berhasil dikirim!
    `;

    contactForm.appendChild(successMessage);
    
    setTimeout(() => {
      successMessage.classList.add('show');
    }, 100);

    setTimeout(() => {
      successMessage.classList.remove('show');
      setTimeout(() => {
        successMessage.remove();
      }, 500);
    }, 5000);
  }

  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validasi
    if (!name || !email || !message) {
      alert("Mohon isi semua field!");
      return;
    }

    // Validasi email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Format email tidak valid!");
      return;
    }

    console.log({
      name: name,
      email: email,
      message: message
    });

    showSuccessMessage();

    contactForm.reset();
  });

  // Input Fokus
  const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
  
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', function() {
      this.parentElement.style.transform = 'scale(1)';
    });
  });
});

function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
