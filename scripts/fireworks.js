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
        core.setAttribute("r", "3.6");
        core.classList.add("fw-core");
        svg.appendChild(core);

        // 2. Denser ring of straight rays shooting outward
        const rayCount = 14 + Math.floor(Math.random() * 6);

        for (let i = 0; i < rayCount; i++) {
            const baseAngle = (i / rayCount) * Math.PI * 2;
            const angle = baseAngle + (Math.random() - 0.5) * 0.14;

            const innerR = 6.5 + Math.random() * 3.5;
            const lengthScale = i % 2 === 0 ? 1.0 : 0.78;
            const outerR = (28 + Math.random() * 14) * lengthScale;

            const x1 = 50 + Math.cos(angle) * innerR;
            const y1 = 50 + Math.sin(angle) * innerR;
            const x2 = 50 + Math.cos(angle) * outerR;
            const y2 = 50 + Math.sin(angle) * outerR;

            const line = document.createElementNS(SVG_NS, "line");
            line.setAttribute("x1", x1.toFixed(1));
            line.setAttribute("y1", y1.toFixed(1));
            line.setAttribute("x2", x2.toFixed(1));
            line.setAttribute("y2", y2.toFixed(1));
            line.setAttribute("stroke-width", (2.1 + Math.random() * 0.9).toFixed(1));
            line.style.setProperty("--ray-len", Math.round(outerR - innerR + 6));
            line.classList.add("fw-ray");
            svg.appendChild(line);

            if (i % 2 === 0) {
                const dotR = outerR + 3.5 + Math.random() * 2.5;
                const dot = document.createElementNS(SVG_NS, "circle");
                dot.setAttribute("cx", (50 + Math.cos(angle) * dotR).toFixed(1));
                dot.setAttribute("cy", (50 + Math.sin(angle) * dotR).toFixed(1));
                dot.setAttribute("r", "1.5");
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