const marqueeLinks = [
    { src: "components/logos/drawn/Arena_Drawn.png", url: "https://www.are.na/martim-cadilhe" },
    { src: "components/logos/drawn/Github_Drawn.png", url: "https://github.com/martim07833" },
    { src: "components/logos/drawn/Gmail_Drawn.png", url: "mailto:martimroquecadilhe@gmail.com" },
    { src: "components/logos/drawn/Insta_Drawn.png", url: "https://www.instagram.com/martimsrc/" },
    { src: "components/logos/drawn/Linkedin_Drawn.png", url: "https://www.linkedin.com/in/martimcadilhe/" },
    { src: "components/logos/drawn/Pinterest_Drawn.png", url: "https://pt.pinterest.com/martimroquecadilhe/" },
    { src: "components/logos/drawn/Spotify_Drawn.png", url: "https://open.spotify.com/user/martimroquecadilhe" },
    { src: "components/logos/drawn/Twitter_Drawn.png", url: "https://x.com/CadilheMartim" },
    { src: "components/logos/drawn/Marti_Drawn.png", url: "https://martimsrc.com" }
];

const track = document.getElementById("marquee-track");

track.innerHTML = "";

for (let copy = 0; copy < 3; copy++) {
    marqueeLinks.forEach(item => {
        const link = document.createElement("a");
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "MarqueeLink";

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = "";
        img.className = "MarqueeImage";

        link.appendChild(img);
        track.appendChild(link);
    });
}

track.style.animationDuration = (marqueeLinks.length * 10) + "s";