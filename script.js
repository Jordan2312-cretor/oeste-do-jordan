// Inicializa o mapa centrado no Texas
const mapa = L.map('map').setView([31.0, -99.0], 6);

// Adiciona tiles estilizados
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; <a href="https://carto.com/">CartoDB</a>',
}).addTo(mapa);

// Dados dos pontos turísticos
const pontos = [
  {
    nome: "The Alamo",
    cidade: "San Antonio",
    coords: [29.425967, -98.486142],
    imagem: "images/alamo.jpg",
    descricao: "Famosa missão onde ocorreu a Batalha de 1836.",
  },
  {
    nome: "Fort Worth Stockyards",
    cidade: "Fort Worth",
    coords: [32.7895, -97.3487],
    imagem: "images/fortworth.jpg",
    descricao: "Antigo centro de comércio de gado.",
  },
  {
    nome: "Texas Ranger Hall of Fame",
    cidade: "Waco",
    coords: [31.5489, -97.1203],
    imagem: "images/ranger-hall.jpg",
    descricao: "Museu dos lendários Texas Rangers.",
  },
  {
    nome: "Bandera – Cowboy Capital",
    cidade: "Bandera",
    coords: [29.7268, -99.0739],
    imagem: "images/bandera.jpg",
    descricao: "Capital cowboy do mundo.",
  },
  {
    nome: "Fort Davis",
    cidade: "Fort Davis",
    coords: [30.5888, -103.8947],
    imagem: "images/fort-davis.jpg",
    descricao: "Forte militar histórico do século XIX.",
  }
];

// Adiciona marcadores personalizados
pontos.forEach(p => {
  const popup = `
    <h3>${p.nome}</h3>
    <p><strong>${p.cidade}</strong></p>
    <img src="${p.imagem}" alt="${p.nome}" width="200"><br/>
    <small>${p.descricao}</small>
  `;
  L.marker(p.coords).addTo(mapa).bindPopup(popup);
});
 