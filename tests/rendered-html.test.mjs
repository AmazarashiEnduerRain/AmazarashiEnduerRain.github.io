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
  assert.match(home, /abductive learning \(ABL\) and formal frameworks for AI agents/);
  assert.match(home, /AI Agents/);
  assert.match(home, /self-evolving agents/);
  assert.doesNotMatch(home, /href="\/(?:books|music)\/|\bBooks\b|\bMusic\b/);
  assert.match(home, /href="mailto:241880152@smail.nju.edu.cn"/);
  assert.match(home, /href="https:\/\/github.com\/AmazarashiEnduerRain"/);
  assert.doesNotMatch(home, /forthcoming|In preparation|will appear here/i);
});

const additions = {
  books: {
    "Roberto Bolaño": ["遥远的星辰", "在地狱阅览室里", "美洲纳粹文学"],
    "Walter Benjamin": ["启迪"],
    "Albert Camus": ["局外人", "西西弗斯神话", "鼠疫"],
  },
  music: {
    "amazarashi": ["リタ", "スターライト"],
    "THE BLUE HEARTS": ["リンダリンダ", "TRAIN-TRAIN", "手紙", "1985", "人にやさしく", "情熱の薔薇", "ラブレター"],
    "头脑警察": ["万物流転（Panta Rhei）"],
    "崔健": ["假行僧", "飞了"],
    "Green Day": ["Wake Me Up When September Ends"],
    "Bob Dylan": ["Workingman’s Blues #2"],
    "New Order": ["Ceremony", "All the Way", "Temptation", "Regret"],
    "Перемотка": ["В летнем поле", "Первый снег", "Красива"],
  },
};

for (const [section, count] of [["books", 29], ["music", 50]]) {
  test(section + " keeps two disclosure levels and unique work anchors", async () => {
    const collection = await content(section);
    const creators = collection.split('<details class="creator">').slice(1);
    assert.equal(creators.length, 8);
    for (const [name, titles] of Object.entries(additions[section])) {
      const group = creators.find((entry) => entry.includes('class="name">' + name));
      assert.ok(group, name);
      const summaries = [...group.matchAll(/<summary><span lang="([^"]+)">([^<]+)<\/span>/g)];
      for (const title of titles) {
        const entry = summaries.find((match) => match[2] === title);
        assert.ok(entry, title);
        if (name === "Перемотка") assert.equal(entry[1], "ru");
        if (section === "music") {
          assert.ok(group.includes("query=" + encodeURIComponent(title + " " + name) + "&amp;"), title);
        }
      }
    }
    const works = creators.flatMap((creator) => {
      const entries = [...creator.matchAll(/<details class="work" id="([^"]+)"><summary>(.*?)<\/details>/gs)];
      assert.ok(entries.length);
      return entries;
    });
    assert.equal(works.length, count);
    const ids = new Set(works.map((match) => match[1]));
    assert.equal(ids.size, count);
    if (section === "music") {
      assert.ok(ids.has("amazarashi-Starlight"));
      assert.ok(ids.has("Перемотка-初雪"));
    }

    const picks = works.filter(([, , item]) => item.includes('class="star"'));
    const titles = picks.map(([, , item]) => {
      assert.match(item, /绝对推荐/);
      return item.match(/<span[^>]*>([^<]+)<\/span>/)[1];
    });
    assert.deepEqual(titles, section === "music" ? [] : [
      "地球上最后的夜晚", "游戏的终结", "万火归一", "动物寓言集",
      "百年孤独", "族长的秋天", "没有人给他写信的上校",
      "我弥留之际", "喧哗与骚动", "都柏林人", "尤利西斯",
      "西西弗斯神话",
    ]);
  });
}
