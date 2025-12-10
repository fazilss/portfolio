// project-detail.js

// Helper: get query parameter
function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

document.addEventListener("DOMContentLoaded", () => {
  // 1) Get project id from URL
  const id = getQueryParam("id");
  const project = typeof getProjectById === "function" ? getProjectById(id) : null;

  // 2) Handle missing / invalid project id
  if (!project) {
    const titleEl = document.getElementById("project-title");
    const descEl = document.getElementById("project-description");

    if (titleEl) titleEl.textContent = "Project not found";
    if (descEl) {
      descEl.textContent =
        "The project you’re looking for doesn’t exist or the link is incorrect.";
    }
    return;
  }

  // 3) Update page title
  document.title = `${project.title} · Fazila Bughari`;

  // 4) Fill in header info
  const thumbEl = document.getElementById("project-thumb");
  const categoryEl = document.getElementById("project-category");
  const titleEl = document.getElementById("project-title");

  if (thumbEl) {
    thumbEl.src = project.thumbnail || "";
    thumbEl.alt = `${project.title} thumbnail`;
  }
  if (categoryEl) categoryEl.textContent = project.category || "";
  if (titleEl) titleEl.textContent = project.title || "";

  const descEl = document.getElementById("project-description");
  if (descEl) {
    descEl.innerHTML = project.detailDescription || "";
  }

  const techListEl = document.getElementById("project-tech");
  if (techListEl) {
    techListEl.innerHTML = "";
    (project.techStack || []).forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      techListEl.appendChild(li);
    });
  }

  // Render links (GitHub, Slides, Report)
  let linksEl = document.getElementById("project-links");

  // If #project-links doesn't exist in HTML, create it above the description
  if (!linksEl && descEl && descEl.parentElement) {
    linksEl = document.createElement("div");
    linksEl.id = "project-links";
    linksEl.className = "project-links";
    descEl.parentElement.insertBefore(linksEl, descEl);
  }

  if (linksEl) {
    linksEl.innerHTML = "";

    if (project.links) {
      const { github, slide, report } = project.links;

      const makeLinkBtn = (href, label) => {
        const a = document.createElement("a");
        a.href = href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = label;
        a.className = "project-link";
        return a;
      };

      if (github) {
        linksEl.appendChild(makeLinkBtn(github, "GitHub Repository"));
      }

      if (slide) {
        linksEl.appendChild(makeLinkBtn(slide, "Slides / Presentation"));
      }

      if (report) {
        linksEl.appendChild(makeLinkBtn(report, "Report / Documentation"));
      }
    }
  }
});
