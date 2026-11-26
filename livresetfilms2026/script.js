const btn = document.querySelectorAll(".filter");
const allBtn = document.querySelector(".all-btn");
const booksBtn = document.querySelector(".books-btn");
const bdBtn = document.querySelector(".bd-btn");
const filmsBtn = document.querySelector(".films-btn");
const all = document.querySelectorAll("li");
const books = document.querySelectorAll(".book");
const bds = document.querySelectorAll(".bd");
const films = document.querySelectorAll(".film");

const toggle = (e) => {
  btn.forEach((elt) => {
    elt.classList.remove("active");
  });
  all.forEach((elt) => {
    elt.classList.add("hiden");
  });
  const element = e.target;
  element.classList.add("active");
  const attribut = element.getAttribute("data-id");
  const toshow = document.querySelectorAll("." + attribut);
  toshow.forEach((elt) => {
    elt.classList.remove("hiden");
  });
};

btn.forEach((elt) => {
  elt.addEventListener("click", toggle);
});

const up = document.querySelector(".up");
up.addEventListener("click", goUp);
function goUp() {
  window.scroll({
    top: 0,
    left: 100,
    behavior: "smooth",
  });
}

document.addEventListener("scroll", (e) => {
  if (window.pageYOffset > 600) {
    up.classList.remove("hiden");
  } else {
    up.classList.add("hiden");
  }
});
