const DEFAULT_FILES = {
  "/index.html": `<!DOCTYPE html>
<html>
<head><title>Sandbox</title></head>
<body>
  <h1 id="title">Hello Browser IDE</h1>
  <script src="/script.js"></script>
</body>
</html>`,
  "/script.js": `document.getElementById('title').textContent = 'Live preview works!';`,
  "/style.css": `body { font-family: system-ui; padding: 2rem; }`,
};

export function defaultState() {
  return {
    files: { ...DEFAULT_FILES },
    active: "/index.html",
  };
}

export function encodeState(state) {
  const json = JSON.stringify(state);
  return btoa(unescape(encodeURIComponent(json)));
}

export function decodeState(hash) {
  if (!hash || hash.length < 2) return defaultState();
  try {
    const raw = hash.startsWith("#") ? hash.slice(1) : hash;
    const json = decodeURIComponent(escape(atob(raw)));
    const parsed = JSON.parse(json);
    if (!parsed.files || typeof parsed.files !== "object") return defaultState();
    return {
      files: parsed.files,
      active: parsed.active || Object.keys(parsed.files)[0] || "/index.html",
    };
  } catch {
    return defaultState();
  }
}

export function buildPreviewHtml(files) {
  let html = files["/index.html"] || files["index.html"] || "<html><body></body></html>";
  const css = files["/style.css"] || files["style.css"];
  const js = files["/script.js"] || files["script.js"];
  if (css && !html.includes("style.css")) {
    html = html.replace("</head>", `<style>${css}</style></head>`);
  }
  if (js && !html.includes("script.js")) {
    html = html.replace("</body>", `<script>${js}</script></body>`);
  }
  return html;
}

export function listPaths(files) {
  return Object.keys(files).sort();
}
