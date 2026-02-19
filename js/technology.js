const techData = [
    {
        name: "Launch vehicle",
        description: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
        portrait: "./assets/technology/image-launch-vehicle-portrait.jpg",
        landscape: "./assets/technology/image-launch-vehicle-landscape.jpg"
    },
    {
        name: "Spaceport",
        description: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to a seaport for ships or an airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.",
        portrait: "./assets/technology/image-spaceport-portrait.jpg",
        landscape: "./assets/technology/image-spaceport-landscape.jpg"
    },
    {
        name: "Space capsule",
        description: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
        portrait: "./assets/technology/image-space-capsule-portrait.jpg",
        landscape: "./assets/technology/image-space-capsule-landscape.jpg"
    }
];

function updateTech(index) {
    const item = techData[index];
    
    // Atualiza Textos
    document.getElementById('tech-name').innerText = item.name;
    document.getElementById('tech-desc').innerText = item.description;
    
    // Atualiza Imagens (Ambas, para quando o usuário redimensionar)
    document.getElementById('tech-img-portrait').src = item.portrait;
    document.getElementById('tech-img-landscape').src = item.landscape;

    // Atualiza Estilo dos Botões (1, 2, 3)
    const btns = document.querySelectorAll('.tech-btn');
    btns.forEach((btn, i) => {
        if(i === index) {
            btn.classList.add('bg-white', 'text-dark');
            btn.classList.remove('text-white');
        } else {
            btn.classList.remove('bg-white', 'text-dark');
            btn.classList.add('text-white');
        }
    });
}