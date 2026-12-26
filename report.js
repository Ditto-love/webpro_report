"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let anime = [
  {id: 1, name:"だぁだぁだぁ", anime_url:"https://jcstaff.co.jp/sakuhin/nenpyo/2000/01_daa/daa.htm", animation_studio:"J.C.STAFF", year:2000, number:78, cv:"名塚佳織，三瓶由布子，かないみか，千葉千恵巳" },
  {id: 2, name:"氷菓", anime_url:"https://www.kyotoanimation.co.jp/kotenbu/", animation_studio:"京都アニメーション", year:2012, number:22, cv:"中村悠一，佐藤聡美，阪口大助，茅野愛衣" },
  {id: 3, name:"継母の連れ子が元カノだった", anime_url:"https://tsurekano-anime.com/", animation_studio:"project No.9", year:2022, number:12, cv:"下野紘，日高里菜，長谷川育美，岡本信彦，富田美憂"},
  {id: 4, name:"おジャ魔女どれみ", anime_url:"https://www.toei-anim.co.jp/tv/doremi/", animation_studio:"東映アニメーション", year:1999, number:214, cv:"千葉千恵巳，秋谷智子，松岡由貴，宍戸留美，大谷育江"},
  {id: 5, name:"ソードアート・オンライン", anime_url:"https://www.swordart-online.net/aincrad/", animation_studio:"A-1 Pictures", year:2012, number:96, cv:"松岡禎丞，戸松遥，伊藤かな恵，竹達彩奈，沢城みゆき"},
  {id: 6, name:"外科医エリーゼ", anime_url:"https://surgeon-elise.com/", animation_studio:"MAHO FILM", year:2024,number:12, cv:"石川由依，阿座上洋平，日野聡"},
  {id: 7, name:"ループ7回目の悪役令嬢は、元敵国で自由気ままな花嫁生活を満喫する", anime_url:"https://7th-timeloop.com/", animation_studio:"スタジオKAI × HORNETS", year:2024, number:12, cv:"長谷川育美，島﨑信長，伊瀬茉莉也，土岐隼一"},
  {id: 8, name:"ガールズ＆パンツァー", anime_url:"https://www.girls-und-panzer.jp/", animation_studio:"株式会社アクタス", year:2012, number:12, cv:"渕上舞，茅野愛衣，尾崎真実，中上育実，井口裕香"},
  {id: 9, name:"フェルマーの料理", anime_url:"https://www.fermat-anime.com/", animation_studio:"ドメリカ", year:2025, number:10, cv:"富田涼介，坂泰斗，遠藤大智，永塚拓馬"},
  {id: 10, name:"ロミオの青い空", anime_url:"https://www.nippon-animation.co.jp/work/1713/", animation_studio:"日本アニメーション", year:1995, number:33, cv:"折笠愛，藤田淑子，岡村明美，川村万梨阿" },
  {id: 11, name:"魔法騎士レイアース", anime_url:"https://www.tms-e.co.jp/alltitles/era/1990s/080101.html", animation_studio:"東京ムービー新社現(現:トムス・エンタテインメント)", year:1997, number:49, cv:"椎名へきる，吉田古奈美，笠原弘子，緒方恵美" },
];

let game = [
  {id: 1, code: "CTR-P-BTSJ", name: "牧場物語 つながる新天地", game_url:"https://www.bokumono.com/series/tsunagaru/",  releaseDate: "2014-02-27", company: "マーベラスAQL", hardware: "ニンテンドー3DS", players: "1-4人", price: 4800},
  {id: 2, code: "CTR-P-ABQJ", name: "牧場物語 はじまりの大地", game_url:"https://www.bokumono.com/series/hajimari/index.html", releaseDate: "2012-02-23", company: "マーベラスAQL", hardware: "ニンテンドー3DS", players: null, price: 4800},
  {id: 3, code: null, name: "とんがりボウシと魔法のお店", game_url:"https://www.nintendo.co.jp/ds/software/bmoj/index.html", releaseDate: "2010-11-11", company: "コナミデジタルエンタテインメント", hardware: "ニンテンドーDS", players: "1人", price: 4980},
  {id: 4, code: "TJC-DN", name: "ダウンタウン熱血物語", game_url:"https://www.nintendo.co.jp/clv/modal/downtownmonogatari.html", releaseDate: "1989-04-25", company: "テクノスジャパン", hardware: "ファミリーコンピュータ", players: "1-2人", price: 5900},
  {id: 5, code: "CTR-P-ALZJ", name: "妖怪ウォッチ3 スキヤキ", game_url:"https://www.youkai-watch.jp/yw3/", releaseDate: "2016-12-15", company: "レベルファイブ", hardware: "ニンテンドー3DS", players: "1-4人", price: 4800},
  {id: 6, code: "HAC-P-AR5EA", name: "ルーンファクトリー4スペシャル", game_url:"https://www.marv.jp/special/game/runefactory4SP/", releaseDate: "2019-07-25", company: "マーベラス", hardware: "Nintendo Switch", players: "1人", price: 4980},
  {id: 7, code: "RC815", name: "がんばれゴエモン! からくり道中", releaseDate: "1986-07-30", company: "コナミ", hardware: "ファミリーコンピュータ", players: "1-2人", price: 5300},
  {id: 8, code: null, name: "ポケットモンスター シャイニングパール", game_url:"https://www.pokemon.co.jp/ex/bdsp/ja/", releaseDate: "2021-11-19", company: "株式会社ポケモン", hardware: "Nintendo Switch", players: "1人", price: 6578},
  {id: 9, code: null, name: "GO VACATION", game_url:"https://af2gc.bn-ent.net/", releaseDate: "2018-12-27", company: "バンダイナムコエンターテインメント", hardware: "Nintendo Switch", players: "1-4人", price: 4980},
  {id: 10, code: "SHVC-MW", name: "スーパーマリオワールド", game_url:"https://www.nintendo.co.jp/n02/shvc/mw/index.html", releaseDate: "1990-11-21", company: "任天堂", hardware: "スーパーファミコン", players: "1-2人", price: 8000},
  {id: 11, code: "CTR-P-EGDJ", name: "とびだせ どうぶつの森", game_url:"https://www.nintendo.co.jp/3ds/egdj/index.html", releaseDate: "2012-11-08", company: "任天堂", hardware: "ニンテンドー3DS", players: "1-4人", price: 4800}
];

let manga = [
  { id: 1, name: "四月は君の嘘", manga_url:"https://www.kodansha.co.jp/titles/1000005660", manga_publisher: "講談社", artist: "新川直司", year: 2011 },
  { id: 2, name: "テニスの王子様", manga_publisher: "集英社", artist: "許斐剛", year: 1999 },
  { id: 3, name: "ロマンチカクロック", manga_url:"https://manga-mee.jp/detail/51329　", manga_publisher: "集英社", artist: "槙ようこ", year: 2012 },
  { id: 4, name: "青のオーケストラ", manga_url:"https://www.shogakukan.co.jp/books/volume/46214", manga_publisher: "小学館", artist: "阿久井真", year: 2017 },
  { id: 5, name: "あやかし緋扇", manga_url:"https://www.shogakukan.co.jp/books/09134050", manga_publisher: "小学館", artist: "くまがい杏子", year: 2011 },
  { id: 6, name: "カードキャプターさくら", manga_url:"https://www.kodansha.co.jp/comic/products/0000031602", manga_publisher: "講談社", artist: "CLAMP", year: 1996 },
  { id: 7, name: "おもいで金平糖", manga_url:"https://rimacomiplus.jp/ribon/series/c9444600ae536", manga_publisher: "集英社", artist: "持田あき", year: 2008 },
  { id: 8, name: "悪役令嬢レベル99", manga_url:"https://promo.kadokawa.co.jp/kadokawabooks/special/akuyakureijou-level99/", manga_publisher: "KADOKAWA", artist: "のこみ，七夕さとり", year: 2020 },
  { id: 9, name: "ツバサ-RESERVoir CHRoNiCLE-", manga_url:"https://www.kodansha.co.jp/titles/1000000049", manga_publisher: "講談社", artist: "CLAMP", year: 2003 },
  { id: 10, name: "片翼のラビリンス", manga_url:"https://sho-comi.com/category/kumagai_kyoko_001/", manga_publisher: "小学館", artist: "くまがい杏子", year: 2014 }
];



app.get("/anime",(req,res) => {
  res.render('anime',{data:anime});
});

app.get("/anime/create", (req, res) => {
  res.redirect('/public/anime_new.html');
});

app.post("/anime", (req, res) => {
  let newdata = {
    id: anime.length + 1,
    name: req.body.name,
    animation_studio: req.body.animation_studio,
    year: req.body.year,
    number: req.body.number,
    cv: req.body.cv
  };
  anime.push(newdata);

  res.redirect("/anime");
});

app.get("/anime/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = anime[ number ];
  res.render('anime_edit', {id: number, data: detail} );
});

app.post("/anime/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  anime[req.params.number].name = req.body.name;
  anime[req.params.number].animation_studio = req.body.animation_studio;
  anime[req.params.number].year = req.body.year;
  anime[req.params.number].number = req.body.number;
  anime[req.params.number].cv = req.body.cv;
  console.log( anime );
  res.redirect('/anime' );
});


app.get("/anime/:number", (req, res) => {
  const number = req.params.number;
  const detail = anime[ number ];
  res.render('anime_detail', {id: number, data: detail} );
});

app.get("/anime_delete", (req, res) => {
  res.render('anime_delete', {data: anime});
});

app.get("/anime/delete/:number", (req, res) => {
  const number = Number(req.params.number);

  anime.splice(number, 1);

  res.redirect('/anime_delete');
});







app.get("/game",(req,res) => {
  res.render('game',{data:game});
});

app.get("/game/create", (req, res) => {
  res.redirect('/public/game_new.html');
});

app.post("/game", (req, res) => {
  let newdata = {
    id: game.length + 1,
    code: req.body.code,
    name: req.body.name,
    releaseDate: req.body.releaseDate,
    company: req.body.company,
    hardware: req.body.hardware,
    players: req.body.players,
    price: req.body.price
  };
  game.push(newdata);

  res.redirect("/game");
});

app.get("/game/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = game[ number ];
  res.render('game_edit', {id: number, data: detail} );
});

app.post("/game/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  game[req.params.number].id = req.body.id;
  game[req.params.number].code = req.body.code;
  game[req.params.number].name = req.body.name;
  game[req.params.number].releaseDate = req.body.releaseDate;
  game[req.params.number].company = req.body.company;
  game[req.params.number].hardware = req.body.hardware;
  game[req.params.number].players = req.body.players;
  game[req.params.number].price = req.body.price;
  console.log( game );
  res.redirect('/game' );
});


app.get("/game/:number", (req, res) => {
  const number = req.params.number;
  const detail = game[ number ];
  res.render('game_detail', {id: number, data: detail} );
});

app.get("/game_delete", (req, res) => {
  res.render('game_delete', {data: game});
});

app.get("/game/delete/:number", (req, res) => {
  const number = Number(req.params.number);

  game.splice(number, 1);

  res.redirect('/game_delete');
});






app.get("/manga",(req,res) => {
  res.render('manga',{data:manga});
});

app.get("/manga/create", (req, res) => {
  res.redirect('/public/manga_new.html');
});

app.post("/manga", (req, res) => {
  let newdata = {
    id: manga.length + 1,
    name: req.body.name,
    manga_publisher: req.body.manga_publisher,
    artist: req.body.artist,
    year: req.body.year
  };
  manga.push(newdata);

  res.redirect("/manga");
});

app.get("/manga/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = manga[ number ];
  res.render('manga_edit', {id: number, data: detail} );
});

app.post("/manga/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  manga[req.params.number].name = req.body.name;
  manga[req.params.number].manga_publisher = req.body.manga_publisher;
  manga[req.params.number].artist = req.body.artist;
  manga[req.params.number].year = req.body.year;
  console.log( manga );
  res.redirect('/manga' );
});


app.get("/manga/:number", (req, res) => {
  const number = req.params.number;
  const detail = manga[ number ];
  res.render('manga_detail', {id: number, data: detail} );
});

app.get("/manga_delete", (req, res) => {
  res.render('manga_delete', {data: anime});
});

app.get("/manga/delete/:number", (req, res) => {
  const number = Number(req.params.number);

  manga.splice(number, 1);

  res.redirect('/manga_delete');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
