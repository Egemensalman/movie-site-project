const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");
arrows.forEach((arrow, i) => {
  const widthRatio = Math.floor(window.innerWidth / 300);
  let clickCounter = 0;
  const İmageItem = movieLists[i].querySelectorAll("img").length;
  arrow.addEventListener("click", function () {
    if (İmageItem - (5 + clickCounter) + (5 - widthRatio) >= 0) {
      clickCounter++;

      movieLists[i].style.transform = `translateX(${
        movieLists[i].computedStyleMap().get("transform")[0].x.value - 300
      }px)`;
    } else {
      movieLists[i].style.transform = "translateX(0)";
      clickCounter = 0;
    }
  });
});

// dark mode
// dark mode
const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(
  ".conteiner,.navbar,.sidebar,.sidebar i,.toggle,.toggle-ball,.movie-list-filter select,.movie-list-title"
);

ball.addEventListener("click", function () {
  items.forEach((item) => item.classList.toggle("active"));
});
