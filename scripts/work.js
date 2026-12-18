document.addEventListener("DOMContentLoaded", () => {
    const projects = [
        {
            title: "Portfolio Website",
            tag: "Web Development",
            tech: ["HTML", "CSS", "JavaScript"],
            description: "This very portfolio website, built from scratch!",
            image: "components/misc/Phones.png",
            links: [
                { label: "Live Site", href: "#", kind: "external" },
                { label: "GitHub", href: "#", kind: "external" }
            ]
        },
        {
            title: "Eventual",
            tag: "Full-Stack Web",
            tech: ["Laravel", "Docker", "PostgreSQL"],
            description: "An interactive transactional ticketing web platform built for databases and web applications laboratory coursework.",
            image: "components/misc/Phones.png",
            links: [
                { label: "Demo Video", href: "https://youtu.be/evm4ppg4Q6U", kind: "external" }
            ]
        },
        {
            title: "Computer Graphics",
            tag: "Graphics & Shaders",
            tech: ["WebCGF", "GLSL Shaders", "3D Scene"],
            description: "An interactive 3D WebCGF scene featuring custom shaders and procedural elements built for Computer Graphics coursework.",
            image: "components/misc/Phones.png",
            links: [
                { label: "Demo Video", href: "https://youtu.be/xzOGLYcCF2w", kind: "external" },
                { label: "GitLab", href: "https://gitlab.up.pt/meic-cg/cg-2025-2026/t04/cg-t04-g02", kind: "external" }
            ]
        },
        {
            title: "CheckCash",
            tag: "UI/UX & Prototyping",
            tech: ["Figma", "UI/UX Design", "Interactive Prototyping"],
            description: "End-to-end UI/UX design and a functioning interactive prototype built in Figma for the CheckCash app.",
            image: "components/misc/Phones.png",
            links: [
                { label: "Figma Prototype", href: "https://www.figma.com/proto/oidKCylfb4HKYWiiZmzdUr/Prototypes?node-id=110-297&p=f&t=FRVRUiEs33g0CFS7-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=110%3A297&show-proto-sidebar=1", kind: "external" }
            ]
        },
        {
            title: "Immersive Digital Twin",
            tag: "3D Simulation",
            tech: ["Omniverse", "OpenUSD", "Python"],
            description: "A procedural multi-tiered digital twin framework built in NVIDIA Omniverse Kit SDK simulating maritime oil spill spread patterns.",
            image: "components/misc/Phones.png",
            links: [
                { label: "Scientific Poster", href: "#", kind: "external" },
                { label: "GitLab", href: "#", kind: "external" }
            ]
        },
        {
            title: "Compiler Toolchain",
            tag: "Systems & Compilers",
            tech: ["Java", "ANTLR4", "OLLIR"],
            description: "A multi-stage language compiler utilizing ANTLR, performing semantic analysis and emitting optimized OLLIR code.",
            image: "components/misc/Phones.png",
            links: [
                { label: "GitLab", href: "#", kind: "external" }
            ]
        },
        {
            title: "Fallbound",
            tag: "2D Platformer · Java",
            tech: ["Java", "MVC Architecture", "Game Development"],
            description: "A 2D platformer where the player falls through platforms, shooting enemies and trying to survive as long as possible. Your objective is to survive as long as possible.",
            image: "components/misc/Phones.png",
            links: [
                { label: "GitHub", href: "#", kind: "external" }
            ]
        },
        {
            title: "mp3wrapped (IN PROGRESS)",
            tag: "Music Data Visualization",
            tech: ["Java", "SQLite", "Cross-Platform App Development"],
            description: "A personalized app developed for my Innioasis Y1 mp3 player, that allows users to visualize their music listening habits and statistics in a fun and interactive way.",
            image: "components/misc/Phones.png",
            links: [
                { label: "GitHub", href: "#", kind: "external" },
                { label: "Demo Video", href: "#", kind: "external"}
            ]
        },
        {
            title: "who? (IN PROGRESS)",
            tag: "Social Media Analysis",
            tech: ["Python", "Meta API Integration", "Data Analysis"],
            description: "A Python-based tool that analyzes instagram data to provide insights into who interacts more with your page, who unfollows your account and who views your content the most.",
            image: "components/misc/Phones.png",
            links: [
                { label: "GitHub", href: "#", kind: "external" }
            ]
        }
    ];

    const container = document.getElementById("work-projects");
    if (!container) return;

    // Create a single lightbox overlay for zooming in on work card images
    const lightbox = document.createElement("div");
    lightbox.className = "work-lightbox";
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML = `
        <div class="work-lightbox-inner" role="dialog" aria-modal="true">
            <button type="button" class="work-lightbox-close" aria-label="Close zoomed image">×</button>
            <img class="work-lightbox-image" src="" alt="">
        </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector(".work-lightbox-image");
    const lightboxClose = lightbox.querySelector(".work-lightbox-close");

    const openImageZoom = (src, title) => {
        lightboxImg.src = src;
        lightboxImg.alt = `${title} enlarged preview`;
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
    };

    const closeImageZoom = () => {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
    };

    lightboxClose.addEventListener("click", closeImageZoom);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeImageZoom();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
            closeImageZoom();
        }
    });

    projects.forEach((project, index) => {
        const item = document.createElement("article");
        item.className = "work-item";
        item.style.transitionDelay = `${index * 80}ms`;

        const buttonsMarkup = (project.links || [])
            .map((link, btnIndex) => {
                const variantClass = btnIndex === 0 ? "work-btn work-btn-primary" : "work-btn";
                return `
                    <a
                        href="${link.href}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="${variantClass}"
                    >${link.label}</a>
                `;
            })
            .join("");

        item.innerHTML = `
            <div class="work-image-container" role="button" tabindex="0" aria-label="Zoom in on ${project.title} image">
                <img src="${project.image}" alt="${project.title} preview" class="work-image">
            </div>
            <div class="work-info">
                <div class="work-meta">0${index + 1} · ${project.tag}</div>
                <h4 class="work-title">${project.title}</h4>
                <p class="work-description">${project.description}</p>
                <div class="work-actions">${buttonsMarkup}</div>
                <p class="work-tech">${project.tech.join(" · ")}</p>
            </div>
        `;

        const imgContainer = item.querySelector(".work-image-container");
        imgContainer.addEventListener("click", () => {
            openImageZoom(project.image, project.title);
        });
        imgContainer.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openImageZoom(project.image, project.title);
            }
        });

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