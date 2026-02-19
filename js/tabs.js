const destinations = {
    moon: {
        name: "Moon",
        image: "./assets/destination/image-moon.png",
        description: "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed.",
        distance: "384,400 km",
        travel: "3 days"
    },
    mars: {
        name: "Mars",
        image: "./assets/destination/image-mars.png",
        description: "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system.",
        distance: "225 mil. km",
        travel: "9 months"
    },
    europa: {
        name: "Europa",
        image: "./assets/destination/image-europa.png",
        description: "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating.",
        distance: "628 mil. km",
        travel: "3 years"
    },
    titan: {
        name: "Titan",
        image: "./assets/destination/image-titan.png",
        description: "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!).",
        distance: "1.6 bil. km",
        travel: "7 years"
    }
};

function updateDestination(key) {
    const dest = destinations[key];
    
    // Atualiza o DOM
    document.getElementById('dest-image').src = dest.image;
    document.getElementById('dest-name').innerText = dest.name;
    document.getElementById('dest-description').innerText = dest.description;
    document.getElementById('dest-distance').innerText = dest.distance;
    document.getElementById('dest-travel').innerText = dest.travel;

    // Atualiza o estilo visual das tabs (bordas)
    const buttons = document.querySelectorAll('.tab-link');
    buttons.forEach(btn => {
        btn.classList.remove('border-white', 'text-white');
        btn.classList.add('border-transparent', 'text-accent');
        if(btn.innerText.toLowerCase() === key) {
            btn.classList.add('border-white', 'text-white');
            btn.classList.remove('border-transparent', 'text-accent');
        }
    });
}