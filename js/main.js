/*
added visitor form stuff
*/
function showSection(id) {
  const sections = document.querySelectorAll("main section");
  sections.forEach(s => s.style.display = "none");
  document.getElementById(id).style.display = "block";
}

const themeToggle = document.getElementById("themeToggle");
let themeLink = null;

themeToggle.addEventListener("click", () => {
  if (!themeLink) {
    themeLink = document.createElement("link");
    themeLink.rel = "stylesheet";
    themeLink.href = "css/light.css";
    themeLink.id = "lightTheme";
    document.head.appendChild(themeLink);
    themeToggle.textContent = "Dark Mode";
    themeToggle.setAttribute("aria-pressed", "true");
  } else {
    themeLink.remove();
    themeLink = null;
    themeToggle.textContent = "Light Mode";
    themeToggle.setAttribute("aria-pressed", "false");
  }
});
document.addEventListener("DOMContentLoaded", function() {
  initValidation("#myform");
});

function initValidation(formSelector) {
  const form = document.querySelector(formSelector);

  form.addEventListener("submit", function(event) {
    event.preventDefault();
    event.stopPropagation();

    if (validateForm()) {
      form.style.display = "none";
      document.getElementById("thankYou").style.display = "block";
    }
  });

  form.querySelectorAll("input, textarea").forEach(el => {
    el.addEventListener("change", () => {
      if (el.id === "zip") checkFormat("zip","Invalid zip format",zipRegex);
      else if (el.id === "phone") checkFormat("phone","Invalid phone format",phoneRegex);
      else if (el.id === "email") checkFormat("email","Invalid email format",emailRegex);
      else if (el.id === "state") validateState("state","Invalid state abbreviation");
      else checkRequired(el.id,"This field is required");
    });
  });
}
