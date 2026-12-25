"use strict";
const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const systems = {
  "games": {
    "fields": [
      "title",
      "genre",
      "platform",
      "price",
      "rating"
    ],
    "data": [
      {
        "id": 1,
        "title": "マインクラフト",
        "genre": "サンドボックス",
        "platform": "PC",
        "price": "未確認",
        "rating": "A"
      },
      {
        "id": 2,
        "title": "ゼルダの伝説 ティアーズ オブ ザ キングダム",
        "genre": "アクションアドベンチャー",
        "platform": "Nintendo Switch",
        "price": "未確認",
        "rating": "B"
      },
      {
        "id": 3,
        "title": "スプラトゥーン3",
        "genre": "シューティング",
        "platform": "Nintendo Switch",
        "price": "未確認",
        "rating": "A"
      },
      {
        "id": 4,
        "title": "ELDEN RING",
        "genre": "アクションRPG",
        "platform": "PC",
        "price": "未確認",
        "rating": "D"
      },
      {
        "id": 5,
        "title": "ペルソナ5",
        "genre": "RPG",
        "platform": "PlayStation",
        "price": "未確認",
        "rating": "C"
      },
      {
        "id": 6,
        "title": "マリオカート ワールド",
        "genre": "レース",
        "platform": "Nintendo Switch 2",
        "price": "8980",
        "rating": "A"
      },
      {
        "id": 7,
        "title": "ドンキーコング バナンザ",
        "genre": "アクション",
        "platform": "Nintendo Switch 2",
        "price": "7980",
        "rating": "A"
      },
      {
        "id": 8,
        "title": "ゼルダの伝説 ブレス オブ ザ ワイルド",
        "genre": "アクションアドベンチャー",
        "platform": "Nintendo Switch",
        "price": "7678",
        "rating": "B"
      },
      {
        "id": 9,
        "title": "スーパーマリオ オデッセイ",
        "genre": "アクション",
        "platform": "Nintendo Switch",
        "price": "6578",
        "rating": "B"
      },
      {
        "id": 10,
        "title": "星のカービィ ディスカバリー",
        "genre": "アクション",
        "platform": "Nintendo Switch",
        "price": "6500",
        "rating": "A"
      }
    ]
  },
  "movies": {
    "fields": [
      "title",
      "genre",
      "duration",
      "rating",
      "showInfo",
      "price"
    ],
    "data": [
      {
        "id": 1,
        "title": "映画ドラえもん 新・のび太の海底鬼岩城",
        "genre": "アニメ／冒険",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      },
      {
        "id": 2,
        "title": "機動戦士ガンダム 閃光のハサウェイ キルケーの魔女",
        "genre": "アニメ／SF",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      },
      {
        "id": 3,
        "title": "映画ちいかわ 人魚の島のひみつ",
        "genre": "アニメ／ファンタジー",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      },
      {
        "id": 4,
        "title": "映画クレヨンしんちゃん 奇々怪々！オラの妖怪バケ～ション",
        "genre": "アニメ／コメディ",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      },
      {
        "id": 5,
        "title": "ブルーロック",
        "genre": "アニメ／スポーツ",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      },
      {
        "id": 6,
        "title": "踊る大捜査線 N.E.W. メトロポリスを駆け抜けろ！",
        "genre": "ドラマ／刑事",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      },
      {
        "id": 7,
        "title": "うるわしの宵の月",
        "genre": "恋愛／ドラマ",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      },
      {
        "id": 8,
        "title": "魔法使いの夜",
        "genre": "アニメ／ファンタジー",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      },
      {
        "id": 9,
        "title": "劇場版 薬屋のひとりごと 亡妃の秘宝",
        "genre": "アニメ／ミステリー",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      },
      {
        "id": 10,
        "title": "SUKIYAKI 上を向いて歩こう",
        "genre": "ドラマ／音楽",
        "duration": "未確認",
        "rating": "未確認",
        "showInfo": "上映情報未確認",
        "price": "未定"
      }
    ]
  },
  "books": {
    "fields": [
      "no",
      "title",
      "publisher",
      "price"
    ],
    "data": [
      {
        "id": 1,
        "no": "112",
        "title": "明解 線形代数（改訂版）",
        "publisher": "培風館",
        "price": "未定"
      },
      {
        "id": 2,
        "no": "243",
        "title": "ビジュアル情報処理",
        "publisher": "画像情報教育振興会",
        "price": "3190円"
      },
      {
        "id": 3,
        "no": "244",
        "title": "これならわかる確率・統計セミナー",
        "publisher": "学術図書出版",
        "price": "1600円"
      },
      {
        "id": 4,
        "no": "400",
        "title": "u-CAT: eラーニングによる新テスト対応 TOEIC L&R Test",
        "publisher": "朝日出版社",
        "price": "2970円"
      },
      {
        "id": 5,
        "no": "401",
        "title": "一歩上を目指す TOEIC L&R TEST Level2",
        "publisher": "朝日出版社",
        "price": "2090円"
      },
      {
        "id": 6,
        "no": "402",
        "title": "TOEIC L&R テスト 文法項目別トレーニング",
        "publisher": "松柏社",
        "price": "2090円"
      },
      {
        "id": 7,
        "no": "403",
        "title": "English Skill Builder Grammar",
        "publisher": "ECC",
        "price": "1100円"
      },
      {
        "id": 8,
        "no": "404",
        "title": "English Skill Builder Reading",
        "publisher": "ECC",
        "price": "2200円"
      },
      {
        "id": 9,
        "no": "405",
        "title": "Challenger β1",
        "publisher": "ECC",
        "price": "3960円"
      },
      {
        "id": 10,
        "no": "406",
        "title": "キクタンTOEIC L&Rテスト SCORE 800",
        "publisher": "アルク",
        "price": "1600円"
      },
      {
        "id": 11,
        "no": "407",
        "title": "Science Alive「知って得する日常の科学」",
        "publisher": "成美堂",
        "price": "2200円"
      },
      {
        "id": 12,
        "no": "408",
        "title": "音読で学ぶ基礎英語（サイエンス編）",
        "publisher": "成美堂",
        "price": "2750円"
      },
      {
        "id": 13,
        "no": "410",
        "title": "Enjoy English with Charlie Brown and Friends",
        "publisher": "南雲堂",
        "price": "2530円"
      },
      {
        "id": 14,
        "no": "420",
        "title": "English Ace",
        "publisher": "成美堂",
        "price": "2200円"
      },
      {
        "id": 15,
        "no": "423",
        "title": "Let's Write & Learn English!",
        "publisher": "成美堂",
        "price": "2530円"
      },
      {
        "id": 16,
        "no": "427",
        "title": "Speaking Steps 英語を話すための3ステップ",
        "publisher": "金星堂",
        "price": "2200円"
      },
      {
        "id": 17,
        "no": "428",
        "title": "Reflect 3: Reading & Writing",
        "publisher": "National Geographic Learning",
        "price": "3938円"
      },
      {
        "id": 18,
        "no": "429",
        "title": "SNOOPY'S World of English スヌーピーと覚える日常表現",
        "publisher": "朝日出版社",
        "price": "1870円"
      },
      {
        "id": 19,
        "no": "433",
        "title": "Key Strategies for Success on the TOEIC L&R Test",
        "publisher": "朝日出版社",
        "price": "2090円"
      },
      {
        "id": 20,
        "no": "434",
        "title": "VOAで学ぶ最先端技術とPBL基礎演習",
        "publisher": "成美堂",
        "price": "2530円"
      },
      {
        "id": 21,
        "no": "440",
        "title": "Easy Writing Output",
        "publisher": "金星堂",
        "price": "2090円"
      },
      {
        "id": 22,
        "no": "442",
        "title": "Stories of the World We Live In",
        "publisher": "金星堂",
        "price": "2640円"
      },
      {
        "id": 23,
        "no": "443",
        "title": "改訂版 英語で書く力",
        "publisher": "三修社",
        "price": "2640円"
      },
      {
        "id": 24,
        "no": "445",
        "title": "Global Perspectives Listening & Speaking Book 1",
        "publisher": "成美堂",
        "price": "2750円"
      },
      {
        "id": 25,
        "no": "502",
        "title": "新版 環境の科学（第3版）",
        "publisher": "三共出版",
        "price": "2200円"
      },
      {
        "id": 26,
        "no": "503",
        "title": "科学と技術のあゆみ",
        "publisher": "ムイスリ出版",
        "price": "2350円"
      },
      {
        "id": 27,
        "no": "504",
        "title": "憲法についての素朴な疑問",
        "publisher": "一藝社",
        "price": "2100円"
      },
      {
        "id": 28,
        "no": "505",
        "title": "教育原理",
        "publisher": "学文社",
        "price": "2100円"
      },
      {
        "id": 29,
        "no": "506",
        "title": "教育の方法・技術とICT",
        "publisher": "学文社",
        "price": "2100円"
      }
    ]
  }
};
for (const [name, system] of Object.entries(systems)) {
  let nextId = Math.max(0, ...system.data.map(x => x.id)) + 1;
  const router = express.Router();
  const values = body => {
    if (!body || !system.fields.every(k => typeof body[k] === 'string' && body[k].trim())) return null;
    return Object.fromEntries(system.fields.map(k => [k,body[k].trim()]));
  };
  router.get('/', (req,res) => res.json(system.data));
  router.post('/', (req,res) => {
    const v = values(req.body);
    if (!v) return res.status(400).json({error:'全項目を入力してください'});
    const item = {id:nextId++, ...v}; system.data.push(item);
    res.status(201).json(item);
  });
  router.get('/:id', (req,res) => {
    const item = system.data.find(x => String(x.id) === req.params.id);
    if (!item) return res.status(404).json({error:'見つかりません'});
    res.json(item);
  });
  router.put('/:id', (req,res) => {
    const item = system.data.find(x => String(x.id) === req.params.id);
    if (!item) return res.status(404).json({error:'見つかりません'});
    const v = values(req.body);
    if (!v) return res.status(400).json({error:'全項目を入力してください'});
    Object.assign(item,v); res.json(item);
  });
  router.delete('/:id', (req,res) => {
    const i = system.data.findIndex(x => String(x.id) === req.params.id);
    if (i < 0) return res.status(404).json({error:'見つかりません'});
    system.data.splice(i,1); res.status(204).end();
  });
  app.use('/api/' + name, router);
}
app.listen(3000, () => console.log('http://localhost:3000'));
