// Behaviour 1: show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Behaviour 2: close the mobile menu after a tap, then scroll to the section
const menu = document.getElementById("menu");
document.querySelectorAll("#menu .nav-link").forEach(function (link) {
  link.addEventListener("click", function (event) {
    if (!menu.classList.contains("show")) return; // desktop: normal link
    event.preventDefault();
    menu.addEventListener("hidden.bs.collapse", function () {
      document.querySelector(link.getAttribute("href")).scrollIntoView();
    }, { once: true });
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// Behaviour 3: highlight the nav link of the section on screen
const navLinks = document.querySelectorAll("#menu .nav-link");
function highlightLink() {
  let current = "#home";
  navLinks.forEach(function (link) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section.getBoundingClientRect().top <= 120) {
      current = link.getAttribute("href");
    }
  });
  // At the very bottom of the page, the last section is current
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    current = "#contact";
  }
  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === current);
  });
}
window.addEventListener("scroll", highlightLink);

// Behaviour 4: a "Book" button pre-selects its room in the form
const room = document.getElementById("room");
document.querySelectorAll("[data-room]").forEach(function (button) {
  button.addEventListener("click", function () {
    room.value = button.dataset.room;
  });
});

// Behaviour 5: the offer button selects the room and goes to the form
const offer = document.getElementById("offer");
let goToForm = false;
document.getElementById("takeOffer").addEventListener("click", function () {
  room.value = "Sea View Deluxe";
  goToForm = true;
});
offer.addEventListener("hidden.bs.modal", function () {
  if (goToForm) {
    document.getElementById("contact").scrollIntoView();
    goToForm = false;
  }
});

// Form validation: stop past dates, show messages or the success alert
const form = document.getElementById("booking");
const success = document.getElementById("success");
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset()); // local date
document.getElementById("date").min = today.toISOString().split("T")[0];

form.addEventListener("submit", function (event) {
  event.preventDefault(); // no server, so stay on the page
  if (form.checkValidity()) {
    success.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
    success.scrollIntoView({ block: "center" });
  } else {
    success.classList.add("d-none");
    form.classList.add("was-validated");
  }
});
