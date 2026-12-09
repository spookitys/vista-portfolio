// Renders the content from config.js. You shouldn't need to edit this to add content.

const $ = (id) => document.getElementById(id);

// Small helper: create an element with a class and text.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function externalLink(url, text, className) {
  const a = el("a", className, text);
  a.href = url;
  if (/^https?:/i.test(url)) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  return a;
}

/* ---------- Profile ---------- */
function renderProfile({ profile, title }) {
  document.title = title;
  $("window-title").textContent = title;
  $("name").textContent = profile.name;
  $("tagline").textContent = profile.tagline;
  $("bio").textContent = profile.bio;

  const avatar = $("avatar");
  avatar.addEventListener("error", () => { avatar.src = "assets/avatar.svg"; }, { once: true });
  avatar.src = profile.picture || "assets/avatar.svg";

  for (const { label, value } of profile.stats) {
    const row = el("div", "stat");
    row.append(el("dt", "", label), el("dd", "", value));
    $("stats").append(row);
  }
}

/* ---------- Portfolio ---------- */
function youtubeId(url) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
  return match ? match[1] : null;
}

function mediaType(url) {
  if (youtubeId(url)) return "youtube";
  if (/\.(mp4|webm|ogv|mov)([?#]|$)/i.test(url)) return "video";
  return "image";
}

function buildMedia({ media, type, title }) {
  const box = el("div", "media");
  if (!media) {
    box.textContent = "Image / video placeholder";
    return box;
  }

  const kind = type || mediaType(media);
  let node;
  if (kind === "youtube") {
    node = el("iframe");
    const id = youtubeId(media);
    node.src = id ? `https://www.youtube-nocookie.com/embed/${id}` : media;
    node.title = title;
    node.allow = "encrypted-media; picture-in-picture; fullscreen";
    node.referrerPolicy = "strict-origin-when-cross-origin";
    node.loading = "lazy";
  } else if (kind === "video") {
    node = el("video");
    node.controls = true;
    node.preload = "metadata";
    node.src = media;
  } else {
    node = el("img");
    node.alt = title;
    node.loading = "lazy";
    node.src = media;
  }
  node.addEventListener("error", () => { box.textContent = "Media could not be loaded"; });
  box.append(node);
  return box;
}

function renderPortfolio({ portfolio }) {
  for (const item of portfolio) {
    const card = el("article", "card panel");
    const body = el("div", "card-body");
    body.append(el("p", "", item.description));

    if (item.tags?.length) {
      const tags = el("ul", "tags");
      tags.append(...item.tags.map((tag) => el("li", "", tag)));
      body.append(tags);
    }
    if (item.link) body.append(externalLink(item.link, "View more", "card-link"));

    card.append(el("h2", "panel-head", item.title), buildMedia(item), body);
    $("cards").append(card);
  }
}

/* ---------- Contact ---------- */
function renderContact({ contact }) {
  $("contact-intro").textContent = contact.intro;

  for (const { label, value, url } of contact.methods) {
    const li = el("li");
    li.append(el("span", "", label), url ? externalLink(url, value) : document.createTextNode(value));
    $("methods").append(li);
  }
}

function setupForm({ contact }) {
  const form = $("message-form");
  const status = $("form-status");
  const button = form.querySelector("button");
  let lastSent = 0;

  const say = (text, kind = "") => {
    status.textContent = text;
    status.className = `form-status ${kind}`;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const name = data.name.trim();
    const message = data.message.trim();

    if (data.website) return; // honeypot filled in: a bot
    if (!name || !message) return say("Please enter your name and a message.", "error");
    if (!contact.webhookUrl) return say("The message form isn't set up yet.", "error");

    const wait = Math.ceil((lastSent + contact.cooldownSeconds * 1000 - Date.now()) / 1000);
    if (wait > 0) return say(`Please wait ${wait}s before sending another message.`, "error");

    button.disabled = true;
    say("Sending...");
    try {
      const response = await fetch(contact.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Stops visitors from pinging @everyone, roles or users.
          allowed_mentions: { parse: [] },
          embeds: [{
            title: "New portfolio message",
            description: message,
            color: 0xc3c9d4,
            fields: [
              { name: "From", value: name },
              { name: "Reply to", value: data.reply.trim() || "Not given" },
            ],
            timestamp: new Date().toISOString(),
          }],
        }),
      });
      if (!response.ok) throw new Error(`Discord returned ${response.status}`);
      lastSent = Date.now();
      form.reset();
      say("Message sent. Thank you!", "ok");
    } catch (error) {
      console.error(error);
      say("Couldn't send the message. Please try again later.", "error");
    } finally {
      button.disabled = false;
    }
  });
}

/* ---------- Tabs ---------- */
function setupTabs() {
  const tabs = [...document.querySelectorAll(".tab")];

  function show(name) {
    const active = tabs.find((t) => t.dataset.tab === name) || tabs[0];
    for (const tab of tabs) {
      const selected = tab === active;
      tab.setAttribute("aria-selected", selected);
      tab.tabIndex = selected ? 0 : -1;
      const page = $(tab.dataset.tab);
      page.hidden = !selected;
      // Stop any video left playing on a tab you've left.
      if (!selected) {
        page.querySelectorAll("video").forEach((v) => v.pause());
        page.querySelectorAll("iframe").forEach((f) => { f.src = f.src; });
      }
    }
    $("address").textContent = `http://portfolio/${active.dataset.tab}`;
    $("viewport").scrollTop = 0;
  }

  function select(tab) {
    history.replaceState(null, "", `#${tab.dataset.tab}`);
    show(tab.dataset.tab);
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus();
      select(next);
    });
  });

  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  show(location.hash.slice(1)); // no hash means Profile
}

renderProfile(SITE);
renderPortfolio(SITE);
renderContact(SITE);
setupForm(SITE);
setupTabs();
