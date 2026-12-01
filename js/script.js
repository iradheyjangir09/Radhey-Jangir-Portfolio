// Select the mobile menu button, sidebar, and overlay.
const menuButton = document.getElementById("menuToggle");
const sidebar = document.getElementById("mobileSidebar");
const overlay = document.getElementById("sidebarOverlay");

// Open or close the menu based on the open value.
function setMenu(open) {
  sidebar.classList.toggle("active", open);
  overlay.classList.toggle("active", open);
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

// Handle menu actions from the button, overlay, links, and Escape key.
menuButton.addEventListener("click", () => setMenu(true));
document
  .getElementById("closeSidebar")
  .addEventListener("click", () => setMenu(false));
overlay.addEventListener("click", () => setMenu(false));
document.querySelectorAll(".sidebar-links a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

function updateDateTime() {
  const now = new Date();
  const dateOptions = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  };
  const timeOptions = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  };
  document.getElementById("current-date").textContent = now.toLocaleDateString(
    "en-IN",
    dateOptions,
  );
  document.getElementById("current-time").textContent = now.toLocaleTimeString(
    "en-IN",
    timeOptions,
  );
}

// Show the date and time immediately, then update them every second.
updateDateTime();
setInterval(updateDateTime, 1000);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Enable AOS only when it loads and motion is allowed.
const revealItems = document.querySelectorAll("[data-reveal]");
if (window.AOS && !reducedMotion) {
  revealItems.forEach((element) => {
    element.dataset.aos = element.dataset.reveal;
    element.removeAttribute("data-reveal");
  });
  window.AOS.init({
    duration: 600,
    delay: 100,
    easing: "ease-out-cubic",
    once: true,
    offset: 50,
  });
} else {
  revealItems.forEach((element) => {
    element.removeAttribute("data-reveal");
  });
}

const statCounters = [...document.querySelectorAll(".stat-counter[data-target]")];
const skillCards = [...document.querySelectorAll(".skill-card")];

// Smoothly count a value from zero to its target in 1.2 seconds.
function animateValue(target, update) {
  const startTime = performance.now();
  function step(time) {
    const progress = Math.min((time - startTime) / 1200, 1);
    update(Math.floor(target * progress));
    if (progress < 1) requestAnimationFrame(step);
    else update(target);
  }
  requestAnimationFrame(step);
}

if (reducedMotion) {
  statCounters.forEach((counter) => {
    counter.textContent = counter.dataset.target;
  });
} else {
  // Start each number or skill bar when it first appears on screen.
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;

      if (element.matches(".stat-counter[data-target]")) {
        animateValue(Number(element.dataset.target), (value) => {
          element.textContent = String(value);
        });
      } else {
        const progress = element.querySelector("progress");
        const percent = element.querySelector(".progress-label strong");
        const target = Number(progress.dataset.target);
        animateValue(target, (value) => {
          progress.value = value;
          percent.textContent = `${value}%`;
        });
      }

      observer.unobserve(element);
    });
  }, { threshold: 0.2 });

  statCounters.forEach((counter) => counterObserver.observe(counter));
  skillCards.forEach((card) => {
    const progress = card.querySelector("progress");
    progress.dataset.target = String(progress.value);
    progress.value = 0;
    card.querySelector(".progress-label strong").textContent = "0%";
    counterObserver.observe(card);
  });
}

// Toggle each FAQ answer and update its plus or minus icon.
document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    const item = question.closest(".faq-item");
    const open = !item.classList.contains("active");
    const icon = question.querySelector(".faq-icon i");
    item.classList.toggle("active", open);
    question.setAttribute("aria-expanded", String(open));
    icon.classList.toggle("fa-minus", open);
    icon.classList.toggle("fa-plus", !open);
  });
});

// Select the project cards, tabs, and slider controls.
const projectCards = [...document.querySelectorAll(".project-card")];
const projectTabs = [...document.querySelectorAll(".project-tab")];
const projectCount = document.getElementById("projectCount");
const previousProject = document.getElementById("previousProject");
const nextProject = document.getElementById("nextProject");
let projectFilter = "all";
let projectIndex = 0;

// Show the filtered project and update the count and slider buttons.
function showProject(index) {
  const matchingProjects = projectCards.filter(
    (card) =>
      projectFilter === "all" || card.dataset.category === projectFilter,
  );
  projectIndex = index;
  if (projectIndex < 0) projectIndex = matchingProjects.length - 1;
  if (projectIndex >= matchingProjects.length) projectIndex = 0;
  projectCards.forEach((card) => {
    card.hidden = card !== matchingProjects[projectIndex];
  });
  projectCount.textContent = `${projectIndex + 1} / ${matchingProjects.length}`;
  previousProject.disabled = matchingProjects.length < 2;
  nextProject.disabled = matchingProjects.length < 2;
}

// Change projects when a tab or previous/next button is clicked.
projectTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    projectFilter = tab.dataset.filter;
    projectTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    showProject(0);
  });
});
previousProject.addEventListener("click", () => showProject(projectIndex - 1));
nextProject.addEventListener("click", () => showProject(projectIndex + 1));
showProject(0);

// Show the selected project's image, title, and description in Quick View.
const projectModal = document.getElementById("projectModal");
const projectModalImage = document.getElementById("projectModalImage");
document.querySelectorAll(".project-details").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const image = card.querySelector(".project-image img");
    projectModalImage.src = image.src;
    projectModalImage.alt = image.alt;
    document.getElementById("projectModalTitle").textContent =
      card.querySelector(".project-content h3").textContent;
    document.getElementById("projectModalDescription").textContent = card
      .querySelector(".project-description")
      .textContent.trim();
    projectModal.showModal();
  });
});

// Close Quick View with the close button or a click on the backdrop.
document.getElementById("closeProjectModal").addEventListener("click", () => {
  projectModal.close();
});
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) projectModal.close();
});

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("contactName");
const messageInput = document.getElementById("contactMessage");
const messageCount = document.getElementById("messageCount");
const contactStatus = document.getElementById("contactStatus");

// Clear old errors and update the message character count while typing.
contactForm.addEventListener("input", (event) => {
  contactStatus.hidden = true;
  if (event.target === nameInput || event.target === messageInput)
    event.target.setCustomValidity("");
  if (event.target === messageInput)
    messageCount.textContent = String(messageInput.value.length);
});

// Validate the name, email, and message before showing the form status.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const message = messageInput.value.trim();
  let nameError = "";
  if (!name) nameError = "Please enter your name.";
  else if (name.length < 2) nameError = "Please enter at least 2 characters.";
  nameInput.setCustomValidity(nameError);
  messageInput.setCustomValidity(
    message.length < 10
      ? "Please enter a message with at least 10 characters."
      : "",
  );
  if (!contactForm.reportValidity()) {
    contactStatus.textContent = "Please fill in all required details.";
    contactStatus.hidden = false;
    return;
  }
  contactStatus.textContent = "Details validated successfully.";
  contactStatus.hidden = false;
});
