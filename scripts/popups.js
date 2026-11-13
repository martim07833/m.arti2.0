document.addEventListener("DOMContentLoaded", () => {
    const pictureSources = [
        "components/pictures/about/arvore.png",
        "components/pictures/about/catedral.png",
        "components/pictures/about/donostia.png",
        "components/pictures/about/egirls.png",
        "components/pictures/about/emo.png",
        "components/pictures/about/finn.png",
        "components/pictures/about/guitarra.png",
        "components/pictures/about/linguaazul.png",
        "components/pictures/about/mia.png",
        "components/pictures/about/miaelady.png",
        "components/pictures/about/porto1.png",
        "components/pictures/about/porto2.png",
        "components/pictures/about/tree.png",
        "components/pictures/about/vegetacao.png",
    ];

    const popupData = [
        // left side popups
        { src: pictureSources[0],  top: "-240px", left: "-380px",  width: "230px", height: "200px", delay: 80 },
        { src: pictureSources[1],  top: "-150px", left: "-250px",  width: "210px", height: "185px", delay: 220 },
        { src: pictureSources[2],  top: "-50px",  left: "-400px",  width: "250px", height: "215px", delay: 380 },
        { src: pictureSources[3],  top: "70px",   left: "-270px",  width: "220px", height: "230px", delay: 540 },
        { src: pictureSources[4],  top: "160px",  left: "-390px",  width: "240px", height: "200px", delay: 700 },
        { src: pictureSources[5],  top: "-200px", left: "-140px",  width: "175px", height: "165px", delay: 860 },
        { src: pictureSources[6],  top: "210px",  left: "-170px",  width: "200px", height: "180px", delay: 1020 },

        // right side popups
        { src: pictureSources[7],  top: "-230px", right: "-370px", width: "235px", height: "205px", delay: 150 },
        { src: pictureSources[8],  top: "-140px", right: "-240px", width: "215px", height: "190px", delay: 300 },
        { src: pictureSources[9],  top: "-30px",  right: "-395px", width: "250px", height: "220px", delay: 460 },
        { src: pictureSources[10], top: "85px",   right: "-265px", width: "225px", height: "215px", delay: 620 },
        { src: pictureSources[11], top: "175px",  right: "-380px", width: "240px", height: "205px", delay: 780 },
        { src: pictureSources[12], top: "-190px", right: "-135px", width: "180px", height: "170px", delay: 940 },
        { src: pictureSources[13], top: "200px",  right: "-165px", width: "205px", height: "180px", delay: 1100 }
    ];

    const container = document.querySelector(".about-popups-container");
    if (!container) return;

    let highestZ = 10;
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
        headerDiv.innerHTML = `
            <span class="popup-title">m.arti_img</span>
            <div class="popup-close-icon">×</div>
        `;

        // Bring window to front on any click
        windowDiv.addEventListener("mousedown", () => {
            highestZ++;
            windowDiv.style.zIndex = highestZ;
        });

        // Dragging logic via the header bar
        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let initialLeft = 0;
        let initialTop = 0;

        headerDiv.addEventListener("mousedown", (e) => {
            if (e.target.closest(".popup-close-icon")) return;
            e.preventDefault();

            isDragging = true;
            windowDiv.classList.add("is-dragging");
            windowDiv.style.transitionDelay = "0ms";

            // Normalize right-anchored windows to left-anchored coordinates
            if (windowDiv.style.right) {
                windowDiv.style.left = `${windowDiv.offsetLeft}px`;
                windowDiv.style.right = "";
            }

            startX = e.clientX;
            startY = e.clientY;
            initialLeft = windowDiv.offsetLeft;
            initialTop = windowDiv.offsetTop;
        });

        window.addEventListener("mousemove", (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            windowDiv.style.left = `${initialLeft + dx}px`;
            windowDiv.style.top = `${initialTop + dy}px`;
        });

        window.addEventListener("mouseup", () => {
            if (!isDragging) return;
            isDragging = false;
            windowDiv.classList.remove("is-dragging");
        });

        // Close button logic
        const closeBtn = headerDiv.querySelector(".popup-close-icon");
        closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            windowDiv.style.transitionDelay = "0ms";
            windowDiv.classList.add("is-closing");
            setTimeout(() => {
                windowDiv.remove();
            }, 250); 
        });

        const img = document.createElement("img");
        img.className = "popup-image-content";
        img.src = data.src;
        img.alt = "Popup image";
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