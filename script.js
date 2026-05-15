const header = document.querySelector("[data-header]");
const revealItems = document.querySelectorAll(".reveal");
const headlineWords = document.querySelectorAll("[data-headline] span");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");

const syncHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
};

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

const closeMobileMenu = () => {
  header.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
};

menuToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMobileMenu();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));

let activeHeadlineIndex = 0;

const rotateHeadlineWord = () => {
  if (!headlineWords.length) return;

  headlineWords.forEach((word) => word.classList.remove("is-active"));
  headlineWords[activeHeadlineIndex].classList.add("is-active");
  activeHeadlineIndex = (activeHeadlineIndex + 1) % headlineWords.length;
};

rotateHeadlineWord();
window.setInterval(rotateHeadlineWord, 1700);
