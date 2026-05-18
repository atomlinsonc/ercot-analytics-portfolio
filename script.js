const navLinks = document.querySelectorAll(".top-nav a");
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const updateActiveNav = () => {
  let active = null;

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 96) {
      active = section;
    }
  }

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", active && link.getAttribute("href") === `#${active.id}`);
  });
};

document.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();
