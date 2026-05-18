const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".other-card");
const navLinks = document.querySelectorAll(".top-nav a");
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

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
