# Frontend Mentor - Site de Turismo Espacial

Esta é uma solução para o [desafio do site de turismo espacial no Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gX_W1W1tH). Os desafios do Frontend Mentor ajudam você a melhorar suas habilidades de codificação construindo projetos realistas.

## Sumário

- [Visão Geral](#visão-geral)
  - [O desafio](#o-desafio)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [Meu processo](#meu-processo)
  - [Construído com](#construído-com)
  - [O que eu aprendi](#o-que-eu-aprendi)
  - [Desenvolvimento contínuo](#desenvolvimento-contínuo)
- [Autor](#autor)

## Visão Geral

### O desafio

Os usuários devem ser capazes de:

- Visualizar o layout ideal para cada página do site, dependendo do tamanho da tela do dispositivo (Responsividade).
- Ver estados de *hover* (passar o mouse) em todos os elementos interativos.
- Navegar entre as abas de Destino, Equipe e Tecnologia para ver as diferentes informações sem recarregar a página (via JS).

### Screenshot



<img width="1869" height="958" alt="image" src="https://github.com/user-attachments/assets/fd02e15d-d2b2-47ff-96bf-22398eae7fe8" />


### Links

- URL do Repositório: [Link](https://github.com/GUILHERMEDEV-FRONT/Space-Turism)
- URL do Site ao Vivo: [Link](https://space-turism-phi.vercel.app/index.html)

## Meu processo

### Construído com

- Marcação HTML5 semântica
- Metodologia Mobile-first
- [Tailwind CSS](https://tailwindcss.com/) - Para estilização rápida e moderna
- JavaScript Vanilla (Puro) - Para manipulação do DOM e troca de dados

### O que eu aprendi

Neste projeto, foquei em dominar o fluxo de design responsivo. Trabalhar com três imagens de fundo diferentes por página (Mobile, Tablet e Desktop) foi um ótimo exercício de lógica de CSS.

Também aprendi a estruturar objetos JavaScript para simular uma API local, permitindo que o conteúdo mude dinamicamente:

```javascript
// Exemplo de como gerenciei a troca de dados dos planetas
function updateDestination(key) {
    const dest = destinations[key];
    document.getElementById('dest-name').innerText = dest.name;
    // ... lógica para atualizar imagem e estatísticas
}
