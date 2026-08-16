export type ReleaseType = "studio" | "live" | "ep";

export type Track = {
  title: string;
  duration: string;
};

export type Release = {
  id: number;
  title: string;
  year: string;
  type: ReleaseType;
  typeLabel: string;
  cover: string;
  musicUrl: string;
  videoUrl?: string;
  tracks: Track[];
};

const tracks = (rows: [string, string][]): Track[] =>
  rows.map(([title, duration]) => ({ title, duration }));

export const releases: Release[] = [
  {
    id: 6794317565,
    title: "說出我的名字 (Acoustic Live)",
    year: "2026",
    type: "live",
    typeLabel: "ACOUSTIC LIVE",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d3/35/c5/d335c523-4be0-f7e9-8f7f-cca1eb587be8/3.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/6794317565",
    videoUrl: "https://www.youtube.com/user/tizzybacvideo",
    tracks: tracks([
      ["怪盜激不得", "4:41"], ["狂戀", "4:18"], ["寂寞公子 有何貴幹", "3:56"],
      ["失去做夢能力的人們", "5:24"], ["朝我心臟開槍", "4:19"], ["矛盾仔の春天", "5:09"],
      ["深夜停車場裡忘了關大燈的 SAAB 900", "4:32"], ["說出我的名字", "5:51"],
      ["不朽的野獸們", "5:17"], ["馬男之歌", "4:43"], ["愛的多重宇宙", "3:43"],
    ]),
  },
  {
    id: 1803345473,
    title: "說出我的名字",
    year: "2025",
    type: "studio",
    typeLabel: "8TH STUDIO ALBUM",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3e/ec/f9/3eecf957-df5e-92c5-2e92-2737b336a978/dj.ghytnryg.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1803345473",
    videoUrl: "https://www.youtube.com/playlist?list=PLf5SPN8zFp6GyAYFIe4YKAtIH2P5Pn1h7",
    tracks: tracks([
      ["怪盜激不得", "4:25"], ["狂戀", "4:07"], ["寂寞公子 有何貴幹", "4:39"],
      ["失去做夢能力的人們", "5:32"], ["朝我心臟開槍", "4:30"], ["矛盾仔の春天", "4:47"],
      ["深夜停車場裡忘了關大燈的 SAAB 900", "4:12"], ["說出我的名字", "5:55"],
      ["不朽的野獸們", "5:22"], ["馬男之歌", "4:33"], ["愛的多重宇宙", "3:50"],
    ]),
  },
  {
    id: 1701571773,
    title: "甚麼事都叫平凡人分心",
    year: "2023",
    type: "ep",
    typeLabel: "20TH ANNIVERSARY EP",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d5/b0/42/d5b04206-c66a-ff6e-0efa-867808a7efbe/1.TB.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1701571773",
    tracks: tracks([["Radical Life", "5:34"], ["平凡人的生活", "4:07"], ["甚麼事都叫我分心", "6:28"], ["Multiply", "5:51"]]),
  },
  {
    id: 1658991737,
    title: "Human Error",
    year: "2022",
    type: "studio",
    typeLabel: "7TH STUDIO ALBUM",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/cd/9f/92/cd9f922e-ee85-12e5-59cf-c8cc589492d3/4710616563566.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1658991737",
    videoUrl: "https://www.youtube.com/user/tizzybacvideo",
    tracks: tracks([
      ["Small Talk", "5:25"], ["濕狗雪克", "5:32"], ["冬日花朵", "5:19"],
      ["不曾有過就不會弄丟", "4:15"], ["從地心竄出", "3:36"], ["Human Error", "6:20"],
      ["Finding Yeti", "4:59"], ["一條美妙的歌", "4:45"], ["愛嬌", "4:32"],
      ["不願具名的訪客", "3:54"], ["Robot in the Hell", "7:02"],
    ]),
  },
  {
    id: 1547407063,
    title: "鐵之貝克 XX",
    year: "2021",
    type: "live",
    typeLabel: "20TH ANNIVERSARY LIVE",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a6/7e/d9/a67ed953-20c3-0a1d-0b03-53fdfa580c78/1._1500_TB-BD_-.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1547407063",
    videoUrl: "https://www.youtube.com/user/tizzybacvideo",
    tracks: tracks([
      ["To Be 20", "2:18"], ["探索時間之謎", "5:06"], ["失速人生", "4:17"], ["開放性骨折", "5:05"],
      ["瞬間白眼一千遍", "4:41"], ["甚麼事都叫我分心 & 瘋狂的豬", "5:58"], ["Sideshow Bob", "6:17"],
      ["七年", "5:09"], ["保險推銷員之死", "4:49"], ["這是因為我們能感到疼痛", "5:56"],
      ["Waterfalls", "6:10"], ["呵，愛", "5:50"], ["One by One Oh We're Gonna Die", "5:02"],
      ["想要得不到", "5:05"], ["崇高與滑稽", "5:48"], ["末日鋼琴手", "5:18"],
      ["Shall We Dance", "6:26"], ["夏季熱", "4:10"], ["Dear Baby, Where Is My Wing?", "9:00"],
      ["Drum Battle", "4:06"], ["安東尼 / Tissue Time / 我不想一個人睡", "10:03"],
      ["鞋貓夫人, Madame!!!", "6:31"], ["我所深愛的人們", "5:17"], ["You'll See", "6:16"],
      ["鐵之貝克", "6:24"], ["吹動生命的風", "5:47"], ["雛菊之歌", "3:06"],
      ["鐵之貝克 2.0", "5:23"], ["太陽快跑", "5:08"], ["有人", "5:26"],
    ]),
  },
  {
    id: 1437880280,
    title: "知人",
    year: "2018",
    type: "studio",
    typeLabel: "6TH STUDIO ALBUM",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/e1/a7/a5/e1a7a5cb-b448-1a62-3d75-6330d22d556d/TB_6_coverFinal.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1437880280",
    tracks: tracks([
      ["金翅雀", "4:42"], ["我所深愛的人們", "4:56"], ["擱淺的鯨魚", "4:23"],
      ["Lucy Dreams", "4:00"], ["深海怪物", "5:11"], ["沙漏", "5:14"],
      ["The River (In the Holiday Season)", "4:12"], ["Ce Soir", "4:24"], ["暗黑博物館", "3:39"],
      ["暴風", "3:46"], ["勿忘我", "5:07"], ["失速人生", "4:15"],
    ]),
  },
  {
    id: 1388264180,
    title: "易碎物",
    year: "2013",
    type: "studio",
    typeLabel: "5TH STUDIO ALBUM",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6d/3a/72/6d3a72c9-a249-f5b6-d661-d5db682c55dd/4712755920279.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1388264180",
    videoUrl: "https://www.youtube.com/playlist?list=PL5V3ER0L-r-h0w5l6u-2rIT20YR5sG8Su",
    tracks: tracks([
      ["Tonight, Tonight, Tonight", "4:58"], ["One by One Oh We're Gonna Die", "4:58"],
      ["喚醒美麗的活力", "5:58"], ["探索時間之謎", "5:05"], ["飯後甜心", "6:07"],
      ["這是因為我們能感到疼痛", "5:53"], ["I Don't Wanna Feel", "5:58"],
      ["達特寇斯特米吐馬齊", "5:04"], ["There, There", "5:56"], ["完美生活的悲劇", "5:36"],
      ["你需要快樂才能活，我不用", "4:46"], ["過世的丈夫陰魂不散", "5:17"],
      ["阿姆斯壯的一小步", "7:11"],
    ]),
  },
  {
    id: 1388262425,
    title: "告密的心",
    year: "2011",
    type: "studio",
    typeLabel: "4TH STUDIO ALBUM",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/14/5b/96/145b9671-0d94-0a1e-e29f-cfb1ebedb124/4712755920200.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1388262425",
    videoUrl: "https://www.youtube.com/playlist?list=PL6E92C5D711735E4D",
    tracks: tracks([
      ["All Is Dream", "1:10"], ["是誰吃了我的腦", "4:20"], ["開放性骨折", "5:00"],
      ["保險推銷員之死", "4:46"], ["末日鋼琴手", "5:25"], ["崇高與滑稽", "5:45"],
      ["我不想一個人睡", "4:11"], ["Not Even Close", "5:36"], ["Dream Is Over", "1:06"],
      ["週日午後的婦女時間", "3:07"], ["忘記丟掉", "4:42"], ["Every Dog Has Its Lawn", "4:51"],
      ["Waterfalls", "6:44"], ["俄羅斯輪盤", "4:18"], ["Happy Together Without You, Randal", "5:05"], ["我們", "6:09"],
    ]),
  },
  {
    id: 1388258063,
    title: "如果看見地獄，我就不怕魔鬼",
    year: "2009",
    type: "studio",
    typeLabel: "3RD STUDIO ALBUM",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ed/20/23/ed202374-a191-87af-b26d-a53915dbafbf/4712755920118.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1388258063",
    videoUrl: "https://www.youtube.com/playlist?list=PLA5FD6EF1E3FF3469",
    tracks: tracks([
      ["鐵之貝克", "6:19"], ["丹尼爾是 GAY", "4:30"], ["For the Way I Live", "6:22"],
      ["婚禮歌手", "4:24"], ["Loser", "4:32"], ["如果看見地獄，我就不怕魔鬼", "5:15"],
      ["Shall We Dance", "6:21"], ["季後賽", "3:03"], ["美麗 喔 憂傷", "7:16"],
      ["Heather", "5:47"], ["瞬間白眼一千遍", "4:42"], ["最後告解", "8:00"], ["太陽快跑", "5:08"],
    ]),
  },
  {
    id: 1388260148,
    title: "聊聊吧",
    year: "2007",
    type: "live",
    typeLabel: "UNPLUGGED LIVE",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/7a/86/13/7a8613c8-97ff-dd86-523c-0752870b1f9f/4712755920101.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1388260148",
    tracks: tracks([
      ["Multiply", "7:29"], ["安東尼", "5:06"], ["我不小心", "5:43"], ["抽筋的胃", "5:24"],
      ["Concession", "6:17"], ["田納西恰恰", "5:14"], ["灰燼", "7:36"], ["What Is Love?", "5:46"],
      ["Sideshow Bob", "6:18"], ["我又再度依戀上昨天", "5:24"], ["Wondering Everywhere", "7:16"],
      ["Graceful / 不如甭熟識", "12:03"], ["The Falling Summer", "4:36"], ["查理布朗與露西", "5:51"],
      ["甚麼事都叫我分心", "6:19"], ["鞋貓夫人, Madame!!!", "8:39"], ["You'll See", "6:38"], ["Tissue Time", "3:53"],
    ]),
  },
  {
    id: 1373203699,
    title: "我想你會變成這樣都是我害的",
    year: "2006",
    type: "studio",
    typeLabel: "2ND STUDIO ALBUM",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/d4/86/a9/d486a945-255d-f43a-d412-3366fcabc7bb/4711479222492.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1373203699",
    tracks: tracks([
      ["Sideshow Bob", "6:17"], ["我不小心", "5:38"], ["田納西恰恰", "5:02"], ["瘋狂的豬", "4:56"],
      ["我又再度依戀上昨天", "4:39"], ["安東尼", "5:04"], ["灰燼", "5:22"], ["七年", "5:06"],
      ["Bad Dream, Holy Tears", "5:19"], ["查理布朗與露西", "6:26"], ["Tissue Time", "3:34"],
      ["鞋貓夫人, Madame!!!", "5:32"], ["You'll See", "6:36"],
    ]),
  },
  {
    id: 1373202597,
    title: "甚麼事都叫我分心",
    year: "2003",
    type: "studio",
    typeLabel: "DEBUT ALBUM",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/70/f0/a9/70f0a955-b241-2249-437b-f8e7d9b14e1c/4712755920217.jpg/1200x1200bb.jpg",
    musicUrl: "https://music.apple.com/tw/album/1373202597",
    tracks: tracks([
      ["Concession", "6:05"], ["Dear Baby, Where Is My Wing?", "3:51"], ["Multiply", "5:52"],
      ["Wondering Everywhere", "7:24"], ["Radical Life", "5:39"], ["甚麼事都叫我分心", "6:39"],
      ["The Falling Summer", "4:37"], ["Graceful", "10:56"], ["鼓手的辛勞誰人知", "0:42"], ["想要得不到", "5:45"],
    ]),
  },
];
