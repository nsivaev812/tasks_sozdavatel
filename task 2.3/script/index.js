function setPlusIcon() {
  const allLi = document.querySelectorAll("li");

  allLi.forEach((li) => {
    const nestedList = li.querySelector("ul, ol");

    if (nestedList) {
      li.classList.add("plus-icon");
      const link = li.querySelector("a");
      if (link) {
        link.onclick = aClick;
      }
    }
  });
}

function aClick(e) {
  const link = e.currentTarget;
  const parentLi = link.closest("li");
  const nestedList = parentLi.querySelector(":scope > ul, :scope > ol");

  if (!nestedList) {
    return true;
  }

  if (nestedList.classList.contains("hidden-list")) {
    nestedList.classList.remove("hidden-list");
    nestedList.classList.add("visible-list");

    parentLi.classList.remove("plus-icon");
    parentLi.classList.add("minus-icon");
  } else {
    nestedList.classList.remove("visible-list");
    nestedList.classList.add("hidden-list");
    parentLi.classList.remove("minus-icon");
    parentLi.classList.add("plus-icon");
  }

  e.preventDefault();
  return false;
}

window.addEventListener("DOMContentLoaded", setPlusIcon);
