// ===== Automatic slideshow: shows the next photo every 3 seconds =====
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// ===== Progress bar: Join adds 10%, Reset returns to 0% =====
let progress = 0;
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const message = document.getElementById("message");
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");

// Update the bar, percentage text, message and Join button together
function updateProgress() {
    const full = progress >= 100;
    bar.style.width = progress + "%";
    percent.textContent = progress + "%";
    message.textContent = full ? "Registration full!" : "";
    joinButton.disabled = full;
}

joinButton.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgress();
    }
});

resetButton.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

// Set the correct state when the page loads
updateProgress();

// ===== FAQ: each question toggles only its own answer =====
const questions = document.querySelectorAll(".collapsible");

questions.forEach(function (question) {
    question.addEventListener("click", function () {
        const panel = question.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});