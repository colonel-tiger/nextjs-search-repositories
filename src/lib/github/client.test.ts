import { config } from "dotenv";
import { GitHubClient } from "./client";

// .env.local から環境変数を読み込む
config({ path: ".env.local" });

async function testSearchRepositories() {
  console.log("GitHub API のテスト開始: リポジトリ検索");

  if (!process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN) {
    throw new Error(
      "GitHub Access Tokenが設定されていません。.env.localファイルにNEXT_PUBLIC_GITHUB_ACCESS_TOKENを設定してください。"
    );
  }

  const client = new GitHubClient(process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN);

  try {
    const response = await client.searchRepositories({
      q: "react",
      page: 1,
    });

    console.log(`総件数: ${response.total_count.toLocaleString()}件`);
    console.log(`取得件数: ${response.items.length}件`);
    console.log(`最初のアイテム: ${response.items[0].full_name}`);
  } catch (error) {
    console.error("エラーが発生しました:", error);
  }
}

async function testGetRepository() {
  console.log("\nGitHub API のテスト開始: リポジトリ詳細の取得");

  if (!process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN) {
    throw new Error(
      "GitHub Access Tokenが設定されていません。.env.localファイルにNEXT_PUBLIC_GITHUB_ACCESS_TOKENを設定してください。"
    );
  }

  const client = new GitHubClient(process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN);

  try {
    // facebook/reactリポジトリの情報を取得
    const response = await client.getRepository("facebook", "react");
    console.log("リポジトリ名:", response.full_name);
    console.log("説明:", response.description);
    console.log("Star数:", response.stargazers_count.toLocaleString());
    console.log("Fork数:", response.forks_count.toLocaleString());
    console.log("Issue数:", response.open_issues_count.toLocaleString());
    console.log("Watch数:", response.subscribers_count.toLocaleString());
    console.log("使用言語:", response.language);
  } catch (error) {
    console.error("エラーが発生しました:", error);
  }
}

// テストを実行
testSearchRepositories();
testGetRepository();
