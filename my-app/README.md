## googleMapプロットサイト

### 概要

googleMapを用いて
検索した会社およびその周辺半径5km内の飲食店を表示するサイトです。

### 技術スタック

|要素|説明|
|-|-|
|React|技術要素|
|typescript|言語|
|biome|フォーマッタ。[vscode上の拡張機能も必要](https://marketplace.visualstudio.com/items?itemName=biomejs.biome)|
|React router|ページ遷移に使用します|
|vite|ビルドツール|
|tailwindCss|css|

### 環境構築

```zsh
npm install
```

### コマンド

開発環境立ち上げ

```zsh
npm run dev
```

フォーマット修正

```zsh
npm run biome:format
```
