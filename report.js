const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

let station2 = [
  { id:1, code:"JE01", name:"東京駅", animation:"総武本線,中央線,etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let anime = [
  { name:"だぁだぁだぁ", anime_url:"https://jcstaff.co.jp/sakuhin/nenpyo/2000/01_daa/daa.htm", animation_studio:"J.C.STAFF", year:2000, number:78, cv:"名塚佳織，三瓶由布子，かないみか，千葉千恵巳" },
  { name:"氷菓", anime_url:"https://www.kyotoanimation.co.jp/kotenbu/", animation_studio:"京都アニメーション", year:2012, number:22, cv:"中村悠一，佐藤聡美，阪口大助，茅野愛衣" },
  { name:"継母の連れ子が元カノだった", anime_url:"https://tsurekano-anime.com/", animation_studio:"project No.9", year:2022, number:12, cv:"下野紘，日高里菜，長谷川育美，岡本信彦，富田美憂"},
  { name:"おジャ魔女どれみ", anime_url:"https://www.toei-anim.co.jp/tv/doremi/", animation_studio:"東映アニメーション", year:1999, number:214, cv:"千葉千恵巳，秋谷智子，松岡由貴，宍戸留美，大谷育江"},
  { name:"ソードアート・オンライン", anime_url:"https://www.swordart-online.net/aincrad/", animation_studio:"A-1 Pictures", year:2012, number:96, cv:"松岡禎丞，戸松遥，伊藤かな恵，竹達彩奈，沢城みゆき"},
  { name:"外科医エリーゼ", anime_url:"https://surgeon-elise.com/", animation_studio:"MAHO FILM", year:2024,number:12, cv:"石川由依，阿座上洋平，日野聡"},
  { name:"ループ7回目の悪役令嬢は、元敵国で自由気ままな花嫁生活を満喫する", anime_url:"https://7th-timeloop.com/", animation_studio:"スタジオKAI × HORNETS", year:2024, number:12, cv:"長谷川育美，島﨑信長，伊瀬茉莉也，土岐隼一"},
  { name:"ガールズ＆パンツァー", anime_url:"https://www.girls-und-panzer.jp/", animation_studio:"株式会社アクタス", year:2012, number:12, cv:"渕上舞，茅野愛衣，尾崎真実，中上育実，井口裕香"},
  { name:"フェルマーの料理", anime_url:"https://www.fermat-anime.com/", animation_studio:"ドメリカ", year:2025, number:10, cv:"富田涼介，坂泰斗，遠藤大智，永塚拓馬"},
  { name:"ロミオの青い空", anime_url:"https://www.nippon-animation.co.jp/work/1713/", animation_studio:"日本アニメーション", year:1995, number:33, cv:"折笠愛，藤田淑子，岡村明美，川村万梨阿" },
  { name:"魔法騎士レイアース", anime_url:"https://www.tms-e.co.jp/alltitles/era/1990s/080101.html", animation_studio:"東京ムービー新社現(現:トムス・エンタテインメント)", year:1997, number:49, cv:"椎名へきる，吉田古奈美，笠原弘子，緒方恵美" },
];

app.get("/anime",(req,res) => {
  res.render('anime',{data:anime});
});

app.get("/anime_add", (req, res) => {
  let name = req.query.name;
  let animation_studio = req.query.animation_studio;
  let year = req.query.year;
  let number = req.query.number;
  let cv = req.query.cv;
  let newdata = { name: name,
    animation_studio: animation_studio,
    year: year,
    number: number,
    cv: cv
   };
  anime.push( newdata );
  res.redirect('/anime');
});


app.get("/anime/create", (req, res) => {
  res.redirect('/public/anime_new.html');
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

app.listen(8080, () => console.log("Example app listening on port 8080!"));
