const pictures = [
    "components/pictures/cocos.png",
    "components/pictures/cozy.png",
    "components/pictures/maineu1.png",
    "components/pictures/mean.png",
    "components/pictures/mijao.png",
    "components/pictures/orange-beach.png",
    "components/pictures/pink-beach.png",
    "components/pictures/pink-plant.png",
    "components/pictures/recrutas.png",
    "components/pictures/sushi.png",
    "components/pictures/webcam.png"
];

const image = document.getElementById("slideshow-image");
let current = 0;

pictures.forEach(src => {
    new Image().src = src;
});

setInterval(() => {
    current = (current + 1)%pictures.length;
    image.src = pictures[current];
}, 400);