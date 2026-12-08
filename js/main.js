// This file contains interactive features for all three pages

// Elements used on every page
const themeToggle = document.getElementById("themeToggle");
const savedCountBadge = document.getElementById("savedCount");

// Elements that only exist on some pages 
const projectList = document.getElementById("projectList");   // index.html
const readMoreBtn = document.getElementById("readMoreBtn");   // detail.html
const moreText = document.getElementById("moreText");         // detail.html
const messageBox = document.getElementById("message");        // contact.html
const charCount = document.getElementById("charCount");       // contact.html
const contactForm = document.getElementById("contactForm");   // contact.html
const formMessage = document.getElementById("formMessage");   // contact.html

let savedCount = 0;


// Feature 1: Dark mode toggle 
// Switches the page between light and dark mode
function toggleTheme() {
  const html = document.documentElement;

  if (html.getAttribute("data-bs-theme") === "dark") {
    html.setAttribute("data-bs-theme", "light");
    themeToggle.textContent = "Dark mode";
    themeToggle.setAttribute("aria-pressed", "false");
  } else {
    html.setAttribute("data-bs-theme", "dark");
    themeToggle.textContent = "Light mode";
    themeToggle.setAttribute("aria-pressed", "true");
  }
}
themeToggle.addEventListener("click", toggleTheme);


// Feature 2: Project cards from data.js 
// Builds one card for each project and puts them on the page
function renderProjects() {
  let cardsHTML = "";

  for (const project of projects) {
    cardsHTML += `
      <div class="col-12 md:col-6 lg:col-4">
        <article class="card h-100 project-card">
          <img src="${project.image}" class="card-img-top" alt="Cover image for ${project.title}">
          <div class="card-body">
            <div class="card-meta">
              <span class="badge badge-subtle theme-primary">${project.category}</span>
              <span>${project.year}</span>
            </div>
            <h3 class="h5" id="title-${project.id}">${project.title}</h3>
            <p>${project.description}</p>
          </div>
          <div class="card-footer d-flex gap-2">
            <button type="button" class="btn-outline theme-primary btn-sm details-btn" data-id="${project.id}" data-bs-toggle="dialog" data-bs-target="#projectDialog" aria-describedby="title-${project.id}">Details</button>
            <button type="button" class="btn-outline theme-primary btn-sm save-btn" aria-pressed="false" aria-describedby="title-${project.id}">Save</button>
          </div>
        </article>
      </div>
    `;
  }
  projectList.innerHTML = cardsHTML;
}


// Feature 3: Saved items counter
// Saves or unsaves one project and updates the navigation bar badge
function toggleSave(event) {
  const button = event.currentTarget;

  if (button.getAttribute("aria-pressed") === "true") {
    button.setAttribute("aria-pressed", "false");
    button.textContent = "Save";
    button.classList.replace("btn-solid", "btn-outline");
    savedCount = savedCount - 1;
  } else {
    button.setAttribute("aria-pressed", "true");
    button.textContent = "Saved";
    button.classList.replace("btn-outline", "btn-solid");
    savedCount = savedCount + 1;
  }
  savedCountBadge.textContent = savedCount;
}


// Feature 4: Project details dialog
// Fills the dialog with the clicked project's information
function showDetails(event) {
  const id = Number(event.currentTarget.dataset.id);
  let project = null;

  for (const item of projects) {
    if (item.id === id) {
      project = item;
    }
  }

  document.getElementById("dialogTitle").textContent = project.title;
  document.getElementById("dialogMeta").textContent = `${project.category} · ${project.year}`;
  document.getElementById("dialogText").textContent = project.description;
  document.getElementById("dialogSkills").textContent = `Skills: ${project.skills.join(", ")}`;

  // Only the Turtle Island project has a full case study page
  document.getElementById("dialogLink").hidden = project.id !== 1;
}

// Only run the card code on the page that has the project list
if (projectList) {
  renderProjects();

  const saveButtons = document.querySelectorAll(".save-btn");
  for (const button of saveButtons) {
    button.addEventListener("click", toggleSave);
  }

  const detailsButtons = document.querySelectorAll(".details-btn");
  for (const button of detailsButtons) {
    button.addEventListener("click", showDetails);
  }
}


// Feature 5: Read more / Show less (detail.html)
// Shows or hides the extra results text
function toggleReadMore() {
  if (moreText.hidden) {
    moreText.hidden = false;
    readMoreBtn.textContent = "Show less";
    readMoreBtn.setAttribute("aria-expanded", "true");
  } else {
    moreText.hidden = true;
    readMoreBtn.textContent = "Read more";
    readMoreBtn.setAttribute("aria-expanded", "false");
  }
}

if (readMoreBtn) {
  readMoreBtn.addEventListener("click", toggleReadMore);
}


// Feature 6: Live character counter and form (contact.html) 
// Shows how many characters have been typed in the message box
function updateCharCount() {
  charCount.textContent = `${messageBox.value.length} / 500 characters`;
}

// Checks the form and shows a thank you message (no backend)
function handleSubmit(event) {
  event.preventDefault();

  if (contactForm.checkValidity()) {
    formMessage.hidden = false;
    contactForm.reset();
    updateCharCount();
  } else {
    contactForm.reportValidity();
  }
}

if (contactForm) {
  messageBox.addEventListener("input", updateCharCount);
  contactForm.addEventListener("submit", handleSubmit);
}