const elements = document.querySelectorAll("section");

const reveal = () => {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (top < windowHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
};

elements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(60px)";
  el.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", reveal);
reveal();
 

const toggleBtn = document.getElementById("lang-toggle");
let currentLang = "en";

const translations = {
  en: {
    aboutTitle: "ABOUT ME",
    aboutText: "Fast learner of new ideas and concepts, either as a developer creating and innovating solutions. Available to work on projects, motivated to achieve goals. Ability to work under pressure. Full-time availability.",
    skillsTitle: "SKILLS",
    experienceTitle: "EXPERIENCE",
    contactTitle: "CONTACT"
  },
  es: {
    aboutTitle: "SOBRE MI",
    aboutText: "Aprendo con rapidez nuevas ideas y conceptos, ya sea como desarrolladora creando e innovando soluciones. Disponible para trabajar en proyectos motivada a conseguir objetivos. Habilidad para trabajar bajo presión. Disponibilidad tiempo completo.",
    skillsTitle: "HABILIDADES",
    experienceTitle: "EXPERIENCIA",
    contactTitle: "CONTACTO"
  }
};

toggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "es" : "en";
  toggleBtn.textContent = currentLang === "en" ? "ES" : "EN";

  document.querySelectorAll("[data-key]").forEach(element => {
    const key = element.getAttribute("data-key");
    element.textContent = translations[currentLang][key];
  });
});
