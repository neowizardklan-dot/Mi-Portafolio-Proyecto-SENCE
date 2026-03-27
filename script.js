/**
 * Portafolio Profesional - Guillermo San Martin
 * Especialidad: Front End Developer Trainee
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Desplazamiento suave (Smooth Scroll) para los enlaces de navegación
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = link.getAttribute('href');
      const targetSection = document.querySelector(sectionId);

      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 70, // Ajuste por el menú pegajoso
          behavior: 'smooth',
        });
      }
    });
  });

  // 2. Efecto de revelación al hacer scroll (Scroll Reveal)
  // Esto demuestra manejo de Intersection Observer API
  const sections = document.querySelectorAll('section');

  const revealOption = {
    threshold: 0.1,
  };

  const revealCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(revealCallback, revealOption);

  sections.forEach((section) => {
    section.style.opacity = '0';
    section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    section.style.transform = 'translateY(20px)';
    observer.observe(section);
  });

  // 3. Simulación de lógica POO (Concepto de TaskFlow)
  // Esto es para que si un reclutador abre la consola, vea tu código
  console.log(
    '%c Portafolio de Guillermo San Martin cargado ',
    'color: white; background: #0d6efd; font-weight: bold;'
  );

  class PortfolioProject {
    constructor(name, tech) {
      this.name = name;
      this.tech = tech;
    }

    logDetails() {
      console.log(`Proyecto: ${this.name} | Tecnologías: ${this.tech.join(', ')}`);
    }
  }

  const taskFlow = new PortfolioProject('TaskFlow', ['JS ES6', 'POO', 'SASS']);
  taskFlow.logDetails();
});

// Estilos extra para la animación de revelación (puedes sumarlos a tu style.css)
// .visible { opacity: 1 !important; transform: translateY(0) !important; }
