# 開発者向け仕様書（アニメ）

## 概要
私の好きなアニメやこれから見たいもの見たものの区別，一覧でみたり新しく登録や編集，削除のできるサイトを作る．

## データ構造
項目名 | 型 | 説明
-|-|-
id | 数値 | アニメの番号 
title | 文字列 | アニメのタイトル 
genre | 文字列 | アニメのジャンル
status | 文字列 | アニメの視聴状況(見た・ほとんど見た・視聴中・途中まで・少し見た・見たい)
point | 文字列 | アニメの好きなところ，気になっている理由のどちらか

## ページ遷移
```mermaid
stateDiagram-v2
state "一覧<br>/anime" as list
state "詳細表示<br>/anime/:number" as detail
state "新規登録<br>/anime/create" as create
state "新規登録処理<br>POST /anime" as create_post
state "編集<br>/anime/edit/:number" as edit
state "更新処理<br>POST /anime/update/:number" as update
state "削除処理<br>/anime/delete/:number" as delete

[*] --> list
list --> detail : タイトルをクリック
detail --> list : 一覧に戻る

list --> create : 追加
create --> create_post : 登録ボタン
create_post --> list : 一覧を表示

detail --> edit : 編集
edit --> update : 登録ボタン
update --> list : リダイレクト
edit --> list : 一覧に戻る

detail --> delete : 削除
delete --> list : リダイレクト
```

一覧から新規登録に進むことができる．その後新規登録の処理をし，一覧を表示させることができる．最終的に一覧に戻ってくるようになっている．

タイトルをクリックすると，その内容の詳細について見ることができる．そこから編集ボタンを押すと編集画面に進み，登録ボタンを押すと一覧の画面に戻るようになっている．途中で一覧に戻ることもできる．

詳細の中から削除すると，削除処理をし，一覧に戻るようになっている．

## HTTPメソッドとリソース名一覧

機能 | HTTPメソッド | リソース名
-|-|-
一覧表示 | GET | /anime
詳細表示 | GET | /anime/:number
新規登録 | GET | /anime/create
新規登録処理 | POST | /anime
編集 | GET | /anime/edit/:number
更新処理 | POST | /anime/update/:number
削除処理 | GET | /anime/delete/:number

## リソースごとの機能の詳細
### GET /anime
アニメの一覧を表で表示する．タイトルをクリックすると詳細表示に進む．

### GET /anime/:number
好きなアニメの詳細表示をする．一覧に戻るをクリックすると一覧に戻ったり，削除をクリックすると削除されたり，編集をクリックすると編集に進む．

### GET /anime/create
好きなアニメの新規登録のフォームを表示する．登録ボタンをクリックすると，新規登録処理を行う．

### POST /anime
好きなアニメの新規登録処理をする．その後一覧表示に戻る．
IDの決め方は登録されているIDの中で一番大きいものを探してそれよりも1大きいものを使用するように設定した．そうすることで削除した後に追加してもIDが重複しないようにすることができた．

### GET /anime/edit/:number
選んだアニメの内容が入力された状態で，編集フォームを表示する．登録ボタンをクリックすると，POST /anime/update/:numberに進む．一覧に戻るボタンをクリックすると，一覧に戻る．

### POST /anime/update/:number
編集後の更新処理を行う．その後一覧表示に戻る．

### GET /anime/delete/:number
選んだアニメのデータを削除する．その後一覧表示にリダイレクトする．