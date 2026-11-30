const menuButton = document.getElementById("menuToggle");
const sidebar = document.getElementById("mobileSidebar");
const overlay = document.getElementById("sidebarOverlay");
function setMenu(open) {
  sidebar.classList.toggle("active", open);
  overlay.classList.toggle("active", open);
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}
menuButton.addEventListener("click", () => setMenu(true));
document.getElementById("closeSidebar").addEventListener("click", () => setMenu(false));
overlay.addEventListener("click", () => setMenu(false));
document.querySelectorAll(".sidebar-links a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

function updateDateTime() {
  const now = new Date();
  const dateOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  const timeOptions = { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true };
  document.getElementById("current-date").textContent = now.toLocaleDateString("en-IN", dateOptions);
  document.getElementById("current-time").textContent = now.toLocaleTimeString("en-IN", timeOptions);
}
updateDateTime();
setInterval(updateDateTime, 1000);

document.querySelectorAll(".stat-counter[data-target]").forEach((counter) => {
  const target = Number(counter.dataset.target);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    counter.textContent = String(target);
    return;
  }
  const startTime = performance.now();
  function countUp(time) {
    const progress = Math.min((time - startTime) / 1200, 1);
    counter.textContent = String(Math.floor(target * progress));
    if (progress < 1) requestAnimationFrame(countUp);
    else counter.textContent = String(target);
  }
  requestAnimationFrame(countUp);
});

document.querySelectorAll(".skill-card").forEach((card) => {
  const progress = card.querySelector("progress");
  const percent = card.querySelector(".progress-label strong");
  const target = progress.value;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  progress.value = 0;
  percent.textContent = "0%";
  const startTime = performance.now();

  function countSkill(time) {
    const value = Math.min(
      Math.floor(((time - startTime) / 1200) * target),
      target,
    );
    progress.value = value;
    percent.textContent = `${value}%`;
    if (value < target) requestAnimationFrame(countSkill);
  }

  requestAnimationFrame(countSkill);
});

const faqAccordion = document.querySelector(".faq-accordion");
faqAccordion.addEventListener("click", (event) => {
  const question = event.target.closest(".faq-question");
  if (!question) return;
  const activeItem = question.closest(".faq-item");
  const open = !activeItem.classList.contains("active");
  const icon = activeItem.querySelector(".faq-icon i");
  activeItem.classList.toggle("active", open);
  question.setAttribute("aria-expanded", String(open));
  activeItem.querySelector(".faq-answer").inert = !open;
  icon.classList.toggle("fa-minus", open);
  icon.classList.toggle("fa-plus", !open);
});

const projectCards = [...document.querySelectorAll(".project-card")];
const projectTabs = [...document.querySelectorAll(".project-tab")];
const projectCount = document.getElementById("projectCount");
const previousProject = document.getElementById("previousProject");
const nextProject = document.getElementById("nextProject");
let projectFilter = "all";
let projectIndex = 0;

function showProject(index) {
  const matchingProjects = projectCards.filter(
    (card) => projectFilter === "all" || card.dataset.category === projectFilter,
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
    document.getElementById("projectModalDescription").textContent =
      card.querySelector(".project-description").textContent.trim();
    projectModal.showModal();
  });
});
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
contactForm.addEventListener("input", (event) => {
  contactStatus.hidden = true;
  if (event.target === nameInput || event.target === messageInput) event.target.setCustomValidity("");
  if (event.target === messageInput) messageCount.textContent = String(messageInput.value.length);
});
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const message = messageInput.value.trim();
  let nameError = "";
  if (!name) nameError = "Please enter your name.";
  else if (name.length < 2) nameError = "Please enter at least 2 characters.";
  nameInput.setCustomValidity(nameError);
  messageInput.setCustomValidity(
    message.length < 10 ? "Please enter a message with at least 10 characters." : "",
  );
  if (!contactForm.reportValidity()) return;
  contactStatus.textContent =
    "Your details are valid. This form is not connected to message delivery yet; please reach me through LinkedIn.";
  contactStatus.hidden = false;
});
