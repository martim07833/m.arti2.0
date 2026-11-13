document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".SnapContainer > section[id]");
    const navItems = document.querySelectorAll(".NavItem");
    const snapContainer = document.querySelector(".SnapContainer");
    history.scrollRestoration = "manual";

    const setActiveSection = (section) => {
        const currentHash = `#${section.id}`;
        navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === currentHash);
        });

        if (location.hash !== currentHash) {
            history.replaceState(null, "", currentHash);
        }
    };

    const scrollToSection = (section) => {
        snapContainer.style.scrollBehavior = "auto";
        snapContainer.style.scrollSnapType = "none";
        snapContainer.scrollTop = section.offsetTop;
        snapContainer.style.scrollBehavior = "";
        snapContainer.style.scrollSnapType = "";
        setActiveSection(section);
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

    if (!location.hash) history.replaceState(null, "", "#home");
    const initialSection = document.querySelector(location.hash);
    if (initialSection) scrollToSection(initialSection);

    snapContainer.addEventListener("scroll", () => {
        const viewportCenter = snapContainer.getBoundingClientRect().top + snapContainer.clientHeight / 2;
        const currentSection = Array.from(sections).find((section) => {
            const bounds = section.getBoundingClientRect();
            return bounds.top <= viewportCenter && bounds.bottom > viewportCenter;
        });

        if (currentSection) setActiveSection(currentSection);
    }, { passive: true });

    const observerOptions = {
        root: snapContainer,
        threshold: 0.6 
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setActiveSection(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });
});