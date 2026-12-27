export type Work = {
  title: string;
  // Keep existing links working when a title's spelling changes.
  anchorTitle?: string;
  recommended?: boolean;
  note?: string;
};

export type Creator = {
  name: string;
  alias?: string;
  workLang?: "ja" | "zh-Hans" | "ru";
  works: Work[];
};

export const authors: Creator[] = [
  {
    name: "Roberto Bolaño",
    alias: "罗贝托·波拉尼奥",
    works: [
      { title: "智利之夜" },
      { title: "地球上最后的夜晚", recommended: true },
      { title: "2666" },
      { title: "遥远的星辰" },
      { title: "在地狱阅览室里" },
      { title: "美洲纳粹文学" },
    ],
  },
  {
    name: "Julio Cortázar",
    alias: "胡利奥·科塔萨尔",
    works: [
      { title: "游戏的终结", recommended: true },
      { title: "万火归一", recommended: true },
      { title: "动物寓言集", recommended: true },
      { title: "文学课" },
    ],
  },
  {
    name: "Gabriel García Márquez",
    alias: "加西亚·马尔克斯",
    works: [
      { title: "百年孤独", recommended: true },
      { title: "族长的秋天", recommended: true },
      { title: "没有人给他写信的上校", recommended: true },
      { title: "苦妓回忆录" },
      { title: "活着为了讲述" },
      { title: "番石榴飘香" },
      { title: "霍乱时期的爱情" },
    ],
  },
  {
    name: "William Faulkner",
    alias: "威廉·福克纳",
    works: [
      { title: "我弥留之际", recommended: true },
      { title: "Light in August" },
      { title: "喧哗与骚动", recommended: true },
      { title: "押沙龙！押沙龙！" },
    ],
  },
  {
    name: "Carlos Fuentes",
    alias: "卡洛斯·富恩特斯",
    works: [{ title: "勇敢的新世界" }],
  },
  {
    name: "James Joyce",
    alias: "詹姆斯·乔伊斯",
    works: [
      { title: "都柏林人", recommended: true },
      { title: "尤利西斯", recommended: true },
      { title: "芬尼根的守灵夜" },
    ],
  },
  {
    name: "Walter Benjamin",
    alias: "瓦尔特·本雅明",
    works: [{ title: "启迪" }],
  },
  {
    name: "Albert Camus",
    alias: "阿尔贝·加缪",
    works: [
      { title: "局外人" },
      { title: "西西弗斯神话", recommended: true },
      { title: "鼠疫" },
    ],
  },
];

export const artists: Creator[] = [
  {
    name: "amazarashi",
    alias: "アマザラシ",
    workLang: "ja",
    works: [
      { title: "光、再考" },
      { title: "僕が死のうと思ったのは" },
      { title: "ひろ" },
      { title: "少年少女" },
      { title: "クラウン新車で買ってあげる" },
      { title: "間抜けなニムロド" },
      { title: "まっさら" },
      { title: "かつて焼け落ちた町" },
      { title: "季節は次々死んでいく" },
      { title: "名前" },
      { title: "14歳" },
      { title: "冬が来る前に" },
      { title: "ピアノ泥棒" },
      { title: "リタ", anchorTitle: "Rita" },
      { title: "ぼくら対せかい" },
      { title: "千年幸福論" },
      { title: "空っぽの空に潰される" },
      { title: "スターライト", anchorTitle: "Starlight" },
      { title: "無題" },
      { title: "隅田川" },
      { title: "夏、消息不明" },
      { title: "春待ち" },
      { title: "さくら" },
      { title: "逃避行" },
      { title: "下を向いて歩こう" },
      { title: "ハルキオンザロード" },
      { title: "吐きそうだ" },
    ],
  },
  {
    name: "THE BLUE HEARTS",
    alias: "ザ・ブルーハーツ",
    workLang: "ja",
    works: [
      { title: "夢" },
      { title: "リンダリンダ", anchorTitle: "Linda Linda" },
      { title: "TRAIN-TRAIN", anchorTitle: "Train-Train" },
      { title: "手紙" },
      { title: "終わらない歌" },
      { title: "青空" },
      { title: "夕暮れ" },
      { title: "1985" },
      { title: "人にやさしく", anchorTitle: "对人温柔" },
      { title: "情熱の薔薇", anchorTitle: "热情的蔷薇" },
      { title: "ラブレター", anchorTitle: "情书（Love Letter）" },
    ],
  },
  {
    name: "头脑警察",
    alias: "頭脳警察",
    workLang: "ja",
    works: [{ title: "万物流転（Panta Rhei）", anchorTitle: "万物流転" }],
  },
  {
    name: "崔健",
    alias: "Cui Jian",
    workLang: "zh-Hans",
    works: [{ title: "假行僧" }, { title: "飞了" }],
  },
  {
    name: "Green Day",
    works: [{ title: "Wake Me Up When September Ends", anchorTitle: "Wake Me When September Ends" }],
  },
  {
    name: "Bob Dylan",
    works: [{ title: "Workingman’s Blues #2", anchorTitle: "Workingman's Blues # 2" }],
  },
  {
    name: "New Order",
    works: [
      { title: "Ceremony" },
      { title: "All the Way", anchorTitle: "All The Way" },
      { title: "Temptation" },
      { title: "Regret" },
    ],
  },
  {
    name: "Перемотка",
    alias: "倒带乐队",
    workLang: "ru",
    works: [
      { title: "В летнем поле", anchorTitle: "在盛夏的田野里" },
      { title: "Первый снег", anchorTitle: "初雪" },
      { title: "Красива", anchorTitle: "美" },
    ],
  },
];

export function workId(creator: Creator, work: Work) {
  return [creator.name, work.anchorTitle ?? work.title].join("-").replaceAll(" ", "-");
}
