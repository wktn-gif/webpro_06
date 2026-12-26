"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  console.log( newdata );
  res.render('db1', { data: station });
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let anime = [
  { id:1, title:"正反対な君と僕", genre:"ラブコメ・学園", status:"見た", point:"友達に勧められたが，面白かった．性格が違う2人が仲良くなって過ごしていく様子がいい",},
  { id:2, title:"葬送のフリーレン", genre:"ファンタジー", status:"途中まで", point:"戦うシーンがかっこいい",},
  { id:3, title:"薬屋のひとりごと", genre:"ミステリー", status:"途中まで", point:"猫猫が考察してる部分が好き",},
  { id:4, title:"呪術廻戦", genre:"バトル・アクション", status:"途中まで", point:"おもしろい",},
  { id:5, title:"進撃の巨人", genre:"ダークファンタジー", status:"ほとんど見た", point:"少しグロいけど面白い",},
  { id:6, title:"鋼の錬金術師", genre:"ファンタジー・アクション", status:"少し見た", point:"あんま覚えてないけど，錬金術がかっこよかった",},
  { id:7, title:"SAKAMOTO DAYS", genre:"アクション・コメディ", status:"少し見た", point:"見始めたばかり",},
]

let omiyage = [
  { id:1, name:"干し芋", prefecture:"茨城", category:"お菓子ではない", point:"毎日食べても飽きないほどに個人的にはとてもおすすめ"},
  { id:2, name:"551蓬莱の豚まん", prefecture:"大阪", category:"お菓子ではない", point:"小さい頃から食べているがずっと美味しい"},
  { id:3, name:"かげろう", prefecture:"和歌山", category:"お菓子", point:"優しい甘さでふわふわした食感でとても好み"},
  { id:4, name:"うなぎパイ", prefecture:"静岡", category:"お菓子", point:"サクサクしたパイで工場見学も楽しかった"},
  { id:5, name:"桔梗信玄餅", prefecture:"山梨", category:"お菓子", point:"きなこ餅が好きな人はみんな好きだと思う"},
  { id:6, name:"生八ツ橋", prefecture:"京都", category:"お菓子", point:"個人的にはチョコ味がおすすめ"},
  { id:7, name:"萩の月", prefecture:"宮城", category:"お菓子", point:"仙台に行ったことはないが，食べたことがあるほどに有名"},
]

let music = [
  {id:1, title:"水平線", artist:"backnumber", genre:"J-POP・ロック", year:2020, point:"私がカラオケでよく歌う曲"},
  {id:2, title:"アルジャーノン", artist:"ヨルシカ", genre:"J-POP", year:2023, point:"初めて聞いた時にとても感動したほどおすすめ"},
  {id:3, title:"You!Joy!Parade!", artist:"M!LK", genre:"J-POP・アイドル", year:2026, point:"元気になれる曲！1年前期の期末頃にしょっちゅう聞いていた"},
  {id:4, title:"DEAR MY LOVER", artist:"Hey!Say!JUMP", genre:"J-POP・アイドル", year:2023, point:"ドラマの主題歌になっていてアイドル全然知らなかったがこの曲だけ好きになった"},
  {id:5, title:"セレナーデ", artist:"なとり", genre:"J-POP", year:2026, point:"推しの子の主題歌．かっこいいなって印象"},
  {id:6, title:"君と生きて君と死にたい！", artist:"キタニタツヤ", genre:"J-POP", year:2026, point:"共感できる部分があって気に入った"},
  {id:7, title:"family song", artist:"星野源", genre:"J-POP", year:2017, point:"サビのメロディーと歌詞がいいなと思う"},
]

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

//アニメ
// 一覧
app.get("/anime", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('anime', {data: anime} );
});

// Create
app.get("/anime/create", (req, res) => {
  res.redirect('/public/anime_new.html');
});

// Read
app.get("/anime/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = anime[ number ];
  res.render('anime_detail', {id: number, data: detail} );
});

// Delete
app.get("/anime/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  anime.splice( req.params.number, 1 );
  res.redirect('/anime' );
});

// Create
app.post("/anime", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  let nowbigid = 0;
  for(let row of anime ){
    if(row.id>nowbigid){
      nowbigid = row.id;
    }
  }
  const id = nowbigid + 1;
  const title = req.body.title;
  const genre = req.body.genre;
  const status = req.body.status;
  const point = req.body.point;
  anime.push( { id: id, title: title, genre: genre, status: status, point: point} );
  console.log( anime );
  res.render('anime', {data: anime} );
});

// Edit
app.get("/anime/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = anime[ number ];
  res.render('anime_edit', {id: number, data: detail} );
});

// Update
app.post("/anime/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  anime[req.params.number].title = req.body.title;
  anime[req.params.number].genre = req.body.genre;
  anime[req.params.number].status = req.body.status;
  anime[req.params.number].point = req.body.point;
  console.log( anime );
  res.redirect('/anime' );
});

//お土産
// 一覧
app.get("/omiyage", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('omiyage', {data: omiyage} );
});

// Create
app.get("/omiyage/create", (req, res) => {
  res.redirect('/public/omiyage_new.html');
});

// Read
app.get("/omiyage/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = omiyage[ number ];
  res.render('omiyage_detail', {id: number, data: detail} );
});

// Delete
app.get("/omiyage/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  omiyage.splice( req.params.number, 1 );
  res.redirect('/omiyage' );
});

// Create
app.post("/omiyage", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  let nowbigid = 0;
  for(let row of omiyage ){
    if(row.id>nowbigid){
      nowbigid = row.id;
    }
  }
  const id = nowbigid + 1;
  const name = req.body.name;
  const prefecture = req.body.prefecture;
  const category = req.body.category;
  const point = req.body.point;
  omiyage.push( { id: id, name: name, prefecture: prefecture, category: category , point: point} );
  console.log( omiyage );
  res.render('omiyage', {data: omiyage} );
});

// Edit
app.get("/omiyage/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = omiyage[ number ];
  res.render('omiyage_edit', {id: number, data: detail} );
});

// Update
app.post("/omiyage/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  omiyage[req.params.number].name = req.body.name;
  omiyage[req.params.number].prefecture = req.body.prefecture;
  omiyage[req.params.number].category = req.body.category;
  omiyage[req.params.number].point = req.body.point;
  console.log( omiyage );
  res.redirect('/omiyage' );
});

//音楽
// 一覧
app.get("/music", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('music', {data: music} );
});

// Create
app.get("/music/create", (req, res) => {
  res.redirect('/public/music_new.html');
});

// Read
app.get("/music/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = music[ number ];
  res.render('music_detail', {id: number, data: detail} );
});

// Delete
app.get("/music/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  music.splice( req.params.number, 1 );
  res.redirect('/music' );
});

// Create
app.post("/music", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  let nowbigid = 0;
  for(let row of music ){
    if(row.id>nowbigid){
      nowbigid = row.id;
    }
  }
  const id = nowbigid + 1;
  const title = req.body.title;
  const artist = req.body.artist;
  const genre = req.body.genre;
  const year = req.body.year;
  const point = req.body.point;
  music.push( { id: id, title: title, artist: artist, genre: genre , year: year ,point: point} );
  console.log( music );
  res.render('music', {data: music} );
});

// Edit
app.get("/music/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = music[ number ];
  res.render('music_edit', {id: number, data: detail} );
});

// Update
app.post("/music/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  music[req.params.number].title = req.body.title;
  music[req.params.number].artist = req.body.artist;
  music[req.params.number].genre = req.body.genre;
  music[req.params.number].year = req.body.year;
  music[req.params.number].point = req.body.point;
  console.log( music );
  res.redirect('/music' );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
