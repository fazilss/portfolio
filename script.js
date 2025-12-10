// script.js

// Create a project card for grids
function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "card project-card";
  article.setAttribute("data-animate", "card");

  const techPillsHtml = (project.techStack || [])
    .slice(0, 3)
    .map((t) => `<span class="pill pill-tech">${t}</span>`)
    .join("");

  article.innerHTML = `
    <div class="card-thumb-wrapper">
      <img src="${project.thumbnail}" alt="${project.title} thumbnail" class="card-thumb" />
    </div>
    <div class="card-body">
      <p class="card-category">${project.category}</p>
      <h3 class="card-title">${project.title}</h3>
      <p class="card-text">${project.shortDescription}</p>

      ${
        techPillsHtml
          ? `<div class="card-tech-pills">
                ${techPillsHtml}
             </div>`
          : ""
      }

      <div class="card-footer">
        <a class="card-link card-link-button" href="project-detail.html?id=${project.id}">
          See in-depth breakdown →
        </a>
      </div>
    </div>
  `;

  return article;
}

function populateProjectGrids() {
  const academicGrid = document.getElementById("academic-projects-grid");
  const workGrid = document.getElementById("work-projects-grid");
  const allProjectsGrid = document.getElementById("project-grid");
  if (typeof PROJECTS === "undefined") return;

  // Home page: academic projects
  if (academicGrid) {
    const academicProjects = PROJECTS.filter((p) => p.type === "academic");
    academicProjects.forEach((p) =>
      academicGrid.appendChild(createProjectCard(p))
    );
  }

  // Home page: work projects
  if (workGrid) {
    const workProjects = PROJECTS.filter((p) => p.type === "work");
    workProjects.forEach((p) =>
      workGrid.appendChild(createProjectCard(p))
    );
  }

  // Projects page: all projects
  if (allProjectsGrid) {
    PROJECTS.forEach((p) =>
      allProjectsGrid.appendChild(createProjectCard(p))
    );
  }
}

// Smooth scrolling for in-page nav links
function setupAnchorSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    link.addEventListener("click", (e) => {
      const targetId = href.substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

// IntersectionObserver for fade-in on scroll
function setupScrollAnimations() {
  const animated = document.querySelectorAll("[data-animate]");
  if (!animated.length) return;

  if (!("IntersectionObserver" in window)) {
    animated.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  animated.forEach((el) => observer.observe(el));
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  populateProjectGrids();
  setupAnchorSmoothScroll();
  setupScrollAnimations();
});
