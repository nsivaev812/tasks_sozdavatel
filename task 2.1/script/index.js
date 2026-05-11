// view changes
const catalog = document.querySelector(".catalog-container");
const btnList = document.getElementById("view-catalog-list");
const btnGrid = document.getElementById("view-catalog-table");

btnList.addEventListener("click", () => {
  catalog.classList.add("list-view");
  btnGrid.classList.remove("active");
  btnList.classList.add("active");
});

btnGrid.addEventListener("click", () => {
  catalog.classList.remove("list-view");
  btnGrid.classList.add("active");
  btnList.classList.remove("active");
});

// more cards
const loadMoreBtn = document.getElementById('load-more');

loadMoreBtn.addEventListener('click', async () => {

    const response = await fetch(`https://api.thecatapi.com/v1/images/search?limit=3`);
    const data = await response.json();

    data.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        catalog.appendChild(card);
    });

    page++;
});