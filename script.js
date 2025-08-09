const container = document.querySelector(".card-container");
const cards = document.querySelectorAll(".card");

function highlightCenter() {
    const containerRect = container.getBoundingClientRect();
    const centerY = containerRect.top + containerRect.height / 2;

    cards.forEach(card => {
        const cardRect = card.getBoundingClientRect();
        const cardCenter = cardRect.top + cardRect.height / 2;
        card.classList.toggle("highlight", Math.abs(centerY - cardCenter) < 100);
    });
}

container.addEventListener("scroll", highlightCenter);
highlightCenter();
