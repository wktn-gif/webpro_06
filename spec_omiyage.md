# 開発者向け仕様書（お土産）

## 概要
私が食べたことがあるお土産の中でおすすめしたいものを一覧でみたり新しく登録や編集，削除のできるサイトを作る．

## データ構造
項目名 | 型 | 説明
-|-|-
id | 数値 | お土産の番号 
name | 文字列 | お土産の名前 
prefecture | 文字列 | お土産の産地
category | 文字列 | お土産の種類（お菓子，お菓子ではない）
point | 文字列 | お土産の好きなところ，気になっている理由などのひとこと

## ページ遷移
```mermaid
stateDiagram-v2
state "一覧<br>/omiyage" as list
state "詳細表示<br>/omiyage/:number" as detail
state "新規登録<br>/omiyage/create" as create
state "新規登録処理<br>POST /omiyage" as create_post
state "編集<br>/omiyage/edit/:number" as edit
state "更新処理<br>POST /omiyage/update/:number" as update
state "削除処理<br>/omiyage/delete/:number" as delete

[*] --> list
list --> detail : 名前をクリック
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

名前をクリックすると，その内容の詳細について見ることができる．そこから編集ボタンを押すと編集画面に進み，登録ボタンを押すと一覧の画面に戻るようになっている．途中で一覧に戻ることもできる．

詳細の中から削除すると，削除処理をし，一覧に戻るようになっている．

## HTTPメソッドとリソース名一覧

機能 | HTTPメソッド | リソース名
-|-|-
一覧表示 | GET | /omiyage
詳細表示 | GET | /omiyage/:number
新規登録 | GET | /omiyage/create
新規登録処理 | POST | /omiyage
編集 | GET | /omiyage/edit/:number
更新処理 | POST | /omiyage/update/:number
削除処理 | GET | /omiyage/delete/:number

## リソースごとの機能の詳細
### GET /omiyage
お土産の一覧を表で表示する．名前をクリックすると詳細表示に進む．

### GET /omiyage/:number
好きなお土産の詳細表示をする．一覧に戻るをクリックすると一覧に戻ったり，削除をクリックすると削除されたり，編集をクリックすると編集に進む．

### GET /omiyage/create
好きなお土産の新規登録のフォームを表示する．登録ボタンをクリックすると，新規登録処理を行う．

### POST /omiyage
好きなお土産の新規登録処理をする．その後一覧表示に戻る．
IDの決め方は登録されているIDの中で一番大きいものを探してそれよりも1大きいものを使用するように設定した．そうすることで削除した後に追加してもIDが重複しないようにすることができた．

### GET /omiyage/edit/:number
選んだお土産の内容が入力された状態で，編集フォームを表示する．登録ボタンをクリックすると，POST /omiyage/update/:numberに進む．一覧に戻るボタンをクリックすると，一覧に戻る．

### POST /omiyage/update/:number
編集後の更新処理を行う．その後一覧表示に戻る．

### GET /omiyage/delete/:number
選んだお土産のデータを削除する．その後一覧表示にリダイレクトする．