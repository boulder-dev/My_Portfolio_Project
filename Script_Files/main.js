let navLinks = document.querySelector("header .nav-links .links");
let listIcon = document.querySelector("header .nav-links i");

listIcon.addEventListener("click", function (e) {
  e.stopPropagation();
  navLinks.classList.toggle("show");
  navLinks.style = "height: fit-content; transition: 0.5s;";
});

// إخفاء القائمة عند الضغط خارجها
document.addEventListener("click", function (e) {
  if (!navLinks.contains(e.target) && !listIcon.contains(e.target)) {
    navLinks.classList.remove("show");
  }
});

// إخفاء القائمة عند عمل Scroll
window.addEventListener("scroll", function () {
  navLinks.classList.remove("show");
});

let arrowBtn = document.querySelector("body .arrow");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 700) {
    arrowBtn.style.display = "flex";
  } else {
    arrowBtn.style.display = "none";
  }
});

arrowBtn.addEventListener("click", function () {
  window.scrollTo(0, 0);
});

window.scrollTo(0, 50);

// Get Setting Box
document
  .querySelector(".setting .setting-btn i")
  .addEventListener("click", function () {
    document
      .querySelector(".setting .setting-btn i")
      .classList.toggle("fa-gear");
    document
      .querySelector(".setting .setting-btn i")
      .classList.toggle("fa-xmark");
    if (
      document.querySelector(".setting .setting-btn i").classList[1] ===
      "fa-gear"
    ) {
      document.querySelector(".setting .setting-btn i").style.fontSize = "20px";
    } else {
      document.querySelector(".setting .setting-btn i").style.fontSize = "25px";
    }
    document.querySelector(".setting").classList.toggle("open");
    if (document.querySelector(".setting").classList[1] === "open") {
      document.querySelector(".setting .setting-btn").style =
        "right: 5px ; top : 5px ; border-radius: 50%";
    } else {
      document.querySelector(".setting .setting-btn").style =
        "right: -40px; top: 0";
    }
  });

// Check If There's Local Storage Color Option
let mainColor = localStorage.getItem("color_option");

if (mainColor != null) {
  document.documentElement.style.setProperty("--primary-color", mainColor);

  // Check For Active Class
  document.querySelectorAll(".colors-list li").forEach((element) => {
    element.classList.remove("active");

    //   Add Active Class On Element With Data Color === Local Storage Item
    if (element.dataset.color === mainColor) {
      // Add Active Class
      element.classList.add("active");
    }
  });
}
// Switch Colors
const colorsLi = document.querySelectorAll(".colors-list li");

colorsLi.forEach((li) => {
  // loop On Li
  li.addEventListener("click", (e) => {
    // Set Color On Root
    document.documentElement.style.setProperty(
      "--primary-color",
      e.target.dataset.color,
    );

    // Set Color On Local Storage
    localStorage.setItem("color_option", e.target.dataset.color);

    // Remove Active Class From All Childrens
    e.target.parentElement.querySelectorAll(".active").forEach((element) => {
      element.classList.remove("active");
    });

    // Add Active Class On current Element
    e.target.classList.add("active");
  });
});
