# browser-ide

CodeSandbox-lite in the browser: **file tree**, **Monaco editor**, **live HTML preview** iframe, and **shareable sandbox state** encoded in the URL hash.

## Run

```bash
npm install
npm run dev
```

Edit `/index.html`, `/style.css`, and `/script.js` — the preview updates as you type. Copy the URL to share the full workspace.

## Features

- Multi-file virtual workspace
- Monaco syntax highlighting
- Preview bundles inline CSS/JS into HTML
- State serialized to `#base64(json)` for sharing

## Tests

```bash
npm test
```

## Layout

```
src/lib/state.js   Encode/decode hash state + preview builder
src/App.jsx        IDE shell
```

## License

MIT — see [LICENSE](LICENSE).
