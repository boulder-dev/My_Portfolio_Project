import { projects } from "./Projects.js";

let projectsContainer = document.querySelector(".projects-container");
const projectsBoxs = projects.forEach((project) => {
  let projectBox = document.createElement("div");
  projectBox.classList.add("project-box");
  projectBox.classList.add(project.typeClassName);

  //   Image Container
  let imageDiv = document.createElement("div");
  imageDiv.className = "image";

  let imgEl = document.createElement("img");
  imgEl.setAttribute("src", project.imgUrl);

  imageDiv.append(imgEl);

  projectBox.append(imageDiv);

  //   info container
  let infoContainer = document.createElement("div");
  infoContainer.className = "info";

  //   Type Container
  let proType = document.createElement("div");
  proType.innerHTML = project.typeText;
  proType.className = "project-type";
  infoContainer.append(proType);

  //   Title Container
  let proTitle = document.createElement("h3");
  proTitle.innerHTML = project.title;
  proTitle.className = "project-title";
  infoContainer.append(proTitle);

  //   Details Container
  let proDetails = document.createElement("p");
  proDetails.innerHTML = project.description;
  proDetails.className = "details";
  infoContainer.append(proDetails);

  //   Skills Container
  let skillsContainer = document.createElement("div");
  skillsContainer.className = "skills";

  project.skills.forEach((skill) => {
    let skil = document.createElement("span");
    skil.innerHTML = skill;
    skillsContainer.append(skil);
  });
  infoContainer.append(skillsContainer);

  //   Buttons Container
  let btnsContainer = document.createElement("div");
  btnsContainer.className = "buttons";

  let firstLine = document.createElement("div");
  firstLine.className = "first-buttons";

  let firstBtn = document.createElement("a");
  firstBtn.className = "live-button";
  firstBtn.innerHTML = "Live";
  firstBtn.setAttribute("src", project.livsDemoUrl);
  firstBtn.setAttribute("target", "_blank");

  let firstBtnIcon = document.createElement("i");
  firstBtnIcon.className = "fa-solid fa-up-right-from-square";
  firstBtn.append(firstBtnIcon);

  firstLine.append(firstBtn);

  let secondBtn = document.createElement("a");
  secondBtn.className = "github-button";
  secondBtn.innerHTML = "GitHub";
  secondBtn.setAttribute("src", project.githubRepoUrl);
  secondBtn.setAttribute("target", "_blank");

  let secondBtnIcon = document.createElement("i");
  secondBtnIcon.className = "fa-brands fa-github";

  secondBtn.append(secondBtnIcon);

  firstLine.append(secondBtn);

  btnsContainer.append(firstLine);

  let secondLine = document.createElement("div");
  secondLine.className = "second-button";
  let secBtn = document.createElement("a");
  secBtn.className = "details-button";
  secBtn.setAttribute("src", "#");
  secBtn.setAttribute("target", "_blank");
  let secBtnIcon = document.createElement("i");
  secBtnIcon.className = "fa-solid fa-arrow-right";

  secBtn.append(secBtnIcon);
  secondLine.append(secBtn);

  btnsContainer.append(secondLine);

  infoContainer.append(btnsContainer);

  projectBox.append(infoContainer);
  projectsContainer.append(projectBox);
});

// classification of projects
let all = document.querySelector(".classification-box .all");
let website = document.querySelector(".classification-box .website");
let ui = document.querySelector(".classification-box .ui");
let landing = document.querySelector(".classification-box .landing");
let platform = document.querySelector(".classification-box .platform");
let app = document.querySelector(".classification-box .app");

let classs = document.querySelectorAll(".classification-box .class");
let pjs = document.querySelectorAll(".projects-container .project-box");
let webprject = document.querySelectorAll(".projects-container .website");
let uiproject = document.querySelectorAll(".projects-container .ui-clone");
let landingproject = document.querySelectorAll(
  ".projects-container .landing-page",
);
let platformproject = document.querySelectorAll(
  ".projects-container .platform",
);
let appProject = document.querySelectorAll(".projects-container .app");

website.onclick = function () {
  pjs.forEach((project) => {
    project.style.display = "none";
  });
  webprject.forEach((project) => {
    project.style.display = "block";
  });
};
ui.onclick = function () {
  pjs.forEach((project) => {
    project.style.display = "none";
  });
  uiproject.forEach((project) => {
    project.style.display = "block";
  });
};
landing.onclick = function () {
  pjs.forEach((project) => {
    project.style.display = "none";
  });
  landingproject.forEach((project) => {
    project.style.display = "block";
  });
};
platform.onclick = function () {
  pjs.forEach((project) => {
    project.style.display = "none";
  });
  platformproject.forEach((project) => {
    project.style.display = "block";
  });
};
app.onclick = function () {
  pjs.forEach((project) => {
    project.style.display = "none";
  });
  appProject.forEach((project) => {
    project.style.display = "block";
  });
};

all.onclick = function () {
  pjs.forEach((project) => {
    project.style.display = "block";
  });
};
classs.forEach((btn) => {
  btn.addEventListener("click", function () {
    all.classList.remove("active");
    website.classList.remove("active");
    ui.classList.remove("active");
    landing.classList.remove("active");
    platform.classList.remove("active");
    app.classList.remove("active");

    if (this === website) {
      website.classList.add("active");
    } else if (this === ui) {
      ui.classList.add("active");
    } else if (this === landing) {
      landing.classList.add("active");
    } else if (this === platform) {
      platform.classList.add("active");
    } else if (this === all) {
      all.classList.add("active");
    } else if (this === app) {
      app.classList.add("active");
    }
  });
});
