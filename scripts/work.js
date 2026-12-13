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
            title: "Computer Graphics",
            tag: "Graphics & Shaders",
            tech: ["WebCGF", "GLSL Shaders", "3D Scene"],
            description: "An interactive 3D WebCGF scene featuring custom shaders and procedural elements built for Computer Graphics coursework.",
            image: "components/misc/Phones.png"
        },
        {
            title: "CheckCash",
            tag: "UI/UX & Prototyping",
            tech: ["Figma", "UI/UX Design", "Interactive Prototype"],
            description: "End-to-end UI/UX design and a functioning interactive prototype built in Figma for the CheckCash app.",
            image: "components/misc/Phones.png"
        },
        {
            title: "Immersive Digital Twin",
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
        },
        {
            title: "Inclui",
            tag: "Mobile App",
            tech: ["Flutter", "Dart"],
            description: "A cross-platform mobile accessibility app built with Flutter enabling users to crowdsource and locate accessible venues. Heavily responsible for it's UI/UX design and implementation.",
            image: "components/misc/Phones.png"
        }
    ];

    const container = document.getElementById("work-projects");
    if (!container) return;

    projects.forEach((project, index) => {
        const item = document.createElement("article");
        item.className = "work-item";
        item.style.transitionDelay = `${index * 80}ms`;

        item.innerHTML = `
            <div class="work-image-container">
                <img src="${project.image}" alt="${project.title} preview" class="work-image">
            </div>
            <div class="work-info">
                <div class="work-meta">0${index + 1} · ${project.tag}</div>
                <h4 class="work-title">${project.title}</h4>
                <p class="work-description">${project.description}</p>
                <p class="work-tech">${project.tech.join(" · ")}</p>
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