// ===== Smooth Scrolling for Nav Links =====
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    window.scrollTo({
      top: targetSection.offsetTop - 50, // offset for sticky nav
      behavior: 'smooth'
    });
  });
});

// ===== Contact Form Handling =====
const contactForm = document.querySelector('form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // prevent page refresh

    alert("Thank you for contacting me! I’ll get back to you soon.");
    contactForm.reset();
  });
}

// ===== Scroll to Top Button =====
const scrollBtn = document.createElement("button");
scrollBtn.innerText = "↑";
scrollBtn.id = "scrollToTop";
document.body.appendChild(scrollBtn);

// Button style via JS (you can move to CSS if preferred)
scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.padding = "10px 15px";
scrollBtn.style.fontSize = "18px";
scrollBtn.style.border = "none";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.background = "#00adb5";
scrollBtn.style.color = "#fff";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.boxShadow = "0 2px 5px rgba(0,0,0,0.2)";

// Show button when scrolled down
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

// Scroll to top on click
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
