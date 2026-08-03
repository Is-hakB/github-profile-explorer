// devcard — GitHub Profile Explorer
// Uses the public GitHub REST API. No auth token needed for basic requests
// (unauthenticated calls are rate-limited to 60/hour per IP).

const searchForm = document.getElementById("searchForm");
const usernameInput = document.getElementById("usernameInput");
const statusEl = document.getElementById("status");
const profileEl = document.getElementById("profile");

const avatar = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const loginEl = document.getElementById("login");
const bioEl = document.getElementById("bio");
const locationEl = document.getElementById("location");
const profileLink = document.getElementById("profileLink");
const repoCount = document.getElementById("repoCount");
const followerCount = document.getElementById("followerCount");
const followingCount = document.getElementById("followingCount");
const repoGrid = document.getElementById("repoGrid");

// A small language -> color map, mirroring GitHub's own language colors
// for the languages most likely to show up in a beginner's repos.
const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Shell: "#89e051",
  Ruby: "#701516",
  Go: "#00ADD8",
  PHP: "#4F5D95",
};

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.toggle("error", isError);
}

async function fetchJSON(url) {
  const res = await fetch(url);
  if (res.status === 404) throw new Error("No GitHub user with that username.");
  if (res.status === 403) throw new Error("GitHub API rate limit hit — wait a bit and try again.");
  if (!res.ok) throw new Error("GitHub API request failed.");
  return res.json();
}

function renderRepos(repos) {
  repoGrid.innerHTML = "";
  if (repos.length === 0) {
    repoGrid.innerHTML = `<p class="muted">No public repositories yet.</p>`;
    return;
  }
  repos.forEach((repo) => {
    const color = LANG_COLORS[repo.language] || "#8b949e";
    const card = document.createElement("div");
    card.className = "repo-card";
    card.innerHTML = `
      <div class="repo-card__bar">
        <span class="dot dot--red"></span>
        <span class="dot dot--yellow"></span>
        <span class="dot dot--green"></span>
      </div>
      <div class="repo-card__body">
        <a class="repo-card__name" href="${repo.html_url}" target="_blank" rel="noopener">${repo.name}</a>
        <p class="repo-card__desc">${repo.description ? escapeHTML(repo.description) : "No description provided."}</p>
        <div class="repo-card__meta">
          ${repo.language ? `<span><span class="lang-dot" style="background:${color}"></span>${repo.language}</span>` : ""}
          <span>★ ${repo.stargazers_count}</span>
        </div>
      </div>
    `;
    repoGrid.appendChild(card);
  });
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

async function loadProfile(username) {
  setStatus("Fetching profile…");
  profileEl.classList.add("hidden");

  try {
    const user = await fetchJSON(`https://api.github.com/users/${encodeURIComponent(username)}`);
    const repos = await fetchJSON(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`
    );

    avatar.src = user.avatar_url;
    avatar.alt = `${user.login}'s avatar`;
    nameEl.textContent = user.name || user.login;
    loginEl.textContent = `@${user.login}`;
    bioEl.textContent = user.bio || "";
    locationEl.textContent = user.location ? `📍 ${user.location}` : "";
    profileLink.href = user.html_url;

    repoCount.textContent = user.public_repos;
    followerCount.textContent = user.followers;
    followingCount.textContent = user.following;

    renderRepos(repos);

    profileEl.classList.remove("hidden");
    setStatus("");
  } catch (err) {
    setStatus(err.message || "Something went wrong.", true);
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = usernameInput.value.trim();
  if (!value) {
    setStatus("Type a GitHub username first.", true);
    return;
  }
  loadProfile(value);
});

window.addEventListener("DOMContentLoaded", () => {
  usernameInput.value = "Is-hakB";
  loadProfile("Is-hakB");
});
