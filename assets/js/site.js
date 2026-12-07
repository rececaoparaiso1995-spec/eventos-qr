/* ==========================================================================
   Paraíso Villas & Spa — comportamento partilhado
   ========================================================================== */

/* --------------------------------------------------------------------------
   LINK DE AGENDAMENTO
   --------------------------------------------------------------------------
   COLE AQUI O LINK DA REUNIÃO quando estiver disponível.
   Exemplo: const AGENDA_URL = "https://calendly.com/paraiso/eventos";
   Todos os botões "Agende a sua reunião" do site usam este link.
   -------------------------------------------------------------------------- */
const AGENDA_URL = "https://calendar.app.google/JT3F9KC6776KW7Xw6"; // <-- COLE AQUI O LINK

document.querySelectorAll("[data-agenda]").forEach((link) => {
  if (AGENDA_URL) {
    link.href = AGENDA_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "mailto:eventos@paraisovillas.pt?subject=Agendar%20reuni%C3%A3o";
  }
});

/* --------------------------------------------------------------------------
   Cabeçalho: muda de aspeto ao fazer scroll
   -------------------------------------------------------------------------- */

const header = document.getElementById("siteHeader");

if (header) {
  const root = document.documentElement;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    root.style.setProperty("--header-h", header.offsetHeight + "px");
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);
}

/* --------------------------------------------------------------------------
   Menu móvel
   -------------------------------------------------------------------------- */

const navToggle = document.querySelector(".nav-toggle");
const mobileNav = document.getElementById("mobileNav");
const mobileBackdrop = document.getElementById("mobileBackdrop");

if (navToggle && mobileNav && mobileBackdrop) {
  const setMenu = (open) => {
    navToggle.setAttribute("aria-expanded", String(open));
    mobileNav.dataset.open = String(open);
    mobileBackdrop.dataset.open = String(open);
    document.body.classList.toggle("is-locked", open);
  };

  navToggle.addEventListener("click", () => {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });

  mobileBackdrop.addEventListener("click", () => setMenu(false));

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
}

/* --------------------------------------------------------------------------
   Entrada suave dos blocos ao fazer scroll
   -------------------------------------------------------------------------- */

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
