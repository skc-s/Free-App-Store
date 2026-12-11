Free App PWA — GitHub Pages 公開用

【含まれるファイル】
- index.html : Free App本体（v11をベースにPWA対応）
- manifest.webmanifest : PWA設定
- service-worker.js : オフライン表示・キャッシュ
- icons/ : Free Appのホーム画面アイコン

【GitHubへのアップロード】
1. ZIPを解凍します。
2. 中にある index.html、manifest.webmanifest、service-worker.js、icons フォルダを開きます。
3. これらをFree AppのGitHub Pagesリポジトリの公開ルート（通常はリポジトリ直下）へアップロードします。
4. 既存の index.html は新しいものに置き換えます。
5. 公開URLをChromeまたはEdgeで開き、インストール項目が出るか確認します。

※ ZIPファイルそのものをGitHubにアップロードするだけではPWAとして動作しません。必ず解凍して中身をアップロードしてください。
※ iPhone/iPadはSafariの共有メニューから「ホーム画面に追加」を使用します。
※ GitHub PagesのHTTPS公開が必要です。
