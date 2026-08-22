const BASE_URL = 'https://rickandmortyapi.com/api';
let currentCategory = 'character';
let currentPage = 1;
let totalPages = 1;

async function fetchData() {
  const grid = document.getElementById('content-grid');
  grid.innerHTML = '<p>Cargando datos...</p>';

  try {
    const response = await fetch(`${BASE_URL}/${currentCategory}?page=${currentPage}`);
    const data = await response.json();

    totalPages = data.info.pages;
    renderData(data.results);
    updatePaginationControls();
  } catch (error) {
    grid.innerHTML = '<p>Error al obtener los datos de la API.</p>';
    console.error('Error fetching data:', error);
  }
}

function renderData(items) {
  const grid = document.getElementById('content-grid');
  grid.innerHTML = '';

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';

    if (currentCategory === 'character') {
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <h3>${item.name}</h3>
        <p><strong>Especie:</strong> ${item.species}</p>
        <p><strong>Estado:</strong> ${item.status}</p>
      `;
    } else if (currentCategory === 'location') {
      card.innerHTML = `
        <h3>${item.name}</h3>
        <p><strong>Tipo:</strong> ${item.type || 'Desconocido'}</p>
        <p><strong>Dimensión:</strong> ${item.dimension}</p>
      `;
    } else if (currentCategory === 'episode') {
      card.innerHTML = `
        <h3>${item.name}</h3>
        <p><strong>Episodio:</strong> ${item.episode}</p>
        <p><strong>Emisión:</strong> ${item.air_date}</p>
      `;
    }

    grid.appendChild(card);
  });
}

function changeCategory(category) {
  if (currentCategory === category) return;

  currentCategory = category;
  currentPage = 1;

  document.querySelectorAll('.nav-buttons button').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`btn-${category}`).classList.add('active');

  fetchData();
}

function changePage(direction) {
  const newPage = currentPage + direction;
  if (newPage >= 1 && newPage <= totalPages) {
    currentPage = newPage;
    fetchData();
  }
}

function updatePaginationControls() {
  document.getElementById('page-info').textContent = `Página ${currentPage} de ${totalPages}`;
  document.getElementById('btn-prev').disabled = currentPage === 1;
  document.getElementById('btn-next').disabled = currentPage === totalPages;
}

// Carga inicial
fetchData();