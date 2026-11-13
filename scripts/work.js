document.addEventListener("DOMContentLoaded", () => {
    const projects = [
        {
            title: "Eventual",
            description: "An interactive transactional ticketing web platform built for databases and web applications laboratory coursework.",
            image: "components/misc/Pvz.svg" 
        },
        {
            title: "Inclui",
            description: "A cross-platform mobile accessibility app built with Flutter enabling users to crowdsource and locate accessible venues.",
            image: "components/misc/Pvz.svg"
        },
        {
            title: "Digital Twin Imersivo",
            description: "A procedural multi-tiered digital twin framework built in NVIDIA Omniverse Kit SDK simulating maritime oil spill spread patterns.",
            image: "components/misc/Pvz.svg"
        },
        {
            title: "Compiler Toolchain",
            description: "A multi-stage language compiler utilizing ANTLR, performing semantic analysis and emitting optimized OLLIR code.",
            image: "components/misc/Pvz.svg"
        }
    ];

    const container = document.getElementById("work-projects");
    if (!container) return;

    projects.forEach((project, index) => {
        const item = document.createElement("div");
        item.className = "work-item";
        // Stagger the animation delay slightly for each item
        item.style.transitionDelay = `${index * 100}ms`;

        item.innerHTML = `
            <div class="work-info">
                <h4 class="work-title">${project.title}</h4>
                <p class="work-description">${project.description}</p>
            </div>
            <div class="work-image-container">
                <img src="${project.image}" alt="${project.title} preview" class="work-image">
            </div>
        `;
        container.appendChild(item);
    });

    // Observer to trigger animations when scrolling into view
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