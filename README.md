# お茶の抽出タイマー（Tea brew timer）

煎ごとに抽出時間を設定できる、お茶専用のタイマーです。紅茶・日本茶・中国茶など、複数回の抽出（煎）を前提にしたレシピを「レシピブック」にまとめて管理できます。

- 本番（公開中）: https://tea-clipper.net/timer/
- 作: コウチャノシト（TeaClipper）— https://x.com/A_Grey

## できること

- レシピ（プリセット）ごとに、湯温・茶葉量・湯量と、煎ごとの抽出時間を設定
- レシピブック単位でレシピを管理。標準レシピ9種を収録
- レシピブックの書き出し・読み込み（JSON ファイル）
- 設定はブラウザの localStorage に保存され、サーバーへは送信されません
- PWA 対応: ホーム画面に追加してアプリのように使え、Service Worker によりオフラインでも動作します
- 色合いは「緑」と「琥珀」の2テーマ

## レシピ変換ツール

表計算ソフト（CSV／Excel）で作ったレシピを、タイマーが読み込める形式（JSON）に変換するツールです。タイマー本体の「設定の保存と読み込み」から取り込めます。

- 本番（公開中）: https://tea-clipper.net/timer/converter/
- `timer/converter/template.csv` / `template.xlsx` が入力テンプレートです
- 変換はブラウザ内だけで完結し、データの外部送信はありません

## 構成

```
timer/                    本番 https://tea-clipper.net/timer/ の配置そのまま
  index.html              タイマー本体（HTML/CSS/JS を1ファイルに収録）
  sw.js                   Service Worker
  manifest.webmanifest    PWA マニフェスト
  .htaccess               Apache 用設定（キャッシュ制御と manifest の MIME）
  favicon* / icon*        アイコン類
  assets/                 使い方ページの画像
  converter/              レシピ変換ツール
    index.html
    xlsx.full.min.js      SheetJS（Excel 読み取り用ライブラリ、下記参照）
    template.csv / template.xlsx
```

## 自分の環境で動かすには

静的ファイルを置ける場所ならどこでも動きます。`timer/` の中身をそのまま配置してください。

- Service Worker と PWA の機能を使うには、https または localhost での配信が必要です（`file://` ではタイマー自体は動きますが、オフライン機能は働きません）
- `.htaccess` は Apache 用です。他のサーバーでは不要ですが、あっても害はありません

## ライセンス

- 本プロジェクトのコードは MIT ライセンスです（`LICENSE` を参照）
- `timer/converter/xlsx.full.min.js` は SheetJS（https://sheetjs.com）のライブラリで、Apache License 2.0 のもとで配布されている第三者コードです。本プロジェクトの MIT ライセンスの対象外です
