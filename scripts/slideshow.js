const pictures = [
    "components/pictures/cego.png",
    "components/pictures/gatxinho.png",
    "components/pictures/kitty.png",
    "components/pictures/mijao.png",
    "components/pictures/moggers.png",
    "components/pictures/oferenda.png",
    "components/pictures/recrutas.png",
    "components/pictures/sushi.png",
    "components/pictures/pink-plant.png"
];

const image = document.getElementById("slideshow-image");
let current = 0;

pictures.forEach(src => {
    new Image().src = src;
});

setInterval(() => {
    current = (current + 1)%pictures.length;
    image.src = pictures[current];
}, 250);