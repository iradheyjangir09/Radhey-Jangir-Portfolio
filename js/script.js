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

const faqAccordion = document.querySelector(".faq-accordion");
faqAccordion.addEventListener("click", (event) => {
  const question = event.target.closest(".faq-question");
  if (!question) return;
  const activeItem = question.closest(".faq-item");
  const wasOpen = activeItem.classList.contains("active");
  faqAccordion.querySelectorAll(".faq-item").forEach((item) => {
    const open = item === activeItem && !wasOpen;
    const button = item.querySelector(".faq-question");
    const icon = item.querySelector(".faq-icon i");
    item.classList.toggle("active", open);
    button.setAttribute("aria-expanded", String(open));
    item.querySelector(".faq-answer").inert = !open;
    icon.classList.toggle("fa-minus", open);
    icon.classList.toggle("fa-plus", !open);
  });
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
