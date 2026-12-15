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
