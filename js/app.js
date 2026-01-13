import { posts } from "./posts-data.js";

const postsEl = document.getElementById("posts");

function cardHtml(p) {
  return `
    <article class="card" data-id="${p.id}">
      <img src="${p.image}" alt="${p.imageAlt || p.title}">
      <div class="card__content">
        <h3>${p.title}</h3>
        ${Number.isFinite(p.rate) ? starsHtml(p.rate) : ""}
        <p>${p.excerpt}</p>
        <a href="./post_details.html?id=${encodeURIComponent(p.id)}">Read More</a>
      </div>
    </article>
  `;
}
function starsHtml(rate = 0) {
  const r = Math.max(0, Math.min(5, Number(rate) || 0));
  const full = Math.floor(r);
  const half = r - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;

  return `
    <div class="stars" aria-label="Rating ${r} out of 5">
      ${"★".repeat(full)}
      ${"☆".repeat(empty)}
      <span class="stars__num">${r.toFixed(1)}</span>
    </div>
  `;
}



function renderCards(targetId, list) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = list.map(cardHtml).join("");
}

async function loadSection() {
  if (!postsEl) return;

  const res = await fetch("./post.html");
  console.log(res);
  postsEl.innerHTML = await res.text();

  const recent = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const rated = posts.filter(p => Number.isFinite(p.rate));
  const popular = [...rated]
    .sort((a, b) => b.rate - a.rate)
    .slice(0, 3);

  const popularFallback = popular.length ? popular : recent;

  const recentIds = new Set(recent.map(p => p.id));
  const popularUnique = popularFallback.filter(p => !recentIds.has(p.id));
  const popularFinal = popularUnique.length ? popularUnique : popularFallback;

  renderCards("recentPosts", recent);
  renderCards("popularPosts", popularFinal);
}

loadSection().catch(console.error);

document.addEventListener("click", (e) => {
  const card = e.target.closest(".card[data-id]");
  if (!card) return;
  if (e.target.closest("a")) return;

  location.href = `./post_details.html?id=${encodeURIComponent(card.dataset.id)}`;
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const card = e.target.closest(".card[data-id]");
  if (!card) return;

  location.href = `./post_details.html?id=${encodeURIComponent(card.dataset.id)}`;
});

