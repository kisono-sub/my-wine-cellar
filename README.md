# My Wine Cellar Version 2.0

## 既存ユーザーの更新
1. iPhoneのホーム画面アプリの設定から写真付きJSONバックアップを保存し、ファイルアプリで存在を確認。
2. ZIPを展開。既存GitHubリポジトリ kisono-sub/my-wine-cellar の main ブランチ直下に index.html, app.js, style.css, sw.js を同名で上書きする。README.mdも更新可能。icons・manifestは変更なし。公開URLは変えない。ZIPそのものや外側のフォルダをアップロードしない。
3. Actionsの公開成功を確認。iPhoneの設定→アプリの更新・準備状況を確認→保存してから閉じて再起動。Version 2.0を確認。Safariのデータを削除しない。
4. 旧版と同じ IndexedDB データベース名・ストア名・バージョンを維持。バックアップの形式もversion:1のまま。AI参考情報は追加項目。旧版へ戻すとAI参考情報が失われる場合がある。

## AI接続の初期設定（別途 worker.js が必要）
- OpenAI Platform (https://platform.openai.com/) の専用プロジェクトでAPI利用設定・予算管理を行い、APIキーを発行する。ChatGPTの契約とAPI課金は別。キーはGitHub、アプリ画面、チャットには貼らない。
- Cloudflare (https://dash.cloudflare.com/) の Workers & Pages から Hello World Worker を作成。名称例 wine-cellar-ai。Edit codeで別添 worker.js の全文に置換して Deploy。
- WorkerのSettings → Variables and Secretsで、種類 Secret として `OPENAI_API_KEY`（発行済みキー）と `APP_TOKEN`（専用のランダムな接続コード）を登録する。Macのターミナル `openssl rand -hex 32` で64文字の接続コードを生成できる。OpenAIキーとは別。2つとも秘密として管理する。
- WorkerのURL（https://...workers.dev）をコピーする。アプリ設定 → AI接続設定にURLとAPP_TOKENを入力して保存。URLは /analyze を自動補完する。接続コードは起動中のみ保持するため、完全終了後は再入力が必要。
- Workerはこの利用者の GitHub Pages origin (https://kisono-sub.github.io) のみを許可し、さらにAPP_TOKENで認証する。Originは同一ドメイン内の他パスを区別できないため、秘密コードの管理が重要。サーバー側に恒久的な独自レート制限は未実装。OpenAI側で利用上限・アラート・残高を設定し、使用量を確認。漏洩時はトークンを変更しAPIキーを失効・再発行する。

## AI解析
1. 設定を済ませてから新規記録を開く。
2. 表・裏ラベルの写真を追加（1枚でも可）。AIでラベルを解析を押す。送信・課金の確認が表示される。
3. ワイン名、種類、生産者、ヴィンテージ、国、産地、品種を候補として表示。ラベル由来／推定・要確認／不明を区別。空欄かつラベル由来の項目のみ初期選択する。推定や既存情報の置換は個別選択。
4. 選んだ項目を入力する → 内容を確認 → 記録を保存する。自分の評価・感想・料理情報はAIが書き換えない。一般的な解説はAI参考情報として別に保存（任意）。

AIは画像とモデル知識に基づく推定であり、外部データベース照合・Web検索は未実装。AIで解析を実行した時のみ表裏ラベル画像をCloudflare経由でOpenAIに送る。料理写真や自分の感想、その他の記録は送らない。APIリクエストはstore:falseだが、サービス側の保持や処理は各提供者の規約に従う。AIにはネット接続が必要。通常の記録は従来通りオフライン利用可能。AIコードやURLを記録バックアップに含めない。AI参考情報はJSONに含むがCSVには含めない。

## 動作検証
JavaScript構文・ZIP整合性、Workerの認証・接続元制限・画像種別・模擬API正常応答を検証。ブラウザ環境の管理ポリシーによりローカルページでの実操作テストは未完了。Cloudflare公開・実API通信・iPhone実機確認は未実施。

公式ドキュメント:
- https://developers.cloudflare.com/workers/get-started/dashboard/
- https://developers.cloudflare.com/workers/configuration/secrets/
- https://developers.openai.com/api/docs/guides/images-vision
- https://developers.openai.com/api/docs/guides/structured-outputs
