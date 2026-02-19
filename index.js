const planetName = document.querySelector('h2');
const planetImg = document.querySelector('.planet-image');

function updatePlanet(name, imgPath) {
    planetName.innerText = name;
    planetImg.src = imgPath;
}