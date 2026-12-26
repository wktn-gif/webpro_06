# 開発者向け仕様書（音楽）

## 概要
私の好きな音楽の紹介や共有をし，一覧でみたり新しく登録や編集，削除のできるサイトを作る．

## データ構造
項目名 | 型 | 説明
-|-|-
id | 数値 | 音楽の番号 
title | 文字列 | 曲名 
artist | 文字列 | アーティスト名 
genre | 文字列 | 音楽のジャンル
year | 数値 | 公開年
point | 文字列 | 音楽の好きなところ，好きな理由のどちらかなど

## ページ遷移
```mermaid
stateDiagram-v2
state "一覧<br>/music" as list
state "詳細表示<br>/music/:number" as detail
state "新規登録<br>/music/create" as create
state "新規登録処理<br>POST /music" as create_post
state "編集<br>/music/edit/:number" as edit
state "更新処理<br>POST /music/update/:number" as update
state "削除処理<br>/music/delete/:number" as delete

[*] --> list
list --> detail : 曲名をクリック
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

曲名をクリックすると，その内容の詳細について見ることができる．そこから編集ボタンを押すと編集画面に進み，登録ボタンを押すと一覧の画面に戻るようになっている．途中で一覧に戻ることもできる．

詳細の中から削除すると，削除処理をし，一覧に戻るようになっている．

## HTTPメソッドとリソース名一覧

機能 | HTTPメソッド | リソース名
-|-|-
一覧表示 | GET | /music
詳細表示 | GET | /music/:number
新規登録 | GET | /music/create
新規登録処理 | POST | /music
編集 | GET | /music/edit/:number
更新処理 | POST | /music/update/:number
削除処理 | GET | /music/delete/:number

## リソースごとの機能の詳細
### GET /music
音楽の一覧を表で表示する．曲名をクリックすると詳細表示に進む．

### GET /music/:number
好きな音楽の詳細表示をする．一覧に戻るをクリックすると一覧に戻ったり，削除をクリックすると削除されたり，編集をクリックすると編集に進む．

### GET /music/create
好きな音楽の新規登録のフォームを表示する．登録ボタンをクリックすると，新規登録処理を行う．

### POST /music
好きな音楽の新規登録処理をする．その後一覧表示に戻る．
IDの決め方は登録されているIDの中で一番大きいものを探してそれよりも1大きいものを使用するように設定した．そうすることで削除した後に追加してもIDが重複しないようにすることができた．

### GET /music/edit/:number
選んだ音楽の内容が入力された状態で，編集フォームを表示する．登録ボタンをクリックすると，POST /music/update/:numberに進む．一覧に戻るボタンをクリックすると，一覧に戻る．

### POST /music/update/:number
編集後の更新処理を行う．その後一覧表示に戻る．

### GET /music/delete/:number
選んだ音楽のデータを削除する．その後一覧表示にリダイレクトする．