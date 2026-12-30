let skill = document.querySelectorAll(
  ".skills .skills-container .skill-box .percentage",
);
let before;

window.addEventListener("scroll", () => {
  if (window.scrollY >= 2000) {
    for (let i = 0; i < skill.length; i++) {
      let skillValue = skill[i].attributes.width.value;
      skill[i].firstChild.style.width = skillValue;
    }
  }
});
/*
history.scrollRestoration = "manual";
window.addEventListener("scroll", () => {
  localStorage.setItem("position", window.scrollY);
});

window.addEventListener("load", () => {
  const savedPosition = localStorage.getItem("position");
  if (savedPosition !== null) {
    setTimeout(() => {
      window.scrollTo(0, Number(savedPosition));
    }, 1000);
  }
});
*/

history.scrollRestoration = "manual";

let scrollTimer;

window.addEventListener("scroll", () => {
  clearTimeout(scrollTimer);

  scrollTimer = setTimeout(() => {
    localStorage.setItem("position", window.scrollY);
  }, 100);
});

window.addEventListener("load", () => {
  const savedPosition = localStorage.getItem("position");

  if (savedPosition !== null) {
    setTimeout(() => {
      window.scrollTo({
        top: Number(savedPosition),
        behavior: "instant",
      });
    }, 2000);
  }
});

