const gamesGrid = document.getElementById('gamesGrid');
const searchInput = document.getElementById('searchInput');
const playerContainer = document.getElementById('playerContainer');
const gameFrame = document.getElementById('gameFrame');
const activeGameTitle = document.getElementById('activeGameTitle');
const closeBtn = document.getElementById('closeBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');

let allGames = [];

// Fetch games from JSON file
async function loadGames() {
  try {
    const response = await fetch('games.json');
    allGames = await response.json();
    displayGames(allGames);
  } catch (error) {
    gamesGrid.innerHTML = '<p>Failed to load games.json. Make sure you are running on a web server or GitHub Pages.</p>';
    console.error(error);
  }
}

// Render game cards
function displayGames(games) {
  gamesGrid.innerHTML = '';
  games.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `
      <img src="${game.thumbnail}" alt="${game.title}" loading="lazy">
      <div class="game-info">
        <h3>${game.title}</h3>
        <span>${game.category}</span>
      </div>
    `;
    card.addEventListener('click', () => launchGame(game));
    gamesGrid.appendChild(card);
  });
}

// Open game in iframe
function launchGame(game) {
  activeGameTitle.textContent = game.title;
  gameFrame.src = game.iframeUrl;
  playerContainer.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Close game & stop audio/execution
closeBtn.addEventListener('click', () => {
  gameFrame.src = '';
  playerContainer.classList.add('hidden');
});

// Fullscreen mode
fullscreenBtn.addEventListener('click', () => {
  if (gameFrame.requestFullscreen) {
    gameFrame.requestFullscreen();
  } else if (gameFrame.webkitRequestFullscreen) {
    gameFrame.webkitRequestFullscreen();
  }
});

// Live search filter
searchInput.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = allGames.filter(game => 
    game.title.toLowerCase().includes(term) || 
    game.category.toLowerCase().includes(term)
  );
  displayGames(filtered);
});

loadGames();
