document.addEventListener("DOMContentLoaded", () => {
    const homeSection = document.getElementById("home");
    const container = document.getElementById("home-fireworks");
    const snapContainer = document.querySelector(".SnapContainer");
    if (!homeSection || !container) return;

    const SVG_NS = "http://www.w3.org/2000/svg";
    let isHomeVisible = true;
    const activeSpots = [];

    if (snapContainer) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    isHomeVisible = entry.isIntersecting;
                });
            },
            { root: snapContainer, threshold: 0.25 }
        );
        observer.observe(homeSection);
    }

    function getExclusionZones(sectionRect) {
        const selectors = [".TopBar", ".Slideshow", ".Name", ".smallmessage"];
        const zones = [];

        selectors.forEach((sel) => {
            const el = document.querySelector(sel);
            if (!el) return;
            const r = el.getBoundingClientRect();
            const pad = sel === ".TopBar" ? 14 : 20;

            zones.push({
                left: r.left - sectionRect.left - pad,
                right: r.right - sectionRect.left + pad,
                top: r.top - sectionRect.top - pad,
                bottom: r.bottom - sectionRect.top + pad
            });
        });

        return zones;
    }

    function findSafePosition(size, sectionRect) {
        const zones = getExclusionZones(sectionRect);
        const half = size / 2;
        const margin = half + 8;

        const minX = margin;
        const maxX = sectionRect.width - margin;
        const minY = margin;
        const maxY = sectionRect.height - margin;

        if (maxX <= minX || maxY <= minY) return null;

        for (let attempt = 0; attempt < 30; attempt++) {
            const x = minX + Math.random() * (maxX - minX);
            const y = minY + Math.random() * (maxY - minY);

            const hitsContent = zones.some(
                (z) =>
                    x + half > z.left &&
                    x - half < z.right &&
                    y + half > z.top &&
                    y - half < z.bottom
            );
            if (hitsContent) continue;

            const hitsOtherFirework = activeSpots.some(
                (spot) => Math.hypot(spot.x - x, spot.y - y) < (spot.size + size) * 0.42
            );
            if (hitsOtherFirework) continue;

            return { x, y };
        }

        return null;
    }

    function createFireworkSVG() {
        const svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.classList.add("firework-burst");

        svg.style.setProperty("--fw-color", "#44D9D1");

        // 1. Small initial spark dot at center
        const core = document.createElementNS(SVG_NS, "circle");
        core.setAttribute("cx", "50");
        core.setAttribute("cy", "50");
        core.setAttribute("r", "3.4");
        core.classList.add("fw-core");
        svg.appendChild(core);

        // 2. Organic curved rays shooting outward
        const rayCount = 8 + Math.floor(Math.random() * 4);
        for (let i = 0; i < rayCount; i++) {
            const baseAngle = (i / rayCount) * Math.PI * 2;
            const angle = baseAngle + (Math.random() - 0.5) * 0.24;

            const innerR = 7 + Math.random() * 4;
            const outerR = 32 + Math.random() * 14;
            const midR = (innerR + outerR) * 0.52;

            const bend = (Math.random() - 0.5) * 0.28;

            const x1 = 50 + Math.cos(angle) * innerR;
            const y1 = 50 + Math.sin(angle) * innerR;
            const cx = 50 + Math.cos(angle + bend) * midR;
            const cy = 50 + Math.sin(angle + bend) * midR;
            const x2 = 50 + Math.cos(angle + bend * 1.4) * outerR;
            const y2 = 50 + Math.sin(angle + bend * 1.4) * outerR;

            const path = document.createElementNS(SVG_NS, "path");
            path.setAttribute(
                "d",
                `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
            );
            path.setAttribute("stroke-width", (2.6 + Math.random() * 1.1).toFixed(1));
            path.style.setProperty("--ray-len", Math.round(outerR - innerR + 6));
            path.classList.add("fw-ray");
            svg.appendChild(path);

            if (i % 2 === 0) {
                const dotR = outerR + 4 + Math.random() * 3;
                const dot = document.createElementNS(SVG_NS, "circle");
                dot.setAttribute("cx", (50 + Math.cos(angle + bend * 1.4) * dotR).toFixed(1));
                dot.setAttribute("cy", (50 + Math.sin(angle + bend * 1.4) * dotR).toFixed(1));
                dot.setAttribute("r", "1.6");
                dot.classList.add("fw-sparkle");
                svg.appendChild(dot);
            }
        }

        return svg;
    }

    function spawnFirework() {
        if (!isHomeVisible || document.hidden) return;

        const sectionRect = homeSection.getBoundingClientRect();
        const isCompact = sectionRect.width < 760;
        const baseSize = isCompact ? 72 : 110;
        const size = Math.round(baseSize + Math.random() * (isCompact ? 30 : 55));

        const pos = findSafePosition(size, sectionRect);
        if (!pos) return;

        const duration = +(1.15 + Math.random() * 0.4).toFixed(2);
        const rotation = Math.round(Math.random() * 360);

        const burst = createFireworkSVG();
        burst.style.width = `${size}px`;
        burst.style.height = `${size}px`;
        burst.style.left = `${pos.x}px`;
        burst.style.top = `${pos.y}px`;
        burst.style.setProperty("--fw-dur", `${duration}s`);
        burst.style.setProperty("--fw-rot", `${rotation}deg`);

        const spot = { x: pos.x, y: pos.y, size };
        activeSpots.push(spot);
        container.appendChild(burst);

        setTimeout(() => {
            burst.remove();
            const idx = activeSpots.indexOf(spot);
            if (idx !== -1) activeSpots.splice(idx, 1);
        }, duration * 1000 + 80);
    }

    // Quick initial volley on load
    [150, 350, 550, 750, 950].forEach((delay) => {
        setTimeout(spawnFirework, delay);
    });

    // Regular ambient cadence
    function scheduleNext() {
        const delay = 220 + Math.random() * 200;
        setTimeout(() => {
            spawnFirework();
            scheduleNext();
        }, delay);
    }

    scheduleNext();
});