// 4. Automatic Slideshow
let slideIndex = 0;
showSlides();

function showSlides() {
    let slides = document.getElementsByClassName("mySlides");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }    
    slides[slideIndex - 1].style.display = "block";  
    setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// 6. Progress Bar Animation
function animateProgressBar() {
    const elem = document.getElementById("travelProgressBar");   
    let width = 0;
    const target = 84; // 42 out of 50 countries = 84%
    
    const interval = setInterval(function() {
        if (width >= target) {
            clearInterval(interval);
        } else {
            width++; 
            elem.style.width = width + '%'; 
            elem.innerHTML = width + '%';
        }
    }, 20);
}

// Run progress bar automatically when the page loads
window.onload = animateProgressBar;

// 7. Collapsible Section Interactivity
const collapsibles = document.getElementsByClassName("collapsible");

for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function() {
        this.classList.toggle("active");
        const content = this.nextElementSibling;
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        } 
    });
}
