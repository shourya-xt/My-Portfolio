// Elements
const menu = document.getElementById("menu");
const closeButton = document.getElementById("close-mobile");
const nav = document.getElementById("nav-mobile");
const navLinks = document.querySelectorAll(".nav-link");
const allNavLinks = document.querySelectorAll("nav a, .nav-link");
const allButtons = document.querySelectorAll("button");
const contactForm = document.querySelector(".contact-form");

// Open mobile menu
menu.addEventListener("click", () => {
  nav.classList.add("show");
  document.body.style.overflow = "hidden";
});

// Close mobile menu
closeButton.addEventListener("click", () => {
  nav.classList.remove("show");
  document.body.style.overflow = "auto";
});

// Close menu on link click
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
    document.body.style.overflow = "auto";
  });
});

// Close menu on click outside links
nav.addEventListener("click", (e) => {
  if (e.target === nav) {
    nav.classList.remove("show");
    document.body.style.overflow = "auto";
  }
});

// Smooth scroll for all navigation links
allNavLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});

// "Show my Work" button scroll to projects
const heroButton = document.querySelector(".hero button");
if (heroButton) {
  heroButton.addEventListener("click", () => {
    const projectSection = document.getElementById("project");
    if (projectSection) {
      projectSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// "Get In Touch" button scroll to contact
const getInTouchButton = document.querySelector(".extra-nav button");
if (getInTouchButton) {
  getInTouchButton.addEventListener("click", () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// Project card buttons (Github and Demo)
const projectButtons = document.querySelectorAll(".project .card .action button");
const projectLinks = {
  "E-commerce Website": {
    github: "https://github.com/yourusername/ecommerce",
    demo: "https://yourdemo.com/ecommerce"
  },
  "Social Dashboard": {
    github: "https://github.com/yourusername/social-dashboard",
    demo: "https://yourdemo.com/social-dashboard"
  },
  "Task Manager": {
    github: "https://github.com/yourusername/task-manager",
    demo: "https://yourdemo.com/task-manager"
  },
  "Weather App": {
    github: "https://github.com/yourusername/weather-app",
    demo: "https://yourdemo.com/weather-app"
  },
  "Portfolio": {
    github: "https://github.com/yourusername/portfolio",
    demo: "https://yourportfolio.com"
  },
  "Game Website": {
    github: "https://github.com/yourusername/game-website",
    demo: "https://yourdemo.com/games"
  }
};

projectButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    const card = button.closest(".card");
    const projectTitle = card.querySelector(".description h1").textContent;
    const buttonText = button.textContent.toLowerCase().trim();
    const projectLinks_data = projectLinks[projectTitle] || {};
    
    if (buttonText === "github") {
      const githubUrl = projectLinks_data.github || "https://github.com";
      window.open(githubUrl, "_blank");
    } else if (buttonText === "demo") {
      const demoUrl = projectLinks_data.demo || "#";
      if (demoUrl !== "#") {
        window.open(demoUrl, "_blank");
      } else {
        alert("Demo link coming soon!");
      }
    }
  });
});

// Contact form submission
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = contactForm.querySelector('input[placeholder="Name..."]');
    const emailInput = contactForm.querySelector('input[placeholder="Email..."]');
    const phoneInput = contactForm.querySelector('input[placeholder="Phone..."]');
    const subjectInput = contactForm.querySelector('input[placeholder="Subject..."]');
    const messageTextarea = contactForm.querySelector("textarea");

    // Basic validation
    if (
      nameInput.value.trim() &&
      emailInput.value.trim() &&
      messageTextarea.value.trim()
    ) {
      // Show success feedback
      const submitBtn = contactForm.querySelector(".submit-btn");
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Message Sent! ✓";
      submitBtn.style.background = "#fff";
      submitBtn.style.color = "#000";
      
      // Simulate sending (in real app, this would be an API call)
      setTimeout(() => {
        alert(
          `Thank you ${nameInput.value}! Your message has been sent. We'll get back to you soon!`
        );
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.style.background = "transparent";
        submitBtn.style.color = "#fff";
      }, 500);
    } else {
      alert("Please fill in all required fields (Name, Email, Message)!");
    }
  });
}

// Add button interaction feedback
allButtons.forEach((button) => {
  button.addEventListener("mouseenter", () => {
    button.style.transform = "translateY(-2px)";
  });
  button.addEventListener("mouseleave", () => {
    button.style.transform = "translateY(0)";
  });
});