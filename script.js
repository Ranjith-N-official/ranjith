
// Portfolio content and interactions
const GITHUB_URL = "https://github.com/Ranjith-N-official";
const LINKEDIN_URL = "https://www.linkedin.com/in/ranjith-n-579867432/";

const SKILLS = [
    { name: "Python", symbol: "Py" },
    { name: "HTML & CSS", symbol: "</>" },
    { name: "JavaScript", symbol: "JS" },
    { name: "NumPy", symbol: "N" },
    { name: "Pandas", symbol: "Pd" },
    { name: "Git & GitHub", symbol: "⌘" },
    { name: "VS Code", symbol: "VS" },
    { name: "Flask", symbol: "F" },
    { name: "SQL", symbol: "DB" },
    
];

const PROJECTS = [
       {
        title: "Checkmate AI",
        type: "AI-powered claim investigation platform",
        status: "Featured project",
        description: "An AI-powered claim investigation platform that researches user-submitted claims, retrieves relevant online sources and analyses evidence to generate clear explanations, key findings and evidence gaps. Integrates Groq AI for AI-assisted analysis.",
        tags: [
            "Python",
            "Flask",
            "Groq AI",
            "Web Research",
            "BeautifulSoup",
            "HTML",
            "CSS",
            "JavaScript"
        ],
        links: [
            {
                text: "Live Demo",
                url: "https://checkmate-ai-ut46.onrender.com/"
            },
            {
                text: "View Source",
                url: "https://github.com/Ranjith-N-official/checkmate-AI"
            }
        ]
    },
    {
        title: "PathPilot AI",
        type: "AI-powered web application",
        status: "Featured project",
        description: "A career guidance platform that helps students explore suitable career paths through skill and interest-based recommendations. Includes personalised learning roadmaps, a resume analyser, skill tracking and milestone progress.  AI-assisted development: ChatGPT was used for coding guidance, implementation support, and debugging.",
        
tags: [
    "Python",
    "Flask",
    "HTML",
    "CSS",
    "JavaScript",
    "SQLite"
],

        images: [
            "assets/pathpilot-1.webp",
            "assets/pathpilot-2.webp",
            "assets/pathpilot-3.webp"
        ]
    },
    {
        title: "AquaGuard",
        type: "IoT safety prototype",
        status: "Workshop project",
        description: "A prototype concept focused on offshore fishermen safety. It explores boat-condition monitoring, including water ingress, nearby obstacles and dangerous boat movement, with alerts shared over Wi-Fi.",
        tags: ["ESP32", "IoT", "Python/C++ concepts", "Sensors"]
    },
    {
        title: "Prime Number Identifier",
        type: "Python programming",
        status: "Learning project",
        description: "A beginner-friendly Python program that checks whether a given number is prime, helping strengthen loops, conditions and problem-solving fundamentals.",
        tags: ["Python", "Logic", "Conditionals"]
    },
    {
        title: "Multiplication Table Generator",
        type: "Python programming",
        status: "Learning project",
        description: "A simple command-line program that generates multiplication tables and builds confidence with loops, user input and formatted output.",
        tags: ["Python", "Loops", "CLI"]
    }
];

// Display skills
const skillsContainer = document.getElementById("skills-container");

SKILLS.forEach(skill => {
    const card = document.createElement("div");
    card.className = "skill-card reveal";

    const symbol = document.createElement("span");
    symbol.className = "skill-symbol";
    symbol.textContent = skill.symbol;

    const name = document.createElement("span");
    name.textContent = skill.name;

    card.append(symbol, name);
    skillsContainer.appendChild(card);
});

// Display projects
const projectsContainer = document.getElementById("projects-container");

PROJECTS.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card panel reveal";

    const visual = document.createElement("div");
    visual.className = "project-image";

    if (project.images && project.images.length) {

        // Display all project screenshots
        const gallery = document.createElement("div");
        gallery.className = "project-gallery";

        project.images.forEach((imagePath, imageIndex) => {
            const img = document.createElement("img");

            img.src = imagePath;
            img.alt = project.title + " screenshot " + (imageIndex + 1);
            img.loading = "lazy";

            img.onerror = () => {
                img.style.display = "none";
            };

            gallery.appendChild(img);
        });

        visual.appendChild(gallery);

    } else {
        visual.classList.add("no-image");

        const placeholder = document.createElement("span");
        placeholder.className = "project-placeholder";
        placeholder.textContent =
            project.title === "AquaGuard"
                ? "AquaGuard // IoT"
                : "{" + (index + 1) + "}";

        visual.appendChild(placeholder);
    }

    const body = document.createElement("div");
    body.className = "project-body";

    const topline = document.createElement("div");
    topline.className = "project-topline";

    const type = document.createElement("span");
    type.className = "project-type";
    type.textContent = project.type;

    const status = document.createElement("span");
    status.className = "project-status";
    status.textContent = project.status;

    topline.append(type, status);

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "tag-list";

    project.tags.forEach(tagText => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = tagText;
        tags.appendChild(tag);
    });

      body.append(topline, heading, description, tags);

    // Project links
    if (project.links && project.links.length) {
        const linksContainer = document.createElement("div");
        linksContainer.className = "project-links";

        project.links.forEach(link => {
            const anchor = document.createElement("a");
            anchor.className = "project-link";
            anchor.textContent = link.text;
            anchor.href = link.url;
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";

            linksContainer.appendChild(anchor);
        });

        body.appendChild(linksContainer);
    }

    card.append(visual, body);
    projectsContainer.appendChild(card);
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// Reveal animations
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0,
        rootMargin: "0px 0px 50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Fallback: reveal any elements still hidden
    // if the observer does not activate.
    setTimeout(() => {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }, 2500);

} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

// Keep social URLs updated
document.querySelectorAll('a[href*="github.com/Ranjith-N-official"]')
    .forEach(link => link.href = GITHUB_URL);

document.querySelectorAll('a[href*="linkedin.com/in/ranjith-n-579867432"]')
    .forEach(link => link.href = LINKEDIN_URL);

