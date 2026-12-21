const GH_OWNER = "leolamparter";
const GH_REPO = "flightstatus";

const WIFI_OFF_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/></svg>`;

const STEPS = [
  { title: "Driving to airport", color: "#2563eb", tz: "Europe/Berlin", gmt: "GMT+1" },
  { title: "At airport DUS", color: "#3b82f6", tz: "Europe/Berlin", gmt: "GMT+1" },
  { title: "Checking in", color: "#6366f1", tz: "Europe/Berlin", gmt: "GMT+1" },
  { title: "Security", color: "#7c3aed", tz: "Europe/Berlin", gmt: "GMT+1" },
  { title: "Going to gate", color: "#0284c7", tz: "Europe/Berlin", gmt: "GMT+1" },
  { title: "At gate", color: "#0d9488", tz: "Europe/Berlin", gmt: "GMT+1" },
  { title: "Boarding soon", color: "#d97706", tz: "Europe/Berlin", gmt: "GMT+1" },
  { title: "Boarded", color: "#ea580c", tz: "Europe/Berlin", gmt: "GMT+1", noWifi: true },
  { title: "Flying to London", color: "#4f46e5", tz: "Europe/Berlin", gmt: "GMT+1", noWifi: true },
  { title: "Landed / Security in London", color: "#0f766e", tz: "Europe/London", gmt: "GMT+0" },
  { title: "Going to gate in London", color: "#0284c7", tz: "Europe/London", gmt: "GMT+0" },
  { title: "At gate in London", color: "#0d9488", tz: "Europe/London", gmt: "GMT+0" },
  { title: "Boarding soon to Miami", color: "#d97706", tz: "Europe/London", gmt: "GMT+0" },
  { title: "Boarded to Miami", color: "#ea580c", tz: "Europe/London", gmt: "GMT+0", noWifi: true },
  { title: "Flying to Miami", color: "#7c3aed", tz: "Europe/London", gmt: "GMT+0", noWifi: true },
  { title: "Landed / Security in Miami", color: "#0f766e", tz: "America/New_York", gmt: "GMT-5" },
  { title: "Going to gate in Miami", color: "#0284c7", tz: "America/New_York", gmt: "GMT-5" },
  { title: "At gate in Miami", color: "#0d9488", tz: "America/New_York", gmt: "GMT-5" },
  { title: "Boarding soon to STX", color: "#d97706", tz: "America/New_York", gmt: "GMT-5" },
  { title: "Boarded to STX", color: "#ea580c", tz: "America/New_York", gmt: "GMT-5", noWifi: true },
  { title: "Flying to STX", color: "#db2777", tz: "America/New_York", gmt: "GMT-5", noWifi: true },
  { title: "Landed in STX", color: "#16a34a", tz: "America/St_Croix", gmt: "GMT-4" }
];

let currentStep = 0;
let currentCustom = null;

function formatClock(date, timeZone) {
  try {
    return date.toLocaleTimeString([], {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  } catch {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }
}

function updateClocks() {
  const now = new Date();
  const viewerTZ = Intl.DateTimeFormat().resolvedOptions().timeZone || "local";
  const step = STEPS[currentStep] || STEPS[0];

  document.getElementById("their-time").textContent = formatClock(now, viewerTZ);
  document.getElementById("my-time").textContent = `${formatClock(now, step.tz)} · ${step.gmt}`;
}

function render(stepIndex, custom) {
  currentStep = Math.max(0, Math.min(STEPS.length - 1, Number(stepIndex) || 0));
  currentCustom = custom && custom.text ? custom : null;

  const step = STEPS[currentStep];
  const textEl = document.getElementById("status-text");
  const noWifiEl = document.getElementById("no-wifi");
  const subEl = document.getElementById("sub-note");

  if (currentCustom) {
    document.documentElement.style.setProperty("--glow", currentCustom.color || "#dc2626");
    textEl.textContent = currentCustom.text;
    noWifiEl.classList.add("hidden");
    subEl.textContent = currentCustom.sub || "";
  } else {
    document.documentElement.style.setProperty("--glow", step.color);
    textEl.textContent = step.title;
    if (step.noWifi) {
      noWifiEl.innerHTML = `${WIFI_OFF_SVG}<span>no Internet connection anymore</span>`;
      noWifiEl.classList.remove("hidden");
    } else {
      noWifiEl.classList.add("hidden");
    }
    subEl.textContent = "";
  }

  document.getElementById("step-meta").textContent = `${currentStep + 1} / ${STEPS.length} · ${step.title}`;
  updateClocks();
}

async function fetchStatus() {
  try {
    const res = await fetch(`status.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    render(data.step ?? 0, data.custom ?? null);
  } catch {}
}

render(0, null);
setInterval(updateClocks, 1000);
fetchStatus();
setInterval(fetchStatus, 15000);

function attachTripleTap(el) {
  let count = 0;
  let timer = null;
  el.addEventListener("click", () => {
    count++;
    clearTimeout(timer);
    timer = setTimeout(() => (count = 0), 600);
    if (count >= 3) {
      count = 0;
      document.getElementById("gh-token").value = localStorage.getItem("ft_token") || "";
      document.getElementById("admin-msg").textContent = "";
      document.getElementById("admin-modal").classList.remove("hidden");
    }
  });
}

attachTripleTap(document.getElementById("top-trigger"));
attachTripleTap(document.getElementById("status-trigger"));

document.getElementById("save-token").addEventListener("click", () => {
  const v = document.getElementById("gh-token").value.trim();
  localStorage.setItem("ft_token", v);
  document.getElementById("admin-msg").textContent = v ? "Saved." : "Cleared.";
});

document.getElementById("btn-close").addEventListener("click", () => {
  document.getElementById("admin-modal").classList.add("hidden");
});

async function pushState(step, custom, message) {
  const token = (document.getElementById("gh-token").value || localStorage.getItem("ft_token") || "").trim();
  const msgEl = document.getElementById("admin-msg");
  if (!token) {
    msgEl.textContent = "Paste PAT first.";
    return;
  }
  localStorage.setItem("ft_token", token);
  msgEl.textContent = "Saving...";

  const url = `https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/contents/status.json`;
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };

  try {
    const getRes = await fetch(url, { headers });
    if (!getRes.ok) throw new Error(`GET ${getRes.status}`);
    const file = await getRes.json();

    const payload = { step, custom, updatedAt: new Date().toISOString() };
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload, null, 2))));

    const putRes = await fetch(url, {
      method: "PUT",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ message, content: encoded, sha: file.sha })
    });
    if (!putRes.ok) throw new Error(`PUT ${putRes.status}`);

    render(step, custom);
    msgEl.textContent = "Updated.";
  } catch (e) {
    msgEl.textContent = e.message;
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
  if (!text) return;
  pushState(currentStep, { text, color, sub }, `Custom: ${text}`);
});

document.getElementById("btn-clear-custom").addEventListener("click", () => {
  pushState(currentStep, null, "Cleared custom status");
});
ntListener("click", () => {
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
