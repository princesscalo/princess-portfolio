

document.addEventListener("DOMContentLoaded", loadPortfolio);

async function loadPortfolio() {
    const loadingMessage = document.getElementById("loading-message");
    const errorMessage = document.getElementById("error-message");
    const portfolioContent = document.getElementById("portfolio-content");

    try {
        const response = await fetch("data/portfolio.json");

        if (!response.ok) {
            throw new Error("Unable to load portfolio data.");
        }

        const data = await response.json();

        renderPortfolio(data);

        loadingMessage.hidden = true;
        portfolioContent.hidden = false;

        initializeFeatures();

    } catch (error) {
        console.error("Portfolio loading error:", error);

        loadingMessage.hidden = true;
        errorMessage.hidden = false;
    }
}


function renderPortfolio(data) {
    renderHero(data.personalInfo);
    renderAbout(data.about);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderEducation(data.education);
    renderContact(data.contact);
    renderFooter(data.footer);
}


function renderHero(personalInfo) {
    const hero = document.getElementById("hero-text");

    hero.innerHTML = `
        <h2>${personalInfo.title}</h2>

        <h1>
            Hello, I'm
            <span>${personalInfo.name}</span>
        </h1>

        <p>${personalInfo.description}</p>

        <a href="#projects" class="hero-button">
            Explore My Projects
        </a>
    `;
}


function renderAbout(about) {
    const container = document.getElementById("about-content");

    container.innerHTML = `
        <h2>${about.heading}</h2>
        <p>${about.text}</p>
    `;
}


function renderSkills(skills) {
    const container = document.getElementById("skills-content");

    container.innerHTML = skills.map(skill => `
        <div class="skill-card">
            <h3>${skill.category}</h3>

            <ul>
                ${skill.items.map(item => `
                    <li>${item}</li>
                `).join("")}
            </ul>
        </div>
    `).join("");
}


function renderProjects(projects) {
    const container = document.getElementById("projects-content");

    container.innerHTML = projects.map(project => `
        <article class="project-card">
            <img
                src="${project.image}"
                alt="Screenshot of ${project.title}"
                loading="lazy"
            >

            <div class="project-info">
                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tech">
                    ${project.technologies.map(tech => `
                        <span>${tech}</span>
                    `).join("")}
                </div>

                <a
                    href="${project.link}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View Project →
                </a>
            </div>
        </article>
    `).join("");
}


function renderEducation(education) {
    const container = document.getElementById("education-content");

    container.innerHTML = `
        <div class="education-card">

            <h2>🎓 Education</h2>

            ${education.map(item => `
                <span class="education-status">
                    Currently Pursuing
                </span>

                <div class="education-details">

                    <div>
                        <small>Institution</small>
                        <h3>${item.school}</h3>
                    </div>

                    <div>
                        <small>Program</small>
                        <h3>${item.degree}</h3>
                    </div>

                    <div>
                        <small>Year Level</small>
                        <h3>${item.yearLevel || "Second Year"}</h3>
                    </div>

                    <div>
                        <small>Academic Period</small>
                        <h3>${item.year}</h3>
                    </div>

                </div>

                <p class="education-description">
                    ${item.description}
                </p>
            `).join("")}

        </div>
    `;
}


function renderContact(contact) {
    const container = document.getElementById("contact-content");

    container.innerHTML = `
        <h2>${contact.heading}</h2>

        <p>${contact.message}</p>

        <p>
            Email:
            <a href="mailto:${contact.email}">
                ${contact.email}
            </a>
        </p>

        <div class="social-links">
            ${contact.socials.map(social => `
                <a
                    href="${social.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ${social.name}
                </a>
            `).join("")}
        </div>
    `;
}


function renderFooter(footer) {
    document.getElementById("footer-content").innerHTML = `
        <p>${footer.text}</p>
    `;
}


function initializeFeatures() {

    // DARK AND LIGHT MODE
    const themeToggle = document.getElementById("theme-toggle");

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        themeToggle.textContent = isDark ? "☾" : "☀";

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light theme" : "Switch to dark theme"
        );
    });


    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });


    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });


    // BACK TO TOP BUTTON
    const backToTop = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        backToTop.hidden = window.scrollY < 300;
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // SMOOTH SECTION NAVIGATION
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

}
