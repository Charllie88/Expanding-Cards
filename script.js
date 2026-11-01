const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((otherCard) => {
      const isSelected = otherCard === card;
      otherCard.classList.toggle("active", isSelected);
      otherCard.setAttribute("aria-pressed", String(isSelected));
    });
  });
});
