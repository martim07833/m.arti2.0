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
        "components/pictures/about/acores.png",
        "components/pictures/about/medrawn.png",
        "components/pictures/about/panquecas.png",
        "components/pictures/about/serenata.png",
        "components/pictures/about/spin.gif",
        "components/pictures/about/sugois.png",
        "components/pictures/about/chinese.png",
        "components/pictures/about/atomium.png",
        "components/pictures/about/sunlight.png",
        "components/pictures/about/ue.png",
        "components/pictures/about/meeee.png",
        "components/pictures/about/megasugoi.png",
        "components/pictures/about/sunlight.png"
    ];

    const popupData = [
        // left side popups (wider spread)
        { src: pictureSources[0], title: "arvore.png", top: "-270px", left: "-585px", width: "225px", height: "195px", delay: 80 },
        { src: pictureSources[1], title: "catedral.png", top: "-145px", left: "-445px", width: "205px", height: "180px", delay: 220 },
        { src: pictureSources[2], title: "donostia.png", top: "-25px", left: "-630px", width: "235px", height: "205px", delay: 380 },
        { src: pictureSources[3], title: "e-girls.png", top: "135px", left: "-455px", width: "215px", height: "215px", delay: 540 },
        { src: pictureSources[4], title: "acores.png", top: "255px", left: "-615px", width: "230px", height: "195px", delay: 700 },
        { src: pictureSources[5], title: "finn.png", top: "-225px", left: "-360px", width: "175px", height: "160px", delay: 860 },
        { src: pictureSources[6], title: "guimaraes.png", top: "305px", left: "-355px", width: "195px", height: "175px", delay: 1020 },
        { src: pictureSources[14], title: "acores2.png", top: "-325px", left: "-505px", width: "200px", height: "170px", delay: 1240 },
        { src: pictureSources[16], title: "panquecas.png", top: "325px", left: "-525px", width: "200px", height: "170px", delay: 1520 },
        { src: pictureSources[20], title: "chinese.png", top: "75px", left: "-650px", width: "205px", height: "175px", delay: 1660 },
        { src: pictureSources[21], title: "atomium.png", top: "190px", left: "-640px", width: "200px", height: "175px", delay: 1730 },
        { src: pictureSources[25], title: "megasugoi.png", top: "-330px", left: "-340px", width: "195px", height: "165px", delay: 2010 },

        // right side popups (wider spread)
        { src: pictureSources[7], title: "granizado.png", top: "-265px", right: "-585px", width: "225px", height: "195px", delay: 150 },
        { src: pictureSources[8], title: "miazu.png", top: "-140px", right: "-445px", width: "205px", height: "185px", delay: 300 },
        { src: pictureSources[9], title: "mia&lady.png", top: "-20px", right: "-630px", width: "235px", height: "205px", delay: 460 },
        { src: pictureSources[10], title: "porto1.png", top: "140px", right: "-455px", width: "215px", height: "205px", delay: 620 },
        { src: pictureSources[11], title: "porto2.png", top: "260px", right: "-615px", width: "230px", height: "195px", delay: 780 },
        { src: pictureSources[12], title: "tree.png", top: "-220px", right: "-360px", width: "180px", height: "165px", delay: 940 },
        { src: pictureSources[13], title: "vegetacao.png", top: "305px", right: "-355px", width: "195px", height: "175px", delay: 1100 },
        { src: pictureSources[17], title: "serenata.png", top: "-325px", right: "-505px", width: "200px", height: "170px", delay: 1310 },
        { src: pictureSources[18], title: "spin.gif", top: "15px", right: "-645px", width: "190px", height: "170px", delay: 1450 },
        { src: pictureSources[19], title: "sugois.png", top: "325px", right: "-525px", width: "200px", height: "170px", delay: 1590 },
        { src: pictureSources[22], title: "sunlight.png", top: "-115px", right: "-640px", width: "200px", height: "170px", delay: 1800 },
        { src: pictureSources[23], title: "ue.png", top: "80px", right: "-650px", width: "205px", height: "175px", delay: 1870 },
        { src: pictureSources[24], title: "meee.png", top: "195px", right: "-640px", width: "200px", height: "175px", delay: 1940 }
    ];

    const container = document.querySelector(".about-popups-container");
    if (!container) return;
    const aboutSection = document.getElementById("about");
    const topBar = document.querySelector(".TopBar");
    const containerTopInSection = container.getBoundingClientRect().top - aboutSection.getBoundingClientRect().top;
    const verticalPositionScale = 1.2;
    const minimumPopupTop = Math.min(...popupData.map(data => parseFloat(data.top) * verticalPositionScale));
    const popupVerticalOffset = 36;
    const clearTop = topBar.getBoundingClientRect().bottom - containerTopInSection + 12 + popupVerticalOffset;

    // Create fullscreen lightbox modal once
    const lightbox = document.createElement("div");
    lightbox.className = "popup-lightbox";
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML = `
        <div class="popup-lightbox-window" role="dialog" aria-modal="true">
            <div class="popup-header">
                <span class="popup-title"></span>
                <button type="button" class="popup-close-icon" aria-label="Close fullscreen image">×</button>
            </div>
            <img class="popup-lightbox-image" src="" alt="Fullscreen preview">
        </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxTitle = lightbox.querySelector(".popup-title");
    const lightboxImg = lightbox.querySelector(".popup-lightbox-image");
    const lightboxClose = lightbox.querySelector(".popup-close-icon");

    const openFullscreen = (src, title) => {
        lightboxImg.src = src;
        lightboxImg.alt = title;
        lightboxTitle.textContent = title;
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
    };

    const closeFullscreen = () => {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
    };

    lightboxClose.addEventListener("click", closeFullscreen);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeFullscreen();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
            closeFullscreen();
        }
    });

    let highestZ = 10;
    const popupElements = [];

    popupData.forEach(data => {
        const windowDiv = document.createElement("div");
        windowDiv.className = "popup-image-window";

        windowDiv.style.width = `${Math.round(parseFloat(data.width) * 1.05)}px`;
        windowDiv.style.height = `${Math.round(parseFloat(data.height) * 1.05)}px`;
        const popupTop = parseFloat(data.top) * verticalPositionScale;
        windowDiv.style.top = `${popupTop < clearTop ? clearTop + popupTop - minimumPopupTop : popupTop}px`;
        if (data.left) windowDiv.style.left = data.left;
        if (data.right) windowDiv.style.right = data.right;

        windowDiv.style.transitionDelay = `${data.delay}ms`;

        const headerDiv = document.createElement("div");
        headerDiv.className = "popup-header";
        headerDiv.innerHTML = `
            <span class="popup-title"></span>
            <div class="popup-close-icon">×</div>
        `;
        headerDiv.querySelector(".popup-title").textContent = data.title;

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

        const imgWrap = document.createElement("div");
        imgWrap.className = "popup-image-trigger";
        imgWrap.title = "Click to view fullscreen";
        imgWrap.addEventListener("click", () => {
            openFullscreen(data.src, data.title);
        });

        const img = document.createElement("img");
        img.className = "popup-image-content";
        img.src = data.src;
        img.alt = data.title;
        new Image().src = data.src;

        imgWrap.appendChild(img);
        windowDiv.appendChild(headerDiv);
        windowDiv.appendChild(imgWrap);

        container.appendChild(windowDiv);
        popupElements.push(windowDiv);
    });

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