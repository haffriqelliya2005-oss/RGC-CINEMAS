document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".movie-hero");
  if (!hero) return;

  const slides = [...hero.querySelectorAll(".movie-slide")];
  const dots = [...hero.querySelectorAll(".slide-dot")];

  if (slides.length < 2 || dots.length !== slides.length) {
    console.error("The carousel needs at least two slides and one dot per slide.");
    return;
  }

  let current = Math.max(0, slides.findIndex(slide => slide.classList.contains("active")));
  let startX = 0;
  let startY = 0;
  let dragX = 0;
  let direction = 0;
  let nextSlide = -1;
  let pointerId = null;

  function setX(slide, x) {
    slide.style.transform = `translateX(${x}px)`;
  }

  function updateActive() {
    slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  }

  function resetSlides() {
    slides.forEach((slide, i) => {
      setX(slide, i === current ? 0 : hero.clientWidth);
    });
  }

  function goTo(index) {
    const next = (index + slides.length) % slides.length;
    if (next === current) return;

    const dir = next === (current + 1) % slides.length ? 1 : -1;
    const outgoing = current;
    const distance = hero.clientWidth;

    setX(slides[next], dir * distance);
    void hero.offsetWidth;

    slides[ outgoing ].style.transform = `translateX(${-dir * distance}px)`;
    setX(slides[next], 0);

    current = next;
    updateActive();

    setTimeout(resetSlides, 600);
  }

  dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));

  hero.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.target.closest("a, button")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    dragX = 0;
    direction = 0;
    nextSlide = -1;
    hero.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", event => {
    if (event.pointerId !== pointerId) return;

    const dx = event.clientX - startX;
    const dy = event.clientY - startY;

    if (!direction) {
      if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(dy)) return;
      direction = dx < 0 ? 1 : -1;
      nextSlide = (current + direction + slides.length) % slides.length;
      setX(slides[nextSlide], direction * hero.clientWidth);
    }

    event.preventDefault();
    dragX = dx;
    setX(slides[current], dx);
    setX(slides[nextSlide], direction * hero.clientWidth + dx);
  }, { passive: false });

  window.addEventListener("pointerup", event => {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    hero.classList.remove("is-dragging");

    if (!direction) {
      resetSlides();
      return;
    }

    if (Math.abs(dragX) > Math.max(60, hero.clientWidth * 0.15)) {
      const previous = current;
      current = nextSlide;
      updateActive();
      setX(slides[previous], -direction * hero.clientWidth);
      setX(slides[current], 0);
    } else {
      setX(slides[current], 0);
      setX(slides[nextSlide], direction * hero.clientWidth);
    }

    direction = 0;
    nextSlide = -1;
    setTimeout(resetSlides, 600);
  });

  window.addEventListener("pointercancel", () => {
    if (pointerId === null) return;
    pointerId = null;
    direction = 0;
    nextSlide = -1;
    hero.classList.remove("is-dragging");
    resetSlides();
  });

  updateActive();
  resetSlides();
});
const promotions = {
  "doom-popcorn": {
    bannerTitle: "BRING DOOM HOME!",
    title: "Dr Doom Popcorn Bucket",
    image: "Doompopcorn1.JPG",
    period: "From 16 December 2026 onwards, while stocks last.",
    locations: "All RGC Cinema locations.",
    purchase: "You can purchase this promotion via the RGC website, app or F&B counter.",
    terms: "• Images shown are for illustration purposes only. Please check the participating cinema for actual product appearance and availability."
  },
  "keycaps": {
    bannerTitle: "KEYCAPS, ASSEMBLE!",
    title: "Marvel Keycaps",
    image: "KeyChain1.JPG",
    period: "Available while stocks last.",
    locations: "Selected RGC Cinema locations.",
    purchase: "Purchase through the RGC website, app or F&B counter.",
    terms: "• Images shown are for illustration purposes. Designs and availability may vary."
  },
  "collectible": {
    bannerTitle: "BRING THE BATTLE HOME!",
    title: "Marvel Collectible Figure",
    image: "Blookies.JPG",
    period: "Available while stocks last.",
    locations: "Selected RGC Cinema locations.",
    purchase: "Ask at the F&B counter for availability.",
    terms: "• Images shown are for illustration purposes. Designs and availability may vary."
  },
  "wrapped": {
    bannerTitle: "YOUR RGC 2026 WRAPPED IS HERE!",
    title: "RGC 2026 Wrapped",
    image: "WRAPPED.JPG",
    period: "Available for a limited period.",
    locations: "View participating activities in the RGC app.",
    purchase: "Open the RGC app to view your wrapped summary.",
    terms: "• Availability and participation may vary."
  },
  "dune-mugs": {
    bannerTitle: "LIMITED-EDITION COLLECTIBLE",
    title: "Dune Limited-edition Mug",
    image: "MUGS.JPG",
    period: "Available while stocks last.",
    locations: "Selected RGC Cinema locations.",
    purchase: "Purchase through the RGC website, app or F&B counter.",
    terms: "• Images shown are for illustration purposes."
  },
  "dune-poster": {
    bannerTitle: "OWN A PIECE OF DUNE",
    title: "Dune Exclusive Poster",
    image: "Duneposter.JPG",
    period: "Available while stocks last.",
    locations: "Selected RGC Cinema locations.",
    purchase: "Ask at the cinema counter for availability.",
    terms: "• Poster availability may vary by location."
  },
  "imax-poster": {
    bannerTitle: "THE EPIC CONCLUSION",
    title: "Dune IMAX Poster",
    image: "iMAXdune.JPG",
    period: "Available during the promotion period.",
    locations: "Participating IMAX locations.",
    purchase: "Check with the cinema for availability.",
    terms: "• Images shown are for illustration purposes."
  },
  "rewards": {
    bannerTitle: "HOW TO REDEEM YOUR REWARDS",
    title: "RGC Rewards",
    image: "MovieClub.JPG",
    period: "Check the RGC app for current reward dates.",
    locations: "Available to eligible RGC members.",
    purchase: "Open the RGC app to view and redeem rewards.",
    terms: "• Rewards are subject to availability and applicable terms."
  }
};

const params = new URLSearchParams(window.location.search);
const item = params.get("item") || "doom-popcorn";
const promotion = promotions[item] || promotions["doom-popcorn"];

document.querySelector("#promotion-banner-title").textContent = promotion.bannerTitle;
document.querySelector("#promotion-title").firstChild.textContent = promotion.title + " ";
document.querySelector("#promotion-period").textContent = promotion.period;
document.querySelector("#promotion-locations").textContent = promotion.locations;
document.querySelector("#promotion-purchase").textContent = promotion.purchase;
document.querySelector("#promotion-terms").textContent = promotion.terms;

const image = document.querySelector("#promotion-image");
image.src = promotion.image;
image.alt = promotion.title;

const viewMore = document.querySelector("#view-more");
const terms = document.querySelector("#promotion-terms");

viewMore.addEventListener("click", () => {
  const expanded = viewMore.getAttribute("aria-expanded") === "true";
  viewMore.setAttribute("aria-expanded", String(!expanded));
  terms.hidden = expanded;
});

document.querySelector("#buy-now").addEventListener("click", () => {
  window.location.href = "food-drinks.html";
});