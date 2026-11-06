import { describe, expect, it } from "vitest";
import {
  buildPreviewHtml,
  decodeState,
  defaultState,
  encodeState,
} from "./state.js";

describe("state", () => {
  it("round-trips via hash", () => {
    const s = defaultState();
    s.files["/extra.txt"] = "hi";
    const enc = encodeState(s);
    const dec = decodeState("#" + enc);
    expect(dec.files["/extra.txt"]).toBe("hi");
  });

  it("builds preview html with inline css/js", () => {
    const html = buildPreviewHtml({
      "/index.html": "<html><head></head><body><p id=x></p></body></html>",
      "/style.css": "body{color:red}",
      "/script.js": "document.getElementById('x').textContent='ok'",
    });
    expect(html).toContain("<style>");
    expect(html).toContain("<script>");
  });
});
