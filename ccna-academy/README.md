# CCNA Visual Academy

自分専用のCCNA 200-301 v1.1学習アプリ（日本語・PWA・オフライン対応）。

> **受験日に注意**: v1.1は **2027年2月2日まで**。2月3日からはv2.0になります。

## 公開ページ版（PC不要）

https://dounkiii.github.io/introgit/ （`gh-pages` ブランチに `public/` を置いたもの）。誰でも開けます。学習記録は端末内だけで、同期とAnki取り込みはできません。

## 起動

Node.js 22.15以上が必要です。起動するだけなら `npm install` は不要です。

```sh
cd ccna-academy
npm run banks      # 外部の問題集2つを取得（初回のみ。git が必要）
npm start          # http://127.0.0.1:8787
```

日本語訳のデータを受け取っている場合は、`data.zip` をこのフォルダで展開してください（`data/banks/` ができます。`npm run banks` は不要）。

## スマホから使う（Tailscale）

PCとスマホに同じアカウントでTailscaleを入れてから、PCで次を実行します。

```sh
tailscale serve --bg 8787
tailscale serve status    # 表示される https://<PC名>.<tailnet>.ts.net/ がアプリのURL
```

- **Funnelは使わないでください**（一般公開になります）。サーバーは127.0.0.1だけで待ち受けます。
- iPhone: SafariでURLを開く → 共有 → ホーム画面に追加。
- 停止は `tailscale serve --https=443 off` と、`npm start` の端末で Ctrl+C。
- PCがスリープ中はつながりません。その間も端末内に保存され、次に開いたとき同期します。

## 自動起動

- Linux: `tools/ccna-academy.service` を参照
- Windows: タスクスケジューラで「ログオン時」に、開始フォルダをこのフォルダにして `node server\server.mjs` を実行
- macOS: `npm start` を実行するスクリプトを「ログイン項目」に追加

## バックアップと復旧

`data/backups/` に1日1回自動保存（14日分）。復旧はサーバーを止め、`data/academy.db-wal` と `-shm` を削除してから、バックアップを `data/academy.db` にコピーします。`data/banks/` は別に控えてください。

## 教材の追加

- アプリの「その他 → 設定 → 教材の取り込み」: Anki（.apkg）、.json、.csv、.md（HTMLは未対応）
- サーバー側: `data/banks/名前.json`（`{"source":{"id":"名前","name":"…","license":"…"},"questions":[…]}`）。翻訳は `data/banks/ja/名前*.json`
- 参考書: `docs/LESSON_FORMAT.md`
- CLIラボの画面を変えた場合: `npm install && npm run build`

## 内容

| 種類 | 数 |
|---|---|
| 参考書（全53試験項目を対応付け） | 45テーマ |
| 動く図解 | 45テーマ・109シーン |
| マンガ | 45本・270コマ |
| 暗記カード | 2,631枚（参考書423＋Pontis Labs 2,208） |
| 問題 | 1,744問（重複8問を除くと1,736問） |
| CLIラボ | 42（ほかに試験用ラボ10はデータのみ） |

## 使った教材と取得元

| 取得元 | 使ったもの | 数 | ライセンス | 保存先 |
|---|---|---|---|---|
| [mkdanish/pontis-labs](https://github.com/mkdanish/pontis-labs) | CLIシミュレーター、ラボ、カード、問題 | 問題199 | コード MIT／教材 CC BY-SA 4.0（一部AI支援と明記） | `vendor/`, `public/content/` |
| [MohammedAlghunaymi/CCNA-Practice](https://github.com/MohammedAlghunaymi/CCNA-Practice)（原作 Onesayi/ccna-simulator） | 問題 | 169 | MIT（AI作成の可能性、人の確認は未完） | `public/content/questions/` |
| [MrVardanyan777/CCNA-Exam-Simulator](https://github.com/MrVardanyan777/CCNA-Exam-Simulator) | 問題 | 453（元628。図の欠けた問題などを除外） | 表記なし・出典不明 | `data/`（Git管理外） |
| [LorenKociko/CCNA-Practice](https://github.com/LorenKociko/CCNA-Practice) | 問題（章末問題、図あり、解説なし） | 923 | 表記なし | `data/`（Git管理外） |

日本語訳と日本語の参考書はAIが作成しました。pontis-labsの教材の翻訳もCC BY-SA 4.0です。

### 使わなかったもの

| 候補 | 理由 |
|---|---|
| E-Conners-Lab/CCNA_Study_Lab | 購入者向けの独占ライセンス |
| Kashim0-afk/QUIZCERT | CCNA分が18問と少ない |
| crenatovblkn/ccna-exam-simulator | ポルトガル語の基礎分野のみ |
| YassinKamal345/ccna1-quiz | CCNA1（入門）範囲のみ |
| Jeremy's IT Lab の資料 | 再配布せず、本人が入手して取り込む |
| davidc/subnets, michael-borck/netsim, 各種ノート, wikinet | 中身の詳しい評価はしておらず、不使用（サブネットとCLIは別の手段で実装） |

事前調査リストのシミュレーター・暗記カードアプリの多くは未確認です。

## 未実装・未検証

- **実機は未確認**: iPhone・タブレット・Tailscale経由・ホーム画面追加。確認したのはiPhone相当のChromiumのみ（Safariではない）
- **内容の正しさは未検証**: 参考書・翻訳・取り込んだ問題の正解は、Cisco公式資料やRFCとの突き合わせをしていません。怪しい問題は「🚩」で記録してください
- ドラッグ＆ドロップは、選択式・タップ順で代用。○×と穴埋めの専用形式はなし
- 問題の解説は、取得元にあるものだけ（LorenKociko分は解説なし、他の選択肢が誤りである理由は大半でなし）
- LorenKociko分は分野が分からないため、分野別集計・模擬試験・項目対応の対象外
- 理解度チェックの結果で、参考書の順番は組み替えません（残り日数への割り直しと、復習・苦手の出題は自動）
- 模擬試験のシミュレーション問題（CLI操作）はなし。CLIラボは別画面
- v2.0の教材はなし
- CLIラボはスマホの狭い画面では操作しにくい場合があります

## テスト

`npm test`（計算・採点・記録・同期・取り込み・参考書の形式）
