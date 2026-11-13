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
        { src: pictureSources[0],  top: "-220px", left: "-340px",  width: "170px", height: "150px", delay: 80 },
        { src: pictureSources[1],  top: "-130px", left: "-220px",  width: "150px", height: "140px", delay: 220 },
        { src: pictureSources[2],  top: "-40px",  left: "-360px",  width: "190px", height: "160px", delay: 380 },
        { src: pictureSources[3],  top: "60px",   left: "-240px",  width: "160px", height: "170px", delay: 540 },
        { src: pictureSources[4],  top: "140px",  left: "-350px",  width: "180px", height: "145px", delay: 700 },
        { src: pictureSources[5],  top: "-180px", left: "-120px",  width: "130px", height: "120px", delay: 860 },
        { src: pictureSources[6],  top: "190px",  left: "-150px",  width: "145px", height: "135px", delay: 1020 },

        // right side popups
        { src: pictureSources[7],  top: "-210px", right: "-330px", width: "175px", height: "155px", delay: 150 },
        { src: pictureSources[8],  top: "-120px", right: "-210px", width: "155px", height: "145px", delay: 300 },
        { src: pictureSources[9],  top: "-20px",  right: "-355px", width: "185px", height: "165px", delay: 460 },
        { src: pictureSources[10], top: "75px",   right: "-235px", width: "165px", height: "160px", delay: 620 },
        { src: pictureSources[11], top: "155px",  right: "-340px", width: "180px", height: "150px", delay: 780 },
        { src: pictureSources[12], top: "-170px", right: "-115px", width: "135px", height: "125px", delay: 940 },
        { src: pictureSources[13], top: "185px",  right: "-145px", width: "150px", height: "135px", delay: 1100 }
    ];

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

        const closeBtn = headerDiv.querySelector(".popup-close-icon");
        closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            windowDiv.style.opacity = "0";
            windowDiv.style.transform = "scale(0.8)";
            setTimeout(() => {
                windowDiv.remove();
            }, 300);
        });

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