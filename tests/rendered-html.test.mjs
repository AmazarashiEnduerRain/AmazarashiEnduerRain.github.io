import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(page) {
  if (process.env.GITHUB_PAGES === "true") {
    return readFile(new URL("../out/" + page + "/index.html", import.meta.url), "utf8");
  }

  const { default: worker } = await import("../dist/server/index.js");
  const response = await worker.fetch(
    new Request("http://localhost/" + page, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200);
  return response.text();
}

async function content(page) {
  const html = await render(page);
  const nav = html.match(/<nav\b[^>]*>(.*?)<\/nav>/s)?.[1];
  assert.ok(nav);
  assert.match(nav, /aria-current="page"/);
  assert.match(nav, /href="\/books\/"/);
  assert.match(nav, /href="\/music\/"/);
  const main = html.match(/<main\b[^>]*>(.*?)<\/main>/s);
  assert.ok(main);
  return main[1];
}

const home = await content("");
test("home focuses on the academic profile and contact details", () => {
  assert.match(home, /<h1>Liangxu Wei<\/h1>/);
  assert.match(home, /Nanjing University/);
  assert.match(home, /Neuro-Symbolic AI/);
  assert.match(home, /AI Agents/);
  assert.doesNotMatch(home, /href="\/(?:books|music)\/|\bBooks\b|\bMusic\b/);
  assert.match(home, /href="mailto:241880152@smail.nju.edu.cn"/);
  assert.match(home, /href="https:\/\/github.com\/AmazarashiEnduerRain"/);
  assert.doesNotMatch(home, /forthcoming|In preparation|will appear here/i);
});

for (const [section, count] of [["books", 22], ["music", 39]]) {
  test(section + " keeps two disclosure levels and unique work anchors", async () => {
    const collection = await content(section);
    const creators = collection.split('<details class="creator">').slice(1);
    assert.equal(creators.length, 6);
    const works = creators.flatMap((creator) => {
      const entries = [...creator.matchAll(/<details class="work" id="([^"]+)"><summary>(.*?)<\/details>/gs)];
      assert.ok(entries.length);
      return entries;
    });
    assert.equal(works.length, count);
    const ids = new Set(works.map((match) => match[1]));
    assert.equal(ids.size, count);

    const picks = works.filter(([, , item]) => item.includes('class="star"'));
    const titles = picks.map(([, , item]) => {
      assert.match(item, /绝对推荐/);
      return item.match(/<span[^>]*>([^<]+)<\/span>/)[1];
    });
    assert.deepEqual(titles, section === "music" ? [] : [
      "地球上最后的夜晚", "游戏的终结", "万火归一", "动物寓言集",
      "百年孤独", "族长的秋天", "没有人给他写信的上校",
      "我弥留之际", "喧哗与骚动", "都柏林人", "尤利西斯",
    ]);
  });
}
