document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".SnapContainer > section[id]");
    const navItems = document.querySelectorAll(".NavItem");
    const snapContainer = document.querySelector(".SnapContainer");
    history.scrollRestoration = "manual";

    const scrollToSection = (section) => {
        snapContainer.style.scrollBehavior = "auto";
        snapContainer.style.scrollSnapType = "none";
        snapContainer.scrollTop = section.offsetTop;
        snapContainer.style.scrollBehavior = "";
        snapContainer.style.scrollSnapType = "";
        navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${section.id}`);
        });
    };

    navItems.forEach((link) => {
        link.addEventListener("click", (event) => {
            const target = document.querySelector(link.getAttribute("href"));
            if (!target) return;

            event.preventDefault();
            history.pushState(null, "", link.getAttribute("href"));
            scrollToSection(target);
        });
    });

    window.addEventListener("popstate", () => {
        const target = document.querySelector(location.hash || "#home");
        if (target) scrollToSection(target);
    });

    const initialSection = document.querySelector(location.hash || "#home");
    if (initialSection) {
        if (!location.hash) history.replaceState(null, "", "#home");
        scrollToSection(initialSection);
    }

    const observerOptions = {
        root: snapContainer,
        threshold: 0.6 
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute("id");

                navItems.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${currentId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });
});