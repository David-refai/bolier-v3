import { posts } from "./posts-data.js";

const postsEl = document.getElementById("posts");

function cardHtml(p) {
  const img = p.image ?? p.img;
  const alt = p.imageAlt ?? p.title;

  return `
    <article class="card" data-id="${p.id}" role="link" tabindex="0">
      <img src="${img}" alt="${alt}">
      <div class="card__content">
        <h3>${p.title}</h3>
        ${p.excerpt ? `<p>${p.excerpt}</p>` : (p.desc ? `<p>${p.desc}</p>` : "")}
       <a href="./post_details.html?id=${encodeURIComponent(p.id)}">Read More</a>
      </div>
    </article>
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
  postsEl.innerHTML = await res.text();

  const recent = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const popularFallback = posts.filter(p => p.isPopular).slice(0, 3);
  console.log(popularFallback);
  const featuredPosts = posts.filter(p => p.isFeatured);



  renderCards("recentPosts", featuredPosts.length >= 3 ? featuredPosts.slice(0, 3) : recent);
  renderCards("popularPosts", popularFallback);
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

