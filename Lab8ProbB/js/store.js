// Cart items: name -> { price, quantity }
const cart = new Map();
const toast = document.getElementById("toast");

// Show a short confirmation message
function showToast(text) {
  document.getElementById("toastText").textContent = text;
  bootstrap.Toast.getOrCreateInstance(toast).show();
}

// Redraw the badge, the list in the modal and the total
function updateCart() {
  const list = document.getElementById("cartList");
  let count = 0;
  let total = 0;
  list.innerHTML = "";

  cart.forEach(function (item, name) {
    const line = document.createElement("li");
    line.className = "list-group-item d-flex justify-content-between";
    const label = document.createElement("span");
    label.textContent = name + " x " + item.quantity;
    const amount = document.createElement("span");
    amount.textContent = "RM " + (item.price * item.quantity).toFixed(2);
    line.append(label, amount);
    list.appendChild(line);
    count += item.quantity;
    total += item.price * item.quantity;
  });

  if (count === 0) {
    list.innerHTML = '<li class="list-group-item">Your cart is empty.</li>';
  }
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = total.toFixed(2);
}

// Add to Cart buttons
document.querySelectorAll(".add").forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;
    const item = cart.get(name) || { price: Number(button.dataset.price), quantity: 0 };
    item.quantity++;
    cart.set(name, item);
    updateCart();
    showToast(name + " added to cart.");
  });
});

// Highlight the link of the section on screen
const links = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", function () {
  let current = "#home";
  links.forEach(function (link) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section.getBoundingClientRect().top <= 120) {
      current = link.getAttribute("href");
    }
  });
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    current = "#contact";
  }
  links.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === current);
  });
});

// Close the mobile menu after a link is tapped
const menu = document.getElementById("menu");
links.forEach(function (link) {
  link.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Contact form: stay on the page and confirm
document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  event.target.reset();
  showToast("Thank you, your message has been received.");
});

updateCart();
