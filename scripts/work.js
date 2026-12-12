document.addEventListener("DOMContentLoaded", () => {
    const projects = [
        {
            title: "Eventual",
            tag: "Full-Stack Web",
            tech: ["Laravel", "Docker", "PostgreSQL"],
            description: "An interactive transactional ticketing web platform built for databases and web applications laboratory coursework.",
            image: "components/misc/Phones.png"
        },
        {
            title: "Inclui",
            tag: "Mobile App",
            tech: ["Flutter", "Dart"],
            description: "A cross-platform mobile accessibility app built with Flutter enabling users to crowdsource and locate accessible venues.",
            image: "components/misc/Phones.png"
        },
        {
            title: "Digital Twin Imersivo",
            tag: "3D Simulation",
            tech: ["Omniverse", "OpenUSD", "Python"],
            description: "A procedural multi-tiered digital twin framework built in NVIDIA Omniverse Kit SDK simulating maritime oil spill spread patterns.",
            image: "components/misc/Phones.png"
        },
        {
            title: "Compiler Toolchain",
            tag: "Systems & Compilers",
            tech: ["Java", "ANTLR4", "OLLIR"],
            description: "A multi-stage language compiler utilizing ANTLR, performing semantic analysis and emitting optimized OLLIR code.",
            image: "components/misc/Phones.png"
        }
    ];

    const container = document.getElementById("work-projects");
    if (!container) return;

    projects.forEach((project, index) => {
        const item = document.createElement("article");
        item.className = "work-item";
        item.style.transitionDelay = `${index * 90}ms`;

        const tagsMarkup = project.tech
            .map(t => `<span class="work-tag">${t}</span>`)
            .join("");

        item.innerHTML = `
            <div class="work-window-bar">
                <span class="work-window-label">0${index + 1} // ${project.tag}</span>
                <span class="work-window-dots" aria-hidden="true">
                    <span></span><span></span>
                </span>
            </div>
            <div class="work-image-container">
                <img src="${project.image}" alt="${project.title} preview" class="work-image">
            </div>
            <div class="work-info">
                <h4 class="work-title">${project.title}</h4>
                <p class="work-description">${project.description}</p>
                <div class="work-tags">${tagsMarkup}</div>
            </div>
        `;
        container.appendChild(item);
    });

    const workItems = container.querySelectorAll(".work-item");
    const observerOptions = {
        root: document.querySelector(".SnapContainer"),
        threshold: 0.15
    };

    const workObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    workItems.forEach(item => workObserver.observe(item));
});