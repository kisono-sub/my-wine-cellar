# My Wine Cellar 3.0 — AIソムリエ

## 更新（既存利用者）
1. iPhoneの設定からバックアップ（JSON）を保存する。ホーム画面のアプリは削除しない。
2. Cloudflare の既存 `wine-cellar-ai` Worker を、別添の `wine-cellar-worker-v3.0.zip` 内の worker.js で更新し Deploy。OPENAI_API_KEY / APP_TOKEN / URL は変更不要。旧ラベル認識と互換。
3. GitHub の kisono-sub/my-wine-cellar の main ブランチ直下に index.html, app.js, style.css, sw.js, version.json, README.md をアップロードし Commit changes。既存の icons/ と manifest.webmanifest、.nojekyll は変更不要。ZIPや外側フォルダをアップロードしない。Workerのコードや秘密情報もアップロードしない。
4. Actions で Pages の公開成功を確認。https://kisono-sub.github.io/my-wine-cellar/version.json に 3.0 が表示されることを確認。
5. ホーム画面のアプリで設定 → アプリの更新・準備状況を確認。すべてのアプリ画面と関連タブを閉じて再起動。3.0 と表示されることを確認。古い版で止まる場合はバックアップを確保し、公開ファイル・キャッシュを確認する。閲覧データを消去しない。
6. AI接続設定で従来の APP_TOKEN を再入力（起動中だけ保持）。APIキーは入力しない。

## AIソムリエ
記録画面のワイン名、産地、品種、味わい、感想、料理、相性、味の変化などを入力して「AIソムリエに相談」。送信確認後、既存の Worker /analyze にテキストのみ送る。写真・店名・価格・日付・他の記録は送信しない。各項目最大2000文字。入力した自由記述に個人情報がないか確認する。API料金が発生する。
結果は一般的特徴・テロワール・感想の読み解き・ペアリング・次の提案・学び・不確実性の7項目。「この考察を記録に追加」→「記録を保存する」の2段階で保存する。AIの結果を自分の感想と分けて保存する。編集した場合は再相談が必要なことがある。外部検索・商品照合は行わず仮説を提示する。

## 保存・更新
IndexedDB my-wine-cellar / wines / version 1 は変更なし。JSONバックアップに AI ソムリエの考察を含む。古いバックアップの復元にも対応。CSVは従来の基本記録のみ。ダウングレードして編集すると新しい考察が失われる可能性がある。
Version 3.0から公開版の version.json を確認可能。アップデート時は未保存の記録を保存しておく。

## 開発確認
Mac: 展開したディレクトリで `python3 -m http.server 8000 --bind 127.0.0.1` を実行し http://localhost:8000/ を開く。AI接続は本番公開元のみ許可しているため、ローカルでの実API解析はできない。
検証済み: JS構文、ZIP、Worker認証・入力検証・旧ラベル解析と新相談モードの模擬応答。実API、iPhone、ブラウザ画面操作は未検証（検証環境のローカルURL制限）。
