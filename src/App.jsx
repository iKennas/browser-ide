import { useCallback, useEffect, useMemo, useState } from "react";
import Editor from "@monaco-editor/react";
import {
  buildPreviewHtml,
  decodeState,
  defaultState,
  encodeState,
  listPaths,
} from "./lib/state.js";
import "./App.css";

export default function App() {
  const [state, setState] = useState(() =>
    decodeState(window.location.hash || "")
  );

  const paths = useMemo(() => listPaths(state.files), [state.files]);
  const content = state.files[state.active] ?? "";

  useEffect(() => {
    const encoded = encodeState(state);
    const next = `#${encoded}`;
    if (window.location.hash !== next) {
      window.history.replaceState(null, "", next);
    }
  }, [state]);

  useEffect(() => {
    const onHash = () => setState(decodeState(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const setActive = (path) => setState((s) => ({ ...s, active: path }));

  const updateFile = useCallback((value) => {
    setState((s) => ({
      ...s,
      files: { ...s.files, [s.active]: value ?? "" },
    }));
  }, []);

  const addFile = () => {
    const name = prompt("New file path (e.g. /app.js):", "/new.js");
    if (!name) return;
    const path = name.startsWith("/") ? name : `/${name}`;
    setState((s) => ({
      ...s,
      files: { ...s.files, [path]: "" },
      active: path,
    }));
  };

  const preview = buildPreviewHtml(state.files);

  return (
    <div className="ide">
      <header>
        <h1>browser-ide</h1>
        <button type="button" onClick={addFile}>
          + File
        </button>
        <span className="hint">Share this URL — sandbox state lives in the hash.</span>
      </header>
      <div className="workspace">
        <aside className="tree">
          <h2>Files</h2>
          <ul>
            {paths.map((p) => (
              <li key={p}>
                <button
                  type="button"
                  className={p === state.active ? "active" : ""}
                  onClick={() => setActive(p)}
                >
                  {p}
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <main className="editor-pane">
          <Editor
            height="100%"
            language={langFor(state.active)}
            value={content}
            onChange={updateFile}
            theme="vs-dark"
            options={{ minimap: { enabled: false }, fontSize: 14 }}
          />
        </main>
        <section className="preview-pane">
          <h2>Preview</h2>
          <iframe title="preview" srcDoc={preview} sandbox="allow-scripts" />
        </section>
      </div>
    </div>
  );
}

function langFor(path) {
  if (path.endsWith(".html")) return "html";
  if (path.endsWith(".css")) return "css";
  if (path.endsWith(".json")) return "json";
  return "javascript";
}
