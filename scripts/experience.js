document.addEventListener("DOMContentLoaded", () => {
    const experiences = [
        {
            role: "Head of the Image Department and Member of the Executive Board",
            organization: "NIFEUP",
            period: "May 2026 – May 2027",
            summary: "Responsible for the visual aspect of thestudent union, from social media posts to the UI/UX of the projects developed by the union. In charge of the department's budget and the coordination of the team, ensuring that all visual content aligns with the union's branding and objectives.",
            highlights: ["Department Oversight", "Branding Coordination", "Workflow Optimization", "UI/UX Design"]
        },
        {
            role: "Team Leader of the Image Department",
            organization: "SINF2026",
            period: "May 2026 – November 2026",
            summary: "Co-directed a team in creating visual content for events, while managing the department's social media presence and ensuring timely delivery of high-quality graphics.",
            highlights: ["Team Leadership", "Visual Content Creation", "Social Media Management"]
        },
        {
            role: "Treasurer",
            organization: "SINF2025",
            period: "May 2025 – October 2025",
            summary: "Managed budget planning, cost analysis, and strict deadline compliance while gaining hands-on experience with invoicing processes and tax requirements.",
            highlights: ["Budget Planning", "Cost Analysis", "Invoicing & Tax Compliance"]
        },
        {
            role: "Member of the Communication Department",
            organization: "ENEI2025",
            period: "December 2024 – April 2025",
            summary: "Acted as an intermediary between participants and organizers to gather actionable feedback, and coordinated with multiple student unions to promote the event and drive attendance.",
            highlights: ["Communications", "Inter-Union Coordination", "Community Feedback"]
        },
        {
            role: "Member",
            organization: "NIFEUP",
            period: "October 2024 – Present",
            summary: "Part of different departments, such as Communication, Image and Project development, contributing to the success of various events and initiatives.",
            highlights: []
        }
    ];

  const container = document.getElementById("experience-list");
    if (!container) return;

    container.classList.add("experience-timeline");

    experiences.forEach((exp, index) => {
        const phase = document.createElement("article");
        phase.className = "exp-phase";
        phase.style.transitionDelay = `${index * 90}ms`;

        phase.innerHTML = `
            <span class="exp-node" aria-hidden="true"></span>
            <div class="exp-meta">${exp.organization} · ${exp.period}</div>
            <h4 class="exp-role">${exp.role}</h4>
            <p class="exp-summary">${exp.summary}</p>
        `;

        container.appendChild(phase);
    });

    const phases = container.querySelectorAll(".exp-phase");
    const experienceSection = document.getElementById("experience");
    const snapContainer = document.querySelector(".SnapContainer");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { root: experienceSection || snapContainer, threshold: 0.1 }
    );

    phases.forEach((phase) => observer.observe(phase));
});