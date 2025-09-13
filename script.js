// responsive.js

// Function to apply responsive classes based on screen size
function applyResponsiveLayout() {
  const width = window.innerWidth;
  const body = document.body;

  body.classList.remove("mobile", "tablet", "desktop");

  if (width <= 600) {
    body.classList.add("mobile");
  } else if (width <= 992) {
    body.classList.add("tablet");
  } else {
    body.classList.add("desktop");
  }
}

// Run on load
window.addEventListener("load", applyResponsiveLayout);

// Run on resize
window.addEventListener("resize", applyResponsiveLayout);

// Optional: Toggle nav on small screens
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const toggleBtn = document.createElement("button");
  toggleBtn.innerText = "☰ Menu";
  toggleBtn.id = "navToggle";
  toggleBtn.style.display = "none";

  // Add the button before nav content
  nav.parentNode.insertBefore(toggleBtn, nav);

  toggleBtn.addEventListener("click", () => {
    nav.classList.toggle("show");
  });

  // Show/hide toggle button depending on screen size
  function handleToggleButton() {
    if (window.innerWidth <= 600) {
      toggleBtn.style.display = "block";
      nav.classList.remove("show");
    } else {
      toggleBtn.style.display = "none";
      nav.classList.remove("show");
    }
  }

  window.addEventListener("resize", handleToggleButton);
  handleToggleButton();
});
