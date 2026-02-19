const crewData = [
    {
        name: "Douglas Hurley",
        role: "Commander",
        bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
        image: "./assets/crew/image-douglas-hurley.png"
    },
    {
        name: "Mark Shuttleworth",
        role: "Mission Specialist",
        bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.",
        image: "./assets/crew/image-mark-shuttleworth.png"
    },
    {
        name: "Victor Glover",
        role: "PILOT",
        bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.",
        image: "./assets/crew/image-victor-glover.png"
    },
    {
        name: "Anousheh Ansari",
        role: "Flight Engineer",
        bio: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.",
        image: "./assets/crew/image-anousheh-ansari.png"
    }
];

function updateCrew(index) {
    const member = crewData[index];
    
    // Atualiza Textos e Imagem
    document.getElementById('crew-role').innerText = member.role;
    document.getElementById('crew-name').innerText = member.name;
    document.getElementById('crew-bio').innerText = member.bio;
    document.getElementById('crew-image').src = member.image;

    // Atualiza Estilo dos Dots
    const dots = document.querySelectorAll('.crew-dot');
    dots.forEach((dot, i) => {
        if(i === index) {
            dot.classList.add('bg-white');
            dot.classList.remove('bg-white/20');
        } else {
            dot.classList.remove('bg-white');
            dot.classList.add('bg-white/20');
        }
    });
}