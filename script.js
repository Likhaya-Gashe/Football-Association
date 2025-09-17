// Sample Fixtures
const fixtures = [
  { id: 1, home: "City Rovers", away: "United Stars", date: "2025-09-20T15:00:00Z", venue: "Main Stadium", status: "upcoming", competition: "Premier Cup" },
  { id: 2, home: "Town FC", away: "Lakeside", date: "2025-08-30T17:30:00Z", venue: "Lakeside Arena", status: "finished", score: "2 - 1", competition: "League Matchday 6" },
];

// Sample News
const news = [
  { id: "n1", title: "Town FC edge Lakeside", excerpt: "Town FC secured a 2-1 victory over Lakeside...", content: "Full match report here.", date: "2025-08-31", author: "Media Team" },
  { id: "n2", title: "Youth coaching initiative", excerpt: "New program to develop youth coaches...", content: "Program details here.", date: "2025-09-01", author: "Association" },
];

const fixturesList = document.getElementById("fixtures-list");
const newsList = document.getElementById("news-list");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");
const filter = document.getElementById("filter");
const search = document.getElementById("search");

// Render Fixtures
function renderFixtures() {
  fixturesList.innerHTML = "";
  fixtures.forEach(f => {
    const card = document.createElement("div");
    card.className = "fixture-card";
    card.innerHTML = `
      <h3>${f.home} vs ${f.away}</h3>
      <p>${new Date(f.date).toLocaleDateString()} • ${new Date(f.date).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</p>
      <p>${f.venue} • ${f.competition}</p>
      <p>Status: ${f.status}${f.score ? ` • Score: ${f.score}` : ""}</p>
      <button onclick="showDetails(${f.id})">Details</button>
    `;
    fixturesList.appendChild(card);
  });
}

// Show Fixture Details
function showDetails(id) {
  const match = fixtures.find(f => f.id === id);
  modalBody.innerHTML = `
    <h2>${match.home} vs ${match.away}</h2>
    <p>${new Date(match.date).toLocaleString()}</p>
    <p>Venue: ${match.venue}</p>
    <p>Competition: ${match.competition}</p>
    <p>Status: ${match.status} ${match.score ? `• Score: ${match.score}` : ""}</p>
  `;
  modal.classList.remove("hidden");
}

// Close modal
closeModal.onclick = () => modal.classList.add("hidden");

// Render News
function renderNews() {
  newsList.innerHTML = "";
  news.forEach(n => {
    const card = document.createElement("div");
    card.className = "news-card";
    card.innerHTML = `
      <h3>${n.title}</h3>
      <p><small>${n.date} • ${n.author}</small></p>
      <p>${n.excerpt}</p>
      <button onclick="alert('${n.content}')">Read More</button>
    `;
    newsList.appendChild(card);
  });
}

renderFixtures();
renderNews();
