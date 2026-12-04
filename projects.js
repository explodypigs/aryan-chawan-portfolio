const filters = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll("[data-tags]")];
const filterStatus = document.querySelector("#filter-status");
for (const button of filters) {
  button.addEventListener("click", () => {
    for (const filter of filters) filter.setAttribute("aria-pressed", String(filter === button));
    for (const card of cards) {
      card.hidden = button.dataset.filter !== "all" && !card.dataset.tags.split(" ").includes(button.dataset.filter);
    }
    const count = cards.filter(card => !card.hidden).length;
    filterStatus.textContent = `${count} ${count === 1 ? "project" : "projects"} shown.`;
  });
}
