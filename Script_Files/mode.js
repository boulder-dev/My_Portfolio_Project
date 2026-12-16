let light = document.querySelector(".setting-container .mode span");
let lightIcon = document.querySelector(".setting-container .mode span i");

let sun = "sun";
let moon = "moon";
if (localStorage.getItem("mode") !== "light") {
  localStorage.setItem("mode", "dark");
}
let lightMood = () => {
  lightIcon.classList.toggle("fa-moon");
  lightIcon.classList.toggle("fa-sun");

  document.body.classList.toggle("light");
  light.classList.toggle("light");
  lightIcon.classList.toggle(lightIcon.classList[1].slice(3) == sun);
  if (light.className === "light") {
    localStorage.setItem("mode", "light");
    document.documentElement.style.setProperty("--bg-color", "white");
    document.documentElement.style.setProperty("--text-color", "#555353");
    document.documentElement.style.setProperty("--secondary-bg", "#eee");
    document.documentElement.style.setProperty("--nav-text-color", "#f5f2f2");
    document.documentElement.style.setProperty("--text-skill-color", "white");
    document.documentElement.style.setProperty("--setting-i-color", "#555353");
    document.documentElement.style.setProperty("--logo-bg-color", "#3c3939e3");
    document.documentElement.style.setProperty("--github-color", "black");
  } else if (light.className !== "light") {
    localStorage.setItem("mode", "dark");
    document.documentElement.style.setProperty("--bg-color", "#0d0d0d");
    document.documentElement.style.setProperty("--text-color", "#f5f5f5");
    document.documentElement.style.setProperty("--secondary-bg", "#151515");
    document.documentElement.style.setProperty("--nav-text-color", "#777");
    document.documentElement.style.setProperty("--text-skill-color", "#555353");
    document.documentElement.style.setProperty("--setting-i-color", "#777");
    document.documentElement.style.setProperty("--logo-bg-color", "#383635");
    document.documentElement.style.setProperty("--github-color", "white");
  }
};
window.addEventListener("load", () => {
  if (localStorage.getItem("mode") === "light") {
    lightMood();
  }
});
light.addEventListener("click", () => {
  lightMood();
});
