const marqueePictures = [
    "components/logos/Arena.png",
    "components/logos/Github.png",
    "components/logos/Gmail.png",
    "components/logos/Insta.png",
    "components/logos/Linkedin.png",
    "components/logos/Pinterest.png",
    "components/logos/Spotify.png",
    "components/logos/Twitter.png"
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