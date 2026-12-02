
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===

const MY_NAME = "Manisha";
const MY_BRANCH = "1st Year Engineering Student";
const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6";
const BACKGROUND_COLOR = "#090d16";
const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/your-username";
const LINKEDIN_URL = "https://www.linkedin.com/in/your-username";

const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Git & GitHub",
  "VS Code",
  "REST APIs"
];

const HOBBIES = [
  "🏏 Cricket",
  "♟️ Chess",
  "🎨 Poster Design",
  "🤖 Robotics & Tinkering",
  "🎵 Music"
];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// === DO NOT EDIT BELOW THIS LINE ===

// Apply theme colours
document.documentElement.style.setProperty("--accent", THEME_COLOR);
document.documentElement.style.setProperty("--background", BACKGROUND_COLOR);
document.documentElement.style.setProperty("--card", CARD_COLOR);

// Personal details
document.getElementById("branch").textContent = MY_BRANCH;
document.getElementById("name-highlight").textContent = MY_NAME;
document.getElementById("bio").textContent = MY_BIO;

document.getElementById("footer-name").textContent = MY_NAME + ".";
document.getElementById("copyright-name").textContent = MY_NAME;
document.getElementById("year").textContent = new Date().getFullYear();

// Social links
document.getElementById("github-link").href = GITHUB_URL;
document.getElementById("linkedin-link").href = LINKEDIN_URL;

// Render skills
const skillsList = document.getElementById("skills-list");

SKILLS.forEach(function(skill, index) {
  const card = document.createElement("div");
  card.className = "skill-card";

  const icon = document.createElement("span");
  icon.className = "skill-icon";
  icon.textContent = index + 1;

  const label = document.createElement("span");
  label.textContent = skill;

  card.appendChild(icon);
  card.appendChild(label);
  skillsList.appendChild(card);
});

// Render projects
const projectsList = document.getElementById("projects-list");

PROJECTS.forEach(function(project, index) {
  const parts = project.split("|");

  const card = document.createElement("article");
  card.className = "project-card";

  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = "PROJECT " + (index + 1);

  const heading = document.createElement("h3");
  heading.textContent = parts[0].trim();

  const description = document.createElement("p");
  description.textContent = parts.slice(1).join("|").trim();

  card.appendChild(number);
  card.appendChild(heading);
  card.appendChild(description);

  projectsList.appendChild(card);
});

// Render hobbies
const hobbiesList = document.getElementById("hobbies-list");

function addHobbyCard(hobby) {
  const card = document.createElement("div");
  card.className = "hobby-card";
  card.textContent = hobby;
  hobbiesList.appendChild(card);
}

HOBBIES.forEach(function(hobby) {
  addHobbyCard(hobby);
});

// Add new hobby
const hobbyForm = document.getElementById("hobby-form");
const hobbyInput = document.getElementById("hobby-input");

hobbyForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const newHobby = hobbyInput.value.trim();

  if (newHobby !== "") {
    addHobbyCard(newHobby);
    hobbyInput.value = "";
  }
});

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(function(link) {
  link.addEventListener("click", function() {
    navLinks.classList.remove("open");
  });
});
