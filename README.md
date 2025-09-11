# GitHub Repository Search

GitHub API を使用したリポジトリ検索アプリケーションです。

## デプロイ

[Vercel](https://vercel.com/)にデプロイしています。

デプロイ URL: [GitHub Repository Search](https://nextjs-repository-search.vercel.app/)

## 技術スタック

- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [GitHub REST API](https://docs.github.com/ja/rest)

## 環境構築

### 必要要件

- Node.js 18.17.0 以上
- npm 9.6.7 以上

### インストール手順

1. リポジトリのクローン

```bash
git clone [リポジトリURL]
cd nextjs-search-repositories
```

2. 依存パッケージのインストール

```bash
npm install
```

3. 環境変数の設定
   `.env.local`ファイルを作成し、以下の内容を設定してください：

```env
NEXT_PUBLIC_GITHUB_ACCESS_TOKEN=your_github_token
```

GitHub トークンの取得方法：

1. GitHub にログイン
2. Settings > Developer settings > Personal access tokens > Tokens (classic)
3. Generate new token を選択
4. 必要な権限を選択（`public_repo`）

5. 開発サーバーの起動

```bash
npm run dev
```

## 制限事項

- GitHub API の制限により、検索結果は最大 1000 件まで
- API リクエスト制限：認証ありの場合は 5,000 リクエスト/時

## 工夫点

### パフォーマンスとユーザー体験

- Server Components と Client Components を適切に使い分けることで、データフェッチの最適化とインタラクティブな操作性を両立しました
- スケルトンローディングを実装し、データ取得中でもアプリケーションの状態が把握しやすい UI を目指しました
- `next/image`による画像の最適化と`remotePatterns`による安全なドメイン指定を行いました

### 保守性とエラーハンドリング

- 型定義を一括で管理し、GitHub API のレスポンス型を明確に定義することで、型安全性を確保しました
- カスタムエラークラスと API レート制限の監視により、エラー発生時の原因特定と対応を容易にしました

## AI の利用について

本プロジェクトの開発において、[Cursor](https://cursor.sh/) の AI アシスタント機能と [GitHub Copilot](https://github.com/features/copilot) を利用しました。

### 利用方法

- プロジェクト全体のタスクリストを作成し、優先順位付けと進捗管理を行いました
- コードの実装方針の提案や型定義の実装案を参考にしました
- 実装方法の選択肢の整理と判断材料を収集し参考にしました
- UI/UX の改善案の提案に活用しました

### 活用のポイント

- タスクを細分化し、段階的な実装を行うことで、開発の方向性を明確にしました
- AI の提案を参考にしつつ、最終的な判断は人間が行いました
- 特に型定義や API クライアントの実装では、AI の提案を基に GitHub API の仕様に合わせて調整しました
- UI の改善では、AI からの提案を基に実際のユーザー体験を考慮して判断しました
