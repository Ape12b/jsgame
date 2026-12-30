import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

test("each visible navigation path updates the story and can return to town", async () => {
  const html = await readFile(new URL("./index.html", import.meta.url), "utf8");
  assert.match(html, /id="text"[^>]*aria-live="polite"/);
  const nodes = Object.fromEntries(Array.from(html.matchAll(/id="([^"]+)"/g), ([, id]) => [
    "#" + id, { hidden: false, disabled: false, textContent: "", focus() {} }
  ]));
  const source = await readFile(new URL("./script.js", import.meta.url), "utf8");
  vm.runInNewContext(source, { document: { querySelector: (id) => nodes[id] } });

  for (const [id, story] of [["#button1", /store/], ["#button2", /cave/], ["#button3", /dragon/]]) {
    nodes[id].onclick();
    assert.match(nodes["#text"].textContent, story);
    assert.equal(nodes["#button1"].textContent, "Return to town");
    assert.equal(nodes["#button3"].hidden, true);
    nodes["#button1"].onclick();
    assert.equal(nodes["#button3"].disabled, false);
    assert.match(nodes["#text"].textContent, /town square/);
  }
});
