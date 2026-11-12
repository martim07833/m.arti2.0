const marqueePictures = [
    
]

const track = document.getElementById("marquee-track");

for(let copy = 0; copy < 2; copy++){
    marqueePictures.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.className = "MarqueeImage";
        track.appendChild(img);
    });
}

track.style.animationDuration = marqueePictures.length * 3 + "s";