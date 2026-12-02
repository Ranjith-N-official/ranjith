
// ================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// ================================================

const MY_NAME = "Ranjith N";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/Ranjith-N-official";

const LINKEDIN_URL = "https://www.linkedin.com/in/ranjith-n-579867432?utm_source=share_via&utm_content=profile&utm_medium=member_android";

const SKILLS = [
    "Python",
    "pandas",
    "Numpy",
    "Git & GitHub",
    "VS Code"
];

const HOBBIES = [
    "🏏 Cricket",
    "♟️ Chess",
    "🎨 Poster Design",
    "🎵 Music"
];

const PROJECTS = [
    "Prime Number Identifier | A Python program that checks whether a given number is prime.",
    "Multiplication Table Generator | A simple Python program that generates multiplication tables."
];


// ================================================
// DO NOT EDIT BELOW THIS LINE
// ================================================


// Apply Theme Colors

document.documentElement.style.setProperty(
    "--theme-color",
    THEME_COLOR
);

document.documentElement.style.setProperty(
    "--background-color",
    BACKGROUND_COLOR
);

document.documentElement.style.setProperty(
    "--card-color",
    CARD_COLOR
);


// Display Personal Information

document.getElementById("name").textContent = MY_NAME;

document.getElementById("branch").textContent = MY_BRANCH;

document.getElementById("bio").textContent = MY_BIO;

document.getElementById("footer-name").textContent = MY_NAME;


// Display Current Year

document.getElementById("year").textContent =
    new Date().getFullYear();


// ================================================
// SKILLS SECTION
// ================================================

const skillsContainer = document.getElementById("skills-container");

SKILLS.forEach(function(skill) {

    const card = document.createElement("div");

    card.className = "skill-card";

    card.textContent = skill;

    skillsContainer.appendChild(card);

});


// ================================================
// PROJECTS SECTION
// ================================================

const projectsContainer =
    document.getElementById("projects-container");

PROJECTS.forEach(function(project, index) {

    // Separate title and description using |

    const parts = project.split("|");

    const title = parts[0].trim();

    const description = parts.slice(1).join("|").trim();

    // Create project card

    const card = document.createElement("div");

    card.className = "project-card";

    // Project number

    const number = document.createElement("span");

    number.className = "project-number";

    number.textContent = "PROJECT 0" + (index + 1);

    // Project title

    const heading = document.createElement("h3");

    heading.textContent = title;

    // Project description

    const paragraph = document.createElement("p");

    paragraph.textContent = description;

    // Add everything to the card

    card.appendChild(number);

    card.appendChild(heading);

    card.appendChild(paragraph);

    projectsContainer.appendChild(card);

});


// ================================================
// HOBBIES SECTION
// ================================================

const hobbiesContainer =
    document.getElementById("hobbies-container");


// Function to create a hobby card

function addHobbyCard(hobby) {

    const card = document.createElement("div");

    card.className = "hobby-card";

    const icon = document.createElement("span");

    const label = document.createElement("p");

    // Separate the first emoji from its label

    const emoji = hobby.match(
        /^\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?)*/u
    );

    if (emoji) {

        icon.textContent = emoji[0];

        label.textContent = hobby.slice(emoji[0].length).trim();

    } else {

        icon.textContent = "✦";

        label.textContent = hobby;

    }

    card.appendChild(icon);

    card.appendChild(label);

    hobbiesContainer.appendChild(card);

}


// Display Default Hobbies

HOBBIES.forEach(function(hobby) {

    addHobbyCard(hobby);

});


// ================================================
// ADD NEW HOBBY FEATURE
// ================================================

const hobbyInput = document.getElementById("hobby-input");

const addHobbyButton =
    document.getElementById("add-hobby-btn");


// Add hobby when button is clicked

function handleAddHobby() {

    const newHobby = hobbyInput.value.trim();

    // Prevent empty hobbies

    if (newHobby === "") {

        hobbyInput.focus();

        return;

    }

    // Create and display the new card

    addHobbyCard(newHobby);

    // Clear input box

    hobbyInput.value = "";

    hobbyInput.focus();

}


// Button click event

addHobbyButton.addEventListener("click", handleAddHobby);


// Press Enter to add hobby

hobbyInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        handleAddHobby();

    }

});


// ================================================
// FOOTER SOCIAL LINKS
// ================================================

document.getElementById("github-link").href = GITHUB_URL;

document.getElementById("linkedin-link").href = LINKEDIN_URL;
