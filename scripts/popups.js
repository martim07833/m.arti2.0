document.addEventListener("DOMContentLoaded", () => {
    const pictureSources = [];

    const popupData = [];

    const container = document.querySelector(".about-popups-container");

    if(!container) return;

    const popupElements = [];
    popupData.forEach(data => {
        const windowDiv = document.createElement("div");
        windowDiv.className = "popup-image-window";
        
        windowDiv.style.width = data.width;
        windowDiv.style.height = data.height;
        windowDiv.style.top = data.top;
        if (data.left) windowDiv.style.left = data.left;
        if (data.right) windowDiv.style.right = data.right;
        
        windowDiv.style.transitionDelay = `${data.delay}ms`;

        const headerDiv = document.createElement("div");
        headerDiv.className = "popup-header";
        headerDiv.innerHTML = '<div class="popup-close-icon">X</div>';

        const img = document.createElement("img");
        img.className = "popup-image-content";
        img.src = data.src;
        img.alt = "Retro popup ad image";
        new Image().src = data.src;

        windowDiv.appendChild(headerDiv);
        windowDiv.appendChild(img);
        
        container.appendChild(windowDiv);
        popupElements.push(windowDiv);
    });


    const aboutSection = document.getElementById("about");
    const snapContainer = document.querySelector(".SnapContainer");

    const observerOptions = {
        root: snapContainer,
        threshold: 0.3 
    };

    let hasAnimated = false; 

    const popupObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !hasAnimated) {
                popupElements.forEach(el => el.classList.add("animate-in"));
                hasAnimated = true;
                popupObserver.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    if (aboutSection) {
        popupObserver.observe(aboutSection);
    }
});