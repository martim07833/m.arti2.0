const marqueeLinks = [
    { label: "Are.na", src: "components/logos/drawn/Arena_Drawn.png", url: "https://www.are.na/martim-cadilhe" },
    { label: "GitHub", src: "components/logos/drawn/Github_Drawn.png", url: "https://github.com/martim07833" },
    { label: "Email", src: "components/logos/drawn/Gmail_Drawn.png", url: "mailto:martimroquecadilhe@gmail.com" },
    { label: "Instagram", src: "components/logos/drawn/Insta_Drawn.png", url: "https://www.instagram.com/martimsrc/" },
    { label: "LinkedIn", src: "components/logos/drawn/Linkedin_Drawn.png", url: "https://www.linkedin.com/in/martimcadilhe/" },
    { label: "Pinterest", src: "components/logos/drawn/Pinterest_Drawn.png", url: "https://pt.pinterest.com/martimroquecadilhe/" },
    { label: "Spotify", src: "components/logos/drawn/Spotify_Drawn.png", url: "https://open.spotify.com/user/martimroquecadilhe" },
    { label: "X", src: "components/logos/drawn/Twitter_Drawn.png", url: "https://x.com/CadilheMartim" },
    { label: "m.arti (portfolio)", src: "components/logos/drawn/Marti_Drawn.png", url: "https://martimsrc.com" }
];

const track = document.getElementById("marquee-track");

if (track) {
    track.innerHTML = "";

    for (let copy = 0; copy < 3; copy++) {
        marqueeLinks.forEach(item => {
            const link = document.createElement("a");
            link.href = item.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "MarqueeLink";
            link.setAttribute("aria-label", item.label);

            const icon = document.createElement("span");
            icon.className = "MarqueeIcon";

            const img = document.createElement("img");
            img.src = item.src;
            img.alt = "";
            img.className = "MarqueeImage";

            const tooltip = document.createElement("span");
            tooltip.className = "custom-tooltip marquee-tooltip";
            tooltip.textContent = item.label;
            tooltip.setAttribute("aria-hidden", "true");

            icon.appendChild(img);
            icon.appendChild(tooltip);
            link.appendChild(icon);
            track.appendChild(link);
        });
    }

    track.style.animationDuration = (marqueeLinks.length * 10) + "s";
}

const marqueeSection = document.querySelector(".Marquee");
const toggleBtn = document.getElementById("marquee-toggle");

if (marqueeSection && toggleBtn) {
    const toggleIcon = toggleBtn.querySelector(".MarqueeToggleIcon");
    const toggleTooltip = toggleBtn.querySelector(".marquee-toggle-tooltip");

    const setMarqueeHidden = (hidden) => {
        marqueeSection.classList.toggle("is-hidden", hidden);
        if (track) {
            track.style.animationPlayState = hidden ? "paused" : "running";
        }
        toggleBtn.setAttribute("aria-expanded", String(!hidden));
        toggleBtn.setAttribute("aria-label", hidden ? "Show marquee" : "Hide marquee");

        if (toggleIcon) {
            toggleIcon.textContent = hidden ? "+" : "−";
        }
        if (toggleTooltip) {
            toggleTooltip.textContent = hidden ? "show links" : "hide links";
        }
    };

    toggleBtn.addEventListener("click", () => {
        const isCurrentlyHidden = marqueeSection.classList.contains("is-hidden");
        setMarqueeHidden(!isCurrentlyHidden);
    });
}