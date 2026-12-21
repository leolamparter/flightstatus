// Hardcoded repo config
const GH_OWNER = "leolamparter";
const GH_REPO = "flightstatus";

const ICONS = {
  car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
  ticket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  walk: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="2"/><path d="m9 20 3-6 3 6"/><path d="m6 8 6 2 6-2"/><path d="M12 10v4"/></svg>`,
  gate: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  seat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2M19 18v2"/></svg>`,
  plane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
  land: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>`,
  wifiOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/></svg>`
};

const STEPS = [
  // DUS (GMT+1)
  { title: "Driving to airport", color: "#3b82f6", icon: "car", tz: "Europe/Berlin" },
  { title: "At airport DUS", color: "#60a5fa", icon: "building", tz: "Europe/Berlin" },
  { title: "Checking in", color: "#818cf8", icon: "ticket", tz: "Europe/Berlin" },
  { title: "Security", color: "#a78bfa", icon: "shield", tz: "Europe/Berlin" },
  { title: "Going to gate", color: "#38bdf8", icon: "walk", tz: "Europe/Berlin" },
  { title: "At gate", color: "#2dd4bf", icon: "gate", tz: "Europe/Berlin" },
  { title: "Boarding soon", color: "#f59e0b", icon: "clock", tz: "Europe/Berlin" },
  { title: "Boarded", color: "#f97316", icon: "seat", tz: "Europe/Berlin", noWifi: true },
  { title: "Flying to London", color: "#6366f1", icon: "plane", tz: "Europe/Berlin", noWifi: true },

  // LHR (GMT+0)
  { title: "Landed / Security in London", color: "#14b8a6", icon: "land", tz: "Europe/London" },
  { title: "Going to gate in London", color: "#38bdf8", icon: "walk", tz: "Europe/London" },
  { title: "At gate in London", color: "#2dd4bf", icon: "gate", tz: "Europe/London" },
  { title: "Boarding soon to Miami", color: "#f59e0b", icon: "clock", tz: "Europe/London" },
  { title: "Boarded to Miami", color: "#f97316", icon: "seat", tz: "Europe/London", noWifi: true },
  { title: "Flying to Miami", color: "#8b5cf6", icon: "plane", tz: "Europe/London", noWifi: true },

  // MIA (GMT-5)
  { title: "Landed / Security in Miami", color: "#14b8a6", icon: "land", tz: "America/New_York" },
  { title: "Going to gate in Miami", color: "#38bdf8", icon: "walk", tz: "America/New_York" },
  { title: "At gate in Miami", color: "#2dd4bf", icon: "gate", tz: "America/New_York" },
  { title: "Boarding soon to STX", color: "#f59e0b", icon: "clock", tz: "America/New_York" },
  { title: "Boarded to STX", color: "#f97316", icon: "seat", tz: "America/New_York", noWifi: true },
  { title: "Flying to STX", color: "#ec4899", icon: "plane", tz: "America/New_York", noWifi: true },

  // STX (GMT-4)
  { title: "Landed in STX", color: "#22c55e", icon: "home", tz: "America/St_Croix" }
];

let currentStep = 0;
let currentCustom = null;

function getGmtOffsetLabel(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "shortOffset"
  }).formatToParts(date);
  const tzPart = parts.find((p) => p.type === "timeZoneName");
  return tzPart ? tzPart.value : timeZone;
}

function updateClocks() {
  const now = new Date();
  const viewerTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const myTZ = STEPS[currentStep]?.tz || "Europe/Berlin";

  document.getElementById("their-time").textContent = now.toLocaleTimeString([], {
    timeZone: viewerTZ,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  document.getElementById("their-tz").textContent = `${viewerTZ.replace(/_/g, " ")} (${getGmtOffsetLabel(now, viewerTZ)})`;

  document.getElementById("my-time").textContent = now.toLocaleTimeString([], {
    timeZone: myTZ,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  document.getElementById("my-tz").textContent = `${myTZ.replace(/_/g, " ")} (${getGmtOffsetLabel(now, myTZ)})`;
}

setInterval(updateClocks, 1000);
updateClocks();

function render(stepIndex, custom, updatedAt) {
  currentStep = Math.max(0, Math.min(STEPS.length - 1, stepIndex));
  currentCustom = custom || null;

  const root = document.documentElement;
  const iconEl = document.getElementById("status-icon");
  const textEl = document.getElementById("status-text");
  const noWifiEl = document.getElementById("no-wifi");
  const subEl = document.getElementById("status-sub");

  if (currentCustom && currentCustom.text) {
    root.style.setProperty("--status-color", currentCustom.color || "#ef4444");
    iconEl.innerHTML = ICONS.alert;
    textEl.textContent = currentCustom.text;
    noWifiEl.classList.add("hidden");
    subEl.textContent = currentCustom.sub || "";
  } else {
    const cur = STEPS[currentStep];
    root.style.setProperty("--status-color", cur.color);
    iconEl.innerHTML = ICONS[cur.icon];
    textEl.textContent = cur.title;
    if (cur.noWifi) {
      noWifiEl.innerHTML = `${ICONS.wifiOff}<span>no Internet connection anymore</span>`;
      noWifiEl.classList.remove("hidden");
    } else {
      noWifiEl.classList.add("hidden");
    }
    subEl.textContent = "";
  }

  document.getElementById("last-updated").textContent = updatedAt
    ? `Updated ${new Date(updatedAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}`
    : "";

  document.getElementById("step-indicator").textContent = `Step ${currentStep + 1} / ${STEPS.length} · ${STEPS[currentStep].title}`;
  updateClocks();
}

async function fetchStatus() {
  try {
    const res = await fetch(`status.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error();
    const data = await res.json();
    render(data.step ?? 0, data.custom ?? null, data.updatedAt);
  } catch {
    render(currentStep, currentCustom, null);
  }
}

fetchStatus();
setInterval(fetchStatus, 15000);

// Triple-tap top clocks OR "CURRENT STATUS" to open admin modal
function attachTripleTap(el) {
  let count = 0;
  let timer = null;
  el.addEventListener("click", () => {
    count++;
    clearTimeout(timer);
    timer = setTimeout(() => (count = 0), 600);
    if (count >= 3) {
      count = 0;
      openAdmin();
    }
  });
}

attachTripleTap(document.getElementById("top-trigger"));
attachTripleTap(document.getElementById("status-trigger"));

// Admin Modal & GitHub API Commit
const adminModal = document.getElementById("admin-modal");
const adminMsg = document.getElementById("admin-msg");

function openAdmin() {
  document.getElementById("gh-token").value = localStorage.getItem("ft_token") || "";
  adminMsg.textContent = "";
  adminModal.classList.remove("hidden");
}

document.getElementById("save-token").addEventListener("click", () => {
  const tok = document.getElementById("gh-token").value.trim();
  localStorage.setItem("ft_token", tok);
  adminMsg.textContent = tok ? "Key saved locally." : "Key cleared.";
});

document.getElementById("btn-close").addEventListener("click", () => {
  adminModal.classList.add("hidden");
});

async function pushState(newStep, newCustom, commitMsg) {
  const token = (document.getElementById("gh-token").value || localStorage.getItem("ft_token") || "").trim();
  if (!token) {
    adminMsg.textContent = "Paste your PAT key first.";
    return;
  }
  localStorage.setItem("ft_token", token);

  adminMsg.textContent = "Updating GitHub...";
  const url = `https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/contents/status.json`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json"
  };

  try {
    const getRes = await fetch(url, { headers });
    if (!getRes.ok) throw new Error(`GET failed (${getRes.status})`);
    const fileData = await getRes.json();

    const payload = {
      step: newStep,
      custom: newCustom,
      updatedAt: new Date().toISOString()
    };

    const putRes = await fetch(url, {
      method: "PUT",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({
        message: commitMsg,
        content: btoa(unescape(encodeURIComponent(JSON.stringify(payload, null, 2)))),
        sha: fileData.sha
      })
    });

    if (!putRes.ok) throw new Error(`PUT failed (${putRes.status})`);
    render(newStep, newCustom, payload.updatedAt);
    adminMsg.textContent = "Updated! Live in ~30–60s.";
  } catch (err) {
    adminMsg.textContent = `Error: ${err.message}`;
  }
}

document.getElementById("btn-next").addEventListener("click", () => {
  const next = Math.min(STEPS.length - 1, currentStep + 1);
  pushState(next, null, `Status: ${STEPS[next].title}`);
});

document.getElementById("btn-prev").addEventListener("click", () => {
  const prev = Math.max(0, currentStep - 1);
  pushState(prev, null, `Status: ${STEPS[prev].title}`);
});

document.getElementById("btn-set-custom").addEventListener("click", () => {
  const text = document.getElementById("custom-text").value.trim();
  const color = document.getElementById("custom-color").value;
  const sub = document.getElementById("custom-sub").value.trim();
  if (!text) {
    adminMsg.textContent = "Type a custom status first.";
    return;
  }
  pushState(currentStep, { text, color, sub }, `Custom: ${text}`);
});

document.getElementById("btn-clear-custom").addEventListener("click", () => {
  pushState(currentStep, null, "Cleared custom status");
});
nst dot = document.createElement("div");
  dot.className = "dot";
  dot.dataset.idx = i;
  grid.appendChild(dot);
}

function selectDotAt(x, y) {
  const el = document.elementFromPoint(x, y);
  if (!el || !el.classList.contains("dot")) return;
  const idx = el.dataset.idx;
  if (!selected.includes(idx)) {
    selected.push(idx);
    el.classList.add("selected");
  }
}

function finishPattern() {
  if (!drawing) return;
  drawing = false;
  const attempt = selected.join("-");
  document.querySelectorAll(".dot").forEach((d) => d.classList.remove("selected"));
  selected = [];

  if (attempt === SECRET_PATTERN) {
    patternMsg.textContent = "";
    document.getElementById("pattern-modal").classList.add("hidden");
    openAdmin();
  } else if (attempt.length > 0) {
    patternMsg.textContent = "Wrong pattern.";
  }
}

grid.addEventListener("pointerdown", (e) => {
  drawing = true;
  patternMsg.textContent = "";
  selectDotAt(e.clientX, e.clientY);
});
grid.addEventListener("pointermove", (e) => {
  if (!drawing) return;
  selectDotAt(e.clientX, e.clientY);
});
window.addEventListener("pointerup", finishPattern);

document.getElementById("close-modal").addEventListener("click", () => {
  document.getElementById("pattern-modal").classList.add("hidden");
});

// Admin Modal & GitHub API Commit
const adminModal = document.getElementById("admin-modal");
const tokenSetup = document.getElementById("token-setup");
const adminMsg = document.getElementById("admin-msg");

function getConfig() {
  return {
    owner: localStorage.getItem("ft_owner") || "",
    repo: localStorage.getItem("ft_repo") || "",
    token: localStorage.getItem("ft_token") || ""
  };
}

function openAdmin() {
  const cfg = getConfig();
  document.getElementById("gh-owner").value = cfg.owner;
  document.getElementById("gh-repo").value = cfg.repo;
  document.getElementById("gh-token").value = cfg.token;
  tokenSetup.classList.toggle("hidden", Boolean(cfg.owner && cfg.repo && cfg.token));
  adminModal.classList.remove("hidden");
}

document.getElementById("save-gh").addEventListener("click", () => {
  localStorage.setItem("ft_owner", document.getElementById("gh-owner").value.trim());
  localStorage.setItem("ft_repo", document.getElementById("gh-repo").value.trim());
  localStorage.setItem("ft_token", document.getElementById("gh-token").value.trim());
  tokenSetup.classList.add("hidden");
  adminMsg.textContent = "Saved locally.";
});

document.getElementById("btn-config").addEventListener("click", () => tokenSetup.classList.toggle("hidden"));
document.getElementById("btn-lock").addEventListener("click", () => adminModal.classList.add("hidden"));

async function pushState(newStep, newCustom, commitMsg) {
  const cfg = getConfig();
  if (!cfg.owner || !cfg.repo || !cfg.token) {
    tokenSetup.classList.remove("hidden");
    adminMsg.textContent = "Enter GitHub config first.";
    return;
  }

  adminMsg.textContent = "Updating GitHub...";
  const url = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/status.json`;
  const headers = {
    Authorization: `Bearer ${cfg.token}`,
    Accept: "application/vnd.github+json"
  };

  try {
    const getRes = await fetch(url, { headers });
    if (!getRes.ok) throw new Error(`GET failed (${getRes.status})`);
    const fileData = await getRes.json();

    const payload = {
      step: newStep,
      custom: newCustom,
      updatedAt: new Date().toISOString()
    };

    const putRes = await fetch(url, {
      method: "PUT",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({
        message: commitMsg,
        content: btoa(unescape(encodeURIComponent(JSON.stringify(payload, null, 2)))),
        sha: fileData.sha
      })
    });

    if (!putRes.ok) throw new Error(`PUT failed (${putRes.status})`);
    render(newStep, newCustom, payload.updatedAt);
    adminMsg.textContent = "Updated! Live in ~30–60s.";
  } catch (err) {
    adminMsg.textContent = `Error: ${err.message}`;
  }
}

document.getElementById("btn-next").addEventListener("click", () => {
  const next = Math.min(STEPS.length - 1, currentStep + 1);
  pushState(next, null, `Status: ${STEPS[next].title}`);
});

document.getElementById("btn-prev").addEventListener("click", () => {
  const prev = Math.max(0, currentStep - 1);
  pushState(prev, null, `Status: ${STEPS[prev].title}`);
});

document.getElementById("btn-set-custom").addEventListener("click", () => {
  const text = document.getElementById("custom-text").value.trim();
  const color = document.getElementById("custom-color").value;
  const sub = document.getElementById("custom-sub").value.trim();
  if (!text) {
    adminMsg.textContent = "Type a custom status first.";
    return;
  }
  pushState(currentStep, { text, color, sub }, `Custom: ${text}`);
});

document.getElementById("btn-clear-custom").addEventListener("click", () => {
  pushState(currentStep, null, `Cleared custom status`);
});
