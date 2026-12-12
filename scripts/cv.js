document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("cv-content");
    if (!container) return;

    const cvData = {
        about: {
            summary: "Bachelor in Informatics and Computing Engineering at Faculdade de Engenharia da Universidade do Porto. Interested in UI/UX and front-end development. Passionate about learning and perfecting my craft. Enthusiastic about contributing in collaborative team settings to real-world projects. Active contributor to open-source projects.",
            contact: "martimroquecadilhe@gmail.com · +351 919 181 105 · GitHub: martim07833 · LinkedIn: martimcadilhe"
        },
        education: [
            {
                title: "Faculdade de Engenharia da Universidade do Porto",
                subtitle: "Bachelor in Informatics and Computing Engineering",
                period: "Sept 2023 – May 2026 · Porto, Portugal",
                description: "Coursework: Computer Architecture, Comparison of Learning Algorithms, Operating Systems, Databases, Software Engineering, Web Languages and Technologies."
            }
        ],
        experience: [
            {
                title: "NIAEFEUP — Member & Image Department Team Leader",
                period: "October 2024 – Present · Porto, Portugal",
                description: "Responsible for the visual aspect of the student union, from social media posts to the UI/UX of the projects developed by the union. Developer of uni, a cross-platform Flutter app that enabled students to more easily see their schedule and organize their academic life."
            },
            {
                title: "SINF — Treasurer",
                period: "May 2025 – October 2025 · Porto, Portugal",
                description: "Developed soft-skills regarding budget planning, cost analysis and compliance with strict deadlines. Acquired basic knowledge on the invoicing process and tax requirements."
            },
            {
                title: "ENEI — Member of the Communication Department",
                period: "December 2024 – April 2025 · Porto, Portugal",
                description: "Served as an intermediary between participants and organizers, collected feedback to improve future activities. Coordinated with various student unions to promote and increase attendance of the event."
            }
        ],
        projects: [
            {
                title: "Learn2Day",
                period: "",
                description: "Built a tutoring web platform, to connect students and tutors facilitating the access to learning.",
                tools: "HTML, CSS, PHP, JS, SQL"
            },
            {
                title: "Inclui",
                period: "",
                description: "Developed a mobile application that allowed users to identify public places with accessibility issues.",
                tools: "Flutter, Dart, Firebase, Google Maps API, Geolocator"
            }
        ],
        languages: "Portuguese (Native) · English (Highly Proficient) · French (Basic)",
        technologies: [
            { label: "Languages", value: "C++, C, HTML/CSS, SQL, PHP, JavaScript, Flutter, Python" },
            { label: "Tools & Technologies", value: "Git, Figma, VS Code, VMBox, CLion, IntelliJ IDEA, Flutter, SQLite, PlantUML, Drawio" }
        ]
    };

    const renderEntries = (items) =>
        items
            .map(
                (item) => `
                <div class="cv-entry">
                    <div class="cv-entry-top">
                        <h4 class="cv-entry-heading">${item.title}</h4>
                        ${item.period ? `<span class="cv-entry-meta">${item.period}</span>` : ""}
                    </div>
                    ${item.subtitle ? `<p class="cv-entry-sub">${item.subtitle}</p>` : ""}
                    <p class="cv-entry-text">${item.description}</p>
                    ${item.tools ? `<p class="cv-entry-sub"><strong>Tools Used:</strong> ${item.tools}</p>` : ""}
                </div>
            `
            )
            .join("");

    const renderTechLines = (items) =>
        items
            .map((item) => `<p class="cv-line-item"><strong>${item.label}:</strong> ${item.value}</p>`)
            .join("");

    container.innerHTML = `
        <section class="cv-block">
            <h3 class="cv-block-title">About Me</h3>
            <p class="cv-summary">${cvData.about.summary}</p>
            <p class="cv-contact">${cvData.about.contact}</p>
        </section>

        <section class="cv-block">
            <h3 class="cv-block-title">Education</h3>
            ${renderEntries(cvData.education)}
        </section>

        <section class="cv-block">
            <h3 class="cv-block-title">Experience</h3>
            ${renderEntries(cvData.experience)}
        </section>

        <section class="cv-block">
            <h3 class="cv-block-title">Projects</h3>
            ${renderEntries(cvData.projects)}
        </section>

        <section class="cv-block">
            <h3 class="cv-block-title">Languages</h3>
            <p class="cv-line-item">${cvData.languages}</p>
        </section>

        <section class="cv-block">
            <h3 class="cv-block-title">Technologies</h3>
            <div class="cv-grid-list">
                ${renderTechLines(cvData.technologies)}
            </div>
        </section>
    `;
});