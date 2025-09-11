import { config } from "dotenv";
import { GitHubClient } from "./client";

// .env.local から環境変数を読み込む
config({ path: ".env.local" });

async function testSearchRepositories() {
  console.log("GitHub API のテスト開始");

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

// テストを実行
testSearchRepositories();
