import { posts } from "./posts-data.js";

const root = document.getElementById("postRoot");
const errorEl = document.getElementById("postError");

function showError(msg) {
  if (errorEl) {
    errorEl.hidden = false;
    errorEl.textContent = msg;
  }
  if (root) root.innerHTML = "";
}

function formatDate(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("sv-SE");
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

if (!root || !errorEl) {
  console.error("Missing #postRoot or #postError in post_details.html");
} else {
  const id = (new URLSearchParams(location.search).get("id") || "").trim();

  if (!id) {
    showError("Inget id hittades i länken. Gå tillbaka och välj ett inlägg.");
  } else {
    const post = posts.find(p => String(p.id) === id);

    if (!post) {
      showError("Inlägget finns inte. Kontrollera länken.");
    } else {
      document.title = post.title;

      const paragraphs = String(post.content || "")
        .split("\n\n")
        .filter(Boolean)
        .map(par => `<p>${escapeHtml(par)}</p>`)
        .join("");
root.innerHTML = `
  <header>
    <h1>${escapeHtml(post.title)}</h1>

    <p class="meta">
      <span class="chip">${escapeHtml(post.category)}</span>
      <span>${escapeHtml(post.author)}</span>
      <time datetime="${escapeHtml(post.date)}">${escapeHtml(formatDate(post.date))}</time>
    </p>

    <p class="excerpt">${escapeHtml(post.excerpt)}</p>
  </header>

  <img src="${post.image}"
       alt="${escapeHtml(post.imageAlt || "")}"
       style="max-width:100%;height:auto;">

  <section class="post-content">
    ${String(post.content || "")
      .split("\n\n")
      .filter(Boolean)
      .map(par => `<p>${escapeHtml(par)}</p>`)
      .join("")}
  </section>
`;
    }
  }
}
