// Navegación móvil
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const navList = document.querySelector(".nav-list");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenuBtn.classList.toggle("active");
  navList.classList.toggle("active");
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    mobileMenuBtn.classList.remove("active");
    navList.classList.remove("active");
  })
);

// Efecto de scroll en la navegación
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(26, 26, 26, 0.98)";
    header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.3)";
  } else {
    header.style.background = "rgba(26, 26, 26, 0.95)";
    header.style.boxShadow = "none";
  }
});

// Animación de aparición al hacer scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observar elementos para animación
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".service-card, .contact-card, .feature-item"
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    el.style.position = "relative";
    el.style.zIndex = "3";
    el.style.clear = "both";
    observer.observe(el);
  });
});

// Efecto de hover en las tarjetas de servicios
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)";
  });
});

// Efecto de hover en los elementos de contacto
document.querySelectorAll(".contact-card").forEach((item) => {
  item.addEventListener("mouseenter", function () {
    this.style.transform = "translateX(10px)";
  });

  item.addEventListener("mouseleave", function () {
    this.style.transform = "translateX(0)";
  });
});

// Formulario de contacto
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Obtener los valores del formulario
    const formData = new FormData(this);
    const nombre = formData.get("nombre");
    const email = formData.get("email");
    const telefono = formData.get("telefono");
    const servicio = formData.get("servicio");
    const mensaje = formData.get("mensaje");

    // Validación básica
    if (!nombre || !email || !telefono || !servicio || !mensaje) {
      showNotification(
        "Por favor, completa todos los campos obligatorios.",
        "error"
      );
      return;
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showNotification("Por favor, introduce un email válido.", "error");
      return;
    }

    // Simular envío del formulario
    const submitBtn = this.querySelector(".submit-button");
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML =
      '<span>Enviando...</span><i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;

    // Simular delay de envío
    setTimeout(() => {
      showNotification(
        "¡Mensaje enviado con éxito! Te contactaremos pronto.",
        "success"
      );
      this.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 2000);
  });
}

// Función para mostrar notificaciones
function showNotification(message, type) {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${
              type === "success" ? "check-circle" : "exclamation-circle"
            }"></i>
            <span>${message}</span>
        </div>
    `;

  document.body.appendChild(notification);

  // Animar entrada
  setTimeout(() => {
    notification.classList.add("show");
  }, 100);

  // Remover después de 3 segundos
  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Animación de los campos del formulario
document
  .querySelectorAll(".form-group input, .form-group textarea")
  .forEach((field) => {
    field.addEventListener("focus", function () {
      this.parentElement.classList.add("focused");
    });

    field.addEventListener("blur", function () {
      if (!this.value) {
        this.parentElement.classList.remove("focused");
      }
    });

    // Si el campo ya tiene valor al cargar
    if (field.value) {
      field.parentElement.classList.add("focused");
    }
  });

// Lazy loading para el mapa
document.addEventListener("DOMContentLoaded", () => {
  const mapIframe = document.querySelector(".map-container iframe");
  if (mapIframe) {
    mapIframe.setAttribute("loading", "lazy");
  }
});

// Función para mostrar/ocultar elementos según el scroll
function handleScrollAnimation() {
  const elements = document.querySelectorAll(
    ".service-card, .contact-card, .feature-item"
  );
  const windowHeight = window.innerHeight;

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add("animate");
    }
  });
}

// Event listener para el scroll
window.addEventListener("scroll", handleScrollAnimation);

// Inicializar animaciones al cargar la página
window.addEventListener("load", handleScrollAnimation);

// Efecto de parallax suave en el hero
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const heroBackground = document.querySelector(".hero-background");
  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Animación de las tarjetas flotantes
document.addEventListener("DOMContentLoaded", () => {
  const floatingElements = document.querySelectorAll(".floating-element");
  floatingElements.forEach((element, index) => {
    const speed = element.getAttribute("data-speed") || 1;
    setInterval(() => {
      element.style.transform = "translateY(-20px) rotate(180deg)";
      setTimeout(() => {
        element.style.transform = "translateY(0px) rotate(0deg)";
      }, 1000);
    }, 3000 + index * 1000);
  });
});

// Efecto de partículas en el hero
function createParticles() {
  const particlesContainer = document.querySelector(".hero-particles");
  if (!particlesContainer) return;

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 20 + "s";
    particle.style.animationDuration = Math.random() * 10 + 10 + "s";
    particlesContainer.appendChild(particle);
  }
}

// Inicializar partículas
document.addEventListener("DOMContentLoaded", createParticles);

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// Efecto de typing para el título
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Aplicar efecto de typing al título principal
document.addEventListener("DOMContentLoaded", () => {
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    setTimeout(() => {
      typeWriter(heroTitle, originalText, 50);
    }, 1000);
  }
});
