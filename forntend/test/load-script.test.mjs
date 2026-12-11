import assert from "node:assert/strict";
import test from "node:test";
import { loadScript } from "../lib/loadScript.js";

test("script loading shares requests, reuses loaded scripts, and retries failures", async () => {
  const scripts = [];
  const previousDocument = globalThis.document;
  globalThis.document = {
    querySelector(selector) {
      return scripts.find((script) => selector === `script[data-legacy-src="${script.dataset.legacySrc}"]`) || null;
    },
    createElement() {
      const script = new EventTarget();
      script.dataset = {};
      script.remove = () => scripts.splice(scripts.indexOf(script), 1);
      return script;
    },
    body: { appendChild: (script) => scripts.push(script) },
  };

  try {
    const first = loadScript("/example.js");
    const second = loadScript("/example.js");
    assert.equal(scripts.length, 1);
    scripts[0].dispatchEvent(new Event("load"));
    await Promise.all([first, second]);
    await loadScript("/example.js");
    assert.equal(scripts.length, 1);

    const failed = loadScript("/retry.js");
    scripts[1].dispatchEvent(new Event("error"));
    await assert.rejects(failed);
    const retry = loadScript("/retry.js");
    scripts[1].dispatchEvent(new Event("load"));
    await retry;
    assert.equal(scripts.length, 2);
  } finally {
    globalThis.document = previousDocument;
  }
});
