document.addEventListener("DOMContentLoaded", () => {
  const modal = document.querySelector("#booking-modal");
  const openButton = document.querySelector("#start-booking");
  const cancelButton = document.querySelector("#cancel-booking");
  const stateSelect = document.querySelector("#booking-state");
  const cinemaSelect = document.querySelector("#booking-cinema");
  const confirmButton = document.querySelector("#confirm-booking");
  const message = document.querySelector("#booking-message");

  if (!modal || !openButton) return;

  const cinemasByState = {
    "Kuala Lumpur": ["TGV Suria KLCC", "TGV Pavilion KL", "TGV 1 Utama"],
    "Selangor": ["TGV Sunway Pyramid", "TGV Setia City Mall", "TGV IOI City Mall"],
    "Johor": ["TGV Tebrau City", "TGV Paradigm Mall Johor Bahru"],
    "Penang": ["TGV Gurney Plaza", "TGV Queensbay Mall"],
    "Perak": ["TGV Ipoh Parade", "TGV AEON Mall Kinta City"],
    "Sabah": ["TGV Imago Shopping Mall"],
    "Sarawak": ["TGV Vivacity Megamall"]
  };

  function closeModal() {
    modal.hidden = true;
    message.textContent = "";
    openButton.focus();
  }

  openButton.addEventListener("click", () => {
    modal.hidden = false;
    stateSelect.focus();
  });

  cancelButton.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });

  stateSelect.addEventListener("change", () => {
    cinemaSelect.replaceChildren(new Option("Select a cinema", ""));
    const cinemas = cinemasByState[stateSelect.value] || [];

    cinemas.forEach(cinema => {
      cinemaSelect.add(new Option(cinema, cinema));
    });

    cinemaSelect.disabled = cinemas.length === 0;
    confirmButton.disabled = true;
    message.textContent = "";
  });

  cinemaSelect.addEventListener("change", () => {
    confirmButton.disabled = !cinemaSelect.value;
    message.textContent = "";
  });

  confirmButton.addEventListener("click", () => {
    if (!stateSelect.value || !cinemaSelect.value) return;

    message.textContent =
      `Cinema selected: ${cinemaSelect.value}. Booking selection confirmed.`;
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
});
