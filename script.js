// script.js

const themeToggle = document.getElementById("theme-toggle");
const langToggle = document.getElementById("lang-toggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if(document.body.classList.contains("light-mode")){
    themeToggle.innerHTML = "☀️";
  } else {
    themeToggle.innerHTML = "🌙";
  }

});

let currentLang = "pt";

langToggle.addEventListener("click", () => {

  const elements = document.querySelectorAll("[data-pt]");

  if(currentLang === "pt"){

    elements.forEach(el => {
      el.innerText = el.getAttribute("data-en");
    });

    currentLang = "en";
    langToggle.innerHTML = "PT";

  } else {

    elements.forEach(el => {
      el.innerText = el.getAttribute("data-pt");
    });

    currentLang = "pt";
    langToggle.innerHTML = "EN";

  }

});