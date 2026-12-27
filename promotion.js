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